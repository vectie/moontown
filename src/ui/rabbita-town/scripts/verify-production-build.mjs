// Generated from src/ui/town-web/verify_production_build_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "esbuild"
import * as townImport1 from "node:vm"
import * as townImport2 from "node:assert/strict"
import * as townImport3 from "./derive-wlxk.mjs"
import * as townImport4 from "node:crypto"
import * as townImport5 from "node:fs/promises"
import * as townImport6 from "node:path"
import * as townImport7 from "../runtime_asset_manifest.js"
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
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0MPC16double6Double8mod__ffi = (a, b) => (a % b);
function _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.len = param1;
  this.head = param2;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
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
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239_2afor__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239_2afor__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
  this._30 = param30;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__9.prototype.$tag = 9;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__10.prototype.$tag = 10;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
  this._30 = param30;
  this._31 = param31;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__11.prototype.$tag = 11;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
  this._30 = param30;
  this._31 = param31;
  this._32 = param32;
  this._33 = param33;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__12.prototype.$tag = 12;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33, param34, param35) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
  this._30 = param30;
  this._31 = param31;
  this._32 = param32;
  this._33 = param33;
  this._34 = param34;
  this._35 = param35;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__13.prototype.$tag = 13;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
  this._30 = param30;
  this._31 = param31;
  this._32 = param32;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__14.prototype.$tag = 14;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__15.prototype.$tag = 15;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__16.prototype.$tag = 16;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__17.prototype.$tag = 17;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__18.prototype.$tag = 18;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__19(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__19.prototype.$tag = 19;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__20(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__20.prototype.$tag = 20;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__21(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__21.prototype.$tag = 21;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__22(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__22.prototype.$tag = 22;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__23(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__23.prototype.$tag = 23;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__24(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__24.prototype.$tag = 24;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__25(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__25.prototype.$tag = 25;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__26(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__26.prototype.$tag = 26;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__27(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__27.prototype.$tag = 27;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__28(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__28.prototype.$tag = 28;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__29(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__29.prototype.$tag = 29;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__30.prototype.$tag = 30;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__31.prototype.$tag = 31;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__32(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__32.prototype.$tag = 32;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__33(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__33.prototype.$tag = 33;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__34.prototype.$tag = 34;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__35(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__35.prototype.$tag = 35;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__36(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__36.prototype.$tag = 36;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__37(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__37.prototype.$tag = 37;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__38(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__38.prototype.$tag = 38;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__39(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__39.prototype.$tag = 39;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__40(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__40.prototype.$tag = 40;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__41(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__41.prototype.$tag = 41;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__42(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__42.prototype.$tag = 42;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__43(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__43.prototype.$tag = 43;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__44(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__44.prototype.$tag = 44;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__45(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__45.prototype.$tag = 45;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__46(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
  this._24 = param24;
  this._25 = param25;
  this._26 = param26;
  this._27 = param27;
  this._28 = param28;
  this._29 = param29;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__46.prototype.$tag = 46;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__47(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
  this._22 = param22;
  this._23 = param23;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__47.prototype.$tag = 47;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__48(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
  this._20 = param20;
  this._21 = param21;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__48.prototype.$tag = 48;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__49(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
  this._15 = param15;
  this._16 = param16;
  this._17 = param17;
  this._18 = param18;
  this._19 = param19;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__49.prototype.$tag = 49;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3279_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3279_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__4.prototype.$tag = 4;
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
var _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS451 = 1;
var _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN6recordS858 = new _M0TPC16string10StringView(".js", 0, 3);
var _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN6recordS859 = new _M0TPC16string10StringView("// Generated from src/ui/town-web/", 0, 34);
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
function _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, blit_len);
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
    self.size_hint = _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE;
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
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE;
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
function _M0MPC16string10StringView16lexical__compare(self, other) {
  const self_len = self.end - self.start | 0;
  const other_len = other.end - other.start | 0;
  const min_len = self_len < other_len ? self_len : other_len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < min_len) {
      const x = self.str.charCodeAt(self.start + i | 0);
      const y = other.str.charCodeAt(other.start + i | 0);
      if (x !== y) {
        return x < y ? -1 : 1;
      }
      _tmp$2 = i + 1 | 0;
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
function _M0MPC16string6String16lexical__compare(self, other) {
  return _M0MPC16string10StringView16lexical__compare(new _M0TPC16string10StringView(self, 0, self.length), new _M0TPC16string10StringView(other, 0, other.length));
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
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
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS451;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS457(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS457(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS457(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS471(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS471(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS471(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS471(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS471(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS511GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS511GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS511GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS511GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS511GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS511GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS511GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS553GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS553GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS553GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS553GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS553GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS576GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS576GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS576GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS576GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS576GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS576GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS576GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS576GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS576GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS642GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS642GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS642GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS642GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS642GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0FP36vectie14moontown_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p = `${_M0FP36vectie14moontown_2dweb6bridge4text(a)}${_M0FP36vectie14moontown_2dweb6bridge4text(b)}`;
    return _p;
  } else {
    const _p = _M0FP36vectie14moontown_2dweb6bridge6number(a) + _M0FP36vectie14moontown_2dweb6bridge6number(b);
    return _p;
  }
}
function _M0FP36vectie14moontown_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? f() : item;
}
function _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS799(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS799(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS799(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS818(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS818(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS818(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p;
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
function _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_cutaway_files = _State_0._21;
        const v_hall_bytes = _State_0._20;
        const v_tour_bytes = _State_0._19;
        const v_baseline_bytes = _State_0._18;
        const v_regional_bytes = _State_0._17;
        const v_wheel_bytes = _State_0._16;
        const v_manifest = _State_0._15;
        const v_total_bytes = _State_0._14;
        const v_dist_path_set = _State_0._13;
        const v_dist_files = _State_0._12;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s = _State_0._11;
        const v__c_u_t_a_w_a_y__e_n_t_r_y = _State_0._10;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s = _State_0._9;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s = _State_0._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s = _State_0._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s = _State_0._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s = _State_0._5;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s = _State_0._4;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s = _State_0._3;
        const v__m_a_x__d_i_s_t__b_y_t_e_s = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest, "files");
        const _p = (v_sum, v_file) => _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_cutaway_files, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "path")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "bytes") : 0);
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "reduce", [_p, 0]);
        let v_cutaway_bytes;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_cutaway_bytes = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$2 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_cutaway_bytes, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s, "<=");
        const _p$3 = `on-demand equipment cutaways use ${_M0FP36vectie14moontown_2dweb6bridge4text(v_cutaway_bytes)} bytes; budget is ${_M0FP36vectie14moontown_2dweb6bridge4text(v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s)} bytes`;
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "ok", [_p$2, _p$3]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7entries(v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s);
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$6) {
            const item_16617 = _bind$7[_];
            const v_module = _M0FP36vectie14moontown_2dweb6bridge3get(item_16617, "0");
            const v_dependencies = _M0FP36vectie14moontown_2dweb6bridge3get(item_16617, "1");
            const v_startup_files = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v__c_u_t_a_w_a_y__e_n_t_r_y]), _M0FP36vectie14moontown_2dweb6bridge4list([v_module]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_dependencies])]));
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest, "files");
            const _p$4 = (v_sum, v_file) => _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_startup_files, "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "path")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "bytes") : 0);
            const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "reduce", [_p$4, 0]);
            let v_source_bytes;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              v_source_bytes = _ok._0;
            } else {
              return _bind$8;
            }
            const _p$5 = (v_path) => {
              const _p$6 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_path)}.gz`;
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_dist_path_set, "has", [_p$6]))) {
                const _p$7 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_path)}.gz`;
                return _p$7;
              } else {
                return v_path;
              }
            };
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_startup_files, "map", [_p$5]);
            let v_compressed_files;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              v_compressed_files = _ok._0;
            } else {
              return _bind$9;
            }
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest, "files");
            const _p$6 = (v_sum, v_file) => _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_compressed_files, "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "path")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "bytes") : 0);
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "reduce", [_p$6, 0]);
            let v_compressed_bytes;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              v_compressed_bytes = _ok._0;
            } else {
              return _bind$10;
            }
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_source_bytes, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s, "<=");
            const _p$8 = `opening ${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)} reads ${_M0FP36vectie14moontown_2dweb6bridge4text(v_source_bytes)} bytes of JavaScript; budget is ${_M0FP36vectie14moontown_2dweb6bridge4text(v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s)} bytes`;
            const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "ok", [_p$7, _p$8]);
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _ok._0;
            } else {
              return _bind$11;
            }
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_compressed_bytes, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s, "<=");
            const _p$10 = `opening ${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)} transfers ${_M0FP36vectie14moontown_2dweb6bridge4text(v_compressed_bytes)} gzip bytes; budget is ${_M0FP36vectie14moontown_2dweb6bridge4text(v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s)} bytes`;
            const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "ok", [_p$9, _p$10]);
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _ok._0;
            } else {
              return _bind$12;
            }
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$4 = (v_sum, v_module) => {
          const v_files = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
          const _p$5 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)}.gz`;
          const _p$6 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)}.etag`;
          const v_paths = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge4list([v_module, _p$5, _p$6])]);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest, "files");
          const _p$7 = (v_file) => _M0FP36vectie14moontown_2dweb6bridge4call(v_paths, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "path")]);
          v_files.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "filter", [_p$7]);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_files.val, "length");
          const _p$8 = `missing workshop file or sidecar for ${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)}`;
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "equal", [_tmp$9, 3, _p$8]);
          const _tmp$10 = v_files.val;
          const _p$9 = (v_total, v_file) => _M0FP36vectie14moontown_2dweb6bridge3add(v_total, _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "bytes"));
          return _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "reduce", [_p$9, 0]));
        };
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s, "reduce", [_p$4, 0]);
        let v_workshop_bytes;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          v_workshop_bytes = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_workshop_bytes, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s, "<=");
        const _p$6 = `on-demand equipment workshop uses ${_M0FP36vectie14moontown_2dweb6bridge4text(v_workshop_bytes)} bytes; budget is ${_M0FP36vectie14moontown_2dweb6bridge4text(v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s)} bytes`;
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "ok", [_p$5, _p$6]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _p$7 = (v_sum, v_module) => {
          const v_files = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_bytes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
          const _p$8 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)}.gz`;
          const _p$9 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)}.etag`;
          const v_paths = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge4list([v_module, _p$8, _p$9])]);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest, "files");
          const _p$10 = (v_file) => _M0FP36vectie14moontown_2dweb6bridge4call(v_paths, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "path")]);
          v_files.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "filter", [_p$10]);
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_files.val, "length");
          const _p$11 = `missing manufacturing file or sidecar for ${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)}`;
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "equal", [_tmp$10, 3, _p$11]);
          const _tmp$11 = v_files.val;
          const _p$12 = (v_total, v_file) => _M0FP36vectie14moontown_2dweb6bridge3add(v_total, _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "bytes"));
          v_bytes.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "reduce", [_p$12, 0]);
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_bytes.val, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s, "<=");
          const _p$14 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)} uses ${_M0FP36vectie14moontown_2dweb6bridge4text(v_bytes.val)} bytes; budget is ${_M0FP36vectie14moontown_2dweb6bridge4text(v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s)} bytes`;
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "ok", [_p$13, _p$14]);
          return _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, v_bytes.val);
        };
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s, "reduce", [_p$7, 0]);
        let v_manufacturing_bytes;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          v_manufacturing_bytes = _ok._0;
        } else {
          return _bind$10;
        }
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_total_bytes.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_regional_bytes);
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) - _M0FP36vectie14moontown_2dweb6bridge6number(v_baseline_bytes);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) - _M0FP36vectie14moontown_2dweb6bridge6number(v_wheel_bytes.val);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tour_bytes);
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cutaway_bytes);
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) - _M0FP36vectie14moontown_2dweb6bridge6number(v_workshop_bytes);
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) - _M0FP36vectie14moontown_2dweb6bridge6number(v_manufacturing_bytes);
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) - _M0FP36vectie14moontown_2dweb6bridge6number(v_hall_bytes);
        const v_street_bytes = _p$15;
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_street_bytes, v__m_a_x__d_i_s_t__b_y_t_e_s, "<");
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_street_bytes) / _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) / _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_p$18, "toFixed", [1]);
        let _tmp$8;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$8 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4text(_tmp$8);
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v__m_a_x__d_i_s_t__b_y_t_e_s) / _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) / _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$21 = `street and existing studios are ${_tmp$9} MiB; budget is ${_M0FP36vectie14moontown_2dweb6bridge4text(_p$20)} MiB`;
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "ok", [_p$16, _p$21]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_dist_files, "length"));
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_total_bytes.val) / _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) / _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_p$23, "toFixed", [1]);
        let _tmp$12;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$12 = _ok._0;
        } else {
          return _bind$13;
        }
        const _p$24 = `Production artifact verified: ${_tmp$11} files, ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$12)} MiB`;
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "log", [_p$24]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._25;
        const _bind$15 = _$42$for_1._24;
        const _bind$16 = _$42$for_1._23;
        const v_cutaway_files$2 = _$42$for_1._22;
        const v_hall_bytes$2 = _$42$for_1._21;
        const v_tour_bytes$2 = _$42$for_1._20;
        const v_baseline_bytes$2 = _$42$for_1._19;
        const v_regional_bytes$2 = _$42$for_1._18;
        const v_wheel_bytes$2 = _$42$for_1._17;
        const v_manifest$2 = _$42$for_1._16;
        const v_total_bytes$2 = _$42$for_1._15;
        const v_dist_path_set$2 = _$42$for_1._14;
        const v_dist_files$2 = _$42$for_1._13;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$2 = _$42$for_1._12;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$2 = _$42$for_1._11;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$2 = _$42$for_1._10;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$2 = _$42$for_1._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$2 = _$42$for_1._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$2 = _$42$for_1._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$2 = _$42$for_1._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$2 = _$42$for_1._5;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$2 = _$42$for_1._4;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$2 = _$42$for_1._3;
        const v_dist_root = _$42$for_1._2;
        const bindings$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$16) {
          const item_16029 = _bind$15[_];
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
          const _p$25 = `${_M0FP36vectie14moontown_2dweb6bridge4text(item_16029)}.etag`;
          const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$2, "has", [_p$25]);
          let _tmp$14;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$14 = _ok._0;
          } else {
            return _bind$17;
          }
          const _tmp$15 = _tmp$14;
          const _p$26 = `missing cutaway ETag: ${_M0FP36vectie14moontown_2dweb6bridge4text(item_16029)}`;
          const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "ok", [_tmp$15, _p$26]);
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _ok._0;
          } else {
            return _bind$18;
          }
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "stat");
          const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "path"), "join", [v_dist_root, item_16029]);
          let _tmp$17;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _tmp$17 = _ok._0;
          } else {
            return _bind$19;
          }
          const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$16, [_tmp$17]);
          let _tmp$18;
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _tmp$18 = _ok._0;
          } else {
            return _bind$20;
          }
          const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$22 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__2(_cont_param, bindings$2, v_dist_root, v__m_a_x__d_i_s_t__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$2, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$2, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$2, v__c_u_t_a_w_a_y__e_n_t_r_y$2, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$2, v_dist_files$2, v_dist_path_set$2, v_total_bytes$2, v_manifest$2, v_wheel_bytes$2, v_regional_bytes$2, v_baseline_bytes$2, v_tour_bytes$2, v_hall_bytes$2, v_cutaway_files$2, item_16029, _, _bind$16, _bind$15, _err_cont));
              let _tmp$19;
              if (_bind$22.$tag === 1) {
                const _ok = _bind$22;
                _tmp$19 = _ok._0;
              } else {
                const _err$2 = _bind$22;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$20 = _tmp$19;
              if (_tmp$20.$tag === 1) {
                const _Some = _tmp$20;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$19;
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _tmp$19 = _ok._0;
          } else {
            return _bind$21;
          }
          const _tmp$20 = _tmp$19;
          if (_tmp$20.$tag === 1) {
            const _Some = _tmp$20;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__2(_payload, bindings$2, v_dist_root, v__m_a_x__d_i_s_t__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$2, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$2, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$2, v__c_u_t_a_w_a_y__e_n_t_r_y$2, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$2, v_dist_files$2, v_dist_path_set$2, v_total_bytes$2, v_manifest$2, v_wheel_bytes$2, v_regional_bytes$2, v_baseline_bytes$2, v_tour_bytes$2, v_hall_bytes$2, v_cutaway_files$2, item_16029, _, _bind$16, _bind$15, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__0(undefined, bindings$2, v__m_a_x__d_i_s_t__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$2, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$2, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$2, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$2, v__c_u_t_a_w_a_y__e_n_t_r_y$2, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$2, v_dist_files$2, v_dist_path_set$2, v_total_bytes$2, v_manifest$2, v_wheel_bytes$2, v_regional_bytes$2, v_baseline_bytes$2, v_tour_bytes$2, v_hall_bytes$2, v_cutaway_files$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._27;
        const _bind$17 = _State_2._26;
        const _bind$18 = _State_2._25;
        const _$2 = _State_2._24;
        const v_module = _State_2._23;
        const v_cutaway_files$3 = _State_2._22;
        const v_hall_bytes$3 = _State_2._21;
        const v_tour_bytes$3 = _State_2._20;
        const v_baseline_bytes$3 = _State_2._19;
        const v_regional_bytes$3 = _State_2._18;
        const v_wheel_bytes$3 = _State_2._17;
        const v_manifest$3 = _State_2._16;
        const v_total_bytes$3 = _State_2._15;
        const v_dist_path_set$3 = _State_2._14;
        const v_dist_files$3 = _State_2._13;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$3 = _State_2._12;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$3 = _State_2._11;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$3 = _State_2._10;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$3 = _State_2._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$3 = _State_2._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$3 = _State_2._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$3 = _State_2._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$3 = _State_2._5;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$3 = _State_2._4;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$3 = _State_2._3;
        const v_dist_root$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param = _State_2._0;
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "size"), 1024, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert");
          const _p$26 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)}.gz`;
          const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$3, "has", [_p$26]);
          let _tmp$14;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _tmp$14 = _ok._0;
          } else {
            return _bind$19;
          }
          const _tmp$15 = _tmp$14;
          const _p$27 = `missing compressed cutaway: ${_M0FP36vectie14moontown_2dweb6bridge4text(v_module)}`;
          const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "ok", [_tmp$15, _p$27]);
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _ok._0;
          } else {
            return _bind$20;
          }
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239_2afor__1(_$2 + 1 | 0, bindings$3, v_dist_root$2, v__m_a_x__d_i_s_t__b_y_t_e_s$3, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$3, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$3, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$3, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$3, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$3, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$3, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$3, v__c_u_t_a_w_a_y__e_n_t_r_y$3, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$3, v_dist_files$3, v_dist_path_set$3, v_total_bytes$3, v_manifest$3, v_wheel_bytes$3, v_regional_bytes$3, v_baseline_bytes$3, v_tour_bytes$3, v_hall_bytes$3, v_cutaway_files$3, _bind$18, _bind$17, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg = _State_3._22;
        const _err_cont$3 = _State_3._21;
        const v_anchors = _State_3._20;
        const v_regional_bytes$4 = _State_3._19;
        const v_wheel_bytes$4 = _State_3._18;
        const v_manifest$4 = _State_3._17;
        const v_total_bytes$4 = _State_3._16;
        const v_dist_path_set$4 = _State_3._15;
        const v_dist_files$4 = _State_3._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s = _State_3._13;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$4 = _State_3._12;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$4 = _State_3._11;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$4 = _State_3._10;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$4 = _State_3._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$4 = _State_3._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$4 = _State_3._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$4 = _State_3._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$4 = _State_3._5;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$4 = _State_3._4;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$4 = _State_3._3;
        const v_dist_root$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg, "parse", [_cont_param$2]);
        let v_studies;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          v_studies = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_studies, "blocks");
        const _p$26 = (v_b) => {
          const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "base"), _M0FP36vectie14moontown_2dweb6bridge4text(0)));
          return _p$27;
        };
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "filter", [_p$26]);
        let _tmp$14;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$14 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$14);
        const _bind$22 = _bind$21.len;
        const _bind$23 = _bind$21.buf;
        let _tmp$15 = 0;
        while (true) {
          const _$3 = _tmp$15;
          if (_$3 < _bind$22) {
            const item_14245 = _bind$23[_$3];
            const v_registration = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            v_registration.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_anchors, "registration"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_14245, "key")));
            const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
            const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_registration.val, "controls"), "length"), () => _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_registration.val, "matrix"), "every", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite")]));
            let _tmp$17;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$17 = _ok._0;
            } else {
              return _bind$24;
            }
            const _tmp$18 = _tmp$17;
            const _p$27 = "missing registration for ";
            const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$16, "ok", [_tmp$18, _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, _M0FP36vectie14moontown_2dweb6bridge3get(item_14245, "key"))]);
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _ok._0;
            } else {
              return _bind$25;
            }
            const group_14484 = _M0FP36vectie14moontown_2dweb6bridge3get(v_registration.val, "matrix");
            const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(group_14484, "0");
            const v_bearing = _M0FP36vectie14moontown_2dweb6bridge3get(group_14484, "1");
            const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [v_bearing, v_a]);
            let _tmp$21;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$21 = _ok._0;
            } else {
              return _bind$26;
            }
            const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$20, "abs", [_tmp$21]);
            let _tmp$22;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$22 = _ok._0;
            } else {
              return _bind$27;
            }
            const _tmp$23 = _tmp$22;
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(6);
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$23, _p$28, "<");
            const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$29, () => {
              const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_a, v_bearing]);
              let _tmp$24;
              if (_bind$29.$tag === 1) {
                const _ok = _bind$29;
                _tmp$24 = _ok._0;
              } else {
                return _bind$29;
              }
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$24, 0.6, ">");
              return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$30);
            });
            let _tmp$24;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$24 = _ok._0;
            } else {
              return _bind$28;
            }
            const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_tmp$24, () => {
              const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_a, v_bearing]);
              let _tmp$25;
              if (_bind$30.$tag === 1) {
                const _ok = _bind$30;
                _tmp$25 = _ok._0;
              } else {
                return _bind$30;
              }
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$25, 1.65, "<");
              return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$30);
            });
            let _tmp$25;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$25 = _ok._0;
            } else {
              return _bind$29;
            }
            const _tmp$26 = _tmp$25;
            const _p$30 = "inconsistent source plan orientation";
            const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "ok", [_tmp$26, _p$30]);
            if (_bind$30.$tag === 1) {
              const _ok = _bind$30;
              _ok._0;
            } else {
              return _bind$30;
            }
            _tmp$15 = _$3 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest$4, "files");
        const _p$27 = (v_f) => {
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$28 = "^landmark-studio\\/public-world-[a-f0-9]{20}\\.bin$";
          const _p$29 = "";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$17, [_p$28, _p$29]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "path")]);
        };
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$16, "filter", [_p$27]);
        let v_baseline_files;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          v_baseline_files = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_baseline_files, "length");
        const _p$28 = "missing compiled public world";
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$18, 1, _p$28]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const v_baseline_bytes$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_baseline_files, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "bytes");
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(1.3) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_baseline_bytes$4, _p$30, "<=");
        const _p$32 = "compressed world exceeds its startup transfer budget";
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "ok", [_p$31, _p$32]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest$4, "files");
        const _p$33 = (v_f) => {
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$34 = "^landmark-studio\\/wlxk\\.html(?:\\.gz|\\.etag)?$";
          const _p$35 = "";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$21, [_p$34, _p$35]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "path")]);
        };
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$20, "filter", [_p$33]);
        let v_tour_files;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          v_tour_files = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(v_tour_files, "length");
        const _p$34 = "the standalone tour requires HTML, gzip and ETag";
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "equal", [_tmp$22, 3, _p$34]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        const _p$35 = (v_sum, v_file) => _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "bytes"));
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_tour_files, "reduce", [_p$35, 0]);
        let v_tour_bytes$4;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          v_tour_bytes$4 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(576) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_tour_bytes$4, _p$36, "<");
        const _p$38 = "on-demand tour exceeds its 576 KiB release allowance";
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "ok", [_p$37, _p$38]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest$4, "files");
        const _p$39 = (v_f) => {
          const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$40 = "^(?:styles\\/)?communication-hall(?:-replay)?\\.(?:html|js|css)(?:\\.gz|\\.etag)?$";
          const _p$41 = "";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$25, [_p$40, _p$41]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "path")]);
        };
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$24, "filter", [_p$39]);
        let v_hall_files;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          v_hall_files = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_hall_files, "length");
        const _p$40 = "the hall requires four assets with gzip and ETags";
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$25, "equal", [_tmp$26, 12, _p$40]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const _p$41 = (v_sum, v_file) => _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "bytes"));
        const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_hall_files, "reduce", [_p$41, 0]);
        let v_hall_bytes$4;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          v_hall_bytes$4 = _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(48) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_hall_bytes$4, _p$42, "<");
        const _p$44 = "on-demand communication hall exceeds its 48 KiB release allowance";
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$27, "ok", [_p$43, _p$44]);
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
        const _p$45 = (v_module$2) => {
          const _p$46 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_module$2)}.gz`;
          const _p$47 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_module$2)}.etag`;
          return _M0FP36vectie14moontown_2dweb6bridge4list([v_module$2, _p$46, _p$47]);
        };
        const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s, "flatMap", [_p$45]);
        let _tmp$29;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$29 = _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$28, [_tmp$29]);
        let v_cutaway_files$4;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          v_cutaway_files$4 = _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge7entries(v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s);
        const _bind$38 = _bind$37.len;
        const _bind$39 = _bind$37.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239_2afor__1(0, bindings$4, v_dist_root$3, v__m_a_x__d_i_s_t__b_y_t_e_s$4, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$4, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$4, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$4, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$4, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$4, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$4, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$4, v__c_u_t_a_w_a_y__e_n_t_r_y$4, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$4, v_dist_files$4, v_dist_path_set$4, v_total_bytes$4, v_manifest$4, v_wheel_bytes$4, v_regional_bytes$4, v_baseline_bytes$4, v_tour_bytes$4, v_hall_bytes$4, v_cutaway_files$4, _bind$38, _bind$39, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._26;
        const _cont$2 = _State_4._25;
        const v_regional_version = _State_4._24;
        const v_regional_projection = _State_4._23;
        const v_anchors$2 = _State_4._22;
        const v_regional_bytes$5 = _State_4._21;
        const v_wheel_bytes$5 = _State_4._20;
        const v_manifest$5 = _State_4._19;
        const v_expected_models = _State_4._18;
        const v_projection_root = _State_4._17;
        const v_total_bytes$5 = _State_4._16;
        const v_dist_path_set$5 = _State_4._15;
        const v_dist_files$5 = _State_4._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$2 = _State_4._13;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$5 = _State_4._12;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$5 = _State_4._11;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$5 = _State_4._10;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$5 = _State_4._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$5 = _State_4._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$5 = _State_4._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$5 = _State_4._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$5 = _State_4._5;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$5 = _State_4._4;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$5 = _State_4._3;
        const v_dist_root$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_anchors$2, "landmarkAxes")]);
        let _tmp$30;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$30 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_regional_version, "update", [_tmp$30]);
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _ok._0;
        } else {
          return _bind$41;
        }
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "assert");
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_regional_projection, "version");
        const _p$46 = "hex";
        const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_regional_version, "digest", [_p$46]);
        let _tmp$33;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$33 = _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$34 = _tmp$33;
        const _p$47 = "rebake the regional camera with scripts/bake-science-city-landmarks.mbtx";
        const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$31, "equal", [_tmp$32, _tmp$34, _p$47]);
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _ok._0;
        } else {
          return _bind$43;
        }
        const v_region_tiles = _M0FP36vectie14moontown_2dweb6bridge3get(v_regional_projection, "tiles");
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "assert");
        const _p$48 = (v_t) => _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "id");
        const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_region_tiles, "map", [_p$48]);
        let _tmp$36;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$36 = _ok._0;
        } else {
          return _bind$44;
        }
        const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$36, "sort", []);
        let _tmp$37;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$37 = _ok._0;
        } else {
          return _bind$45;
        }
        const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$35, "deepEqual", [_tmp$37, v_expected_models]);
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _ok._0;
        } else {
          return _bind$46;
        }
        const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_region_tiles);
        const _bind$48 = _bind$47.len;
        const _bind$49 = _bind$47.buf;
        let _tmp$38 = 0;
        while (true) {
          const _$3 = _tmp$38;
          if (_$3 < _bind$48) {
            const item_13921 = _bind$49[_$3];
            const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "assert");
            const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_anchors$2, "landmarks"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_13921, "id"))), () => {
              const _p$49 = "landmark-studio/";
              return _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$5, "has", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$49, _M0FP36vectie14moontown_2dweb6bridge3get(item_13921, "source"))]);
            });
            let _tmp$40;
            if (_bind$50.$tag === 1) {
              const _ok = _bind$50;
              _tmp$40 = _ok._0;
            } else {
              return _bind$50;
            }
            const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$39, "ok", [_tmp$40]);
            if (_bind$51.$tag === 1) {
              const _ok = _bind$51;
              _ok._0;
            } else {
              return _bind$51;
            }
            const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3get(item_13921, "id");
            const _p$49 = "-bridge";
            const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$41, "endsWith", [_p$49]);
            let _tmp$42;
            if (_bind$52.$tag === 1) {
              const _ok = _bind$52;
              _tmp$42 = _ok._0;
            } else {
              return _bind$52;
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$42)) {
              const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "assert");
              const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(item_13921, "front"), () => {
                const _p$50 = "landmark-studio/";
                return _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$5, "has", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$50, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_13921, "front"), "source"))]);
              });
              let _tmp$44;
              if (_bind$53.$tag === 1) {
                const _ok = _bind$53;
                _tmp$44 = _ok._0;
              } else {
                return _bind$53;
              }
              const _bind$54 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$43, "ok", [_tmp$44]);
              if (_bind$54.$tag === 1) {
                const _ok = _bind$54;
                _ok._0;
              } else {
                return _bind$54;
              }
            }
            _tmp$38 = _$3 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _arg$2 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "readFile");
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "path");
        const _p$49 = "district-studies.json";
        const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$40, "join", [v_projection_root, _p$49]);
        let _tmp$41;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$41 = _ok._0;
        } else {
          return _bind$50;
        }
        const _tmp$42 = _tmp$41;
        const _p$50 = "utf8";
        const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$39, [_tmp$42, _p$50]);
        let _tmp$43;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _tmp$43 = _ok._0;
        } else {
          return _bind$51;
        }
        const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$43, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$53 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__3(_cont_param$3, bindings$5, v_dist_root$4, v__m_a_x__d_i_s_t__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$5, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$5, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$5, v__c_u_t_a_w_a_y__e_n_t_r_y$5, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$5, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$2, v_dist_files$5, v_dist_path_set$5, v_total_bytes$5, v_manifest$5, v_wheel_bytes$5, v_regional_bytes$5, v_anchors$2, _err_cont$4, _arg$2));
            let _tmp$44;
            if (_bind$53.$tag === 1) {
              const _ok = _bind$53;
              _tmp$44 = _ok._0;
            } else {
              const _err$2 = _bind$53;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$45 = _tmp$44;
            if (_tmp$45.$tag === 1) {
              const _Some = _tmp$45;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$44;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$44 = _ok._0;
        } else {
          return _bind$52;
        }
        const _tmp$45 = _tmp$44;
        if (_tmp$45.$tag === 1) {
          const _Some = _tmp$45;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__3(_payload, bindings$5, v_dist_root$4, v__m_a_x__d_i_s_t__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$5, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$5, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$5, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$5, v__c_u_t_a_w_a_y__e_n_t_r_y$5, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$5, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$2, v_dist_files$5, v_dist_path_set$5, v_total_bytes$5, v_manifest$5, v_wheel_bytes$5, v_regional_bytes$5, v_anchors$2, _err_cont$4, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _$42$for_5 = _state$2;
        const _err_cont$5 = _$42$for_5._29;
        const _cont$3 = _$42$for_5._28;
        const _bind$53 = _$42$for_5._27;
        const _bind$54 = _$42$for_5._26;
        const v_regional_version$2 = _$42$for_5._25;
        const v_regional_projection$2 = _$42$for_5._24;
        const v_anchors$3 = _$42$for_5._23;
        const v_regional_bytes$6 = _$42$for_5._22;
        const v_wheel_bytes$6 = _$42$for_5._21;
        const v_manifest$6 = _$42$for_5._20;
        const v_expected_models$2 = _$42$for_5._19;
        const v_projection_root$2 = _$42$for_5._18;
        const v_total_bytes$6 = _$42$for_5._17;
        const v_dist_path_set$6 = _$42$for_5._16;
        const v_dist_files$6 = _$42$for_5._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$3 = _$42$for_5._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$6 = _$42$for_5._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$6 = _$42$for_5._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$6 = _$42$for_5._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$6 = _$42$for_5._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$6 = _$42$for_5._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$6 = _$42$for_5._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$6 = _$42$for_5._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$6 = _$42$for_5._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$6 = _$42$for_5._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$6 = _$42$for_5._4;
        const v_dist_root$5 = _$42$for_5._3;
        const v_frontend_root = _$42$for_5._2;
        const bindings$6 = _$42$for_5._1;
        const _$3 = _$42$for_5._0;
        if (_$3 < _bind$54) {
          const item_13383 = _bind$53[_$3];
          const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$6, "readFile");
          const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$6, "path");
          const _p$51 = "../landmark-studio/web";
          const _bind$55 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$47, "resolve", [v_frontend_root, _p$51, item_13383]);
          let _tmp$48;
          if (_bind$55.$tag === 1) {
            const _ok = _bind$55;
            _tmp$48 = _ok._0;
          } else {
            return _bind$55;
          }
          const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$46, [_tmp$48]);
          let _tmp$49;
          if (_bind$56.$tag === 1) {
            const _ok = _bind$56;
            _tmp$49 = _ok._0;
          } else {
            return _bind$56;
          }
          const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$49, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$58 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__6(_cont_param$3, bindings$6, v_frontend_root, v_dist_root$5, v__m_a_x__d_i_s_t__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$6, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$6, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$6, v__c_u_t_a_w_a_y__e_n_t_r_y$6, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$6, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$3, v_dist_files$6, v_dist_path_set$6, v_total_bytes$6, v_projection_root$2, v_expected_models$2, v_manifest$6, v_wheel_bytes$6, v_regional_bytes$6, v_anchors$3, v_regional_projection$2, v_regional_version$2, _$3, _bind$54, _bind$53, _cont$3, _err_cont$5));
              let _tmp$50;
              if (_bind$58.$tag === 1) {
                const _ok = _bind$58;
                _tmp$50 = _ok._0;
              } else {
                const _err$2 = _bind$58;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$51 = _tmp$50;
              if (_tmp$51.$tag === 1) {
                const _Some = _tmp$51;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
          let _tmp$50;
          if (_bind$57.$tag === 1) {
            const _ok = _bind$57;
            _tmp$50 = _ok._0;
          } else {
            return _bind$57;
          }
          const _tmp$51 = _tmp$50;
          if (_tmp$51.$tag === 1) {
            const _Some = _tmp$51;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__6(_payload, bindings$6, v_frontend_root, v_dist_root$5, v__m_a_x__d_i_s_t__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$6, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$6, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$6, v__c_u_t_a_w_a_y__e_n_t_r_y$6, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$6, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$3, v_dist_files$6, v_dist_path_set$6, v_total_bytes$6, v_projection_root$2, v_expected_models$2, v_manifest$6, v_wheel_bytes$6, v_regional_bytes$6, v_anchors$3, v_regional_projection$2, v_regional_version$2, _$3, _bind$54, _bind$53, _cont$3, _err_cont$5);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__4(undefined, bindings$6, v_dist_root$5, v__m_a_x__d_i_s_t__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$6, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$6, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$6, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$6, v__c_u_t_a_w_a_y__e_n_t_r_y$6, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$6, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$3, v_dist_files$6, v_dist_path_set$6, v_total_bytes$6, v_projection_root$2, v_expected_models$2, v_manifest$6, v_wheel_bytes$6, v_regional_bytes$6, v_anchors$3, v_regional_projection$2, v_regional_version$2, _cont$3, _err_cont$5);
          continue _L;
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._30;
        const _cont$4 = _State_6._29;
        const _bind$55 = _State_6._28;
        const _bind$56 = _State_6._27;
        const _$4 = _State_6._26;
        const v_regional_version$3 = _State_6._25;
        const v_regional_projection$3 = _State_6._24;
        const v_anchors$4 = _State_6._23;
        const v_regional_bytes$7 = _State_6._22;
        const v_wheel_bytes$7 = _State_6._21;
        const v_manifest$7 = _State_6._20;
        const v_expected_models$3 = _State_6._19;
        const v_projection_root$3 = _State_6._18;
        const v_total_bytes$7 = _State_6._17;
        const v_dist_path_set$7 = _State_6._16;
        const v_dist_files$7 = _State_6._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$4 = _State_6._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$7 = _State_6._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$7 = _State_6._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$7 = _State_6._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$7 = _State_6._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$7 = _State_6._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$7 = _State_6._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$7 = _State_6._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$7 = _State_6._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$7 = _State_6._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$7 = _State_6._4;
        const v_dist_root$6 = _State_6._3;
        const v_frontend_root$2 = _State_6._2;
        const bindings$7 = _State_6._1;
        const _cont_param$3 = _State_6._0;
        const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_regional_version$3, "update", [_cont_param$3]);
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _ok._0;
        } else {
          return _bind$57;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239_2afor__5(_$4 + 1 | 0, bindings$7, v_frontend_root$2, v_dist_root$6, v__m_a_x__d_i_s_t__b_y_t_e_s$7, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$7, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$7, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$7, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$7, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$7, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$7, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$7, v__c_u_t_a_w_a_y__e_n_t_r_y$7, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$7, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$4, v_dist_files$7, v_dist_path_set$7, v_total_bytes$7, v_projection_root$3, v_expected_models$3, v_manifest$7, v_wheel_bytes$7, v_regional_bytes$7, v_anchors$4, v_regional_projection$3, v_regional_version$3, _bind$56, _bind$55, _cont$4, _err_cont$6);
        continue _L;
      }
      case 7: {
        const _State_7 = _state$2;
        const _arg$3 = _State_7._26;
        const _err_cont$7 = _State_7._25;
        const _cont$5 = _State_7._24;
        const v_anchors$5 = _State_7._23;
        const v_regional_bytes$8 = _State_7._22;
        const v_wheel_bytes$8 = _State_7._21;
        const v_manifest$8 = _State_7._20;
        const v_expected_models$4 = _State_7._19;
        const v_projection_root$4 = _State_7._18;
        const v_total_bytes$8 = _State_7._17;
        const v_dist_path_set$8 = _State_7._16;
        const v_dist_files$8 = _State_7._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$5 = _State_7._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$8 = _State_7._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$8 = _State_7._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$8 = _State_7._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$8 = _State_7._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$8 = _State_7._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$8 = _State_7._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$8 = _State_7._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$8 = _State_7._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$8 = _State_7._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$8 = _State_7._4;
        const v_dist_root$7 = _State_7._3;
        const v_frontend_root$3 = _State_7._2;
        const bindings$8 = _State_7._1;
        const _cont_param$4 = _State_7._0;
        const _bind$58 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$3, "parse", [_cont_param$4]);
        let v_regional_projection$4;
        if (_bind$58.$tag === 1) {
          const _ok = _bind$58;
          v_regional_projection$4 = _ok._0;
        } else {
          return _bind$58;
        }
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$8, "createHash");
        const _p$51 = "sha256";
        const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$46, [_p$51]);
        let v_regional_version$4;
        if (_bind$59.$tag === 1) {
          const _ok = _bind$59;
          v_regional_version$4 = _ok._0;
        } else {
          return _bind$59;
        }
        const _p$52 = "models.js";
        const _p$53 = "town-bake.js";
        const _p$54 = "scene-adapter.js";
        const _p$55 = "region-geometry.js";
        const _p$56 = "vendor/moonrend-v1.js";
        const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53, _p$54, _p$55, _p$56]));
        const _bind$61 = _bind$60.len;
        const _bind$62 = _bind$60.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239_2afor__5(0, bindings$8, v_frontend_root$3, v_dist_root$7, v__m_a_x__d_i_s_t__b_y_t_e_s$8, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$8, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$8, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$8, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$8, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$8, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$8, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$8, v__c_u_t_a_w_a_y__e_n_t_r_y$8, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$8, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$5, v_dist_files$8, v_dist_path_set$8, v_total_bytes$8, v_projection_root$4, v_expected_models$4, v_manifest$8, v_wheel_bytes$8, v_regional_bytes$8, v_anchors$5, v_regional_projection$4, v_regional_version$4, _bind$61, _bind$62, _cont$5, _err_cont$7);
        continue _L;
      }
      case 8: {
        const _State_8 = _state$2;
        const _arg$4 = _State_8._25;
        const _err_cont$8 = _State_8._24;
        const _cont$6 = _State_8._23;
        const v_regional_bytes$9 = _State_8._22;
        const v_wheel_bytes$9 = _State_8._21;
        const v_manifest$9 = _State_8._20;
        const v_expected_models$5 = _State_8._19;
        const v_projection_root$5 = _State_8._18;
        const v_total_bytes$9 = _State_8._17;
        const v_dist_path_set$9 = _State_8._16;
        const v_dist_files$9 = _State_8._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$6 = _State_8._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$9 = _State_8._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$9 = _State_8._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$9 = _State_8._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$9 = _State_8._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$9 = _State_8._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$9 = _State_8._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$9 = _State_8._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$9 = _State_8._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$9 = _State_8._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$9 = _State_8._4;
        const v_dist_root$8 = _State_8._3;
        const v_frontend_root$4 = _State_8._2;
        const bindings$9 = _State_8._1;
        const _cont_param$5 = _State_8._0;
        const _bind$63 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$4, "parse", [_cont_param$5]);
        let v_anchors$6;
        if (_bind$63.$tag === 1) {
          const _ok = _bind$63;
          v_anchors$6 = _ok._0;
        } else {
          return _bind$63;
        }
        const _arg$5 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$9, "readFile");
        const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$9, "path");
        const _p$57 = "region-projections.json";
        const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$48, "join", [v_projection_root$5, _p$57]);
        let _tmp$49;
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _tmp$49 = _ok._0;
        } else {
          return _bind$64;
        }
        const _tmp$50 = _tmp$49;
        const _p$58 = "utf8";
        const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$47, [_tmp$50, _p$58]);
        let _tmp$51;
        if (_bind$65.$tag === 1) {
          const _ok = _bind$65;
          _tmp$51 = _ok._0;
        } else {
          return _bind$65;
        }
        const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$51, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$67 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__7(_cont_param$6, bindings$9, v_frontend_root$4, v_dist_root$8, v__m_a_x__d_i_s_t__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$9, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$9, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$9, v__c_u_t_a_w_a_y__e_n_t_r_y$9, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$9, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$6, v_dist_files$9, v_dist_path_set$9, v_total_bytes$9, v_projection_root$5, v_expected_models$5, v_manifest$9, v_wheel_bytes$9, v_regional_bytes$9, v_anchors$6, _cont$6, _err_cont$8, _arg$5));
            let _tmp$52;
            if (_bind$67.$tag === 1) {
              const _ok = _bind$67;
              _tmp$52 = _ok._0;
            } else {
              const _err$2 = _bind$67;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$53 = _tmp$52;
            if (_tmp$53.$tag === 1) {
              const _Some = _tmp$53;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$52;
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          _tmp$52 = _ok._0;
        } else {
          return _bind$66;
        }
        const _tmp$53 = _tmp$52;
        if (_tmp$53.$tag === 1) {
          const _Some = _tmp$53;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__7(_payload, bindings$9, v_frontend_root$4, v_dist_root$8, v__m_a_x__d_i_s_t__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$9, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$9, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$9, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$9, v__c_u_t_a_w_a_y__e_n_t_r_y$9, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$9, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$6, v_dist_files$9, v_dist_path_set$9, v_total_bytes$9, v_projection_root$5, v_expected_models$5, v_manifest$9, v_wheel_bytes$9, v_regional_bytes$9, v_anchors$6, _cont$6, _err_cont$8, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._23;
        const _cont$7 = _State_9._22;
        const v_wheel_bytes$10 = _State_9._21;
        const v_manifest$10 = _State_9._20;
        const v_expected_models$6 = _State_9._19;
        const v_projection_root$6 = _State_9._18;
        const v_total_bytes$10 = _State_9._17;
        const v_dist_path_set$10 = _State_9._16;
        const v_dist_files$10 = _State_9._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$7 = _State_9._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$10 = _State_9._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$10 = _State_9._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$10 = _State_9._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$10 = _State_9._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$10 = _State_9._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$10 = _State_9._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$10 = _State_9._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$10 = _State_9._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$10 = _State_9._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$10 = _State_9._4;
        const v_dist_root$9 = _State_9._3;
        const v_frontend_root$5 = _State_9._2;
        const bindings$10 = _State_9._1;
        const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest$10, "files");
        const _p$59 = (v_f) => {
          const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$60 = "^landmark-studio\\/(?:town-projections\\/)?region-";
          const _p$61 = "";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$55, [_p$60, _p$61]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "path")]);
        };
        const _bind$67 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$54, "filter", [_p$59]);
        let v_regional_files;
        if (_bind$67.$tag === 1) {
          const _ok = _bind$67;
          v_regional_files = _ok._0;
        } else {
          return _bind$67;
        }
        const _p$60 = (v_total, v_f) => _M0FP36vectie14moontown_2dweb6bridge3add(v_total, _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "bytes"));
        const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_regional_files, "reduce", [_p$60, 0]);
        let v_regional_bytes$10;
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          v_regional_bytes$10 = _ok._0;
        } else {
          return _bind$68;
        }
        const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$10, "assert");
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_regional_bytes$10, 0, ">");
        const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$61, () => {
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(1280) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
          const _p$63 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_regional_bytes$10, _p$62, "<");
          return _p$63;
        });
        const _p$62 = "regional map exceeds its 1.25 MiB release allowance";
        const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$55, "ok", [_tmp$56, _p$62]);
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _ok._0;
        } else {
          return _bind$69;
        }
        const _arg$6 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$10, "readFile");
        const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$10, "path");
        const _p$63 = "region-anchors.json";
        const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$58, "join", [v_projection_root$6, _p$63]);
        let _tmp$59;
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _tmp$59 = _ok._0;
        } else {
          return _bind$70;
        }
        const _tmp$60 = _tmp$59;
        const _p$64 = "utf8";
        const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$57, [_tmp$60, _p$64]);
        let _tmp$61;
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _tmp$61 = _ok._0;
        } else {
          return _bind$71;
        }
        const _bind$72 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$61, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$73 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__8(_cont_param$6, bindings$10, v_frontend_root$5, v_dist_root$9, v__m_a_x__d_i_s_t__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$10, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$10, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$10, v__c_u_t_a_w_a_y__e_n_t_r_y$10, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$10, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$7, v_dist_files$10, v_dist_path_set$10, v_total_bytes$10, v_projection_root$6, v_expected_models$6, v_manifest$10, v_wheel_bytes$10, v_regional_bytes$10, _cont$7, _err_cont$9, _arg$6));
            let _tmp$62;
            if (_bind$73.$tag === 1) {
              const _ok = _bind$73;
              _tmp$62 = _ok._0;
            } else {
              const _err$2 = _bind$73;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$63 = _tmp$62;
            if (_tmp$63.$tag === 1) {
              const _Some = _tmp$63;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$62;
        if (_bind$72.$tag === 1) {
          const _ok = _bind$72;
          _tmp$62 = _ok._0;
        } else {
          return _bind$72;
        }
        const _tmp$63 = _tmp$62;
        if (_tmp$63.$tag === 1) {
          const _Some = _tmp$63;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__8(_payload, bindings$10, v_frontend_root$5, v_dist_root$9, v__m_a_x__d_i_s_t__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$10, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$10, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$10, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$10, v__c_u_t_a_w_a_y__e_n_t_r_y$10, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$10, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$7, v_dist_files$10, v_dist_path_set$10, v_total_bytes$10, v_projection_root$6, v_expected_models$6, v_manifest$10, v_wheel_bytes$10, v_regional_bytes$10, _cont$7, _err_cont$9, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _$42$for_10 = _state$2;
        const _err_cont$10 = _$42$for_10._26;
        const _cont$8 = _$42$for_10._25;
        const _bind$73 = _$42$for_10._24;
        const _bind$74 = _$42$for_10._23;
        const v_wheel_bytes$11 = _$42$for_10._22;
        const v_wheel_names = _$42$for_10._21;
        const v_manifest$11 = _$42$for_10._20;
        const v_expected_models$7 = _$42$for_10._19;
        const v_projection_root$7 = _$42$for_10._18;
        const v_total_bytes$11 = _$42$for_10._17;
        const v_dist_path_set$11 = _$42$for_10._16;
        const v_dist_files$11 = _$42$for_10._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$8 = _$42$for_10._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$11 = _$42$for_10._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$11 = _$42$for_10._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$11 = _$42$for_10._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$11 = _$42$for_10._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$11 = _$42$for_10._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$11 = _$42$for_10._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$11 = _$42$for_10._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$11 = _$42$for_10._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$11 = _$42$for_10._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$11 = _$42$for_10._4;
        const v_dist_root$10 = _$42$for_10._3;
        const v_frontend_root$6 = _$42$for_10._2;
        const bindings$11 = _$42$for_10._1;
        const _$5 = _$42$for_10._0;
        if (_$5 < _bind$74) {
          const item_11953 = _bind$73[_$5];
          const v_prefix = _M0FP36vectie14moontown_2dweb6bridge3get(item_11953, "0");
          const v_limit = _M0FP36vectie14moontown_2dweb6bridge3get(item_11953, "1");
          const v_files = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_bytes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _arg$7 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
          const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$11, "readFile");
          const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$11, "path");
          const _p$65 = "../landmark-studio/";
          const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$65, v_prefix);
          const _p$66 = "art-sources.json";
          const _bind$75 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$65, "resolve", [v_frontend_root$6, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$66, _p$66)]);
          let _tmp$67;
          if (_bind$75.$tag === 1) {
            const _ok = _bind$75;
            _tmp$67 = _ok._0;
          } else {
            return _bind$75;
          }
          const _tmp$68 = _tmp$67;
          const _p$67 = "utf8";
          const _bind$76 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$64, [_tmp$68, _p$67]);
          let _tmp$69;
          if (_bind$76.$tag === 1) {
            const _ok = _bind$76;
            _tmp$69 = _ok._0;
          } else {
            return _bind$76;
          }
          const _bind$77 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$69, (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$78 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__14(_cont_param$6, bindings$11, v_frontend_root$6, v_dist_root$10, v__m_a_x__d_i_s_t__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$11, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$11, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$11, v__c_u_t_a_w_a_y__e_n_t_r_y$11, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$11, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$8, v_dist_files$11, v_dist_path_set$11, v_total_bytes$11, v_projection_root$7, v_expected_models$7, v_manifest$11, v_wheel_names, v_wheel_bytes$11, v_prefix, v_limit, v_files, v_bytes, _$5, _bind$74, _bind$73, _cont$8, _err_cont$10, _arg$7));
              let _tmp$70;
              if (_bind$78.$tag === 1) {
                const _ok = _bind$78;
                _tmp$70 = _ok._0;
              } else {
                const _err$2 = _bind$78;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$71 = _tmp$70;
              if (_tmp$71.$tag === 1) {
                const _Some = _tmp$71;
                const _payload = _Some._0;
                _cont$8(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$10(_err);
          }, _err_cont$10);
          let _tmp$70;
          if (_bind$77.$tag === 1) {
            const _ok = _bind$77;
            _tmp$70 = _ok._0;
          } else {
            return _bind$77;
          }
          const _tmp$71 = _tmp$70;
          if (_tmp$71.$tag === 1) {
            const _Some = _tmp$71;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__14(_payload, bindings$11, v_frontend_root$6, v_dist_root$10, v__m_a_x__d_i_s_t__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$11, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$11, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$11, v__c_u_t_a_w_a_y__e_n_t_r_y$11, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$11, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$8, v_dist_files$11, v_dist_path_set$11, v_total_bytes$11, v_projection_root$7, v_expected_models$7, v_manifest$11, v_wheel_names, v_wheel_bytes$11, v_prefix, v_limit, v_files, v_bytes, _$5, _bind$74, _bind$73, _cont$8, _err_cont$10, _arg$7);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3238State__9(undefined, bindings$11, v_frontend_root$6, v_dist_root$10, v__m_a_x__d_i_s_t__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$11, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$11, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$11, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$11, v__c_u_t_a_w_a_y__e_n_t_r_y$11, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$11, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$8, v_dist_files$11, v_dist_path_set$11, v_total_bytes$11, v_projection_root$7, v_expected_models$7, v_manifest$11, v_wheel_bytes$11, _cont$8, _err_cont$10);
          continue _L;
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._31;
        const _cont$9 = _State_11._30;
        const _bind$75 = _State_11._29;
        const _bind$76 = _State_11._28;
        const _$6 = _State_11._27;
        const v_bytes = _State_11._26;
        const v_files = _State_11._25;
        const v_limit = _State_11._24;
        const v_prefix = _State_11._23;
        const v_wheel_bytes$12 = _State_11._22;
        const v_wheel_names$2 = _State_11._21;
        const v_manifest$12 = _State_11._20;
        const v_expected_models$8 = _State_11._19;
        const v_projection_root$8 = _State_11._18;
        const v_total_bytes$12 = _State_11._17;
        const v_dist_path_set$12 = _State_11._16;
        const v_dist_files$12 = _State_11._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$9 = _State_11._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$12 = _State_11._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$12 = _State_11._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$12 = _State_11._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$12 = _State_11._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$12 = _State_11._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$12 = _State_11._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$12 = _State_11._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$12 = _State_11._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$12 = _State_11._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$12 = _State_11._4;
        const v_dist_root$11 = _State_11._3;
        const v_frontend_root$7 = _State_11._2;
        const bindings$12 = _State_11._1;
        const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest$12, "files");
        const _p$65 = (v_f) => {
          const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "path");
          const _p$66 = "landmark-studio/town-projections/";
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$65, "startsWith", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$66, v_prefix)]), () => {
            const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "path");
            const _p$67 = ".webp";
            return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$66, "endsWith", [_p$67]);
          });
        };
        const _bind$77 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$64, "filter", [_p$65]);
        let _tmp$65;
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          _tmp$65 = _ok._0;
        } else {
          return _bind$77;
        }
        v_files.val = _tmp$65;
        const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$12, "assert");
        const _tmp$67 = v_files.val;
        const _p$66 = (v_f) => {
          const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "path");
          const _p$67 = "/";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$68, "split", [_p$67]), "pop", []);
        };
        const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$67, "map", [_p$66]);
        let _tmp$68;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _tmp$68 = _ok._0;
        } else {
          return _bind$78;
        }
        const _bind$79 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$68, "sort", []);
        let _tmp$69;
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _tmp$69 = _ok._0;
        } else {
          return _bind$79;
        }
        const _tmp$70 = _tmp$69;
        const _p$67 = (v_n) => {
          const _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge3add(v_prefix, v_n);
          const _p$68 = ".webp";
          return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$71, _p$68);
        };
        const _bind$80 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_wheel_names$2, "map", [_p$67]);
        let _tmp$71;
        if (_bind$80.$tag === 1) {
          const _ok = _bind$80;
          _tmp$71 = _ok._0;
        } else {
          return _bind$80;
        }
        const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$71, "sort", []);
        let _tmp$72;
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          _tmp$72 = _ok._0;
        } else {
          return _bind$81;
        }
        const _bind$82 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$66, "deepEqual", [_tmp$70, _tmp$72]);
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          _ok._0;
        } else {
          return _bind$82;
        }
        const _tmp$73 = v_files.val;
        const _p$68 = (v_n, v_f) => _M0FP36vectie14moontown_2dweb6bridge3add(v_n, _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "bytes"));
        const _bind$83 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$73, "reduce", [_p$68, 0]);
        let _tmp$74;
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          _tmp$74 = _ok._0;
        } else {
          return _bind$83;
        }
        v_bytes.val = _tmp$74;
        v_wheel_bytes$12.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_wheel_bytes$12.val, v_bytes.val);
        v_wheel_bytes$12.val;
        const _tmp$75 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$12, "assert");
        const _p$69 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_bytes.val, 0, ">");
        const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$69, () => {
          const _tmp$77 = v_bytes.val;
          const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_limit) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
          const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$70) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
          const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$77, _p$71, "<");
          return _p$72;
        });
        const _p$70 = " optional scenery exceeds its transfer budget";
        const _bind$84 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$75, "ok", [_tmp$76, _M0FP36vectie14moontown_2dweb6bridge3add(v_prefix, _p$70)]);
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          _ok._0;
        } else {
          return _bind$84;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__10(_$6 + 1 | 0, bindings$12, v_frontend_root$7, v_dist_root$11, v__m_a_x__d_i_s_t__b_y_t_e_s$12, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$12, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$12, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$12, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$12, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$12, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$12, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$12, v__c_u_t_a_w_a_y__e_n_t_r_y$12, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$12, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$9, v_dist_files$12, v_dist_path_set$12, v_total_bytes$12, v_projection_root$8, v_expected_models$8, v_manifest$12, v_wheel_names$2, v_wheel_bytes$12, _bind$76, _bind$75, _cont$9, _err_cont$11);
        continue _L;
      }
      case 12: {
        const _$42$for_12 = _state$2;
        const _err_cont$12 = _$42$for_12._33;
        const _cont$10 = _$42$for_12._32;
        const _bind$85 = _$42$for_12._31;
        const _bind$86 = _$42$for_12._30;
        const _bind$87 = _$42$for_12._29;
        const _bind$88 = _$42$for_12._28;
        const _$7 = _$42$for_12._27;
        const v_bytes$2 = _$42$for_12._26;
        const v_files$2 = _$42$for_12._25;
        const v_limit$2 = _$42$for_12._24;
        const v_prefix$2 = _$42$for_12._23;
        const v_wheel_bytes$13 = _$42$for_12._22;
        const v_wheel_names$3 = _$42$for_12._21;
        const v_manifest$13 = _$42$for_12._20;
        const v_expected_models$9 = _$42$for_12._19;
        const v_projection_root$9 = _$42$for_12._18;
        const v_total_bytes$13 = _$42$for_12._17;
        const v_dist_path_set$13 = _$42$for_12._16;
        const v_dist_files$13 = _$42$for_12._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$10 = _$42$for_12._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$13 = _$42$for_12._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$13 = _$42$for_12._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$13 = _$42$for_12._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$13 = _$42$for_12._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$13 = _$42$for_12._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$13 = _$42$for_12._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$13 = _$42$for_12._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$13 = _$42$for_12._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$13 = _$42$for_12._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$13 = _$42$for_12._4;
        const v_dist_root$12 = _$42$for_12._3;
        const v_frontend_root$8 = _$42$for_12._2;
        const bindings$13 = _$42$for_12._1;
        const _$8 = _$42$for_12._0;
        if (_$8 < _bind$86) {
          const item_12147 = _bind$85[_$8];
          const v_file = _M0FP36vectie14moontown_2dweb6bridge3get(item_12147, "0");
          const v_version = _M0FP36vectie14moontown_2dweb6bridge3get(item_12147, "1");
          const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$13, "readFile");
          const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$13, "path");
          const _p$71 = "../../..";
          const _bind$89 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$78, "resolve", [v_frontend_root$8, _p$71, v_file]);
          let _tmp$79;
          if (_bind$89.$tag === 1) {
            const _ok = _bind$89;
            _tmp$79 = _ok._0;
          } else {
            return _bind$89;
          }
          const _bind$90 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$77, [_tmp$79]);
          let _tmp$80;
          if (_bind$90.$tag === 1) {
            const _ok = _bind$90;
            _tmp$80 = _ok._0;
          } else {
            return _bind$90;
          }
          const _bind$91 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$80, (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$92 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__13(_cont_param$6, bindings$13, v_frontend_root$8, v_dist_root$12, v__m_a_x__d_i_s_t__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$13, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$13, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$13, v__c_u_t_a_w_a_y__e_n_t_r_y$13, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$13, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$10, v_dist_files$13, v_dist_path_set$13, v_total_bytes$13, v_projection_root$9, v_expected_models$9, v_manifest$13, v_wheel_names$3, v_wheel_bytes$13, v_prefix$2, v_limit$2, v_files$2, v_bytes$2, v_version, _$7, _bind$88, _bind$87, _$8, _bind$86, _bind$85, _cont$10, _err_cont$12));
              let _tmp$81;
              if (_bind$92.$tag === 1) {
                const _ok = _bind$92;
                _tmp$81 = _ok._0;
              } else {
                const _err$2 = _bind$92;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$82 = _tmp$81;
              if (_tmp$82.$tag === 1) {
                const _Some = _tmp$82;
                const _payload = _Some._0;
                _cont$10(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$12(_err);
          }, _err_cont$12);
          let _tmp$81;
          if (_bind$91.$tag === 1) {
            const _ok = _bind$91;
            _tmp$81 = _ok._0;
          } else {
            return _bind$91;
          }
          const _tmp$82 = _tmp$81;
          if (_tmp$82.$tag === 1) {
            const _Some = _tmp$82;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__13(_payload, bindings$13, v_frontend_root$8, v_dist_root$12, v__m_a_x__d_i_s_t__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$13, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$13, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$13, v__c_u_t_a_w_a_y__e_n_t_r_y$13, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$13, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$10, v_dist_files$13, v_dist_path_set$13, v_total_bytes$13, v_projection_root$9, v_expected_models$9, v_manifest$13, v_wheel_names$3, v_wheel_bytes$13, v_prefix$2, v_limit$2, v_files$2, v_bytes$2, v_version, _$7, _bind$88, _bind$87, _$8, _bind$86, _bind$85, _cont$10, _err_cont$12);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__11(undefined, bindings$13, v_frontend_root$8, v_dist_root$12, v__m_a_x__d_i_s_t__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$13, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$13, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$13, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$13, v__c_u_t_a_w_a_y__e_n_t_r_y$13, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$13, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$10, v_dist_files$13, v_dist_path_set$13, v_total_bytes$13, v_projection_root$9, v_expected_models$9, v_manifest$13, v_wheel_names$3, v_wheel_bytes$13, v_prefix$2, v_limit$2, v_files$2, v_bytes$2, _$7, _bind$88, _bind$87, _cont$10, _err_cont$12);
          continue _L;
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._35;
        const _cont$11 = _State_13._34;
        const _bind$89 = _State_13._33;
        const _bind$90 = _State_13._32;
        const _$9 = _State_13._31;
        const _bind$91 = _State_13._30;
        const _bind$92 = _State_13._29;
        const _$10 = _State_13._28;
        const v_version = _State_13._27;
        const v_bytes$3 = _State_13._26;
        const v_files$3 = _State_13._25;
        const v_limit$3 = _State_13._24;
        const v_prefix$3 = _State_13._23;
        const v_wheel_bytes$14 = _State_13._22;
        const v_wheel_names$4 = _State_13._21;
        const v_manifest$14 = _State_13._20;
        const v_expected_models$10 = _State_13._19;
        const v_projection_root$10 = _State_13._18;
        const v_total_bytes$14 = _State_13._17;
        const v_dist_path_set$14 = _State_13._16;
        const v_dist_files$14 = _State_13._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$11 = _State_13._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$14 = _State_13._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$14 = _State_13._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$14 = _State_13._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$14 = _State_13._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$14 = _State_13._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$14 = _State_13._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$14 = _State_13._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$14 = _State_13._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$14 = _State_13._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$14 = _State_13._4;
        const v_dist_root$13 = _State_13._3;
        const v_frontend_root$9 = _State_13._2;
        const bindings$14 = _State_13._1;
        const _cont_param$6 = _State_13._0;
        const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$14, "assert");
        const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$14, "createHash");
        const _p$71 = "sha256";
        const _bind$93 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$78, [_p$71]);
        let _tmp$79;
        if (_bind$93.$tag === 1) {
          const _ok = _bind$93;
          _tmp$79 = _ok._0;
        } else {
          return _bind$93;
        }
        const _bind$94 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$79, "update", [_cont_param$6]);
        let _tmp$80;
        if (_bind$94.$tag === 1) {
          const _ok = _bind$94;
          _tmp$80 = _ok._0;
        } else {
          return _bind$94;
        }
        const _tmp$81 = _tmp$80;
        const _p$72 = "hex";
        const _bind$95 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$81, "digest", [_p$72]);
        let _tmp$82;
        if (_bind$95.$tag === 1) {
          const _ok = _bind$95;
          _tmp$82 = _ok._0;
        } else {
          return _bind$95;
        }
        const _tmp$83 = _tmp$82;
        const _p$73 = "Map inputs changed: rebake the affected camera atlas";
        const _bind$96 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$77, "equal", [_tmp$83, v_version, _p$73]);
        if (_bind$96.$tag === 1) {
          const _ok = _bind$96;
          _ok._0;
        } else {
          return _bind$96;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__12(_$9 + 1 | 0, bindings$14, v_frontend_root$9, v_dist_root$13, v__m_a_x__d_i_s_t__b_y_t_e_s$14, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$14, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$14, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$14, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$14, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$14, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$14, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$14, v__c_u_t_a_w_a_y__e_n_t_r_y$14, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$14, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$11, v_dist_files$14, v_dist_path_set$14, v_total_bytes$14, v_projection_root$10, v_expected_models$10, v_manifest$14, v_wheel_names$4, v_wheel_bytes$14, v_prefix$3, v_limit$3, v_files$3, v_bytes$3, _$10, _bind$92, _bind$91, _bind$90, _bind$89, _cont$11, _err_cont$13);
        continue _L;
      }
      case 14: {
        const _State_14 = _state$2;
        const _arg$7 = _State_14._32;
        const _err_cont$14 = _State_14._31;
        const _cont$12 = _State_14._30;
        const _bind$97 = _State_14._29;
        const _bind$98 = _State_14._28;
        const _$11 = _State_14._27;
        const v_bytes$4 = _State_14._26;
        const v_files$4 = _State_14._25;
        const v_limit$4 = _State_14._24;
        const v_prefix$4 = _State_14._23;
        const v_wheel_bytes$15 = _State_14._22;
        const v_wheel_names$5 = _State_14._21;
        const v_manifest$15 = _State_14._20;
        const v_expected_models$11 = _State_14._19;
        const v_projection_root$11 = _State_14._18;
        const v_total_bytes$15 = _State_14._17;
        const v_dist_path_set$15 = _State_14._16;
        const v_dist_files$15 = _State_14._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$12 = _State_14._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$15 = _State_14._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$15 = _State_14._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$15 = _State_14._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$15 = _State_14._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$15 = _State_14._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$15 = _State_14._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$15 = _State_14._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$15 = _State_14._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$15 = _State_14._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$15 = _State_14._4;
        const v_dist_root$14 = _State_14._3;
        const v_frontend_root$10 = _State_14._2;
        const bindings$15 = _State_14._1;
        const _cont_param$7 = _State_14._0;
        const _bind$99 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$7, "parse", [_cont_param$7]);
        let v_inputs;
        if (_bind$99.$tag === 1) {
          const _ok = _bind$99;
          v_inputs = _ok._0;
        } else {
          return _bind$99;
        }
        const _bind$100 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_inputs]);
        let _tmp$84;
        if (_bind$100.$tag === 1) {
          const _ok = _bind$100;
          _tmp$84 = _ok._0;
        } else {
          return _bind$100;
        }
        const _bind$101 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$84);
        const _bind$102 = _bind$101.len;
        const _bind$103 = _bind$101.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__12(0, bindings$15, v_frontend_root$10, v_dist_root$14, v__m_a_x__d_i_s_t__b_y_t_e_s$15, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$15, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$15, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$15, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$15, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$15, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$15, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$15, v__c_u_t_a_w_a_y__e_n_t_r_y$15, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$15, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$12, v_dist_files$15, v_dist_path_set$15, v_total_bytes$15, v_projection_root$11, v_expected_models$11, v_manifest$15, v_wheel_names$5, v_wheel_bytes$15, v_prefix$4, v_limit$4, v_files$4, v_bytes$4, _$11, _bind$98, _bind$97, _bind$102, _bind$103, _cont$12, _err_cont$14);
        continue _L;
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$15 = _State_15._22;
        const _cont$13 = _State_15._21;
        const v_manifest$16 = _State_15._20;
        const v_expected_models$12 = _State_15._19;
        const v_projection_root$12 = _State_15._18;
        const v_total_bytes$16 = _State_15._17;
        const v_dist_path_set$16 = _State_15._16;
        const v_dist_files$16 = _State_15._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$13 = _State_15._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$16 = _State_15._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$16 = _State_15._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$16 = _State_15._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$16 = _State_15._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$16 = _State_15._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$16 = _State_15._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$16 = _State_15._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$16 = _State_15._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$16 = _State_15._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$16 = _State_15._4;
        const v_dist_root$15 = _State_15._3;
        const v_frontend_root$11 = _State_15._2;
        const bindings$16 = _State_15._1;
        const _p$74 = "overview";
        const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74]);
        const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 16 }], 1));
        const _p$75 = (_v__, v_i) => {
          const _p$76 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(4));
          const _p$77 = "-";
          const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$76, _p$77);
          const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
          return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$89, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$90, "floor", [_p$78]));
        };
        const _bind$104 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$87, "from", [_tmp$88, _p$75]);
        let _tmp$89;
        if (_bind$104.$tag === 1) {
          const _ok = _bind$104;
          _tmp$89 = _ok._0;
        } else {
          return _bind$104;
        }
        const v_wheel_names$6 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$85, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$86, "from", [_tmp$89])]));
        const v_wheel_bytes$16 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        const _p$76 = "wheel-";
        const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$76, 2]);
        const _p$77 = "frontier-wheel-";
        const _bind$105 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$90, _M0FP36vectie14moontown_2dweb6bridge4list([_p$77, 5])]));
        const _bind$106 = _bind$105.len;
        const _bind$107 = _bind$105.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__10(0, bindings$16, v_frontend_root$11, v_dist_root$15, v__m_a_x__d_i_s_t__b_y_t_e_s$16, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$16, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$16, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$16, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$16, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$16, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$16, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$16, v__c_u_t_a_w_a_y__e_n_t_r_y$16, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$16, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$13, v_dist_files$16, v_dist_path_set$16, v_total_bytes$16, v_projection_root$12, v_expected_models$12, v_manifest$16, v_wheel_names$6, v_wheel_bytes$16, _bind$106, _bind$107, _cont$13, _err_cont$15);
        continue _L;
      }
      case 16: {
        const _$42$for_16 = _state$2;
        const _err_cont$16 = _$42$for_16._24;
        const _cont$14 = _$42$for_16._23;
        const _bind$108 = _$42$for_16._22;
        const _bind$109 = _$42$for_16._21;
        const v_manifest$17 = _$42$for_16._20;
        const v_expected_models$13 = _$42$for_16._19;
        const v_projection_root$13 = _$42$for_16._18;
        const v_total_bytes$17 = _$42$for_16._17;
        const v_dist_path_set$17 = _$42$for_16._16;
        const v_dist_files$17 = _$42$for_16._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$14 = _$42$for_16._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$17 = _$42$for_16._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$17 = _$42$for_16._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$17 = _$42$for_16._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$17 = _$42$for_16._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$17 = _$42$for_16._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$17 = _$42$for_16._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$17 = _$42$for_16._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$17 = _$42$for_16._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$17 = _$42$for_16._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$17 = _$42$for_16._4;
        const v_dist_root$16 = _$42$for_16._3;
        const v_frontend_root$12 = _$42$for_16._2;
        const bindings$17 = _$42$for_16._1;
        const _$12 = _$42$for_16._0;
        if (_$12 < _bind$109) {
          const item_11338 = _bind$108[_$12];
          const _bind$110 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$17, "path"), "join", [v_dist_root$16, _M0FP36vectie14moontown_2dweb6bridge3get(item_11338, "path")]);
          let v_file_path;
          if (_bind$110.$tag === 1) {
            const _ok = _bind$110;
            v_file_path = _ok._0;
          } else {
            return _bind$110;
          }
          const _bind$111 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$17, "readFile"), [v_file_path]);
          let _tmp$91;
          if (_bind$111.$tag === 1) {
            const _ok = _bind$111;
            _tmp$91 = _ok._0;
          } else {
            return _bind$111;
          }
          const _bind$112 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$91, (_cont_param$8) => {
            let _err;
            _L$2: {
              const _bind$113 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__18(_cont_param$8, bindings$17, v_frontend_root$12, v_dist_root$16, v__m_a_x__d_i_s_t__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$17, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$17, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$17, v__c_u_t_a_w_a_y__e_n_t_r_y$17, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$17, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$14, v_dist_files$17, v_dist_path_set$17, v_total_bytes$17, v_projection_root$13, v_expected_models$13, v_manifest$17, item_11338, v_file_path, _$12, _bind$109, _bind$108, _cont$14, _err_cont$16));
              let _tmp$92;
              if (_bind$113.$tag === 1) {
                const _ok = _bind$113;
                _tmp$92 = _ok._0;
              } else {
                const _err$2 = _bind$113;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$93 = _tmp$92;
              if (_tmp$93.$tag === 1) {
                const _Some = _tmp$93;
                const _payload = _Some._0;
                _cont$14(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$16(_err);
          }, _err_cont$16);
          let _tmp$92;
          if (_bind$112.$tag === 1) {
            const _ok = _bind$112;
            _tmp$92 = _ok._0;
          } else {
            return _bind$112;
          }
          const _tmp$93 = _tmp$92;
          if (_tmp$93.$tag === 1) {
            const _Some = _tmp$93;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__18(_payload, bindings$17, v_frontend_root$12, v_dist_root$16, v__m_a_x__d_i_s_t__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$17, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$17, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$17, v__c_u_t_a_w_a_y__e_n_t_r_y$17, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$17, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$14, v_dist_files$17, v_dist_path_set$17, v_total_bytes$17, v_projection_root$13, v_expected_models$13, v_manifest$17, item_11338, v_file_path, _$12, _bind$109, _bind$108, _cont$14, _err_cont$16);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__15(undefined, bindings$17, v_frontend_root$12, v_dist_root$16, v__m_a_x__d_i_s_t__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$17, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$17, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$17, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$17, v__c_u_t_a_w_a_y__e_n_t_r_y$17, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$17, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$14, v_dist_files$17, v_dist_path_set$17, v_total_bytes$17, v_projection_root$13, v_expected_models$13, v_manifest$17, _cont$14, _err_cont$16);
          continue _L;
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _arg$8 = _State_17._28;
        const _err_cont$17 = _State_17._27;
        const _cont$15 = _State_17._26;
        const _bind$110 = _State_17._25;
        const _bind$111 = _State_17._24;
        const _$13 = _State_17._23;
        const v_content = _State_17._22;
        const v_file = _State_17._21;
        const v_manifest$18 = _State_17._20;
        const v_expected_models$14 = _State_17._19;
        const v_projection_root$14 = _State_17._18;
        const v_total_bytes$18 = _State_17._17;
        const v_dist_path_set$18 = _State_17._16;
        const v_dist_files$18 = _State_17._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$15 = _State_17._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$18 = _State_17._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$18 = _State_17._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$18 = _State_17._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$18 = _State_17._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$18 = _State_17._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$18 = _State_17._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$18 = _State_17._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$18 = _State_17._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$18 = _State_17._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$18 = _State_17._4;
        const v_dist_root$17 = _State_17._3;
        const v_frontend_root$13 = _State_17._2;
        const bindings$18 = _State_17._1;
        const _cont_param$8 = _State_17._0;
        const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$8, "size");
        const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "bytes");
        const _p$78 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "path"))} size drift`;
        const _bind$112 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$8, "equal", [_tmp$91, _tmp$92, _p$78]);
        if (_bind$112.$tag === 1) {
          const _ok = _bind$112;
          _ok._0;
        } else {
          return _bind$112;
        }
        const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$18, "assert");
        const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$18, "createHash");
        const _p$79 = "sha256";
        const _bind$113 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$94, [_p$79]);
        let _tmp$95;
        if (_bind$113.$tag === 1) {
          const _ok = _bind$113;
          _tmp$95 = _ok._0;
        } else {
          return _bind$113;
        }
        const _bind$114 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$95, "update", [v_content]);
        let _tmp$96;
        if (_bind$114.$tag === 1) {
          const _ok = _bind$114;
          _tmp$96 = _ok._0;
        } else {
          return _bind$114;
        }
        const _tmp$97 = _tmp$96;
        const _p$80 = "hex";
        const _bind$115 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$97, "digest", [_p$80]);
        let _tmp$98;
        if (_bind$115.$tag === 1) {
          const _ok = _bind$115;
          _tmp$98 = _ok._0;
        } else {
          return _bind$115;
        }
        const _tmp$99 = _tmp$98;
        const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "sha256");
        const _p$81 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "path"))} digest drift`;
        const _bind$116 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$93, "equal", [_tmp$99, _tmp$100, _p$81]);
        if (_bind$116.$tag === 1) {
          const _ok = _bind$116;
          _ok._0;
        } else {
          return _bind$116;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__16(_$13 + 1 | 0, bindings$18, v_frontend_root$13, v_dist_root$17, v__m_a_x__d_i_s_t__b_y_t_e_s$18, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$18, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$18, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$18, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$18, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$18, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$18, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$18, v__c_u_t_a_w_a_y__e_n_t_r_y$18, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$18, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$15, v_dist_files$18, v_dist_path_set$18, v_total_bytes$18, v_projection_root$14, v_expected_models$14, v_manifest$18, _bind$111, _bind$110, _cont$15, _err_cont$17);
        continue _L;
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$18 = _State_18._27;
        const _cont$16 = _State_18._26;
        const _bind$117 = _State_18._25;
        const _bind$118 = _State_18._24;
        const _$14 = _State_18._23;
        const v_file_path = _State_18._22;
        const v_file$2 = _State_18._21;
        const v_manifest$19 = _State_18._20;
        const v_expected_models$15 = _State_18._19;
        const v_projection_root$15 = _State_18._18;
        const v_total_bytes$19 = _State_18._17;
        const v_dist_path_set$19 = _State_18._16;
        const v_dist_files$19 = _State_18._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$16 = _State_18._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$19 = _State_18._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$19 = _State_18._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$19 = _State_18._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$19 = _State_18._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$19 = _State_18._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$19 = _State_18._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$19 = _State_18._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$19 = _State_18._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$19 = _State_18._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$19 = _State_18._4;
        const v_dist_root$18 = _State_18._3;
        const v_frontend_root$14 = _State_18._2;
        const bindings$19 = _State_18._1;
        const _cont_param$9 = _State_18._0;
        const _arg$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$19, "assert");
        const _bind$119 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$19, "stat"), [v_file_path]);
        let _tmp$101;
        if (_bind$119.$tag === 1) {
          const _ok = _bind$119;
          _tmp$101 = _ok._0;
        } else {
          return _bind$119;
        }
        const _bind$120 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$101, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$121 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__17(_cont_param$10, bindings$19, v_frontend_root$14, v_dist_root$18, v__m_a_x__d_i_s_t__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$19, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$19, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$19, v__c_u_t_a_w_a_y__e_n_t_r_y$19, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$19, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$16, v_dist_files$19, v_dist_path_set$19, v_total_bytes$19, v_projection_root$15, v_expected_models$15, v_manifest$19, v_file$2, _cont_param$9, _$14, _bind$118, _bind$117, _cont$16, _err_cont$18, _arg$9));
            let _tmp$102;
            if (_bind$121.$tag === 1) {
              const _ok = _bind$121;
              _tmp$102 = _ok._0;
            } else {
              const _err$2 = _bind$121;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$103 = _tmp$102;
            if (_tmp$103.$tag === 1) {
              const _Some = _tmp$103;
              const _payload = _Some._0;
              _cont$16(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$18(_err);
        }, _err_cont$18);
        let _tmp$102;
        if (_bind$120.$tag === 1) {
          const _ok = _bind$120;
          _tmp$102 = _ok._0;
        } else {
          return _bind$120;
        }
        const _tmp$103 = _tmp$102;
        if (_tmp$103.$tag === 1) {
          const _Some = _tmp$103;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__17(_payload, bindings$19, v_frontend_root$14, v_dist_root$18, v__m_a_x__d_i_s_t__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$19, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$19, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$19, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$19, v__c_u_t_a_w_a_y__e_n_t_r_y$19, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$19, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$16, v_dist_files$19, v_dist_path_set$19, v_total_bytes$19, v_projection_root$15, v_expected_models$15, v_manifest$19, v_file$2, _cont_param$9, _$14, _bind$118, _bind$117, _cont$16, _err_cont$18, _arg$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _arg$10 = _State_19._22;
        const _err_cont$19 = _State_19._21;
        const _cont$17 = _State_19._20;
        const v_expected_models$16 = _State_19._19;
        const v_projection_root$16 = _State_19._18;
        const v_total_bytes$20 = _State_19._17;
        const v_dist_path_set$20 = _State_19._16;
        const v_dist_files$20 = _State_19._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$17 = _State_19._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$20 = _State_19._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$20 = _State_19._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$20 = _State_19._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$20 = _State_19._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$20 = _State_19._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$20 = _State_19._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$20 = _State_19._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$20 = _State_19._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$20 = _State_19._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$20 = _State_19._4;
        const v_dist_root$19 = _State_19._3;
        const v_frontend_root$15 = _State_19._2;
        const bindings$20 = _State_19._1;
        const _cont_param$10 = _State_19._0;
        const _bind$121 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$10, "parse", [_cont_param$10]);
        let v_manifest$20;
        if (_bind$121.$tag === 1) {
          const _ok = _bind$121;
          v_manifest$20 = _ok._0;
        } else {
          return _bind$121;
        }
        const _tmp$104 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$20, "assert");
        const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest$20, "schema");
        const _p$82 = "moontown.static-product.v1";
        const _bind$122 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$104, "equal", [_tmp$105, _p$82]);
        if (_bind$122.$tag === 1) {
          const _ok = _bind$122;
          _ok._0;
        } else {
          return _bind$122;
        }
        const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$20, "assert");
        const _bind$123 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_manifest$20, "files")]);
        let _tmp$107;
        if (_bind$123.$tag === 1) {
          const _ok = _bind$123;
          _tmp$107 = _ok._0;
        } else {
          return _bind$123;
        }
        const _tmp$108 = _tmp$107;
        const _p$83 = "asset manifest must list files";
        const _bind$124 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$106, "ok", [_tmp$108, _p$83]);
        if (_bind$124.$tag === 1) {
          const _ok = _bind$124;
          _ok._0;
        } else {
          return _bind$124;
        }
        const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge3get(v_manifest$20, "files");
        const _p$84 = (v_file$3) => _M0FP36vectie14moontown_2dweb6bridge3get(v_file$3, "path");
        const _bind$125 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$109, "map", [_p$84]);
        let v_manifested_paths;
        if (_bind$125.$tag === 1) {
          const _ok = _bind$125;
          v_manifested_paths = _ok._0;
        } else {
          return _bind$125;
        }
        const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$20, "assert");
        const _bind$126 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_manifested_paths])])), "sort", []);
        let _tmp$111;
        if (_bind$126.$tag === 1) {
          const _ok = _bind$126;
          _tmp$111 = _ok._0;
        } else {
          return _bind$126;
        }
        const _tmp$112 = _tmp$111;
        const _p$85 = "asset manifest paths must be deterministic";
        const _bind$127 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$110, "deepEqual", [v_manifested_paths, _tmp$112, _p$85]);
        if (_bind$127.$tag === 1) {
          const _ok = _bind$127;
          _ok._0;
        } else {
          return _bind$127;
        }
        const _tmp$113 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$20, "assert");
        const _bind$128 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [v_manifested_paths]);
        let _tmp$114;
        if (_bind$128.$tag === 1) {
          const _ok = _bind$128;
          _tmp$114 = _ok._0;
        } else {
          return _bind$128;
        }
        const _tmp$115 = _tmp$114;
        const _tmp$116 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
        const _p$86 = (v_file$3) => {
          const _p$87 = "asset-manifest.json";
          const _p$88 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_file$3, _p$87);
          return _p$88;
        };
        const _bind$129 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_files$20, "filter", [_p$86]);
        let _tmp$117;
        if (_bind$129.$tag === 1) {
          const _ok = _bind$129;
          _tmp$117 = _ok._0;
        } else {
          return _bind$129;
        }
        const _bind$130 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$116, [_tmp$117]);
        let _tmp$118;
        if (_bind$130.$tag === 1) {
          const _ok = _bind$130;
          _tmp$118 = _ok._0;
        } else {
          return _bind$130;
        }
        const _tmp$119 = _tmp$118;
        const _p$87 = "asset manifest must describe the complete static product";
        const _bind$131 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$113, "deepEqual", [_tmp$115, _tmp$119, _p$87]);
        if (_bind$131.$tag === 1) {
          const _ok = _bind$131;
          _ok._0;
        } else {
          return _bind$131;
        }
        const _bind$132 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_manifest$20, "files"));
        const _bind$133 = _bind$132.len;
        const _bind$134 = _bind$132.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__16(0, bindings$20, v_frontend_root$15, v_dist_root$19, v__m_a_x__d_i_s_t__b_y_t_e_s$20, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$20, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$20, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$20, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$20, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$20, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$20, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$20, v__c_u_t_a_w_a_y__e_n_t_r_y$20, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$20, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$17, v_dist_files$20, v_dist_path_set$20, v_total_bytes$20, v_projection_root$16, v_expected_models$16, v_manifest$20, _bind$133, _bind$134, _cont$17, _err_cont$19);
        continue _L;
      }
      case 20: {
        const _State_20 = _state$2;
        const _arg$11 = _State_20._23;
        const _err_cont$20 = _State_20._22;
        const _cont$18 = _State_20._21;
        const v_tour = _State_20._20;
        const v_expected_models$17 = _State_20._19;
        const v_projection_root$17 = _State_20._18;
        const v_total_bytes$21 = _State_20._17;
        const v_dist_path_set$21 = _State_20._16;
        const v_dist_files$21 = _State_20._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$18 = _State_20._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$21 = _State_20._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$21 = _State_20._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$21 = _State_20._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$21 = _State_20._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$21 = _State_20._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$21 = _State_20._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$21 = _State_20._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$21 = _State_20._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$21 = _State_20._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$21 = _State_20._4;
        const v_dist_root$20 = _State_20._3;
        const v_frontend_root$16 = _State_20._2;
        const bindings$21 = _State_20._1;
        const _cont_param$11 = _State_20._0;
        const _p$88 = "WLXK page does not match the pinned shell and MoonBit runtime";
        const _bind$135 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$11, "deepEqual", [v_tour, _cont_param$11, _p$88]);
        if (_bind$135.$tag === 1) {
          const _ok = _bind$135;
          _ok._0;
        } else {
          return _bind$135;
        }
        const _tmp$120 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$21, "assert");
        const _p$89 = "landmark-studio/vendor/moonrend-v1.js";
        const _bind$136 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$21, "has", [_p$89]);
        let _tmp$121;
        if (_bind$136.$tag === 1) {
          const _ok = _bind$136;
          _tmp$121 = _ok._0;
        } else {
          return _bind$136;
        }
        const _bind$137 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$120, "ok", [_tmp$121]);
        if (_bind$137.$tag === 1) {
          const _ok = _bind$137;
          _ok._0;
        } else {
          return _bind$137;
        }
        const _tmp$122 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$21, "assert");
        const _p$90 = "utf8";
        const _bind$138 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_tour, "toString", [_p$90]);
        let _tmp$123;
        if (_bind$138.$tag === 1) {
          const _ok = _bind$138;
          _tmp$123 = _ok._0;
        } else {
          return _bind$138;
        }
        const _tmp$124 = _tmp$123;
        const _tmp$125 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$91 = "three@|three\\/addons|cdn\\.jsdelivr\\.net";
        const _p$92 = "";
        const _bind$139 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$122, "doesNotMatch", [_tmp$124, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$125, [_p$91, _p$92])]);
        if (_bind$139.$tag === 1) {
          const _ok = _bind$139;
          _ok._0;
        } else {
          return _bind$139;
        }
        const _tmp$126 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$21, "path");
        const _p$93 = "asset-manifest.json";
        const _bind$140 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$126, "join", [v_dist_root$20, _p$93]);
        let v_manifest_path;
        if (_bind$140.$tag === 1) {
          const _ok = _bind$140;
          v_manifest_path = _ok._0;
        } else {
          return _bind$140;
        }
        const _arg$12 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _tmp$127 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$21, "readFile");
        const _p$94 = "utf8";
        const _bind$141 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$127, [v_manifest_path, _p$94]);
        let _tmp$128;
        if (_bind$141.$tag === 1) {
          const _ok = _bind$141;
          _tmp$128 = _ok._0;
        } else {
          return _bind$141;
        }
        const _bind$142 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$128, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$143 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__19(_cont_param$12, bindings$21, v_frontend_root$16, v_dist_root$20, v__m_a_x__d_i_s_t__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$21, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$21, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$21, v__c_u_t_a_w_a_y__e_n_t_r_y$21, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$21, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$18, v_dist_files$21, v_dist_path_set$21, v_total_bytes$21, v_projection_root$17, v_expected_models$17, _cont$18, _err_cont$20, _arg$12));
            let _tmp$129;
            if (_bind$143.$tag === 1) {
              const _ok = _bind$143;
              _tmp$129 = _ok._0;
            } else {
              const _err$2 = _bind$143;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$130 = _tmp$129;
            if (_tmp$130.$tag === 1) {
              const _Some = _tmp$130;
              const _payload = _Some._0;
              _cont$18(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$20(_err);
        }, _err_cont$20);
        let _tmp$129;
        if (_bind$142.$tag === 1) {
          const _ok = _bind$142;
          _tmp$129 = _ok._0;
        } else {
          return _bind$142;
        }
        const _tmp$130 = _tmp$129;
        if (_tmp$130.$tag === 1) {
          const _Some = _tmp$130;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__19(_payload, bindings$21, v_frontend_root$16, v_dist_root$20, v__m_a_x__d_i_s_t__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$21, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$21, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$21, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$21, v__c_u_t_a_w_a_y__e_n_t_r_y$21, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$21, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$18, v_dist_files$21, v_dist_path_set$21, v_total_bytes$21, v_projection_root$17, v_expected_models$17, _cont$18, _err_cont$20, _arg$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 21: {
        const _State_21 = _state$2;
        const _err_cont$21 = _State_21._21;
        const _cont$19 = _State_21._20;
        const v_expected_models$18 = _State_21._19;
        const v_projection_root$18 = _State_21._18;
        const v_total_bytes$22 = _State_21._17;
        const v_dist_path_set$22 = _State_21._16;
        const v_dist_files$22 = _State_21._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$19 = _State_21._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$22 = _State_21._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$22 = _State_21._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$22 = _State_21._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$22 = _State_21._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$22 = _State_21._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$22 = _State_21._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$22 = _State_21._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$22 = _State_21._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$22 = _State_21._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$22 = _State_21._4;
        const v_dist_root$21 = _State_21._3;
        const v_frontend_root$17 = _State_21._2;
        const bindings$22 = _State_21._1;
        const _cont_param$12 = _State_21._0;
        const _arg$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$22, "assert");
        const _bind$143 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$22, "reviewedTour"), []);
        let _tmp$131;
        if (_bind$143.$tag === 1) {
          const _ok = _bind$143;
          _tmp$131 = _ok._0;
        } else {
          return _bind$143;
        }
        const _bind$144 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$131, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$145 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__20(_cont_param$13, bindings$22, v_frontend_root$17, v_dist_root$21, v__m_a_x__d_i_s_t__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$22, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$22, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$22, v__c_u_t_a_w_a_y__e_n_t_r_y$22, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$22, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$19, v_dist_files$22, v_dist_path_set$22, v_total_bytes$22, v_projection_root$18, v_expected_models$18, _cont_param$12, _cont$19, _err_cont$21, _arg$13));
            let _tmp$132;
            if (_bind$145.$tag === 1) {
              const _ok = _bind$145;
              _tmp$132 = _ok._0;
            } else {
              const _err$2 = _bind$145;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$133 = _tmp$132;
            if (_tmp$133.$tag === 1) {
              const _Some = _tmp$133;
              const _payload = _Some._0;
              _cont$19(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$21(_err);
        }, _err_cont$21);
        let _tmp$132;
        if (_bind$144.$tag === 1) {
          const _ok = _bind$144;
          _tmp$132 = _ok._0;
        } else {
          return _bind$144;
        }
        const _tmp$133 = _tmp$132;
        if (_tmp$133.$tag === 1) {
          const _Some = _tmp$133;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__20(_payload, bindings$22, v_frontend_root$17, v_dist_root$21, v__m_a_x__d_i_s_t__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$22, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$22, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$22, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$22, v__c_u_t_a_w_a_y__e_n_t_r_y$22, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$22, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$19, v_dist_files$22, v_dist_path_set$22, v_total_bytes$22, v_projection_root$18, v_expected_models$18, _cont_param$12, _cont$19, _err_cont$21, _arg$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 22: {
        const _State_22 = _state$2;
        const _arg$14 = _State_22._24;
        const _err_cont$22 = _State_22._23;
        const _cont$20 = _State_22._22;
        const v_dike = _State_22._21;
        const v_road_audit = _State_22._20;
        const v_expected_models$19 = _State_22._19;
        const v_projection_root$19 = _State_22._18;
        const v_total_bytes$23 = _State_22._17;
        const v_dist_path_set$23 = _State_22._16;
        const v_dist_files$23 = _State_22._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$20 = _State_22._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$23 = _State_22._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$23 = _State_22._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$23 = _State_22._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$23 = _State_22._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$23 = _State_22._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$23 = _State_22._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$23 = _State_22._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$23 = _State_22._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$23 = _State_22._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$23 = _State_22._4;
        const v_dist_root$22 = _State_22._3;
        const v_frontend_root$18 = _State_22._2;
        const bindings$23 = _State_22._1;
        const _cont_param$13 = _State_22._0;
        const _bind$145 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$14, "parse", [_cont_param$13]);
        let v_shore_review;
        if (_bind$145.$tag === 1) {
          const _ok = _bind$145;
          v_shore_review = _ok._0;
        } else {
          return _bind$145;
        }
        const _tmp$134 = _M0FP36vectie14moontown_2dweb6bridge3get(v_shore_review, "contacts");
        const _p$95 = (v_sum, arg_1) => {
          const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "0");
          const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "1");
          const v_u = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "2");
          const v_v = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "3");
          const _tmp$135 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(v_u) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
          const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(v_v) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
          return _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$135, "hypot", [_p$96, _p$97]));
        };
        const _bind$146 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$134, "reduce", [_p$95, 0]);
        let v_shown_wet;
        if (_bind$146.$tag === 1) {
          const _ok = _bind$146;
          v_shown_wet = _ok._0;
        } else {
          return _bind$146;
        }
        const _tmp$135 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$23, "assert");
        const _tmp$136 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(v_shown_wet) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_road_audit, "surfaceEnvelopeAfter"));
        const _bind$147 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$136, "abs", [_p$96]);
        let _tmp$137;
        if (_bind$147.$tag === 1) {
          const _ok = _bind$147;
          _tmp$137 = _ok._0;
        } else {
          return _bind$147;
        }
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$137, 0.02, "<");
        const _bind$148 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$135, "ok", [_p$97]);
        if (_bind$148.$tag === 1) {
          const _ok = _bind$148;
          _ok._0;
        } else {
          return _bind$148;
        }
        const _bind$149 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$23, "assert"), "ok", [_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_shore_review, "focus"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_dike, "id"))), () => {
          const _p$98 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_shore_review, "crossings"), "length"), 0, ">");
          return _p$98;
        })]);
        if (_bind$149.$tag === 1) {
          const _ok = _bind$149;
          _ok._0;
        } else {
          return _bind$149;
        }
        const _tmp$138 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$23, "readFile");
        const _tmp$139 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$23, "path");
        const _p$98 = "landmark-studio/wlxk.html";
        const _bind$150 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$139, "join", [v_dist_root$22, _p$98]);
        let _tmp$140;
        if (_bind$150.$tag === 1) {
          const _ok = _bind$150;
          _tmp$140 = _ok._0;
        } else {
          return _bind$150;
        }
        const _bind$151 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$138, [_tmp$140]);
        let _tmp$141;
        if (_bind$151.$tag === 1) {
          const _ok = _bind$151;
          _tmp$141 = _ok._0;
        } else {
          return _bind$151;
        }
        const _bind$152 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$141, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$153 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__21(_cont_param$14, bindings$23, v_frontend_root$18, v_dist_root$22, v__m_a_x__d_i_s_t__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$23, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$23, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$23, v__c_u_t_a_w_a_y__e_n_t_r_y$23, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$23, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$20, v_dist_files$23, v_dist_path_set$23, v_total_bytes$23, v_projection_root$19, v_expected_models$19, _cont$20, _err_cont$22));
            let _tmp$142;
            if (_bind$153.$tag === 1) {
              const _ok = _bind$153;
              _tmp$142 = _ok._0;
            } else {
              const _err$2 = _bind$153;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$143 = _tmp$142;
            if (_tmp$143.$tag === 1) {
              const _Some = _tmp$143;
              const _payload = _Some._0;
              _cont$20(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$22(_err);
        }, _err_cont$22);
        let _tmp$142;
        if (_bind$152.$tag === 1) {
          const _ok = _bind$152;
          _tmp$142 = _ok._0;
        } else {
          return _bind$152;
        }
        const _tmp$143 = _tmp$142;
        if (_tmp$143.$tag === 1) {
          const _Some = _tmp$143;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__21(_payload, bindings$23, v_frontend_root$18, v_dist_root$22, v__m_a_x__d_i_s_t__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$23, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$23, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$23, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$23, v__c_u_t_a_w_a_y__e_n_t_r_y$23, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$23, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$20, v_dist_files$23, v_dist_path_set$23, v_total_bytes$23, v_projection_root$19, v_expected_models$19, _cont$20, _err_cont$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 23: {
        const _State_23 = _state$2;
        const _cont_param$14 = _State_23._25;
        const _arg$15 = _State_23._24;
        const _err_cont$23 = _State_23._23;
        const _cont$21 = _State_23._22;
        const v_dike$2 = _State_23._21;
        const v_road_audit$2 = _State_23._20;
        const v_expected_models$20 = _State_23._19;
        const v_projection_root$20 = _State_23._18;
        const v_total_bytes$24 = _State_23._17;
        const v_dist_path_set$24 = _State_23._16;
        const v_dist_files$24 = _State_23._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$21 = _State_23._14;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$24 = _State_23._13;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$24 = _State_23._12;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$24 = _State_23._11;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$24 = _State_23._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$24 = _State_23._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$24 = _State_23._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$24 = _State_23._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$24 = _State_23._6;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$24 = _State_23._5;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$24 = _State_23._4;
        const v_dist_root$23 = _State_23._3;
        const v_frontend_root$19 = _State_23._2;
        const bindings$24 = _State_23._1;
        const _cont_param$15 = _State_23._0;
        const _bind$153 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$15, "deepEqual", [_cont_param$14, _cont_param$15]);
        if (_bind$153.$tag === 1) {
          const _ok = _bind$153;
          _ok._0;
        } else {
          return _bind$153;
        }
        const _arg$16 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _tmp$144 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$24, "readFile");
        const _tmp$145 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$24, "path");
        const _p$99 = "landmark-studio/town-road-review.json";
        const _bind$154 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$145, "join", [v_dist_root$23, _p$99]);
        let _tmp$146;
        if (_bind$154.$tag === 1) {
          const _ok = _bind$154;
          _tmp$146 = _ok._0;
        } else {
          return _bind$154;
        }
        const _tmp$147 = _tmp$146;
        const _p$100 = "utf8";
        const _bind$155 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$144, [_tmp$147, _p$100]);
        let _tmp$148;
        if (_bind$155.$tag === 1) {
          const _ok = _bind$155;
          _tmp$148 = _ok._0;
        } else {
          return _bind$155;
        }
        const _bind$156 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$148, (_cont_param$16) => {
          let _err;
          _L$2: {
            const _bind$157 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__22(_cont_param$16, bindings$24, v_frontend_root$19, v_dist_root$23, v__m_a_x__d_i_s_t__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$24, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$24, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$24, v__c_u_t_a_w_a_y__e_n_t_r_y$24, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$24, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$21, v_dist_files$24, v_dist_path_set$24, v_total_bytes$24, v_projection_root$20, v_expected_models$20, v_road_audit$2, v_dike$2, _cont$21, _err_cont$23, _arg$16));
            let _tmp$149;
            if (_bind$157.$tag === 1) {
              const _ok = _bind$157;
              _tmp$149 = _ok._0;
            } else {
              const _err$2 = _bind$157;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$150 = _tmp$149;
            if (_tmp$150.$tag === 1) {
              const _Some = _tmp$150;
              const _payload = _Some._0;
              _cont$21(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$23(_err);
        }, _err_cont$23);
        let _tmp$149;
        if (_bind$156.$tag === 1) {
          const _ok = _bind$156;
          _tmp$149 = _ok._0;
        } else {
          return _bind$156;
        }
        const _tmp$150 = _tmp$149;
        if (_tmp$150.$tag === 1) {
          const _Some = _tmp$150;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__22(_payload, bindings$24, v_frontend_root$19, v_dist_root$23, v__m_a_x__d_i_s_t__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$24, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$24, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$24, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$24, v__c_u_t_a_w_a_y__e_n_t_r_y$24, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$24, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$21, v_dist_files$24, v_dist_path_set$24, v_total_bytes$24, v_projection_root$20, v_expected_models$20, v_road_audit$2, v_dike$2, _cont$21, _err_cont$23, _arg$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _arg$17 = _State_24._26;
        const _err_cont$24 = _State_24._25;
        const _cont$22 = _State_24._24;
        const v_road_overlay = _State_24._23;
        const v_dike$3 = _State_24._22;
        const v_road_audit$3 = _State_24._21;
        const v_expected_models$21 = _State_24._20;
        const v_projection_root$21 = _State_24._19;
        const v_total_bytes$25 = _State_24._18;
        const v_dist_path_set$25 = _State_24._17;
        const v_dist_files$25 = _State_24._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$22 = _State_24._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$25 = _State_24._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$25 = _State_24._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$25 = _State_24._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$25 = _State_24._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$25 = _State_24._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$25 = _State_24._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$25 = _State_24._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$25 = _State_24._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$25 = _State_24._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$25 = _State_24._5;
        const v_dist_root$24 = _State_24._4;
        const v_asset_root = _State_24._3;
        const v_frontend_root$20 = _State_24._2;
        const bindings$25 = _State_24._1;
        const _cont_param$16 = _State_24._0;
        const _tmp$151 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$25, "readFile");
        const _bind$157 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$25, "path"), "join", [v_asset_root, v_road_overlay]);
        let _tmp$152;
        if (_bind$157.$tag === 1) {
          const _ok = _bind$157;
          _tmp$152 = _ok._0;
        } else {
          return _bind$157;
        }
        const _bind$158 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$151, [_tmp$152]);
        let _tmp$153;
        if (_bind$158.$tag === 1) {
          const _ok = _bind$158;
          _tmp$153 = _ok._0;
        } else {
          return _bind$158;
        }
        const _bind$159 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$153, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$160 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__23(_cont_param$17, bindings$25, v_frontend_root$20, v_dist_root$24, v__m_a_x__d_i_s_t__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$25, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$25, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$25, v__c_u_t_a_w_a_y__e_n_t_r_y$25, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$25, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$22, v_dist_files$25, v_dist_path_set$25, v_total_bytes$25, v_projection_root$21, v_expected_models$21, v_road_audit$3, v_dike$3, _cont$22, _err_cont$24, _arg$17, _cont_param$16));
            let _tmp$154;
            if (_bind$160.$tag === 1) {
              const _ok = _bind$160;
              _tmp$154 = _ok._0;
            } else {
              const _err$2 = _bind$160;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$155 = _tmp$154;
            if (_tmp$155.$tag === 1) {
              const _Some = _tmp$155;
              const _payload = _Some._0;
              _cont$22(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$24(_err);
        }, _err_cont$24);
        let _tmp$154;
        if (_bind$159.$tag === 1) {
          const _ok = _bind$159;
          _tmp$154 = _ok._0;
        } else {
          return _bind$159;
        }
        const _tmp$155 = _tmp$154;
        if (_tmp$155.$tag === 1) {
          const _Some = _tmp$155;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__23(_payload, bindings$25, v_frontend_root$20, v_dist_root$24, v__m_a_x__d_i_s_t__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$25, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$25, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$25, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$25, v__c_u_t_a_w_a_y__e_n_t_r_y$25, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$25, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$22, v_dist_files$25, v_dist_path_set$25, v_total_bytes$25, v_projection_root$21, v_expected_models$21, v_road_audit$3, v_dike$3, _cont$22, _err_cont$24, _arg$17, _cont_param$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 25: {
        const _State_25 = _state$2;
        const _arg$18 = _State_25._24;
        const _err_cont$25 = _State_25._23;
        const _cont$23 = _State_25._22;
        const v_shipped_roads = _State_25._21;
        const v_expected_models$22 = _State_25._20;
        const v_projection_root$22 = _State_25._19;
        const v_total_bytes$26 = _State_25._18;
        const v_dist_path_set$26 = _State_25._17;
        const v_dist_files$26 = _State_25._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$23 = _State_25._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$26 = _State_25._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$26 = _State_25._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$26 = _State_25._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$26 = _State_25._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$26 = _State_25._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$26 = _State_25._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$26 = _State_25._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$26 = _State_25._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$26 = _State_25._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$26 = _State_25._5;
        const v_dist_root$25 = _State_25._4;
        const v_asset_root$2 = _State_25._3;
        const v_frontend_root$21 = _State_25._2;
        const bindings$26 = _State_25._1;
        const _cont_param$17 = _State_25._0;
        const _bind$160 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$18, "parse", [_cont_param$17]);
        let v_road_audit$4;
        if (_bind$160.$tag === 1) {
          const _ok = _bind$160;
          v_road_audit$4 = _ok._0;
        } else {
          return _bind$160;
        }
        const _tmp$156 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$26, "assert");
        const _tmp$157 = _M0FP36vectie14moontown_2dweb6bridge3get(v_shipped_roads, "layout");
        const _p$101 = "major-road-fit";
        const _bind$161 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$156, "equal", [_tmp$157, _p$101]);
        if (_bind$161.$tag === 1) {
          const _ok = _bind$161;
          _ok._0;
        } else {
          return _bind$161;
        }
        const _bind$162 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$26, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_road_audit$4, "leftDike"), "surfaceWet"), 0]);
        if (_bind$162.$tag === 1) {
          const _ok = _bind$162;
          _ok._0;
        } else {
          return _bind$162;
        }
        const _tmp$158 = _M0FP36vectie14moontown_2dweb6bridge3get(v_shipped_roads, "paths");
        const _p$102 = (v_way) => {
          const _p$103 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_way, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_road_audit$4, "leftDike"), "way"));
          return _p$103;
        };
        const _bind$163 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$158, "find", [_p$102]);
        let v_dike$4;
        if (_bind$163.$tag === 1) {
          const _ok = _bind$163;
          v_dike$4 = _ok._0;
        } else {
          return _bind$163;
        }
        const _bind$164 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$26, "assert"), "ok", [_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_dike$4, "polyline"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_shipped_roads, "parcelRuns"), "length"))]);
        if (_bind$164.$tag === 1) {
          const _ok = _bind$164;
          _ok._0;
        } else {
          return _bind$164;
        }
        const _p$103 = "tilemap/wenyu-bank-road-v2.svg";
        const v_road_overlay$2 = _p$103;
        const _arg$19 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$26, "assert");
        const _tmp$159 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$26, "readFile");
        const _bind$165 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$26, "path"), "join", [v_dist_root$25, v_road_overlay$2]);
        let _tmp$160;
        if (_bind$165.$tag === 1) {
          const _ok = _bind$165;
          _tmp$160 = _ok._0;
        } else {
          return _bind$165;
        }
        const _bind$166 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$159, [_tmp$160]);
        let _tmp$161;
        if (_bind$166.$tag === 1) {
          const _ok = _bind$166;
          _tmp$161 = _ok._0;
        } else {
          return _bind$166;
        }
        const _bind$167 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$161, (_cont_param$18) => {
          let _err;
          _L$2: {
            const _bind$168 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__24(_cont_param$18, bindings$26, v_frontend_root$21, v_asset_root$2, v_dist_root$25, v__m_a_x__d_i_s_t__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$26, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$26, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$26, v__c_u_t_a_w_a_y__e_n_t_r_y$26, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$26, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$23, v_dist_files$26, v_dist_path_set$26, v_total_bytes$26, v_projection_root$22, v_expected_models$22, v_road_audit$4, v_dike$4, v_road_overlay$2, _cont$23, _err_cont$25, _arg$19));
            let _tmp$162;
            if (_bind$168.$tag === 1) {
              const _ok = _bind$168;
              _tmp$162 = _ok._0;
            } else {
              const _err$2 = _bind$168;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$163 = _tmp$162;
            if (_tmp$163.$tag === 1) {
              const _Some = _tmp$163;
              const _payload = _Some._0;
              _cont$23(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$25(_err);
        }, _err_cont$25);
        let _tmp$162;
        if (_bind$167.$tag === 1) {
          const _ok = _bind$167;
          _tmp$162 = _ok._0;
        } else {
          return _bind$167;
        }
        const _tmp$163 = _tmp$162;
        if (_tmp$163.$tag === 1) {
          const _Some = _tmp$163;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__24(_payload, bindings$26, v_frontend_root$21, v_asset_root$2, v_dist_root$25, v__m_a_x__d_i_s_t__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$26, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$26, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$26, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$26, v__c_u_t_a_w_a_y__e_n_t_r_y$26, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$26, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$23, v_dist_files$26, v_dist_path_set$26, v_total_bytes$26, v_projection_root$22, v_expected_models$22, v_road_audit$4, v_dike$4, v_road_overlay$2, _cont$23, _err_cont$25, _arg$19);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 26: {
        const _State_26 = _state$2;
        const _arg$20 = _State_26._23;
        const _err_cont$26 = _State_26._22;
        const _cont$24 = _State_26._21;
        const v_expected_models$23 = _State_26._20;
        const v_projection_root$23 = _State_26._19;
        const v_total_bytes$27 = _State_26._18;
        const v_dist_path_set$27 = _State_26._17;
        const v_dist_files$27 = _State_26._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$24 = _State_26._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$27 = _State_26._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$27 = _State_26._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$27 = _State_26._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$27 = _State_26._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$27 = _State_26._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$27 = _State_26._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$27 = _State_26._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$27 = _State_26._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$27 = _State_26._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$27 = _State_26._5;
        const v_dist_root$26 = _State_26._4;
        const v_asset_root$3 = _State_26._3;
        const v_frontend_root$22 = _State_26._2;
        const bindings$27 = _State_26._1;
        const _cont_param$18 = _State_26._0;
        const _bind$168 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$20, "parse", [_cont_param$18]);
        let v_shipped_roads$2;
        if (_bind$168.$tag === 1) {
          const _ok = _bind$168;
          v_shipped_roads$2 = _ok._0;
        } else {
          return _bind$168;
        }
        const _arg$21 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _tmp$164 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$27, "readFile");
        const _tmp$165 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$27, "path");
        const _p$104 = "../../../docs/project/wenyu-town-road-audit.json";
        const _bind$169 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$165, "resolve", [v_frontend_root$22, _p$104]);
        let _tmp$166;
        if (_bind$169.$tag === 1) {
          const _ok = _bind$169;
          _tmp$166 = _ok._0;
        } else {
          return _bind$169;
        }
        const _tmp$167 = _tmp$166;
        const _p$105 = "utf8";
        const _bind$170 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$164, [_tmp$167, _p$105]);
        let _tmp$168;
        if (_bind$170.$tag === 1) {
          const _ok = _bind$170;
          _tmp$168 = _ok._0;
        } else {
          return _bind$170;
        }
        const _bind$171 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$168, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$172 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__25(_cont_param$19, bindings$27, v_frontend_root$22, v_asset_root$3, v_dist_root$26, v__m_a_x__d_i_s_t__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$27, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$27, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$27, v__c_u_t_a_w_a_y__e_n_t_r_y$27, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$27, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$24, v_dist_files$27, v_dist_path_set$27, v_total_bytes$27, v_projection_root$23, v_expected_models$23, v_shipped_roads$2, _cont$24, _err_cont$26, _arg$21));
            let _tmp$169;
            if (_bind$172.$tag === 1) {
              const _ok = _bind$172;
              _tmp$169 = _ok._0;
            } else {
              const _err$2 = _bind$172;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$170 = _tmp$169;
            if (_tmp$170.$tag === 1) {
              const _Some = _tmp$170;
              const _payload = _Some._0;
              _cont$24(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$26(_err);
        }, _err_cont$26);
        let _tmp$169;
        if (_bind$171.$tag === 1) {
          const _ok = _bind$171;
          _tmp$169 = _ok._0;
        } else {
          return _bind$171;
        }
        const _tmp$170 = _tmp$169;
        if (_tmp$170.$tag === 1) {
          const _Some = _tmp$170;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__25(_payload, bindings$27, v_frontend_root$22, v_asset_root$3, v_dist_root$26, v__m_a_x__d_i_s_t__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$27, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$27, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$27, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$27, v__c_u_t_a_w_a_y__e_n_t_r_y$27, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$27, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$24, v_dist_files$27, v_dist_path_set$27, v_total_bytes$27, v_projection_root$23, v_expected_models$23, v_shipped_roads$2, _cont$24, _err_cont$26, _arg$21);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$27 = _State_27._22;
        const _cont$25 = _State_27._21;
        const v_expected_models$24 = _State_27._20;
        const v_projection_root$24 = _State_27._19;
        const v_total_bytes$28 = _State_27._18;
        const v_dist_path_set$28 = _State_27._17;
        const v_dist_files$28 = _State_27._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$25 = _State_27._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$28 = _State_27._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$28 = _State_27._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$28 = _State_27._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$28 = _State_27._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$28 = _State_27._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$28 = _State_27._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$28 = _State_27._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$28 = _State_27._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$28 = _State_27._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$28 = _State_27._5;
        const v_dist_root$27 = _State_27._4;
        const v_asset_root$4 = _State_27._3;
        const v_frontend_root$23 = _State_27._2;
        const bindings$28 = _State_27._1;
        const _cont_param$19 = _State_27._0;
        const _tmp$171 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$106 = "@import url\\([\"']?([^\"')]+)[\"']?\\)";
        const _p$107 = "g";
        const _bind$172 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$19, "matchAll", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$171, [_p$106, _p$107])]);
        let _tmp$172;
        if (_bind$172.$tag === 1) {
          const _ok = _bind$172;
          _tmp$172 = _ok._0;
        } else {
          return _bind$172;
        }
        const _bind$173 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$172);
        const _bind$174 = _bind$173.len;
        const _bind$175 = _bind$173.buf;
        let _tmp$173 = 0;
        while (true) {
          const _$15 = _tmp$173;
          if (_$15 < _bind$174) {
            const item_9017 = _bind$175[_$15];
            const _bind$176 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$28, "path"), "posix"), "normalize", [_M0FP36vectie14moontown_2dweb6bridge3get(item_9017, _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
            let v_imported_path;
            if (_bind$176.$tag === 1) {
              const _ok = _bind$176;
              v_imported_path = _ok._0;
            } else {
              return _bind$176;
            }
            const _tmp$174 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$28, "assert");
            const _tmp$175 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
            const _p$108 = "^\\.\\/";
            const _p$109 = "";
            const _tmp$176 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$175, [_p$108, _p$109]);
            const _p$110 = "";
            const _bind$177 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_imported_path, "replace", [_tmp$176, _p$110]);
            let _tmp$177;
            if (_bind$177.$tag === 1) {
              const _ok = _bind$177;
              _tmp$177 = _ok._0;
            } else {
              return _bind$177;
            }
            const _bind$178 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$28, "has", [_tmp$177]);
            let _tmp$178;
            if (_bind$178.$tag === 1) {
              const _ok = _bind$178;
              _tmp$178 = _ok._0;
            } else {
              return _bind$178;
            }
            const _tmp$179 = _tmp$178;
            const _p$111 = `missing imported stylesheet: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_9017, _M0FP36vectie14moontown_2dweb6bridge4text(1)))}`;
            const _bind$179 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$174, "ok", [_tmp$179, _p$111]);
            if (_bind$179.$tag === 1) {
              const _ok = _bind$179;
              _ok._0;
            } else {
              return _bind$179;
            }
            _tmp$173 = _$15 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$108 = "tilemap/wenyu-bank-scene-v2.json";
        const v_scene_path = _p$108;
        const _arg$22 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _tmp$174 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$28, "readFile");
        const _bind$176 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$28, "path"), "join", [v_dist_root$27, v_scene_path]);
        let _tmp$175;
        if (_bind$176.$tag === 1) {
          const _ok = _bind$176;
          _tmp$175 = _ok._0;
        } else {
          return _bind$176;
        }
        const _tmp$176 = _tmp$175;
        const _p$109 = "utf8";
        const _bind$177 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$174, [_tmp$176, _p$109]);
        let _tmp$177;
        if (_bind$177.$tag === 1) {
          const _ok = _bind$177;
          _tmp$177 = _ok._0;
        } else {
          return _bind$177;
        }
        const _bind$178 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$177, (_cont_param$20) => {
          let _err;
          _L$2: {
            const _bind$179 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__26(_cont_param$20, bindings$28, v_frontend_root$23, v_asset_root$4, v_dist_root$27, v__m_a_x__d_i_s_t__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$28, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$28, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$28, v__c_u_t_a_w_a_y__e_n_t_r_y$28, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$28, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$25, v_dist_files$28, v_dist_path_set$28, v_total_bytes$28, v_projection_root$24, v_expected_models$24, _cont$25, _err_cont$27, _arg$22));
            let _tmp$178;
            if (_bind$179.$tag === 1) {
              const _ok = _bind$179;
              _tmp$178 = _ok._0;
            } else {
              const _err$2 = _bind$179;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$179 = _tmp$178;
            if (_tmp$179.$tag === 1) {
              const _Some = _tmp$179;
              const _payload = _Some._0;
              _cont$25(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$27(_err);
        }, _err_cont$27);
        let _tmp$178;
        if (_bind$178.$tag === 1) {
          const _ok = _bind$178;
          _tmp$178 = _ok._0;
        } else {
          return _bind$178;
        }
        const _tmp$179 = _tmp$178;
        if (_tmp$179.$tag === 1) {
          const _Some = _tmp$179;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__26(_payload, bindings$28, v_frontend_root$23, v_asset_root$4, v_dist_root$27, v__m_a_x__d_i_s_t__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$28, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$28, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$28, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$28, v__c_u_t_a_w_a_y__e_n_t_r_y$28, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$28, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$25, v_dist_files$28, v_dist_path_set$28, v_total_bytes$28, v_projection_root$24, v_expected_models$24, _cont$25, _err_cont$27, _arg$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 28: {
        const _State_28 = _state$2;
        const _arg$23 = _State_28._23;
        const _err_cont$28 = _State_28._22;
        const _cont$26 = _State_28._21;
        const v_projection_version = _State_28._20;
        const v_projection_root$25 = _State_28._19;
        const v_total_bytes$29 = _State_28._18;
        const v_dist_path_set$29 = _State_28._17;
        const v_dist_files$29 = _State_28._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$26 = _State_28._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$29 = _State_28._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$29 = _State_28._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$29 = _State_28._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$29 = _State_28._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$29 = _State_28._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$29 = _State_28._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$29 = _State_28._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$29 = _State_28._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$29 = _State_28._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$29 = _State_28._5;
        const v_dist_root$28 = _State_28._4;
        const v_asset_root$5 = _State_28._3;
        const v_frontend_root$24 = _State_28._2;
        const bindings$29 = _State_28._1;
        const _cont_param$20 = _State_28._0;
        const _bind$179 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$23, "parse", [_cont_param$20]);
        let v_projections;
        if (_bind$179.$tag === 1) {
          const _ok = _bind$179;
          v_projections = _ok._0;
        } else {
          return _bind$179;
        }
        const _tmp$180 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$29, "assert");
        const _tmp$181 = _M0FP36vectie14moontown_2dweb6bridge3get(v_projections, "version");
        const _tmp$182 = _M0FP36vectie14moontown_2dweb6bridge3get(v_projection_version, "sha256");
        const _p$110 = "Rebake the landmark models using ?landmarks=center&bake-tiles=1 and import-town-projections.mbtx";
        const _bind$180 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$180, "equal", [_tmp$181, _tmp$182, _p$110]);
        if (_bind$180.$tag === 1) {
          const _ok = _bind$180;
          _ok._0;
        } else {
          return _bind$180;
        }
        const _p$111 = "vision";
        const _tmp$183 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$111]);
        const _p$112 = "east-bridge";
        const _tmp$184 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$112]);
        const _p$113 = "arch-bridge";
        const _tmp$185 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$113]);
        const _tmp$186 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$187 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$188 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 7 }], 1));
        const _p$114 = (_v__, v_i) => {
          const _p$115 = `center-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1))}`;
          return _p$115;
        };
        const _bind$181 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$187, "from", [_tmp$188, _p$114]);
        let _tmp$189;
        if (_bind$181.$tag === 1) {
          const _ok = _bind$181;
          _tmp$189 = _ok._0;
        } else {
          return _bind$181;
        }
        const _bind$182 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$183, _tmp$184, _tmp$185, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$186, "from", [_tmp$189])])), "sort", []);
        let v_expected_models$25;
        if (_bind$182.$tag === 1) {
          const _ok = _bind$182;
          v_expected_models$25 = _ok._0;
        } else {
          return _bind$182;
        }
        const _tmp$190 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$29, "assert");
        const _tmp$191 = _M0FP36vectie14moontown_2dweb6bridge3get(v_projections, "tiles");
        const _p$115 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
        const _bind$183 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$191, "map", [_p$115]);
        let _tmp$192;
        if (_bind$183.$tag === 1) {
          const _ok = _bind$183;
          _tmp$192 = _ok._0;
        } else {
          return _bind$183;
        }
        const _bind$184 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$192, "sort", []);
        let _tmp$193;
        if (_bind$184.$tag === 1) {
          const _ok = _bind$184;
          _tmp$193 = _ok._0;
        } else {
          return _bind$184;
        }
        const _bind$185 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$190, "deepEqual", [_tmp$193, v_expected_models$25]);
        if (_bind$185.$tag === 1) {
          const _ok = _bind$185;
          _ok._0;
        } else {
          return _bind$185;
        }
        const _bind$186 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_projections, "tiles"));
        const _bind$187 = _bind$186.len;
        const _bind$188 = _bind$186.buf;
        let _tmp$194 = 0;
        while (true) {
          const _$15 = _tmp$194;
          if (_$15 < _bind$187) {
            const item_8744 = _bind$188[_$15];
            const _tmp$195 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$29, "assert");
            const _p$116 = "landmark-studio/";
            const _bind$189 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$29, "has", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$116, _M0FP36vectie14moontown_2dweb6bridge3get(item_8744, "source"))]);
            let _tmp$196;
            if (_bind$189.$tag === 1) {
              const _ok = _bind$189;
              _tmp$196 = _ok._0;
            } else {
              return _bind$189;
            }
            const _bind$190 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$195, "ok", [_tmp$196]);
            if (_bind$190.$tag === 1) {
              const _ok = _bind$190;
              _ok._0;
            } else {
              return _bind$190;
            }
            const _tmp$197 = _M0FP36vectie14moontown_2dweb6bridge3get(item_8744, "id");
            const _p$117 = "bridge";
            const _bind$191 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$197, "endsWith", [_p$117]);
            let _tmp$198;
            if (_bind$191.$tag === 1) {
              const _ok = _bind$191;
              _tmp$198 = _ok._0;
            } else {
              return _bind$191;
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$198)) {
              const _tmp$199 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$29, "assert");
              const _p$118 = "landmark-studio/";
              const _bind$192 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$29, "has", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$118, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_8744, "front"), "source"))]);
              let _tmp$200;
              if (_bind$192.$tag === 1) {
                const _ok = _bind$192;
                _tmp$200 = _ok._0;
              } else {
                return _bind$192;
              }
              const _bind$193 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$199, "ok", [_tmp$200]);
              if (_bind$193.$tag === 1) {
                const _ok = _bind$193;
                _ok._0;
              } else {
                return _bind$193;
              }
            }
            _tmp$194 = _$15 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$195 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$29, "readFile");
        const _tmp$196 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$29, "path");
        const _p$116 = "styles.css";
        const _bind$189 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$196, "join", [v_dist_root$28, _p$116]);
        let _tmp$197;
        if (_bind$189.$tag === 1) {
          const _ok = _bind$189;
          _tmp$197 = _ok._0;
        } else {
          return _bind$189;
        }
        const _tmp$198 = _tmp$197;
        const _p$117 = "utf8";
        const _bind$190 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$195, [_tmp$198, _p$117]);
        let _tmp$199;
        if (_bind$190.$tag === 1) {
          const _ok = _bind$190;
          _tmp$199 = _ok._0;
        } else {
          return _bind$190;
        }
        const _bind$191 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$199, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$192 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__27(_cont_param$21, bindings$29, v_frontend_root$24, v_asset_root$5, v_dist_root$28, v__m_a_x__d_i_s_t__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$29, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$29, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$29, v__c_u_t_a_w_a_y__e_n_t_r_y$29, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$29, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$26, v_dist_files$29, v_dist_path_set$29, v_total_bytes$29, v_projection_root$25, v_expected_models$25, _cont$26, _err_cont$28));
            let _tmp$200;
            if (_bind$192.$tag === 1) {
              const _ok = _bind$192;
              _tmp$200 = _ok._0;
            } else {
              const _err$2 = _bind$192;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$201 = _tmp$200;
            if (_tmp$201.$tag === 1) {
              const _Some = _tmp$201;
              const _payload = _Some._0;
              _cont$26(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$28(_err);
        }, _err_cont$28);
        let _tmp$200;
        if (_bind$191.$tag === 1) {
          const _ok = _bind$191;
          _tmp$200 = _ok._0;
        } else {
          return _bind$191;
        }
        const _tmp$201 = _tmp$200;
        if (_tmp$201.$tag === 1) {
          const _Some = _tmp$201;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__27(_payload, bindings$29, v_frontend_root$24, v_asset_root$5, v_dist_root$28, v__m_a_x__d_i_s_t__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$29, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$29, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$29, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$29, v__c_u_t_a_w_a_y__e_n_t_r_y$29, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$29, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$26, v_dist_files$29, v_dist_path_set$29, v_total_bytes$29, v_projection_root$25, v_expected_models$25, _cont$26, _err_cont$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 29: {
        const _State_29 = _state$2;
        const _arg$24 = _State_29._22;
        const _err_cont$29 = _State_29._21;
        const _cont$27 = _State_29._20;
        const v_projection_root$26 = _State_29._19;
        const v_total_bytes$30 = _State_29._18;
        const v_dist_path_set$30 = _State_29._17;
        const v_dist_files$30 = _State_29._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$27 = _State_29._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$30 = _State_29._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$30 = _State_29._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$30 = _State_29._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$30 = _State_29._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$30 = _State_29._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$30 = _State_29._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$30 = _State_29._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$30 = _State_29._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$30 = _State_29._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$30 = _State_29._5;
        const v_dist_root$29 = _State_29._4;
        const v_asset_root$6 = _State_29._3;
        const v_frontend_root$25 = _State_29._2;
        const bindings$30 = _State_29._1;
        const _cont_param$21 = _State_29._0;
        const _bind$192 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$24, "parse", [_cont_param$21]);
        let v_projection_version$2;
        if (_bind$192.$tag === 1) {
          const _ok = _bind$192;
          v_projection_version$2 = _ok._0;
        } else {
          return _bind$192;
        }
        const _arg$25 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _tmp$202 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$30, "readFile");
        const _tmp$203 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$30, "path");
        const _p$118 = "town-projections/manifest.json";
        const _bind$193 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$203, "join", [v_projection_root$26, _p$118]);
        let _tmp$204;
        if (_bind$193.$tag === 1) {
          const _ok = _bind$193;
          _tmp$204 = _ok._0;
        } else {
          return _bind$193;
        }
        const _tmp$205 = _tmp$204;
        const _p$119 = "utf8";
        const _bind$194 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$202, [_tmp$205, _p$119]);
        let _tmp$206;
        if (_bind$194.$tag === 1) {
          const _ok = _bind$194;
          _tmp$206 = _ok._0;
        } else {
          return _bind$194;
        }
        const _bind$195 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$206, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$196 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__28(_cont_param$22, bindings$30, v_frontend_root$25, v_asset_root$6, v_dist_root$29, v__m_a_x__d_i_s_t__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$30, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$30, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$30, v__c_u_t_a_w_a_y__e_n_t_r_y$30, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$30, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$27, v_dist_files$30, v_dist_path_set$30, v_total_bytes$30, v_projection_root$26, v_projection_version$2, _cont$27, _err_cont$29, _arg$25));
            let _tmp$207;
            if (_bind$196.$tag === 1) {
              const _ok = _bind$196;
              _tmp$207 = _ok._0;
            } else {
              const _err$2 = _bind$196;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$208 = _tmp$207;
            if (_tmp$208.$tag === 1) {
              const _Some = _tmp$208;
              const _payload = _Some._0;
              _cont$27(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$29(_err);
        }, _err_cont$29);
        let _tmp$207;
        if (_bind$195.$tag === 1) {
          const _ok = _bind$195;
          _tmp$207 = _ok._0;
        } else {
          return _bind$195;
        }
        const _tmp$208 = _tmp$207;
        if (_tmp$208.$tag === 1) {
          const _Some = _tmp$208;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__28(_payload, bindings$30, v_frontend_root$25, v_asset_root$6, v_dist_root$29, v__m_a_x__d_i_s_t__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$30, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$30, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$30, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$30, v__c_u_t_a_w_a_y__e_n_t_r_y$30, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$30, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$27, v_dist_files$30, v_dist_path_set$30, v_total_bytes$30, v_projection_root$26, v_projection_version$2, _cont$27, _err_cont$29, _arg$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _err_cont$30 = _State_30._20;
        const _cont$28 = _State_30._19;
        const v_total_bytes$31 = _State_30._18;
        const v_dist_path_set$31 = _State_30._17;
        const v_dist_files$31 = _State_30._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$28 = _State_30._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$31 = _State_30._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$31 = _State_30._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$31 = _State_30._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$31 = _State_30._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$31 = _State_30._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$31 = _State_30._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$31 = _State_30._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$31 = _State_30._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$31 = _State_30._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$31 = _State_30._5;
        const v_dist_root$30 = _State_30._4;
        const v_asset_root$7 = _State_30._3;
        const v_frontend_root$26 = _State_30._2;
        const bindings$31 = _State_30._1;
        const _cont_param$22 = _State_30._0;
        const _tmp$209 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$31, "assert");
        const _p$120 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$22, "size"), 100000, ">");
        const _p$121 = "compiled MoonBit entry is unexpectedly small";
        const _bind$196 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$209, "ok", [_p$120, _p$121]);
        if (_bind$196.$tag === 1) {
          const _ok = _bind$196;
          _ok._0;
        } else {
          return _bind$196;
        }
        const _tmp$210 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$31, "path");
        const _p$122 = "landmark-studio";
        const _bind$197 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$210, "join", [v_dist_root$30, _p$122]);
        let v_projection_root$27;
        if (_bind$197.$tag === 1) {
          const _ok = _bind$197;
          v_projection_root$27 = _ok._0;
        } else {
          return _bind$197;
        }
        const _arg$26 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _tmp$211 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$31, "readFile");
        const _tmp$212 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$31, "path");
        const _p$123 = "town-projection-version.json";
        const _bind$198 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$212, "join", [v_projection_root$27, _p$123]);
        let _tmp$213;
        if (_bind$198.$tag === 1) {
          const _ok = _bind$198;
          _tmp$213 = _ok._0;
        } else {
          return _bind$198;
        }
        const _tmp$214 = _tmp$213;
        const _p$124 = "utf8";
        const _bind$199 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$211, [_tmp$214, _p$124]);
        let _tmp$215;
        if (_bind$199.$tag === 1) {
          const _ok = _bind$199;
          _tmp$215 = _ok._0;
        } else {
          return _bind$199;
        }
        const _bind$200 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$215, (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$201 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__29(_cont_param$23, bindings$31, v_frontend_root$26, v_asset_root$7, v_dist_root$30, v__m_a_x__d_i_s_t__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$31, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$31, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$31, v__c_u_t_a_w_a_y__e_n_t_r_y$31, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$31, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$28, v_dist_files$31, v_dist_path_set$31, v_total_bytes$31, v_projection_root$27, _cont$28, _err_cont$30, _arg$26));
            let _tmp$216;
            if (_bind$201.$tag === 1) {
              const _ok = _bind$201;
              _tmp$216 = _ok._0;
            } else {
              const _err$2 = _bind$201;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$217 = _tmp$216;
            if (_tmp$217.$tag === 1) {
              const _Some = _tmp$217;
              const _payload = _Some._0;
              _cont$28(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$30(_err);
        }, _err_cont$30);
        let _tmp$216;
        if (_bind$200.$tag === 1) {
          const _ok = _bind$200;
          _tmp$216 = _ok._0;
        } else {
          return _bind$200;
        }
        const _tmp$217 = _tmp$216;
        if (_tmp$217.$tag === 1) {
          const _Some = _tmp$217;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__29(_payload, bindings$31, v_frontend_root$26, v_asset_root$7, v_dist_root$30, v__m_a_x__d_i_s_t__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$31, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$31, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$31, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$31, v__c_u_t_a_w_a_y__e_n_t_r_y$31, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$31, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$28, v_dist_files$31, v_dist_path_set$31, v_total_bytes$31, v_projection_root$27, _cont$28, _err_cont$30, _arg$26);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 31: {
        const _State_31 = _state$2;
        const _err_cont$31 = _State_31._20;
        const _cont$29 = _State_31._19;
        const v_total_bytes$32 = _State_31._18;
        const v_dist_path_set$32 = _State_31._17;
        const v_dist_files$32 = _State_31._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$29 = _State_31._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$32 = _State_31._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$32 = _State_31._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$32 = _State_31._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$32 = _State_31._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$32 = _State_31._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$32 = _State_31._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$32 = _State_31._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$32 = _State_31._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$32 = _State_31._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$32 = _State_31._5;
        const v_dist_root$31 = _State_31._4;
        const v_asset_root$8 = _State_31._3;
        const v_frontend_root$27 = _State_31._2;
        const bindings$32 = _State_31._1;
        const _cont_param$23 = _State_31._0;
        const _tmp$218 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$32, "assert");
        const _tmp$219 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$125 = "import\\(['\"]\\.\\/main\\.js(?:\\?[^'\"\\s]+)?['\"]\\)";
        const _p$126 = "";
        const _bind$201 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$218, "match", [_cont_param$23, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$219, [_p$125, _p$126])]);
        if (_bind$201.$tag === 1) {
          const _ok = _bind$201;
          _ok._0;
        } else {
          return _bind$201;
        }
        const _tmp$220 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$32, "assert");
        const _tmp$221 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$127 = "import\\(['\"]\\.\\/account_management\\.js['\"]\\)";
        const _p$128 = "";
        const _bind$202 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$220, "match", [_cont_param$23, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$221, [_p$127, _p$128])]);
        if (_bind$202.$tag === 1) {
          const _ok = _bind$202;
          _ok._0;
        } else {
          return _bind$202;
        }
        const _tmp$222 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$32, "assert");
        const _tmp$223 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$129 = "vite|react|typescript|\\.tsx";
        const _p$130 = "i";
        const _bind$203 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$222, "doesNotMatch", [_cont_param$23, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$223, [_p$129, _p$130])]);
        if (_bind$203.$tag === 1) {
          const _ok = _bind$203;
          _ok._0;
        } else {
          return _bind$203;
        }
        const _tmp$224 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$32, "assert");
        const _tmp$225 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$131 = "import\\s+['\"][^'\"]+\\.css['\"]";
        const _p$132 = "";
        const _tmp$226 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$225, [_p$131, _p$132]);
        const _p$133 = "native browser bootstrap must load styles through HTML, not a bundler import";
        const _bind$204 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$224, "doesNotMatch", [_cont_param$23, _tmp$226, _p$133]);
        if (_bind$204.$tag === 1) {
          const _ok = _bind$204;
          _ok._0;
        } else {
          return _bind$204;
        }
        const _tmp$227 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$32, "stat");
        const _tmp$228 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$32, "path");
        const _p$134 = "main.js";
        const _bind$205 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$228, "join", [v_dist_root$31, _p$134]);
        let _tmp$229;
        if (_bind$205.$tag === 1) {
          const _ok = _bind$205;
          _tmp$229 = _ok._0;
        } else {
          return _bind$205;
        }
        const _bind$206 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$227, [_tmp$229]);
        let _tmp$230;
        if (_bind$206.$tag === 1) {
          const _ok = _bind$206;
          _tmp$230 = _ok._0;
        } else {
          return _bind$206;
        }
        const _bind$207 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$230, (_cont_param$24) => {
          let _err;
          _L$2: {
            const _bind$208 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__30(_cont_param$24, bindings$32, v_frontend_root$27, v_asset_root$8, v_dist_root$31, v__m_a_x__d_i_s_t__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$32, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$32, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$32, v__c_u_t_a_w_a_y__e_n_t_r_y$32, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$32, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$29, v_dist_files$32, v_dist_path_set$32, v_total_bytes$32, _cont$29, _err_cont$31));
            let _tmp$231;
            if (_bind$208.$tag === 1) {
              const _ok = _bind$208;
              _tmp$231 = _ok._0;
            } else {
              const _err$2 = _bind$208;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$232 = _tmp$231;
            if (_tmp$232.$tag === 1) {
              const _Some = _tmp$232;
              const _payload = _Some._0;
              _cont$29(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$31(_err);
        }, _err_cont$31);
        let _tmp$231;
        if (_bind$207.$tag === 1) {
          const _ok = _bind$207;
          _tmp$231 = _ok._0;
        } else {
          return _bind$207;
        }
        const _tmp$232 = _tmp$231;
        if (_tmp$232.$tag === 1) {
          const _Some = _tmp$232;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__30(_payload, bindings$32, v_frontend_root$27, v_asset_root$8, v_dist_root$31, v__m_a_x__d_i_s_t__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$32, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$32, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$32, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$32, v__c_u_t_a_w_a_y__e_n_t_r_y$32, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$32, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$29, v_dist_files$32, v_dist_path_set$32, v_total_bytes$32, _cont$29, _err_cont$31);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 32: {
        const _State_32 = _state$2;
        const _arg$27 = _State_32._23;
        const _err_cont$32 = _State_32._22;
        const _cont$30 = _State_32._21;
        const v_destination = _State_32._20;
        const v_viewport_alias = _State_32._19;
        const v_total_bytes$33 = _State_32._18;
        const v_dist_path_set$33 = _State_32._17;
        const v_dist_files$33 = _State_32._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$30 = _State_32._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$33 = _State_32._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$33 = _State_32._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$33 = _State_32._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$33 = _State_32._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$33 = _State_32._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$33 = _State_32._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$33 = _State_32._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$33 = _State_32._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$33 = _State_32._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$33 = _State_32._5;
        const v_dist_root$32 = _State_32._4;
        const v_asset_root$9 = _State_32._3;
        const v_frontend_root$28 = _State_32._2;
        const bindings$33 = _State_32._1;
        const _cont_param$24 = _State_32._0;
        const _tmp$233 = { _0: "URL", _1: _M0FP36vectie14moontown_2dweb6bridge6global("URL") };
        const _p$135 = "https://fixture.invalid/town/viewport.html";
        const _tmp$234 = { _0: "href", _1: _p$135 };
        const _p$136 = "?view=region";
        const _tmp$235 = { _0: "search", _1: _p$136 };
        const _p$137 = "#hall";
        const _tmp$236 = { _0: "hash", _1: _p$137 };
        const _p$138 = (v_url) => {
          v_destination.val = v_url;
          v_destination.val;
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        const _bind$208 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$27, "runInNewContext", [_cont_param$24, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$233, { _0: "location", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$234, _tmp$235, _tmp$236, { _0: "replace", _1: _p$138 }], 4)) }], 2))]);
        if (_bind$208.$tag === 1) {
          const _ok = _bind$208;
          _ok._0;
        } else {
          return _bind$208;
        }
        const _tmp$237 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$33, "assert");
        const _tmp$238 = v_destination.val;
        const _p$139 = "https://fixture.invalid/town/?view=region#hall";
        const _bind$209 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$237, "equal", [_tmp$238, _p$139]);
        if (_bind$209.$tag === 1) {
          const _ok = _bind$209;
          _ok._0;
        } else {
          return _bind$209;
        }
        const _tmp$239 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$33, "assert");
        const _tmp$240 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$140 = "bootstrap\\.js";
        const _p$141 = "";
        const _bind$210 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$239, "doesNotMatch", [v_viewport_alias, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$240, [_p$140, _p$141])]);
        if (_bind$210.$tag === 1) {
          const _ok = _bind$210;
          _ok._0;
        } else {
          return _bind$210;
        }
        const _tmp$241 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$33, "readFile");
        const _tmp$242 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$33, "path");
        const _p$142 = "bootstrap.js";
        const _bind$211 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$242, "join", [v_dist_root$32, _p$142]);
        let _tmp$243;
        if (_bind$211.$tag === 1) {
          const _ok = _bind$211;
          _tmp$243 = _ok._0;
        } else {
          return _bind$211;
        }
        const _tmp$244 = _tmp$243;
        const _p$143 = "utf8";
        const _bind$212 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$241, [_tmp$244, _p$143]);
        let _tmp$245;
        if (_bind$212.$tag === 1) {
          const _ok = _bind$212;
          _tmp$245 = _ok._0;
        } else {
          return _bind$212;
        }
        const _bind$213 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$245, (_cont_param$25) => {
          let _err;
          _L$2: {
            const _bind$214 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__31(_cont_param$25, bindings$33, v_frontend_root$28, v_asset_root$9, v_dist_root$32, v__m_a_x__d_i_s_t__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$33, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$33, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$33, v__c_u_t_a_w_a_y__e_n_t_r_y$33, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$33, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$30, v_dist_files$33, v_dist_path_set$33, v_total_bytes$33, _cont$30, _err_cont$32));
            let _tmp$246;
            if (_bind$214.$tag === 1) {
              const _ok = _bind$214;
              _tmp$246 = _ok._0;
            } else {
              const _err$2 = _bind$214;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$247 = _tmp$246;
            if (_tmp$247.$tag === 1) {
              const _Some = _tmp$247;
              const _payload = _Some._0;
              _cont$30(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$32(_err);
        }, _err_cont$32);
        let _tmp$246;
        if (_bind$213.$tag === 1) {
          const _ok = _bind$213;
          _tmp$246 = _ok._0;
        } else {
          return _bind$213;
        }
        const _tmp$247 = _tmp$246;
        if (_tmp$247.$tag === 1) {
          const _Some = _tmp$247;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__31(_payload, bindings$33, v_frontend_root$28, v_asset_root$9, v_dist_root$32, v__m_a_x__d_i_s_t__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$33, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$33, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$33, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$33, v__c_u_t_a_w_a_y__e_n_t_r_y$33, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$33, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$30, v_dist_files$33, v_dist_path_set$33, v_total_bytes$33, _cont$30, _err_cont$32);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 33: {
        const _State_33 = _state$2;
        const _err_cont$33 = _State_33._20;
        const _cont$31 = _State_33._19;
        const v_total_bytes$34 = _State_33._18;
        const v_dist_path_set$34 = _State_33._17;
        const v_dist_files$34 = _State_33._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$31 = _State_33._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$34 = _State_33._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$34 = _State_33._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$34 = _State_33._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$34 = _State_33._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$34 = _State_33._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$34 = _State_33._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$34 = _State_33._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$34 = _State_33._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$34 = _State_33._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$34 = _State_33._5;
        const v_dist_root$33 = _State_33._4;
        const v_asset_root$10 = _State_33._3;
        const v_frontend_root$29 = _State_33._2;
        const bindings$34 = _State_33._1;
        const _cont_param$25 = _State_33._0;
        const _tmp$248 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$34, "assert");
        const _tmp$249 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$144 = "MoonTown · 能源谷";
        const _p$145 = "";
        const _bind$214 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$248, "match", [_cont_param$25, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$249, [_p$144, _p$145])]);
        if (_bind$214.$tag === 1) {
          const _ok = _bind$214;
          _ok._0;
        } else {
          return _bind$214;
        }
        const _tmp$250 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$34, "assert");
        const _tmp$251 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$146 = "rel=\"canonical\" href=\"\\.\\/index\\.html\"";
        const _p$147 = "";
        const _bind$215 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$250, "match", [_cont_param$25, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$251, [_p$146, _p$147])]);
        if (_bind$215.$tag === 1) {
          const _ok = _bind$215;
          _ok._0;
        } else {
          return _bind$215;
        }
        const _tmp$252 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$34, "assert");
        const _tmp$253 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$148 = "standalone|legacy-viewport";
        const _p$149 = "i";
        const _bind$216 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$252, "doesNotMatch", [_cont_param$25, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$253, [_p$148, _p$149])]);
        if (_bind$216.$tag === 1) {
          const _ok = _bind$216;
          _ok._0;
        } else {
          return _bind$216;
        }
        const _tmp$254 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$34, "assert");
        const _p$150 = "src=\"./viewport.js\"";
        const _bind$217 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$25, "includes", [_p$150]);
        let _tmp$255;
        if (_bind$217.$tag === 1) {
          const _ok = _bind$217;
          _tmp$255 = _ok._0;
        } else {
          return _bind$217;
        }
        const _bind$218 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$254, "ok", [_tmp$255]);
        if (_bind$218.$tag === 1) {
          const _ok = _bind$218;
          _ok._0;
        } else {
          return _bind$218;
        }
        const v_destination$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _arg$28 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$34, "vm");
        const _tmp$256 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$34, "readFile");
        const _tmp$257 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$34, "path");
        const _p$151 = "viewport.js";
        const _bind$219 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$257, "join", [v_dist_root$33, _p$151]);
        let _tmp$258;
        if (_bind$219.$tag === 1) {
          const _ok = _bind$219;
          _tmp$258 = _ok._0;
        } else {
          return _bind$219;
        }
        const _tmp$259 = _tmp$258;
        const _p$152 = "utf8";
        const _bind$220 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$256, [_tmp$259, _p$152]);
        let _tmp$260;
        if (_bind$220.$tag === 1) {
          const _ok = _bind$220;
          _tmp$260 = _ok._0;
        } else {
          return _bind$220;
        }
        const _bind$221 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$260, (_cont_param$26) => {
          let _err;
          _L$2: {
            const _bind$222 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__32(_cont_param$26, bindings$34, v_frontend_root$29, v_asset_root$10, v_dist_root$33, v__m_a_x__d_i_s_t__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$34, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$34, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$34, v__c_u_t_a_w_a_y__e_n_t_r_y$34, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$34, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$31, v_dist_files$34, v_dist_path_set$34, v_total_bytes$34, _cont_param$25, v_destination$2, _cont$31, _err_cont$33, _arg$28));
            let _tmp$261;
            if (_bind$222.$tag === 1) {
              const _ok = _bind$222;
              _tmp$261 = _ok._0;
            } else {
              const _err$2 = _bind$222;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$262 = _tmp$261;
            if (_tmp$262.$tag === 1) {
              const _Some = _tmp$262;
              const _payload = _Some._0;
              _cont$31(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$33(_err);
        }, _err_cont$33);
        let _tmp$261;
        if (_bind$221.$tag === 1) {
          const _ok = _bind$221;
          _tmp$261 = _ok._0;
        } else {
          return _bind$221;
        }
        const _tmp$262 = _tmp$261;
        if (_tmp$262.$tag === 1) {
          const _Some = _tmp$262;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__32(_payload, bindings$34, v_frontend_root$29, v_asset_root$10, v_dist_root$33, v__m_a_x__d_i_s_t__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$34, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$34, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$34, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$34, v__c_u_t_a_w_a_y__e_n_t_r_y$34, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$34, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$31, v_dist_files$34, v_dist_path_set$34, v_total_bytes$34, _cont_param$25, v_destination$2, _cont$31, _err_cont$33, _arg$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 34: {
        const _State_34 = _state$2;
        const _err_cont$34 = _State_34._20;
        const _cont$32 = _State_34._19;
        const v_total_bytes$35 = _State_34._18;
        const v_dist_path_set$35 = _State_34._17;
        const v_dist_files$35 = _State_34._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$32 = _State_34._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$35 = _State_34._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$35 = _State_34._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$35 = _State_34._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$35 = _State_34._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$35 = _State_34._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$35 = _State_34._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$35 = _State_34._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$35 = _State_34._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$35 = _State_34._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$35 = _State_34._5;
        const v_dist_root$34 = _State_34._4;
        const v_asset_root$11 = _State_34._3;
        const v_frontend_root$30 = _State_34._2;
        const bindings$35 = _State_34._1;
        const _cont_param$26 = _State_34._0;
        const _tmp$263 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$35, "assert");
        const _tmp$264 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$153 = "MoonTown · 能源谷";
        const _p$154 = "";
        const _bind$222 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$263, "match", [_cont_param$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$264, [_p$153, _p$154])]);
        if (_bind$222.$tag === 1) {
          const _ok = _bind$222;
          _ok._0;
        } else {
          return _bind$222;
        }
        const _tmp$265 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$35, "assert");
        const _tmp$266 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$155 = "operations\\.html|viewport\\.html";
        const _p$156 = "";
        const _bind$223 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$265, "doesNotMatch", [_cont_param$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$266, [_p$155, _p$156])]);
        if (_bind$223.$tag === 1) {
          const _ok = _bind$223;
          _ok._0;
        } else {
          return _bind$223;
        }
        const _tmp$267 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$35, "assert");
        const _tmp$268 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$157 = "\\.tsx|react|typescript";
        const _p$158 = "i";
        const _bind$224 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$267, "doesNotMatch", [_cont_param$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$268, [_p$157, _p$158])]);
        if (_bind$224.$tag === 1) {
          const _ok = _bind$224;
          _ok._0;
        } else {
          return _bind$224;
        }
        const _tmp$269 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$35, "assert");
        const _tmp$270 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$159 = "id=\"app\"";
        const _p$160 = "";
        const _bind$225 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$269, "match", [_cont_param$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$270, [_p$159, _p$160])]);
        if (_bind$225.$tag === 1) {
          const _ok = _bind$225;
          _ok._0;
        } else {
          return _bind$225;
        }
        const _tmp$271 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$35, "assert");
        const _tmp$272 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$161 = "src=\"\\.\\/bootstrap\\.js(?:\\?[^\"\\s]+)?\"";
        const _p$162 = "";
        const _bind$226 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$271, "match", [_cont_param$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$272, [_p$161, _p$162])]);
        if (_bind$226.$tag === 1) {
          const _ok = _bind$226;
          _ok._0;
        } else {
          return _bind$226;
        }
        const _tmp$273 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$35, "assert");
        const _tmp$274 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$163 = "href=\"\\.\\/styles\\.css\"";
        const _p$164 = "";
        const _bind$227 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$273, "match", [_cont_param$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$274, [_p$163, _p$164])]);
        if (_bind$227.$tag === 1) {
          const _ok = _bind$227;
          _ok._0;
        } else {
          return _bind$227;
        }
        const _tmp$275 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$35, "readFile");
        const _tmp$276 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$35, "path");
        const _p$165 = "viewport.html";
        const _bind$228 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$276, "join", [v_dist_root$34, _p$165]);
        let _tmp$277;
        if (_bind$228.$tag === 1) {
          const _ok = _bind$228;
          _tmp$277 = _ok._0;
        } else {
          return _bind$228;
        }
        const _tmp$278 = _tmp$277;
        const _p$166 = "utf8";
        const _bind$229 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$275, [_tmp$278, _p$166]);
        let _tmp$279;
        if (_bind$229.$tag === 1) {
          const _ok = _bind$229;
          _tmp$279 = _ok._0;
        } else {
          return _bind$229;
        }
        const _bind$230 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$279, (_cont_param$27) => {
          let _err;
          _L$2: {
            const _bind$231 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__33(_cont_param$27, bindings$35, v_frontend_root$30, v_asset_root$11, v_dist_root$34, v__m_a_x__d_i_s_t__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$35, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$35, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$35, v__c_u_t_a_w_a_y__e_n_t_r_y$35, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$35, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$32, v_dist_files$35, v_dist_path_set$35, v_total_bytes$35, _cont$32, _err_cont$34));
            let _tmp$280;
            if (_bind$231.$tag === 1) {
              const _ok = _bind$231;
              _tmp$280 = _ok._0;
            } else {
              const _err$2 = _bind$231;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$281 = _tmp$280;
            if (_tmp$281.$tag === 1) {
              const _Some = _tmp$281;
              const _payload = _Some._0;
              _cont$32(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$34(_err);
        }, _err_cont$34);
        let _tmp$280;
        if (_bind$230.$tag === 1) {
          const _ok = _bind$230;
          _tmp$280 = _ok._0;
        } else {
          return _bind$230;
        }
        const _tmp$281 = _tmp$280;
        if (_tmp$281.$tag === 1) {
          const _Some = _tmp$281;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__33(_payload, bindings$35, v_frontend_root$30, v_asset_root$11, v_dist_root$34, v__m_a_x__d_i_s_t__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$35, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$35, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$35, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$35, v__c_u_t_a_w_a_y__e_n_t_r_y$35, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$35, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$32, v_dist_files$35, v_dist_path_set$35, v_total_bytes$35, _cont$32, _err_cont$34);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 35: {
        const _State_35 = _state$2;
        const _err_cont$35 = _State_35._20;
        const _cont$33 = _State_35._19;
        const v_total_bytes$36 = _State_35._18;
        const v_dist_path_set$36 = _State_35._17;
        const v_dist_files$36 = _State_35._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$33 = _State_35._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$36 = _State_35._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$36 = _State_35._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$36 = _State_35._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$36 = _State_35._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$36 = _State_35._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$36 = _State_35._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$36 = _State_35._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$36 = _State_35._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$36 = _State_35._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$36 = _State_35._5;
        const v_dist_root$35 = _State_35._4;
        const v_asset_root$12 = _State_35._3;
        const v_frontend_root$31 = _State_35._2;
        const bindings$36 = _State_35._1;
        const _cont_param$27 = _State_35._0;
        const _tmp$282 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$36, "assert");
        const _tmp$283 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$167 = "interior-reference\\.jpg";
        const _p$168 = "";
        const _bind$231 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$282, "doesNotMatch", [_cont_param$27, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$283, [_p$167, _p$168])]);
        if (_bind$231.$tag === 1) {
          const _ok = _bind$231;
          _ok._0;
        } else {
          return _bind$231;
        }
        const _tmp$284 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$36, "readFile");
        const _tmp$285 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$36, "path");
        const _p$169 = "index.html";
        const _bind$232 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$285, "join", [v_dist_root$35, _p$169]);
        let _tmp$286;
        if (_bind$232.$tag === 1) {
          const _ok = _bind$232;
          _tmp$286 = _ok._0;
        } else {
          return _bind$232;
        }
        const _tmp$287 = _tmp$286;
        const _p$170 = "utf8";
        const _bind$233 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$284, [_tmp$287, _p$170]);
        let _tmp$288;
        if (_bind$233.$tag === 1) {
          const _ok = _bind$233;
          _tmp$288 = _ok._0;
        } else {
          return _bind$233;
        }
        const _bind$234 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$288, (_cont_param$28) => {
          let _err;
          _L$2: {
            const _bind$235 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__34(_cont_param$28, bindings$36, v_frontend_root$31, v_asset_root$12, v_dist_root$35, v__m_a_x__d_i_s_t__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$36, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$36, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$36, v__c_u_t_a_w_a_y__e_n_t_r_y$36, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$36, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$33, v_dist_files$36, v_dist_path_set$36, v_total_bytes$36, _cont$33, _err_cont$35));
            let _tmp$289;
            if (_bind$235.$tag === 1) {
              const _ok = _bind$235;
              _tmp$289 = _ok._0;
            } else {
              const _err$2 = _bind$235;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$290 = _tmp$289;
            if (_tmp$290.$tag === 1) {
              const _Some = _tmp$290;
              const _payload = _Some._0;
              _cont$33(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$35(_err);
        }, _err_cont$35);
        let _tmp$289;
        if (_bind$234.$tag === 1) {
          const _ok = _bind$234;
          _tmp$289 = _ok._0;
        } else {
          return _bind$234;
        }
        const _tmp$290 = _tmp$289;
        if (_tmp$290.$tag === 1) {
          const _Some = _tmp$290;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__34(_payload, bindings$36, v_frontend_root$31, v_asset_root$12, v_dist_root$35, v__m_a_x__d_i_s_t__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$36, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$36, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$36, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$36, v__c_u_t_a_w_a_y__e_n_t_r_y$36, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$36, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$33, v_dist_files$36, v_dist_path_set$36, v_total_bytes$36, _cont$33, _err_cont$35);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 36: {
        const _State_36 = _state$2;
        const _err_cont$36 = _State_36._22;
        const _cont$34 = _State_36._21;
        const v_total_bytes$37 = _State_36._20;
        const v_dist_path_set$37 = _State_36._19;
        const v_dist_files$37 = _State_36._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s = _State_36._17;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s = _State_36._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$34 = _State_36._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$37 = _State_36._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$37 = _State_36._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$37 = _State_36._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$37 = _State_36._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$37 = _State_36._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$37 = _State_36._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$37 = _State_36._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$37 = _State_36._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$37 = _State_36._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$37 = _State_36._5;
        const v_dist_root$36 = _State_36._4;
        const v_asset_root$13 = _State_36._3;
        const v_frontend_root$32 = _State_36._2;
        const bindings$37 = _State_36._1;
        const _bind$235 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_dist_path_set$37);
        const _bind$236 = _bind$235.len;
        const _bind$237 = _bind$235.buf;
        let _tmp$291 = 0;
        while (true) {
          const _$15 = _tmp$291;
          if (_$15 < _bind$236) {
            const item_5545 = _bind$237[_$15];
            const _p$171 = `/${_M0FP36vectie14moontown_2dweb6bridge4text(item_5545)}`;
            const v_searchable = _p$171;
            const _tmp$292 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "assert");
            const _bind$238 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s, "has", [item_5545]);
            let _tmp$293;
            if (_bind$238.$tag === 1) {
              const _ok = _bind$238;
              _tmp$293 = _ok._0;
            } else {
              return _bind$238;
            }
            const _tmp$294 = _tmp$293;
            const _p$172 = `legacy runtime data leaked into release: ${_M0FP36vectie14moontown_2dweb6bridge4text(item_5545)}`;
            const _bind$239 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$292, "equal", [_tmp$294, false, _p$172]);
            if (_bind$239.$tag === 1) {
              const _ok = _bind$239;
              _ok._0;
            } else {
              return _bind$239;
            }
            const _tmp$295 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "assert");
            const _tmp$296 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
            const _p$173 = "\\.(?:jsx|ts|tsx)$";
            const _p$174 = "i";
            const _tmp$297 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$296, [_p$173, _p$174]);
            const _p$175 = `typed frontend source leaked into release: ${_M0FP36vectie14moontown_2dweb6bridge4text(item_5545)}`;
            const _bind$240 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$295, "doesNotMatch", [item_5545, _tmp$297, _p$175]);
            if (_bind$240.$tag === 1) {
              const _ok = _bind$240;
              _ok._0;
            } else {
              return _bind$240;
            }
            const _tmp$298 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "assert");
            const _tmp$299 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
            const _p$176 = "(?:^|\\/)(?:react|vite)(?:\\/|$)";
            const _p$177 = "i";
            const _tmp$300 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$299, [_p$176, _p$177]);
            const _p$178 = `bundler dependency leaked into release: ${_M0FP36vectie14moontown_2dweb6bridge4text(item_5545)}`;
            const _bind$241 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$298, "doesNotMatch", [v_searchable, _tmp$300, _p$178]);
            if (_bind$241.$tag === 1) {
              const _ok = _bind$241;
              _ok._0;
            } else {
              return _bind$241;
            }
            const _bind$242 = _M0FP36vectie14moontown_2dweb6bridge7entries(v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s);
            const _bind$243 = _bind$242.len;
            const _bind$244 = _bind$242.buf;
            let _tmp$301 = 0;
            while (true) {
              const _$16 = _tmp$301;
              if (_$16 < _bind$243) {
                const item_6053 = _bind$244[_$16];
                const _tmp$302 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "assert");
                const _bind$245 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_searchable, "includes", [item_6053]);
                let _tmp$303;
                if (_bind$245.$tag === 1) {
                  const _ok = _bind$245;
                  _tmp$303 = _ok._0;
                } else {
                  return _bind$245;
                }
                const _bind$246 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$302, "equal", [_tmp$303, false, item_5545]);
                if (_bind$246.$tag === 1) {
                  const _ok = _bind$246;
                  _ok._0;
                } else {
                  return _bind$246;
                }
                _tmp$301 = _$16 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$245 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "AUTHORING_ONLY_ASSET_SEGMENTS"));
            const _bind$246 = _bind$245.len;
            const _bind$247 = _bind$245.buf;
            let _tmp$302 = 0;
            while (true) {
              const _$16 = _tmp$302;
              if (_$16 < _bind$246) {
                const item_6179 = _bind$247[_$16];
                const _tmp$303 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "assert");
                const _bind$248 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_searchable, "includes", [item_6179]);
                let _tmp$304;
                if (_bind$248.$tag === 1) {
                  const _ok = _bind$248;
                  _tmp$304 = _ok._0;
                } else {
                  return _bind$248;
                }
                const _bind$249 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$303, "equal", [_tmp$304, false, item_5545]);
                if (_bind$249.$tag === 1) {
                  const _ok = _bind$249;
                  _ok._0;
                } else {
                  return _bind$249;
                }
                _tmp$302 = _$16 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$291 = _$15 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$292 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "readFile");
        const _tmp$293 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "path");
        const _p$171 = "landmark-studio/interior.html";
        const _bind$238 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$293, "join", [v_dist_root$36, _p$171]);
        let _tmp$294;
        if (_bind$238.$tag === 1) {
          const _ok = _bind$238;
          _tmp$294 = _ok._0;
        } else {
          return _bind$238;
        }
        const _tmp$295 = _tmp$294;
        const _p$172 = "utf8";
        const _bind$239 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$292, [_tmp$295, _p$172]);
        let _tmp$296;
        if (_bind$239.$tag === 1) {
          const _ok = _bind$239;
          _tmp$296 = _ok._0;
        } else {
          return _bind$239;
        }
        const _bind$240 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$296, (_cont_param$28) => {
          let _err;
          _L$2: {
            const _bind$241 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__35(_cont_param$28, bindings$37, v_frontend_root$32, v_asset_root$13, v_dist_root$36, v__m_a_x__d_i_s_t__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$37, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$37, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$37, v__c_u_t_a_w_a_y__e_n_t_r_y$37, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$37, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$34, v_dist_files$37, v_dist_path_set$37, v_total_bytes$37, _cont$34, _err_cont$36));
            let _tmp$297;
            if (_bind$241.$tag === 1) {
              const _ok = _bind$241;
              _tmp$297 = _ok._0;
            } else {
              const _err$2 = _bind$241;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$298 = _tmp$297;
            if (_tmp$298.$tag === 1) {
              const _Some = _tmp$298;
              const _payload = _Some._0;
              _cont$34(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$36(_err);
        }, _err_cont$36);
        let _tmp$297;
        if (_bind$240.$tag === 1) {
          const _ok = _bind$240;
          _tmp$297 = _ok._0;
        } else {
          return _bind$240;
        }
        const _tmp$298 = _tmp$297;
        if (_tmp$298.$tag === 1) {
          const _Some = _tmp$298;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__35(_payload, bindings$37, v_frontend_root$32, v_asset_root$13, v_dist_root$36, v__m_a_x__d_i_s_t__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$37, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$37, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$37, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$37, v__c_u_t_a_w_a_y__e_n_t_r_y$37, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$37, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$34, v_dist_files$37, v_dist_path_set$37, v_total_bytes$37, _cont$34, _err_cont$36);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 37: {
        const _$42$for_37 = _state$2;
        const _err_cont$37 = _$42$for_37._25;
        const _cont$35 = _$42$for_37._24;
        const _bind$241 = _$42$for_37._23;
        const _bind$242 = _$42$for_37._22;
        const v_total_bytes$38 = _$42$for_37._21;
        const v_dist_path_set$38 = _$42$for_37._20;
        const v_dist_files$38 = _$42$for_37._19;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s = _$42$for_37._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$2 = _$42$for_37._17;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$2 = _$42$for_37._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$35 = _$42$for_37._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$38 = _$42$for_37._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$38 = _$42$for_37._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$38 = _$42$for_37._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$38 = _$42$for_37._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$38 = _$42$for_37._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$38 = _$42$for_37._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$38 = _$42$for_37._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$38 = _$42$for_37._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$38 = _$42$for_37._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$38 = _$42$for_37._5;
        const v_dist_root$37 = _$42$for_37._4;
        const v_asset_root$14 = _$42$for_37._3;
        const v_frontend_root$33 = _$42$for_37._2;
        const bindings$38 = _$42$for_37._1;
        const _$15 = _$42$for_37._0;
        if (_$15 < _bind$242) {
          const item_5090 = _bind$241[_$15];
          const _tmp$299 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$38, "assert");
          const _bind$243 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$38, "has", [item_5090]);
          let _tmp$300;
          if (_bind$243.$tag === 1) {
            const _ok = _bind$243;
            _tmp$300 = _ok._0;
          } else {
            return _bind$243;
          }
          const _tmp$301 = _tmp$300;
          const _p$173 = `missing product asset: ${_M0FP36vectie14moontown_2dweb6bridge4text(item_5090)}`;
          const _bind$244 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$299, "ok", [_tmp$301, _p$173]);
          if (_bind$244.$tag === 1) {
            const _ok = _bind$244;
            _ok._0;
          } else {
            return _bind$244;
          }
          const _p$174 = "landmark-studio/";
          const _bind$245 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(item_5090, "startsWith", [_p$174]);
          let _tmp$302;
          if (_bind$245.$tag === 1) {
            const _ok = _bind$245;
            _tmp$302 = _ok._0;
          } else {
            return _bind$245;
          }
          const _bind$246 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_tmp$302, () => {
            const _bind$247 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s, "has", [item_5090]);
            let _tmp$303;
            if (_bind$247.$tag === 1) {
              const _ok = _bind$247;
              _tmp$303 = _ok._0;
            } else {
              return _bind$247;
            }
            const _p$175 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$303);
            return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$175);
          });
          let _tmp$303;
          if (_bind$246.$tag === 1) {
            const _ok = _bind$246;
            _tmp$303 = _ok._0;
          } else {
            return _bind$246;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$303)) {
            const _tmp$304 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$38, "readFile");
            const _bind$247 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$38, "resolveRuntimeAssetPath"), [v_asset_root$14, item_5090]);
            let _tmp$305;
            if (_bind$247.$tag === 1) {
              const _ok = _bind$247;
              _tmp$305 = _ok._0;
            } else {
              return _bind$247;
            }
            const _bind$248 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$304, [_tmp$305]);
            let _tmp$306;
            if (_bind$248.$tag === 1) {
              const _ok = _bind$248;
              _tmp$306 = _ok._0;
            } else {
              return _bind$248;
            }
            const _bind$249 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$306, (_cont_param$28) => {
              let _err;
              _L$2: {
                const _bind$250 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__40(_cont_param$28, bindings$38, v_frontend_root$33, v_asset_root$14, v_dist_root$37, v__m_a_x__d_i_s_t__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$38, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$38, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$38, v__c_u_t_a_w_a_y__e_n_t_r_y$38, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$38, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$35, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$2, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$2, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s, v_dist_files$38, v_dist_path_set$38, v_total_bytes$38, item_5090, _$15, _bind$242, _bind$241, _cont$35, _err_cont$37));
                let _tmp$307;
                if (_bind$250.$tag === 1) {
                  const _ok = _bind$250;
                  _tmp$307 = _ok._0;
                } else {
                  const _err$2 = _bind$250;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$308 = _tmp$307;
                if (_tmp$308.$tag === 1) {
                  const _Some = _tmp$308;
                  const _payload = _Some._0;
                  _cont$35(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$37(_err);
            }, _err_cont$37);
            let _tmp$307;
            if (_bind$249.$tag === 1) {
              const _ok = _bind$249;
              _tmp$307 = _ok._0;
            } else {
              return _bind$249;
            }
            const _tmp$308 = _tmp$307;
            if (_tmp$308.$tag === 1) {
              const _Some = _tmp$308;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__40(_payload, bindings$38, v_frontend_root$33, v_asset_root$14, v_dist_root$37, v__m_a_x__d_i_s_t__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$38, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$38, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$38, v__c_u_t_a_w_a_y__e_n_t_r_y$38, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$38, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$35, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$2, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$2, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s, v_dist_files$38, v_dist_path_set$38, v_total_bytes$38, item_5090, _$15, _bind$242, _bind$241, _cont$35, _err_cont$37);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__38(undefined, bindings$38, v_frontend_root$33, v_asset_root$14, v_dist_root$37, v__m_a_x__d_i_s_t__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$38, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$38, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$38, v__c_u_t_a_w_a_y__e_n_t_r_y$38, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$38, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$35, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$2, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$2, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s, v_dist_files$38, v_dist_path_set$38, v_total_bytes$38, _$15, _bind$242, _bind$241, _cont$35, _err_cont$37);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__36(undefined, bindings$38, v_frontend_root$33, v_asset_root$14, v_dist_root$37, v__m_a_x__d_i_s_t__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$38, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$38, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$38, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$38, v__c_u_t_a_w_a_y__e_n_t_r_y$38, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$38, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$35, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$2, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$2, v_dist_files$38, v_dist_path_set$38, v_total_bytes$38, _cont$35, _err_cont$37);
          continue _L;
        }
      }
      case 38: {
        const _State_38 = _state$2;
        const _err_cont$38 = _State_38._26;
        const _cont$36 = _State_38._25;
        const _bind$243 = _State_38._24;
        const _bind$244 = _State_38._23;
        const _$16 = _State_38._22;
        const v_total_bytes$39 = _State_38._21;
        const v_dist_path_set$39 = _State_38._20;
        const v_dist_files$39 = _State_38._19;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$2 = _State_38._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$3 = _State_38._17;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$3 = _State_38._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$36 = _State_38._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$39 = _State_38._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$39 = _State_38._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$39 = _State_38._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$39 = _State_38._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$39 = _State_38._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$39 = _State_38._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$39 = _State_38._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$39 = _State_38._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$39 = _State_38._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$39 = _State_38._5;
        const v_dist_root$38 = _State_38._4;
        const v_asset_root$15 = _State_38._3;
        const v_frontend_root$34 = _State_38._2;
        const bindings$39 = _State_38._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__37(_$16 + 1 | 0, bindings$39, v_frontend_root$34, v_asset_root$15, v_dist_root$38, v__m_a_x__d_i_s_t__b_y_t_e_s$39, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$39, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$39, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$39, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$39, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$39, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$39, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$39, v__c_u_t_a_w_a_y__e_n_t_r_y$39, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$39, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$36, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$3, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$3, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$2, v_dist_files$39, v_dist_path_set$39, v_total_bytes$39, _bind$244, _bind$243, _cont$36, _err_cont$38);
        continue _L;
      }
      case 39: {
        const _State_39 = _state$2;
        const _err_cont$39 = _State_39._28;
        const _cont$37 = _State_39._27;
        const _bind$245 = _State_39._26;
        const _bind$246 = _State_39._25;
        const _$17 = _State_39._24;
        const expected = _State_39._23;
        const v_relative_path = _State_39._22;
        const v_total_bytes$40 = _State_39._21;
        const v_dist_path_set$40 = _State_39._20;
        const v_dist_files$40 = _State_39._19;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$3 = _State_39._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$4 = _State_39._17;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$4 = _State_39._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$37 = _State_39._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$40 = _State_39._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$40 = _State_39._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$40 = _State_39._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$40 = _State_39._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$40 = _State_39._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$40 = _State_39._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$40 = _State_39._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$40 = _State_39._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$40 = _State_39._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$40 = _State_39._5;
        const v_dist_root$39 = _State_39._4;
        const v_asset_root$16 = _State_39._3;
        const v_frontend_root$35 = _State_39._2;
        const bindings$40 = _State_39._1;
        const _cont_param$28 = _State_39._0;
        const _tmp$299 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$40, "assert");
        const _bind$247 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$28, "equals", [expected]);
        let _tmp$300;
        if (_bind$247.$tag === 1) {
          const _ok = _bind$247;
          _tmp$300 = _ok._0;
        } else {
          return _bind$247;
        }
        const _tmp$301 = _tmp$300;
        const _p$173 = `stale studio asset: ${_M0FP36vectie14moontown_2dweb6bridge4text(v_relative_path)}`;
        const _bind$248 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$299, "ok", [_tmp$301, _p$173]);
        if (_bind$248.$tag === 1) {
          const _ok = _bind$248;
          _ok._0;
        } else {
          return _bind$248;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__38(undefined, bindings$40, v_frontend_root$35, v_asset_root$16, v_dist_root$39, v__m_a_x__d_i_s_t__b_y_t_e_s$40, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$40, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$40, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$40, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$40, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$40, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$40, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$40, v__c_u_t_a_w_a_y__e_n_t_r_y$40, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$40, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$37, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$4, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$4, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$3, v_dist_files$40, v_dist_path_set$40, v_total_bytes$40, _$17, _bind$246, _bind$245, _cont$37, _err_cont$39);
        continue _L;
      }
      case 40: {
        const _State_40 = _state$2;
        const _err_cont$40 = _State_40._27;
        const _cont$38 = _State_40._26;
        const _bind$249 = _State_40._25;
        const _bind$250 = _State_40._24;
        const _$18 = _State_40._23;
        const v_relative_path$2 = _State_40._22;
        const v_total_bytes$41 = _State_40._21;
        const v_dist_path_set$41 = _State_40._20;
        const v_dist_files$41 = _State_40._19;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$4 = _State_40._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$5 = _State_40._17;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$5 = _State_40._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$38 = _State_40._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$41 = _State_40._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$41 = _State_40._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$41 = _State_40._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$41 = _State_40._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$41 = _State_40._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$41 = _State_40._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$41 = _State_40._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$41 = _State_40._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$41 = _State_40._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$41 = _State_40._5;
        const v_dist_root$40 = _State_40._4;
        const v_asset_root$17 = _State_40._3;
        const v_frontend_root$36 = _State_40._2;
        const bindings$41 = _State_40._1;
        const _cont_param$29 = _State_40._0;
        let expected$2;
        if (_M0MPC16string6String11has__suffix(_M0FP36vectie14moontown_2dweb6bridge4text(v_relative_path$2), _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN6recordS858) && _M0MPC16string6String11has__prefix(_M0FP36vectie14moontown_2dweb6bridge4text(_cont_param$29), _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN6recordS859)) {
          const _tmp$302 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$41, "transformSync");
          const _p$174 = _M0FP36vectie14moontown_2dweb6bridge4text(_cont_param$29);
          const _tmp$303 = { _0: "minify", _1: true };
          const _p$175 = "utf8";
          const _tmp$304 = { _0: "charset", _1: _p$175 };
          const _p$176 = "es2022";
          const _tmp$305 = { _0: "target", _1: _p$176 };
          const _p$177 = "esm";
          const _tmp$306 = { _0: "format", _1: _p$177 };
          const _p$178 = "inline";
          const _bind$251 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$302, [_p$174, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$303, _tmp$304, _tmp$305, _tmp$306, { _0: "legalComments", _1: _p$178 }], 5))]);
          let result;
          if (_bind$251.$tag === 1) {
            const _ok = _bind$251;
            result = _ok._0;
          } else {
            return _bind$251;
          }
          const _bind$252 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(result, "code")]);
          if (_bind$252.$tag === 1) {
            const _ok = _bind$252;
            expected$2 = _ok._0;
          } else {
            return _bind$252;
          }
        } else {
          expected$2 = _cont_param$29;
        }
        const _tmp$302 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$41, "readFile");
        const _bind$251 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$41, "path"), "join", [v_dist_root$40, v_relative_path$2]);
        let _tmp$303;
        if (_bind$251.$tag === 1) {
          const _ok = _bind$251;
          _tmp$303 = _ok._0;
        } else {
          return _bind$251;
        }
        const _bind$252 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$302, [_tmp$303]);
        let _tmp$304;
        if (_bind$252.$tag === 1) {
          const _ok = _bind$252;
          _tmp$304 = _ok._0;
        } else {
          return _bind$252;
        }
        const _bind$253 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$304, (_cont_param$30) => {
          let _err;
          _L$2: {
            const _bind$254 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__39(_cont_param$30, bindings$41, v_frontend_root$36, v_asset_root$17, v_dist_root$40, v__m_a_x__d_i_s_t__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$41, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$41, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$41, v__c_u_t_a_w_a_y__e_n_t_r_y$41, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$41, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$38, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$5, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$5, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$4, v_dist_files$41, v_dist_path_set$41, v_total_bytes$41, v_relative_path$2, expected$2, _$18, _bind$250, _bind$249, _cont$38, _err_cont$40));
            let _tmp$305;
            if (_bind$254.$tag === 1) {
              const _ok = _bind$254;
              _tmp$305 = _ok._0;
            } else {
              const _err$2 = _bind$254;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$306 = _tmp$305;
            if (_tmp$306.$tag === 1) {
              const _Some = _tmp$306;
              const _payload = _Some._0;
              _cont$38(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$40(_err);
        }, _err_cont$40);
        let _tmp$305;
        if (_bind$253.$tag === 1) {
          const _ok = _bind$253;
          _tmp$305 = _ok._0;
        } else {
          return _bind$253;
        }
        const _tmp$306 = _tmp$305;
        if (_tmp$306.$tag === 1) {
          const _Some = _tmp$306;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__39(_payload, bindings$41, v_frontend_root$36, v_asset_root$17, v_dist_root$40, v__m_a_x__d_i_s_t__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$41, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$41, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$41, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$41, v__c_u_t_a_w_a_y__e_n_t_r_y$41, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$41, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$38, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$5, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$5, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$4, v_dist_files$41, v_dist_path_set$41, v_total_bytes$41, v_relative_path$2, expected$2, _$18, _bind$250, _bind$249, _cont$38, _err_cont$40);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 41: {
        const _State_41 = _state$2;
        const _err_cont$41 = _State_41._25;
        const _cont$39 = _State_41._24;
        const v_page_styles = _State_41._23;
        const v_total_bytes$42 = _State_41._22;
        const v_runtime_paths = _State_41._21;
        const v_dist_path_set$42 = _State_41._20;
        const v_dist_files$42 = _State_41._19;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$5 = _State_41._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$6 = _State_41._17;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$6 = _State_41._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$39 = _State_41._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$42 = _State_41._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$42 = _State_41._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$42 = _State_41._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$42 = _State_41._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$42 = _State_41._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$42 = _State_41._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$42 = _State_41._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$42 = _State_41._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$42 = _State_41._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$42 = _State_41._5;
        const v_dist_root$41 = _State_41._4;
        const v_asset_root$18 = _State_41._3;
        const v_frontend_root$37 = _State_41._2;
        const bindings$42 = _State_41._1;
        const _tmp$307 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$42, "assert");
        const _tmp$308 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
        const _p$174 = (v_p) => {
          const _p$175 = "styles/";
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(v_p, "startsWith", [_p$175]), () => {
            const _p$176 = ".css";
            return _M0FP36vectie14moontown_2dweb6bridge4call(v_p, "endsWith", [_p$176]);
          });
        };
        const _bind$254 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_files$42, "filter", [_p$174]);
        let _tmp$309;
        if (_bind$254.$tag === 1) {
          const _ok = _bind$254;
          _tmp$309 = _ok._0;
        } else {
          return _bind$254;
        }
        const _bind$255 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$308, [_tmp$309]);
        let _tmp$310;
        if (_bind$255.$tag === 1) {
          const _ok = _bind$255;
          _tmp$310 = _ok._0;
        } else {
          return _bind$255;
        }
        const _tmp$311 = _tmp$310;
        const _p$175 = "standalone stylesheets must match their page references without shipping duplicate bundle sources";
        const _bind$256 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$307, "deepEqual", [_tmp$311, v_page_styles, _p$175]);
        if (_bind$256.$tag === 1) {
          const _ok = _bind$256;
          _ok._0;
        } else {
          return _bind$256;
        }
        const _bind$257 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_runtime_paths);
        const _bind$258 = _bind$257.len;
        const _bind$259 = _bind$257.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__37(0, bindings$42, v_frontend_root$37, v_asset_root$18, v_dist_root$41, v__m_a_x__d_i_s_t__b_y_t_e_s$42, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$42, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$42, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$42, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$42, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$42, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$42, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$42, v__c_u_t_a_w_a_y__e_n_t_r_y$42, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$42, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$39, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$6, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$6, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$5, v_dist_files$42, v_dist_path_set$42, v_total_bytes$42, _bind$258, _bind$259, _cont$39, _err_cont$41);
        continue _L;
      }
      case 42: {
        const _$42$for_42 = _state$2;
        const _err_cont$42 = _$42$for_42._27;
        const _cont$40 = _$42$for_42._26;
        const _bind$260 = _$42$for_42._25;
        const _bind$261 = _$42$for_42._24;
        const v_page_styles$2 = _$42$for_42._23;
        const v_total_bytes$43 = _$42$for_42._22;
        const v_runtime_paths$2 = _$42$for_42._21;
        const v_dist_path_set$43 = _$42$for_42._20;
        const v_dist_files$43 = _$42$for_42._19;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$6 = _$42$for_42._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$7 = _$42$for_42._17;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$7 = _$42$for_42._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$40 = _$42$for_42._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$43 = _$42$for_42._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$43 = _$42$for_42._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$43 = _$42$for_42._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$43 = _$42$for_42._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$43 = _$42$for_42._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$43 = _$42$for_42._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$43 = _$42$for_42._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$43 = _$42$for_42._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$43 = _$42$for_42._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$43 = _$42$for_42._5;
        const v_dist_root$42 = _$42$for_42._4;
        const v_asset_root$19 = _$42$for_42._3;
        const v_frontend_root$38 = _$42$for_42._2;
        const bindings$43 = _$42$for_42._1;
        const _$19 = _$42$for_42._0;
        if (_$19 < _bind$261) {
          const item_4590 = _bind$260[_$19];
          const _tmp$312 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$43, "readFile");
          const _bind$262 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$43, "path"), "join", [v_dist_root$42, item_4590]);
          let _tmp$313;
          if (_bind$262.$tag === 1) {
            const _ok = _bind$262;
            _tmp$313 = _ok._0;
          } else {
            return _bind$262;
          }
          const _tmp$314 = _tmp$313;
          const _p$176 = "utf8";
          const _bind$263 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$312, [_tmp$314, _p$176]);
          let _tmp$315;
          if (_bind$263.$tag === 1) {
            const _ok = _bind$263;
            _tmp$315 = _ok._0;
          } else {
            return _bind$263;
          }
          const _bind$264 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$315, (_cont_param$30) => {
            let _err;
            _L$2: {
              const _bind$265 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__43(_cont_param$30, bindings$43, v_frontend_root$38, v_asset_root$19, v_dist_root$42, v__m_a_x__d_i_s_t__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$43, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$43, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$43, v__c_u_t_a_w_a_y__e_n_t_r_y$43, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$43, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$40, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$7, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$7, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$6, v_dist_files$43, v_dist_path_set$43, v_runtime_paths$2, v_total_bytes$43, v_page_styles$2, _$19, _bind$261, _bind$260, _cont$40, _err_cont$42));
              let _tmp$316;
              if (_bind$265.$tag === 1) {
                const _ok = _bind$265;
                _tmp$316 = _ok._0;
              } else {
                const _err$2 = _bind$265;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$317 = _tmp$316;
              if (_tmp$317.$tag === 1) {
                const _Some = _tmp$317;
                const _payload = _Some._0;
                _cont$40(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$42(_err);
          }, _err_cont$42);
          let _tmp$316;
          if (_bind$264.$tag === 1) {
            const _ok = _bind$264;
            _tmp$316 = _ok._0;
          } else {
            return _bind$264;
          }
          const _tmp$317 = _tmp$316;
          if (_tmp$317.$tag === 1) {
            const _Some = _tmp$317;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__43(_payload, bindings$43, v_frontend_root$38, v_asset_root$19, v_dist_root$42, v__m_a_x__d_i_s_t__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$43, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$43, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$43, v__c_u_t_a_w_a_y__e_n_t_r_y$43, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$43, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$40, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$7, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$7, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$6, v_dist_files$43, v_dist_path_set$43, v_runtime_paths$2, v_total_bytes$43, v_page_styles$2, _$19, _bind$261, _bind$260, _cont$40, _err_cont$42);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__41(undefined, bindings$43, v_frontend_root$38, v_asset_root$19, v_dist_root$42, v__m_a_x__d_i_s_t__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$43, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$43, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$43, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$43, v__c_u_t_a_w_a_y__e_n_t_r_y$43, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$43, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$40, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$7, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$7, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$6, v_dist_files$43, v_dist_path_set$43, v_runtime_paths$2, v_total_bytes$43, v_page_styles$2, _cont$40, _err_cont$42);
          continue _L;
        }
      }
      case 43: {
        const _State_43 = _state$2;
        const _err_cont$43 = _State_43._28;
        const _cont$41 = _State_43._27;
        const _bind$262 = _State_43._26;
        const _bind$263 = _State_43._25;
        const _$20 = _State_43._24;
        const v_page_styles$3 = _State_43._23;
        const v_total_bytes$44 = _State_43._22;
        const v_runtime_paths$3 = _State_43._21;
        const v_dist_path_set$44 = _State_43._20;
        const v_dist_files$44 = _State_43._19;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$7 = _State_43._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$8 = _State_43._17;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$8 = _State_43._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$41 = _State_43._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$44 = _State_43._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$44 = _State_43._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$44 = _State_43._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$44 = _State_43._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$44 = _State_43._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$44 = _State_43._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$44 = _State_43._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$44 = _State_43._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$44 = _State_43._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$44 = _State_43._5;
        const v_dist_root$43 = _State_43._4;
        const v_asset_root$20 = _State_43._3;
        const v_frontend_root$39 = _State_43._2;
        const bindings$44 = _State_43._1;
        const _cont_param$30 = _State_43._0;
        const _tmp$312 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$176 = "href=[\"'](?:\\.\\/)?(styles\\/[^\"'?]+\\.css)";
        const _p$177 = "g";
        const _bind$264 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$30, "matchAll", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$312, [_p$176, _p$177])]);
        let _tmp$313;
        if (_bind$264.$tag === 1) {
          const _ok = _bind$264;
          _tmp$313 = _ok._0;
        } else {
          return _bind$264;
        }
        const _bind$265 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$313);
        const _bind$266 = _bind$265.len;
        const _bind$267 = _bind$265.buf;
        let _tmp$314 = 0;
        while (true) {
          const _$21 = _tmp$314;
          if (_$21 < _bind$266) {
            const item_4764 = _bind$267[_$21];
            const v_href = _M0FP36vectie14moontown_2dweb6bridge3get(item_4764, "1");
            const _bind$268 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page_styles$3, "add", [v_href]);
            if (_bind$268.$tag === 1) {
              const _ok = _bind$268;
              _ok._0;
            } else {
              return _bind$268;
            }
            _tmp$314 = _$21 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__42(_$20 + 1 | 0, bindings$44, v_frontend_root$39, v_asset_root$20, v_dist_root$43, v__m_a_x__d_i_s_t__b_y_t_e_s$44, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$44, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$44, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$44, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$44, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$44, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$44, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$44, v__c_u_t_a_w_a_y__e_n_t_r_y$44, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$44, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$41, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$8, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$8, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$7, v_dist_files$44, v_dist_path_set$44, v_runtime_paths$3, v_total_bytes$44, v_page_styles$3, _bind$263, _bind$262, _cont$41, _err_cont$43);
        continue _L;
      }
      case 44: {
        const _State_44 = _state$2;
        const _err_cont$44 = _State_44._25;
        const _cont$42 = _State_44._24;
        const v_total_bytes$45 = _State_44._23;
        const v_runtime_paths$4 = _State_44._22;
        const v_dist_path_set$45 = _State_44._21;
        const v_dist_files$45 = _State_44._20;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$8 = _State_44._19;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$9 = _State_44._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$9 = _State_44._17;
        const v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s = _State_44._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$42 = _State_44._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$45 = _State_44._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$45 = _State_44._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$45 = _State_44._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$45 = _State_44._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$45 = _State_44._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$45 = _State_44._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$45 = _State_44._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$45 = _State_44._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$45 = _State_44._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$45 = _State_44._5;
        const v_dist_root$44 = _State_44._4;
        const v_asset_root$21 = _State_44._3;
        const v_frontend_root$40 = _State_44._2;
        const bindings$45 = _State_44._1;
        const _bind$268 = _M0FP36vectie14moontown_2dweb6bridge7entries(v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s);
        const _bind$269 = _bind$268.len;
        const _bind$270 = _bind$268.buf;
        let _tmp$315 = 0;
        while (true) {
          const _$21 = _tmp$315;
          if (_$21 < _bind$269) {
            const item_4208 = _bind$270[_$21];
            const _tmp$316 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$45, "assert");
            const _bind$271 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$45, "has", [item_4208]);
            let _tmp$317;
            if (_bind$271.$tag === 1) {
              const _ok = _bind$271;
              _tmp$317 = _ok._0;
            } else {
              return _bind$271;
            }
            const _tmp$318 = _tmp$317;
            const _p$178 = `missing browser file: ${_M0FP36vectie14moontown_2dweb6bridge4text(item_4208)}`;
            const _bind$272 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$316, "ok", [_tmp$318, _p$178]);
            if (_bind$272.$tag === 1) {
              const _ok = _bind$272;
              _ok._0;
            } else {
              return _bind$272;
            }
            _tmp$315 = _$21 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$316 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$45, "assert");
        const _bind$271 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dist_path_set$45, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(bindings$45, "KNOWLEDGE_DOMAIN_CATALOG_TARGET")]);
        let _tmp$317;
        if (_bind$271.$tag === 1) {
          const _ok = _bind$271;
          _tmp$317 = _ok._0;
        } else {
          return _bind$271;
        }
        const _tmp$318 = _tmp$317;
        const _p$178 = `missing knowledge catalog: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$45, "KNOWLEDGE_DOMAIN_CATALOG_TARGET"))}`;
        const _bind$272 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$316, "ok", [_tmp$318, _p$178]);
        if (_bind$272.$tag === 1) {
          const _ok = _bind$272;
          _ok._0;
        } else {
          return _bind$272;
        }
        const _bind$273 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
        let v_page_styles$4;
        if (_bind$273.$tag === 1) {
          const _ok = _bind$273;
          v_page_styles$4 = _ok._0;
        } else {
          return _bind$273;
        }
        const _p$179 = (v_name) => {
          const _p$180 = ".html";
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(v_name, "endsWith", [_p$180]), () => {
            const _p$181 = "/";
            const _p$182 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_name, "includes", [_p$181]));
            return _p$182;
          });
        };
        const _bind$274 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s, "filter", [_p$179]);
        let _tmp$319;
        if (_bind$274.$tag === 1) {
          const _ok = _bind$274;
          _tmp$319 = _ok._0;
        } else {
          return _bind$274;
        }
        const _bind$275 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$319);
        const _bind$276 = _bind$275.len;
        const _bind$277 = _bind$275.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__42(0, bindings$45, v_frontend_root$40, v_asset_root$21, v_dist_root$44, v__m_a_x__d_i_s_t__b_y_t_e_s$45, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$45, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$45, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$45, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$45, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$45, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$45, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$45, v__c_u_t_a_w_a_y__e_n_t_r_y$45, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$45, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$42, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$9, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$9, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$8, v_dist_files$45, v_dist_path_set$45, v_runtime_paths$4, v_total_bytes$45, v_page_styles$4, _bind$276, _bind$277, _cont$42, _err_cont$44);
        continue _L;
      }
      case 45: {
        const _$42$for_45 = _state$2;
        const _err_cont$45 = _$42$for_45._27;
        const _cont$43 = _$42$for_45._26;
        const _bind$278 = _$42$for_45._25;
        const _bind$279 = _$42$for_45._24;
        const v_total_bytes$46 = _$42$for_45._23;
        const v_runtime_paths$5 = _$42$for_45._22;
        const v_dist_path_set$46 = _$42$for_45._21;
        const v_dist_files$46 = _$42$for_45._20;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$9 = _$42$for_45._19;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$10 = _$42$for_45._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$10 = _$42$for_45._17;
        const v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$2 = _$42$for_45._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$43 = _$42$for_45._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$46 = _$42$for_45._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$46 = _$42$for_45._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$46 = _$42$for_45._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$46 = _$42$for_45._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$46 = _$42$for_45._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$46 = _$42$for_45._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$46 = _$42$for_45._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$46 = _$42$for_45._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$46 = _$42$for_45._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$46 = _$42$for_45._5;
        const v_dist_root$45 = _$42$for_45._4;
        const v_asset_root$22 = _$42$for_45._3;
        const v_frontend_root$41 = _$42$for_45._2;
        const bindings$46 = _$42$for_45._1;
        const _$21 = _$42$for_45._0;
        if (_$21 < _bind$279) {
          const item_4097 = _bind$278[_$21];
          const _arg$29 = v_total_bytes$46.val;
          const _tmp$320 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$46, "stat");
          const _bind$280 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$46, "path"), "join", [v_dist_root$45, item_4097]);
          let _tmp$321;
          if (_bind$280.$tag === 1) {
            const _ok = _bind$280;
            _tmp$321 = _ok._0;
          } else {
            return _bind$280;
          }
          const _bind$281 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$320, [_tmp$321]);
          let _tmp$322;
          if (_bind$281.$tag === 1) {
            const _ok = _bind$281;
            _tmp$322 = _ok._0;
          } else {
            return _bind$281;
          }
          const _bind$282 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$322, (_cont_param$31) => {
            let _err;
            _L$2: {
              const _bind$283 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__46(_cont_param$31, bindings$46, v_frontend_root$41, v_asset_root$22, v_dist_root$45, v__m_a_x__d_i_s_t__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$46, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$46, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$46, v__c_u_t_a_w_a_y__e_n_t_r_y$46, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$46, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$43, v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$2, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$10, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$10, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$9, v_dist_files$46, v_dist_path_set$46, v_runtime_paths$5, v_total_bytes$46, _$21, _bind$279, _bind$278, _cont$43, _err_cont$45, _arg$29));
              let _tmp$323;
              if (_bind$283.$tag === 1) {
                const _ok = _bind$283;
                _tmp$323 = _ok._0;
              } else {
                const _err$2 = _bind$283;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$324 = _tmp$323;
              if (_tmp$324.$tag === 1) {
                const _Some = _tmp$324;
                const _payload = _Some._0;
                _cont$43(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$45(_err);
          }, _err_cont$45);
          let _tmp$323;
          if (_bind$282.$tag === 1) {
            const _ok = _bind$282;
            _tmp$323 = _ok._0;
          } else {
            return _bind$282;
          }
          const _tmp$324 = _tmp$323;
          if (_tmp$324.$tag === 1) {
            const _Some = _tmp$324;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__46(_payload, bindings$46, v_frontend_root$41, v_asset_root$22, v_dist_root$45, v__m_a_x__d_i_s_t__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$46, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$46, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$46, v__c_u_t_a_w_a_y__e_n_t_r_y$46, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$46, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$43, v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$2, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$10, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$10, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$9, v_dist_files$46, v_dist_path_set$46, v_runtime_paths$5, v_total_bytes$46, _$21, _bind$279, _bind$278, _cont$43, _err_cont$45, _arg$29);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__44(undefined, bindings$46, v_frontend_root$41, v_asset_root$22, v_dist_root$45, v__m_a_x__d_i_s_t__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$46, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$46, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$46, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$46, v__c_u_t_a_w_a_y__e_n_t_r_y$46, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$46, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$43, v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$2, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$10, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$10, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$9, v_dist_files$46, v_dist_path_set$46, v_runtime_paths$5, v_total_bytes$46, _cont$43, _err_cont$45);
          continue _L;
        }
      }
      case 46: {
        const _State_46 = _state$2;
        const _arg$29 = _State_46._29;
        const _err_cont$46 = _State_46._28;
        const _cont$44 = _State_46._27;
        const _bind$280 = _State_46._26;
        const _bind$281 = _State_46._25;
        const _$22 = _State_46._24;
        const v_total_bytes$47 = _State_46._23;
        const v_runtime_paths$6 = _State_46._22;
        const v_dist_path_set$47 = _State_46._21;
        const v_dist_files$47 = _State_46._20;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$10 = _State_46._19;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$11 = _State_46._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$11 = _State_46._17;
        const v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$3 = _State_46._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$44 = _State_46._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$47 = _State_46._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$47 = _State_46._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$47 = _State_46._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$47 = _State_46._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$47 = _State_46._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$47 = _State_46._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$47 = _State_46._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$47 = _State_46._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$47 = _State_46._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$47 = _State_46._5;
        const v_dist_root$46 = _State_46._4;
        const v_asset_root$23 = _State_46._3;
        const v_frontend_root$42 = _State_46._2;
        const bindings$47 = _State_46._1;
        const _cont_param$31 = _State_46._0;
        v_total_bytes$47.val = _M0FP36vectie14moontown_2dweb6bridge3add(_arg$29, _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$31, "size"));
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__45(_$22 + 1 | 0, bindings$47, v_frontend_root$42, v_asset_root$23, v_dist_root$46, v__m_a_x__d_i_s_t__b_y_t_e_s$47, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$47, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$47, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$47, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$47, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$47, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$47, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$47, v__c_u_t_a_w_a_y__e_n_t_r_y$47, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$47, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$44, v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$3, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$11, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$11, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$10, v_dist_files$47, v_dist_path_set$47, v_runtime_paths$6, v_total_bytes$47, _bind$281, _bind$280, _cont$44, _err_cont$46);
        continue _L;
      }
      case 47: {
        const _State_47 = _state$2;
        const _err_cont$47 = _State_47._23;
        const _cont$45 = _State_47._22;
        const v_dist_path_set$48 = _State_47._21;
        const v_dist_files$48 = _State_47._20;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$11 = _State_47._19;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$12 = _State_47._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$12 = _State_47._17;
        const v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$4 = _State_47._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$45 = _State_47._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$48 = _State_47._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$48 = _State_47._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$48 = _State_47._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$48 = _State_47._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$48 = _State_47._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$48 = _State_47._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$48 = _State_47._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$48 = _State_47._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$48 = _State_47._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$48 = _State_47._5;
        const v_dist_root$47 = _State_47._4;
        const v_asset_root$24 = _State_47._3;
        const v_frontend_root$43 = _State_47._2;
        const bindings$48 = _State_47._1;
        const _cont_param$32 = _State_47._0;
        const v_total_bytes$48 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        const _bind$282 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_dist_files$48);
        const _bind$283 = _bind$282.len;
        const _bind$284 = _bind$282.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS32310_2afor__45(0, bindings$48, v_frontend_root$43, v_asset_root$24, v_dist_root$47, v__m_a_x__d_i_s_t__b_y_t_e_s$48, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$48, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$48, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$48, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$48, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$48, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$48, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$48, v__c_u_t_a_w_a_y__e_n_t_r_y$48, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$48, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$45, v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$4, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$12, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$12, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$11, v_dist_files$48, v_dist_path_set$48, _cont_param$32, v_total_bytes$48, _bind$283, _bind$284, _cont$45, _err_cont$47);
        continue _L;
      }
      case 48: {
        const _State_48 = _state$2;
        const _err_cont$48 = _State_48._21;
        const _cont$46 = _State_48._20;
        const v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$12 = _State_48._19;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$13 = _State_48._18;
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$13 = _State_48._17;
        const v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$5 = _State_48._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$46 = _State_48._15;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$49 = _State_48._14;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$49 = _State_48._13;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$49 = _State_48._12;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$49 = _State_48._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$49 = _State_48._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$49 = _State_48._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$49 = _State_48._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$49 = _State_48._7;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$49 = _State_48._6;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$49 = _State_48._5;
        const v_dist_root$48 = _State_48._4;
        const v_asset_root$25 = _State_48._3;
        const v_frontend_root$44 = _State_48._2;
        const bindings$49 = _State_48._1;
        const _cont_param$33 = _State_48._0;
        const _bind$285 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [_cont_param$33]);
        let v_dist_path_set$49;
        if (_bind$285.$tag === 1) {
          const _ok = _bind$285;
          v_dist_path_set$49 = _ok._0;
        } else {
          return _bind$285;
        }
        const _bind$286 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$49, "runtimeAssetPaths"), [v_asset_root$25]);
        let _tmp$320;
        if (_bind$286.$tag === 1) {
          const _ok = _bind$286;
          _tmp$320 = _ok._0;
        } else {
          return _bind$286;
        }
        const _bind$287 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$320, (_cont_param$34) => {
          let _err;
          _L$2: {
            const _bind$288 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__47(_cont_param$34, bindings$49, v_frontend_root$44, v_asset_root$25, v_dist_root$48, v__m_a_x__d_i_s_t__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$49, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$49, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$49, v__c_u_t_a_w_a_y__e_n_t_r_y$49, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$49, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$46, v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$5, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$13, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$13, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$12, _cont_param$33, v_dist_path_set$49, _cont$46, _err_cont$48));
            let _tmp$321;
            if (_bind$288.$tag === 1) {
              const _ok = _bind$288;
              _tmp$321 = _ok._0;
            } else {
              const _err$2 = _bind$288;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$322 = _tmp$321;
            if (_tmp$322.$tag === 1) {
              const _Some = _tmp$322;
              const _payload = _Some._0;
              _cont$46(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$48(_err);
        }, _err_cont$48);
        let _tmp$321;
        if (_bind$287.$tag === 1) {
          const _ok = _bind$287;
          _tmp$321 = _ok._0;
        } else {
          return _bind$287;
        }
        const _tmp$322 = _tmp$321;
        if (_tmp$322.$tag === 1) {
          const _Some = _tmp$322;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__47(_payload, bindings$49, v_frontend_root$44, v_asset_root$25, v_dist_root$48, v__m_a_x__d_i_s_t__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$49, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$49, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$49, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$49, v__c_u_t_a_w_a_y__e_n_t_r_y$49, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$49, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$46, v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$5, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$13, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$13, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$12, _cont_param$33, v_dist_path_set$49, _cont$46, _err_cont$48);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_49 = _state$2;
        const _arg$30 = _State_49._19;
        const _err_cont$49 = _State_49._18;
        const _cont$47 = _State_49._17;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$47 = _State_49._16;
        const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$50 = _State_49._15;
        const v__c_u_t_a_w_a_y__e_n_t_r_y$50 = _State_49._14;
        const v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$50 = _State_49._13;
        const v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$50 = _State_49._12;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$50 = _State_49._11;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$50 = _State_49._10;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$50 = _State_49._9;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$50 = _State_49._8;
        const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$50 = _State_49._7;
        const v__m_a_x__d_i_s_t__b_y_t_e_s$50 = _State_49._6;
        const v_dist_root$49 = _State_49._5;
        const v_asset_root$26 = _State_49._4;
        const v_frontend_root$45 = _State_49._3;
        const v_files_under = _State_49._2;
        const bindings$50 = _State_49._1;
        const _cont_param$34 = _State_49._0;
        const _bind$288 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$30, "parse", [_cont_param$34]);
        let v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$6;
        if (_bind$288.$tag === 1) {
          const _ok = _bind$288;
          v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$6 = _ok._0;
        } else {
          return _bind$288;
        }
        const _p$180 = "/book-output/";
        const _p$181 = "/node_modules/";
        const _p$182 = "/watchers/";
        const v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$180, _p$181, _p$182]);
        const _tmp$323 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
        const _p$183 = "book-template-requests.json";
        const _p$184 = "civic-status.json";
        const _p$185 = "daemon.json";
        const _p$186 = "editor-pipeline.json";
        const _p$187 = "live-autonomy.json";
        const _p$188 = "live-digest.md";
        const _p$189 = "landmark-studio/interior-reference.jpg";
        const _p$190 = "module-projections.json";
        const _p$191 = "moondesk-bridge.json";
        const _p$192 = "operator-requests.json";
        const _p$193 = "standing-goals.json";
        const _p$194 = "town.json";
        const _p$195 = "visual-projection.json";
        const _bind$289 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$323, [_M0FP36vectie14moontown_2dweb6bridge4list([_p$183, _p$184, _p$185, _p$186, _p$187, _p$188, _p$189, _p$190, _p$191, _p$192, _p$193, _p$194, _p$195])]);
        let v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$14;
        if (_bind$289.$tag === 1) {
          const _ok = _bind$289;
          v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$14 = _ok._0;
        } else {
          return _bind$289;
        }
        const _tmp$324 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
        const _tmp$325 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$47]);
        const _tmp$326 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$50]);
        const _p$196 = "landmark-studio/equipment.js";
        const _tmp$327 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$196]);
        const _p$197 = "landmark-studio/equipment-campus.js";
        const _tmp$328 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$197]);
        const _p$198 = "landmark-studio/equipment-rendering.js";
        const _tmp$329 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$198]);
        const _tmp$330 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$50]);
        const _p$199 = "landmark-studio/fab-model.js";
        const _tmp$331 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$199]);
        const _p$200 = "landmark-studio/fab.js";
        const _tmp$332 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$200]);
        const _p$201 = "landmark-studio/models.js";
        const _tmp$333 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$201]);
        const _p$202 = "landmark-studio/navigation.json";
        const _tmp$334 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$202]);
        const _p$203 = "landmark-studio/vendor/moonrend-v1.js";
        const _bind$290 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$324, [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$325, _tmp$326, _tmp$327, _tmp$328, _tmp$329, _tmp$330, _tmp$331, _tmp$332, _tmp$333, _tmp$334, _M0FP36vectie14moontown_2dweb6bridge4list([_p$203])]))]);
        let v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$13;
        if (_bind$290.$tag === 1) {
          const _ok = _bind$290;
          v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$13 = _ok._0;
        } else {
          return _bind$290;
        }
        const _bind$291 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_files_under.val, [v_dist_root$49]);
        let _tmp$335;
        if (_bind$291.$tag === 1) {
          const _ok = _bind$291;
          _tmp$335 = _ok._0;
        } else {
          return _bind$291;
        }
        const _bind$292 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$335, (_cont_param$35) => {
          let _err;
          _L$2: {
            const _bind$293 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__48(_cont_param$35, bindings$50, v_frontend_root$45, v_asset_root$26, v_dist_root$49, v__m_a_x__d_i_s_t__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$50, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$50, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$50, v__c_u_t_a_w_a_y__e_n_t_r_y$50, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$50, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$47, v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$6, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$14, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$14, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$13, _cont$47, _err_cont$49));
            let _tmp$336;
            if (_bind$293.$tag === 1) {
              const _ok = _bind$293;
              _tmp$336 = _ok._0;
            } else {
              const _err$2 = _bind$293;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$337 = _tmp$336;
            if (_tmp$337.$tag === 1) {
              const _Some = _tmp$337;
              const _payload = _Some._0;
              _cont$47(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$49(_err);
        }, _err_cont$49);
        let _tmp$336;
        if (_bind$292.$tag === 1) {
          const _ok = _bind$292;
          _tmp$336 = _ok._0;
        } else {
          return _bind$292;
        }
        const _tmp$337 = _tmp$336;
        if (_tmp$337.$tag === 1) {
          const _Some = _tmp$337;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__48(_payload, bindings$50, v_frontend_root$45, v_asset_root$26, v_dist_root$49, v__m_a_x__d_i_s_t__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s$50, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s$50, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s$50, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s$50, v__c_u_t_a_w_a_y__e_n_t_r_y$50, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s$50, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s$47, v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s$6, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s$14, v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s$14, v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s$13, _cont$47, _err_cont$49);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS857(_cont, _state) {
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
          const item_3590 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path"), "posix"), "join", [v_relative_directory, _M0FP36vectie14moontown_2dweb6bridge3get(item_3590, "name")]);
          let v_relative_path;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            v_relative_path = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(item_3590, "isDirectory", []);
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
                const _bind$9 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS857(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__3(_cont_param, bindings, v_files_under, v_root, v_relative_directory, v_files$2, _, _bind$4, _bind$3, _err_cont, _arg));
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__3(_payload, bindings, v_files_under, v_root, v_relative_directory, v_files$2, _, _bind$4, _bind$3, _err_cont, _arg);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(item_3590, "isFile", []);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__2(undefined, bindings, v_files_under, v_root, v_relative_directory, v_files$2, _, _bind$4, _bind$3, _err_cont);
              continue _L;
            } else {
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__2(undefined, bindings, v_files_under, v_root, v_relative_directory, v_files$2, _, _bind$4, _bind$3, _err_cont);
              continue _L;
            }
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__0(undefined, v_files$2);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3279_2afor__1(_$2 + 1 | 0, bindings$2, v_files_under$2, v_root$2, v_relative_directory$2, v_files$3, _bind$6, _bind$5, _err_cont$2);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__2(undefined, bindings$3, v_files_under$3, v_root$3, v_relative_directory$3, v_files$4, _$3, _bind$8, _bind$7, _err_cont$3);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3279_2afor__1(0, bindings$4, v_files_under$4, v_root$4, v_relative_directory$4, v_files$5, _bind$12, _bind$13, _err_cont$4);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initialize(bindings) {
  return _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_files_under = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p = (v_root, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const v_relative_directory = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
        const _p$2 = "";
        return _p$2;
      });
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path"), "join", [v_root, v_relative_directory]);
      let v_directory;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_directory = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readdir"), [v_directory, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "withFileTypes", _1: true }], 1))]);
      let _tmp$2;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$2 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS857(_cont$2, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__4(_cont_param, bindings, v_files_under, v_root, v_relative_directory, _err_cont$2));
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$6;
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
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS857(_cont$2, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3278State__4(_payload, bindings, v_files_under, v_root, v_relative_directory, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_files_under.val = _p;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "dirname");
    const _p$2 = "..";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "resolve", [_tmp$3, _p$2]);
    let v_frontend_root;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_frontend_root = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
    const _p$3 = "../assets";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "resolve", [v_frontend_root, _p$3]);
    let v_asset_root;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_asset_root = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
    const _p$4 = "dist";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "join", [v_frontend_root, _p$4]);
    let v_dist_root;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_dist_root = _ok._0;
    } else {
      return _bind$5;
    }
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(74) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$5) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const v__m_a_x__d_i_s_t__b_y_t_e_s = _p$6;
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(460) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s = _p$7;
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(74) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s = _p$8;
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(30) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s = _p$9;
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(43) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s = _p$10;
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(32) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s = _p$11;
    const _p$12 = "equipment-workshop.js";
    const _p$13 = "equipment-workshop-core.js";
    const _p$14 = "equipment-workshop-layout.js";
    const _p$15 = "equipment-workshop-record.js";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13, _p$14, _p$15]);
    const _p$16 = (v_name) => {
      const _p$17 = `landmark-studio/${_M0FP36vectie14moontown_2dweb6bridge4text(v_name)}`;
      return _p$17;
    };
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "map", [_p$16]);
    let v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s = _ok._0;
    } else {
      return _bind$6;
    }
    const _p$17 = "trolley";
    const _p$18 = "vacuum";
    const _p$19 = "optics";
    const _p$20 = "wet";
    const _p$21 = "package";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18, _p$19, _p$20, _p$21]);
    const _p$22 = (v_family) => {
      const _p$23 = `landmark-studio/equipment-manufacturing-${_M0FP36vectie14moontown_2dweb6bridge4text(v_family)}.js`;
      return _p$23;
    };
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "map", [_p$22]);
    let v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s = _ok._0;
    } else {
      return _bind$7;
    }
    const _p$23 = "landmark-studio/equipment-cutaway.js";
    const v__c_u_t_a_w_a_y__e_n_t_r_y = _p$23;
    const _p$24 = "landmark-studio/equipment-cutaway-geometry.js";
    const v__t_r_o_l_l_e_y__r_i_g = _p$24;
    const _p$25 = "landmark-studio/equipment-cutaway-package-rig.js";
    const v__p_a_c_k_a_g_i_n_g__r_i_g = _p$25;
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _p$26 = "st";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _M0FP36vectie14moontown_2dweb6bridge4list([v__t_r_o_l_l_e_y__r_i_g])]);
    const _p$27 = "vacuum";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
    const _p$28 = "optics";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
    const _p$29 = "wet";
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
    const _p$30 = "package";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _M0FP36vectie14moontown_2dweb6bridge4list([v__p_a_c_k_a_g_i_n_g__r_i_g])]);
    const _p$31 = "test-cell";
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _M0FP36vectie14moontown_2dweb6bridge4list([v__p_a_c_k_a_g_i_n_g__r_i_g])])]);
    const _p$32 = (arg_0) => {
      const v_family = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_dependencies = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const _p$33 = `landmark-studio/equipment-cutaway-${_M0FP36vectie14moontown_2dweb6bridge4text(v_family)}.js`;
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, v_dependencies]);
    };
    const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "map", [_p$32]);
    let _tmp$15;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$15 = _ok._0;
    } else {
      return _bind$8;
    }
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$8, [_tmp$15]);
    let v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s = _ok._0;
    } else {
      return _bind$9;
    }
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([v__c_u_t_a_w_a_y__e_n_t_r_y]);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([v__t_r_o_l_l_e_y__r_i_g]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s, "keys", []);
    let _tmp$19;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$19 = _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "from", [_tmp$19]);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([v__p_a_c_k_a_g_i_n_g__r_i_g]);
    const _p$33 = "landmark-studio/equipment-cutaway-references.js";
    const v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$16, _tmp$17, _tmp$20, _tmp$21, _M0FP36vectie14moontown_2dweb6bridge4list([_p$33])]));
    const _arg = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$34 = "./verify-production-files.json";
    const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$23, [_p$34, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$24;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$24 = _ok._0;
    } else {
      return _bind$11;
    }
    const _tmp$25 = _tmp$24;
    const _p$35 = "utf8";
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$22, [_tmp$25, _p$35]);
    let _tmp$26;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _tmp$26 = _ok._0;
    } else {
      return _bind$12;
    }
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$26, (_cont_param) => {
      let _err;
      _L: {
        const _bind$14 = _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__49(_cont_param, bindings, v_files_under, v_frontend_root, v_asset_root, v_dist_root, v__m_a_x__d_i_s_t__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s, v__c_u_t_a_w_a_y__e_n_t_r_y, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s, _cont, _err_cont, _arg));
        let _tmp$27;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$27 = _ok._0;
        } else {
          const _err$2 = _bind$14;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$27;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _tmp$27 = _ok._0;
    } else {
      return _bind$13;
    }
    const _tmp$28 = _tmp$27;
    if (_tmp$28.$tag === 1) {
      const _Some = _tmp$28;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initializeN16_2aasync__driverS856(_cont, new _M0DTP36vectie14moontown_2dweb30verify__production__build__mjs72_24vectie_2fmoontown_2dweb_2fverify__production__build__mjs_2einitializeL5StateS3239State__49(_payload, bindings, v_files_under, v_frontend_root, v_asset_root, v_dist_root, v__m_a_x__d_i_s_t__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s, v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s, v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s, v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s, v__c_u_t_a_w_a_y__e_n_t_r_y, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s, v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s, _cont, _err_cont, _arg));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}

await _M0FP36vectie14moontown_2dweb30verify__production__build__mjs10initialize({meta: import.meta, "transformSync": townImport0["transformSync"], "vm": townImport1["default"], "assert": townImport2["default"], "reviewedTour": townImport3["reviewedTour"], "createHash": townImport4["createHash"], "readFile": townImport5["readFile"], "readdir": townImport5["readdir"], "stat": townImport5["stat"], "path": townImport6["default"], "AUTHORING_ONLY_ASSET_SEGMENTS": townImport7["AUTHORING_ONLY_ASSET_SEGMENTS"], "KNOWLEDGE_DOMAIN_CATALOG_TARGET": townImport7["KNOWLEDGE_DOMAIN_CATALOG_TARGET"], "resolveRuntimeAssetPath": townImport7["resolveRuntimeAssetPath"], "runtimeAssetPaths": townImport7["runtimeAssetPaths"]});
