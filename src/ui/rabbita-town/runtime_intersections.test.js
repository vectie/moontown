// Generated from src/ui/town-web/runtime_intersections_test_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:assert/strict"
import * as townImport1 from "node:fs/promises"
import * as townImport2 from "node:test"
import * as townImport3 from "./runtime_snapshots.js"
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
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb32runtime__intersections__test__js74_24vectie_2fmoontown_2dweb_2fruntime__intersections__test__js_2einitializeL5StateS1138State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb32runtime__intersections__test__js74_24vectie_2fmoontown_2dweb_2fruntime__intersections__test__js_2einitializeL5StateS1138State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb32runtime__intersections__test__js74_24vectie_2fmoontown_2dweb_2fruntime__intersections__test__js_2einitializeL5StateS1078State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb32runtime__intersections__test__js74_24vectie_2fmoontown_2dweb_2fruntime__intersections__test__js_2einitializeL5StateS1078State__0.prototype.$tag = 0;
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
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moontown_2dweb6bridge11null__value = _p;
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430 = 1;
function _M0FPB13consume4__acc(acc, input) {
  const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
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
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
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
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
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
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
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
  const _p$2 = self.buf;
  const old_cap = _p$2.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  const _tmp$2 = self.len;
  const _p$2 = self.buf;
  if (_tmp$2 === _p$2.length) {
    _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
  }
  const _p$3 = self.buf;
  const cap = _p$3.length;
  const _p$4 = self.head + self.len | 0;
  const write_idx = _p$4 >= cap ? _p$4 - cap | 0 : _p$4;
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
    const _p$2 = self.head + 1 | 0;
    const _p$3 = self.buf;
    const _p$4 = _p$3.length;
    self.head = _p$2 >= _p$4 ? _p$2 - _p$4 | 0 : _p$2;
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
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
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
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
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
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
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
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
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
        const _p$2 = _entry.key;
        _tmp$4 = _p$2.coro_id === key.coro_id;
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
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_p$2 === undefined) {
    return $panic();
  } else {
    const _p$3 = _p$2;
    return _p$3;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  return !(_p$2.len === 0);
}
function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  const n = _p$2.len;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
}
function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
  if (!(_p$2.size === 0)) {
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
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
  const _p$2 = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p$2 <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp$2 = _p$4 + 1 | 0;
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS784(_state) {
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
  const _p$2 = (data) => _M0FP36vectie14moontown_2dweb6bridge4list([true, data]);
  const _p$3 = (cause) => _M0FP36vectie14moontown_2dweb6bridge4list([false, cause]);
  const guarded = _M0FP36vectie14moontown_2dweb6bridge4call(promise, "then", [_p$2, _p$3]);
  const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(guarded, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, (_cont_param) => {
    let _err;
    _L: {
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS784(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS784(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS803(_state) {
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
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6reject(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$2]))));
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6reject(cause)));
}
function _M0FP36vectie14moontown_2dweb6bridge7promise(action) {
  const _p$2 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE((_cont, _err_cont) => {
    let _err;
    _L: {
      const _bind$3 = action(_cont, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS803(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS803(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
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
function _M0FP36vectie14moontown_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moontown_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moontown_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moontown_2dweb32runtime__intersections__test__js10initializeN16_2aasync__driverS843(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const v_page = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "0");
  const v_canvas = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "1");
  const v_surface = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "2");
  const v_bridge = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "3");
  const v_preview = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "4");
  const v_installations = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "5");
  const v_hud_css = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "6");
  const _p$2 = "ecosystem_contract_town_snapshot(";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page, "indexOf", [_p$2]);
  let v_compile;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_compile = _ok._0;
  } else {
    return _bind$3;
  }
  const _p$3 = "return draw_intersection_road_preview_frame(";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_canvas, "indexOf", [_p$3]);
  let v_preview_branch;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_preview_branch = _ok._0;
  } else {
    return _bind$4;
  }
  const _p$4 = "golden_draw_day_night(context, width, height, hour)";
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_canvas, "indexOf", [_p$4]);
  let v_normal_layers;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    v_normal_layers = _ok._0;
  } else {
    return _bind$5;
  }
  const _p$5 = "intersection_reference_draw_points(context, width, height)";
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_canvas, "indexOf", [_p$5]);
  let v_overlay;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    v_overlay = _ok._0;
  } else {
    return _bind$6;
  }
  const _p$6 = "golden_valley_accept_canvas_frame_with_runtime_eligibility(";
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_canvas, "indexOf", [_p$6]);
  let v_accepted_frame;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    v_accepted_frame = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_compile, 0, ">=");
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "ok", [_p$7]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$8 = "return render_energy_valley_intersection_reference_page";
  const _p$9 = "";
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "doesNotMatch", [v_page, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$8, _p$9])]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$10 = "render_golden_valley_canvas\\(\\s*dispatch,\\s*snapshot,\\s*town_canvas_view,\\s*tool=model\\.energy_tool,?\\s*\\)";
  const _p$11 = "";
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "match", [v_page, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$10, _p$11])]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$12 = "render_energy_valley_tool_dock\\(dispatch, model\\)";
  const _p$13 = "";
  const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "match", [v_page, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$12, _p$13])]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$14 = "follow_enabled:\\s*model\\.player_follow\\s*&&\\s*!intersection_preview\\s*&&\\s*!model\\.map_lab_open";
  const _p$15 = "";
  const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "match", [v_page, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_p$14, _p$15])]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$16 = "if intersection_preview \\{\\s+@html\\.nothing\\s+\\} else \\{\\s+render_metro_legend";
  const _p$17 = "";
  const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "match", [v_page, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$12, [_p$16, _p$17])]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$18 = "if intersection_preview \\{\\s+@html\\.nothing\\s+\\} else \\{\\s+render_player_walk_buttons";
  const _p$19 = "";
  const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "match", [v_page, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_p$18, _p$19])]);
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _ok._0;
  } else {
    return _bind$14;
  }
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$20 = "render_intersection_reference_legend\\(\\)";
  const _p$21 = "";
  const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "match", [v_page, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [_p$20, _p$21])]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$22 = "if onboarding && !model\\.energy_intro_open \\{\\s+render_policy_hall_map_entry\\(dispatch, model\\)\\s+\\} else \\{\\s+@html\\.nothing";
  const _p$23 = "";
  const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "match", [v_page, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$18, [_p$22, _p$23])]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_preview_branch, 0, ">=");
  const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "ok", [_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$24, () => {
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_preview_branch, v_normal_layers, "<");
    return _p$25;
  })]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_normal_layers, 0, ">=");
  const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$20, "ok", [_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$25, () => {
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_normal_layers, v_overlay, "<");
    return _p$26;
  })]);
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _ok._0;
  } else {
    return _bind$18;
  }
  const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_overlay, v_accepted_frame, "<");
  const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "ok", [_p$26]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$27 = "energy_valley_intersection_reference_requested\\(\\)";
  const _p$28 = "";
  const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$22, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$23, [_p$27, _p$28])]);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$29 = "cameraOnly";
  const _p$30 = "";
  const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$24, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$25, [_p$29, _p$30])]);
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _ok._0;
  } else {
    return _bind$21;
  }
  const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$31 = "alternative\\(@bridge.get\\(v_lifecycle.val, \"cameraOnly\"\\), \\(\\) =>\\s+v_moved";
  const _p$32 = "";
  const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$26, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$27, [_p$31, _p$32])]);
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _ok._0;
  } else {
    return _bind$22;
  }
  const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$33 = "let v_update_coordinate_readout [\\s\\S]{0,70}v_event";
  const _p$34 = "";
  const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$28, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$29, [_p$33, _p$34])]);
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _ok._0;
  } else {
    return _bind$23;
  }
  const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$35 = "let v_world_x[\\s\\S]{0,120}@bridge.add\\([\\s\\S]{0,90}number\\(v_projected_difference\\) \\/\\s+@bridge.number\\(@bridge.value\\(32\\)\\)[\\s\\S]{0,120}number\\(v_projected_sum\\) \\/\\s+@bridge.number\\(@bridge.value\\(16\\)\\)[\\s\\S]{0,96}\\/\\s+@bridge.number\\(@bridge.value\\(2\\)\\)";
  const _p$36 = "";
  const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$30, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$31, [_p$35, _p$36])]);
  if (_bind$24.$tag === 1) {
    const _ok = _bind$24;
    _ok._0;
  } else {
    return _bind$24;
  }
  const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$37 = "let v_world_y[\\s\\S]{0,220}number\\(v_projected_sum\\) \\/\\s+@bridge.number\\(@bridge.value\\(16\\)\\)[\\s\\S]{0,98}\\) -[\\s\\S]{0,125}number\\(v_projected_difference\\) \\/\\s+@bridge.number\\(@bridge.value\\(32\\)\\)[\\s\\S]{0,150}\\/\\s+@bridge.number\\(@bridge.value\\(2\\)\\)";
  const _p$38 = "";
  const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$32, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$33, [_p$37, _p$38])]);
  if (_bind$25.$tag === 1) {
    const _ok = _bind$25;
    _ok._0;
  } else {
    return _bind$25;
  }
  const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$39 = "energy-valley-coordinate-readout";
  const _p$40 = "";
  const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$34, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$35, [_p$39, _p$40])]);
  if (_bind$26.$tag === 1) {
    const _ok = _bind$26;
    _ok._0;
  } else {
    return _bind$26;
  }
  const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$41 = "if !view\\.intersection_preview \\{\\s+install_player_walk_keys\\(\\)";
  const _p$42 = "";
  const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$36, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$37, [_p$41, _p$42])]);
  if (_bind$27.$tag === 1) {
    const _ok = _bind$27;
    _ok._0;
  } else {
    return _bind$27;
  }
  const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$43 = "let canvas_attrs = @html\\.Attrs::build\\(\\)\\s+\\.aria_label\\(\\s+if view\\.intersection_preview";
  const _p$44 = "";
  const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$38, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$39, [_p$43, _p$44])]);
  if (_bind$28.$tag === 1) {
    const _ok = _bind$28;
    _ok._0;
  } else {
    return _bind$28;
  }
  const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$45 = "EnergyCanvasClick";
  const _p$46 = "";
  const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$40, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$41, [_p$45, _p$46])]);
  if (_bind$29.$tag === 1) {
    const _ok = _bind$29;
    _ok._0;
  } else {
    return _bind$29;
  }
  const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$47 = "remove\\(\\s+@bridge.global\\(\"globalThis\"\\),\\s+\"__moontownIntersectionStaticCanvas\"";
  const _p$48 = "";
  const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$42, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$43, [_p$47, _p$48])]);
  if (_bind$30.$tag === 1) {
    const _ok = _bind$30;
    _ok._0;
  } else {
    return _bind$30;
  }
  const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$49 = "remove\\(\\s+@bridge.global\\(\"globalThis\"\\),\\s+\"__moontownIntersectionWalkerEdges\"";
  const _p$50 = "";
  const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$44, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$45, [_p$49, _p$50])]);
  if (_bind$31.$tag === 1) {
    const _ok = _bind$31;
    _ok._0;
  } else {
    return _bind$31;
  }
  const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$51 = "reference_intersection_preview_graph_ready\\(\\)";
  const _p$52 = "";
  const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$46, "match", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$47, [_p$51, _p$52])]);
  if (_bind$32.$tag === 1) {
    const _ok = _bind$32;
    _ok._0;
  } else {
    return _bind$32;
  }
  const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$53 = "reference_intersection_source_branch_count\\(\\)";
  const _p$54 = "";
  const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$48, "match", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$49, [_p$53, _p$54])]);
  if (_bind$33.$tag === 1) {
    const _ok = _bind$33;
    _ok._0;
  } else {
    return _bind$33;
  }
  const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$55 = "\"totalGraphNodes\",\\s+\\),\\s+\\(\\) => @bridge.value\\(0\\)";
  const _p$56 = "";
  const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$50, "match", [v_bridge, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$51, [_p$55, _p$56])]);
  if (_bind$34.$tag === 1) {
    const _ok = _bind$34;
    _ok._0;
  } else {
    return _bind$34;
  }
  const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$57 = "return @bridge.add\\(\\s+v_verified,\\s+@bridge.or_else\\([\\s\\S]{0,100}\"previewGraph\"\\), \"routingNodes\"";
  const _p$58 = "";
  const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$52, "match", [v_bridge, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$53, [_p$57, _p$58])]);
  if (_bind$35.$tag === 1) {
    const _ok = _bind$35;
    _ok._0;
  } else {
    return _bind$35;
  }
  const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$59 = "equal\\(v_degree.val, @bridge.value\\(3\\)\\)[\\s\\S]{0,65}value\\(\"t\"\\)[\\s\\S]{0,92}equal\\(v_degree.val, @bridge.value\\(4\\)\\)[\\s\\S]{0,65}value\\(\"cross\"\\)";
  const _p$60 = "";
  const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$54, "match", [v_bridge, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$55, [_p$59, _p$60])]);
  if (_bind$36.$tag === 1) {
    const _ok = _bind$36;
    _ok._0;
  } else {
    return _bind$36;
  }
  const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$61 = "golden_screen_x\\(x, y, viewport_width\\)";
  const _p$62 = "";
  const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$56, "match", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$57, [_p$61, _p$62])]);
  if (_bind$37.$tag === 1) {
    const _ok = _bind$37;
    _ok._0;
  } else {
    return _bind$37;
  }
  const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$63 = "golden_screen_y\\(x, y, viewport_height\\)";
  const _p$64 = "";
  const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$58, "match", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$59, [_p$63, _p$64])]);
  if (_bind$38.$tag === 1) {
    const _ok = _bind$38;
    _ok._0;
  } else {
    return _bind$38;
  }
  const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$65 = "reference_tile_kind_at";
  const _p$66 = "";
  const _bind$39 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$60, "doesNotMatch", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$61, [_p$65, _p$66])]);
  if (_bind$39.$tag === 1) {
    const _ok = _bind$39;
    _ok._0;
  } else {
    return _bind$39;
  }
  const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$67 = "draw_intersection_reference_canvas";
  const _p$68 = "";
  const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$62, "doesNotMatch", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$63, [_p$67, _p$68])]);
  if (_bind$40.$tag === 1) {
    const _ok = _bind$40;
    _ok._0;
  } else {
    return _bind$40;
  }
  const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$69 = "render_intersection_reference_canvas";
  const _p$70 = "";
  const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$64, "doesNotMatch", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$65, [_p$69, _p$70])]);
  if (_bind$41.$tag === 1) {
    const _ok = _bind$41;
    _ok._0;
  } else {
    return _bind$41;
  }
  const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$71 = "render_energy_valley_intersection_reference_page";
  const _p$72 = "";
  const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$66, "doesNotMatch", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$67, [_p$71, _p$72])]);
  if (_bind$42.$tag === 1) {
    const _ok = _bind$42;
    _ok._0;
  } else {
    return _bind$42;
  }
  const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$69 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$73 = "golden_valley_clear_canvas_frame";
  const _p$74 = "";
  const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$68, "doesNotMatch", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$69, [_p$73, _p$74])]);
  if (_bind$43.$tag === 1) {
    const _ok = _bind$43;
    _ok._0;
  } else {
    return _bind$43;
  }
  const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$75 = "\\.on_click\\(";
  const _p$76 = "";
  const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$70, "doesNotMatch", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$71, [_p$75, _p$76])]);
  if (_bind$44.$tag === 1) {
    const _ok = _bind$44;
    _ok._0;
  } else {
    return _bind$44;
  }
  const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$77 = "class=\"metro-legend";
  const _p$78 = "";
  const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$72, "doesNotMatch", [v_surface, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$73, [_p$77, _p$78])]);
  if (_bind$45.$tag === 1) {
    const _ok = _bind$45;
    _ok._0;
  } else {
    return _bind$45;
  }
  const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$75 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$79 = "reference_intersection_preview_graph_ready\\(\\)";
  const _p$80 = "";
  const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$74, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$75, [_p$79, _p$80])]);
  if (_bind$46.$tag === 1) {
    const _ok = _bind$46;
    _ok._0;
  } else {
    return _bind$46;
  }
  const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$81 = "golden_draw_intersection_road_preview_graph";
  const _p$82 = "";
  const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$76, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$77, [_p$81, _p$82])]);
  if (_bind$47.$tag === 1) {
    const _ok = _bind$47;
    _ok._0;
  } else {
    return _bind$47;
  }
  const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$83 = "intersection_road_view_draw_static_cache";
  const _p$84 = "";
  const _bind$48 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$78, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$79, [_p$83, _p$84])]);
  if (_bind$48.$tag === 1) {
    const _ok = _bind$48;
    _ok._0;
  } else {
    return _bind$48;
  }
  const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$85 = "intersection_road_view_commit_static_cache";
  const _p$86 = "";
  const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$80, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$81, [_p$85, _p$86])]);
  if (_bind$49.$tag === 1) {
    const _ok = _bind$49;
    _ok._0;
  } else {
    return _bind$49;
  }
  const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$87 = "intersection_road_preview_water_cache";
  const _p$88 = "";
  const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$82, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$83, [_p$87, _p$88])]);
  if (_bind$50.$tag === 1) {
    const _ok = _bind$50;
    _ok._0;
  } else {
    return _bind$50;
  }
  const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$89 = "Water retains its original animation";
  const _p$90 = "";
  const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$84, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$85, [_p$89, _p$90])]);
  if (_bind$51.$tag === 1) {
    const _ok = _bind$51;
    _ok._0;
  } else {
    return _bind$51;
  }
  const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$91 = "intersection_road_preview_installation_cache";
  const _p$92 = "";
  const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$86, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$87, [_p$91, _p$92])]);
  if (_bind$52.$tag === 1) {
    const _ok = _bind$52;
    _ok._0;
  } else {
    return _bind$52;
  }
  const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$93 = "intersection_road_preview_depth_cache";
  const _p$94 = "";
  const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$88, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$89, [_p$93, _p$94])]);
  if (_bind$53.$tag === 1) {
    const _ok = _bind$53;
    _ok._0;
  } else {
    return _bind$53;
  }
  const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$95 = "benchmark-skip";
  const _p$96 = "";
  const _bind$54 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$90, "doesNotMatch", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$91, [_p$95, _p$96])]);
  if (_bind$54.$tag === 1) {
    const _ok = _bind$54;
    _ok._0;
  } else {
    return _bind$54;
  }
  const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$97 = "town_snapshot_installation_on_screen";
  const _p$98 = "";
  const _bind$55 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$92, "match", [v_installations, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$93, [_p$97, _p$98])]);
  if (_bind$55.$tag === 1) {
    const _ok = _bind$55;
    _ok._0;
  } else {
    return _bind$55;
  }
  const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$99 = "let margin = 240\\.0";
  const _p$100 = "";
  const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$94, "match", [v_installations, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$95, [_p$99, _p$100])]);
  if (_bind$56.$tag === 1) {
    const _ok = _bind$56;
    _ok._0;
  } else {
    return _bind$56;
  }
  const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$101 = "get\\(v_edge, \"bridgeSpans\"\\)";
  const _p$102 = "";
  const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$96, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$97, [_p$101, _p$102])]);
  if (_bind$57.$tag === 1) {
    const _ok = _bind$57;
    _ok._0;
  } else {
    return _bind$57;
  }
  const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$103 = "golden_draw_tile\\(";
  const _p$104 = "";
  const _bind$58 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$98, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$99, [_p$103, _p$104])]);
  if (_bind$58.$tag === 1) {
    const _ok = _bind$58;
    _ok._0;
  } else {
    return _bind$58;
  }
  const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$105 = "presentation_ready,\\s+false,\\s+terrain_override";
  const _p$106 = "";
  const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$100, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$101, [_p$105, _p$106])]);
  if (_bind$59.$tag === 1) {
    const _ok = _bind$59;
    _ok._0;
  } else {
    return _bind$59;
  }
  const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$107 = "town_snapshot_canvas_transport_base_terrain";
  const _p$108 = "";
  const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$102, "doesNotMatch", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$103, [_p$107, _p$108])]);
  if (_bind$60.$tag === 1) {
    const _ok = _bind$60;
    _ok._0;
  } else {
    return _bind$60;
  }
  const _tmp$104 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$109 = "fn golden_canonical_old_map_terrain";
  const _p$110 = "";
  const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$104, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$105, [_p$109, _p$110])]);
  if (_bind$61.$tag === 1) {
    const _ok = _bind$61;
    _ok._0;
  } else {
    return _bind$61;
  }
  const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$111 = "fn golden_draw_canonical_old_map_terrain";
  const _p$112 = "";
  const _bind$62 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$106, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$107, [_p$111, _p$112])]);
  if (_bind$62.$tag === 1) {
    const _ok = _bind$62;
    _ok._0;
  } else {
    return _bind$62;
  }
  const _tmp$108 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$113 = "else if terrain == \"road\"";
  const _p$114 = "";
  const _bind$63 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$108, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$109, [_p$113, _p$114])]);
  if (_bind$63.$tag === 1) {
    const _ok = _bind$63;
    _ok._0;
  } else {
    return _bind$63;
  }
  const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$111 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$115 = "presentation_ready,\\s+true,\\s+None,\\s+x,\\s+y";
  const _p$116 = "";
  const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$110, "match", [v_canvas, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$111, [_p$115, _p$116])]);
  if (_bind$64.$tag === 1) {
    const _ok = _bind$64;
    _ok._0;
  } else {
    return _bind$64;
  }
  const _tmp$112 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$113 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$117 = "intersection_road_view_stale_ground_cells";
  const _p$118 = "";
  const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$112, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$113, [_p$117, _p$118])]);
  if (_bind$65.$tag === 1) {
    const _ok = _bind$65;
    _ok._0;
  } else {
    return _bind$65;
  }
  const _tmp$114 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$115 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$119 = "intersection_road_view_stale_ground_terrain";
  const _p$120 = "";
  const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$114, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$115, [_p$119, _p$120])]);
  if (_bind$66.$tag === 1) {
    const _ok = _bind$66;
    _ok._0;
  } else {
    return _bind$66;
  }
  const _tmp$116 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$117 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$121 = "terrain_override";
  const _p$122 = "";
  const _bind$67 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$116, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$117, [_p$121, _p$122])]);
  if (_bind$67.$tag === 1) {
    const _ok = _bind$67;
    _ok._0;
  } else {
    return _bind$67;
  }
  const _tmp$118 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$119 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$123 = "intersection_road_preview_installation_visible";
  const _p$124 = "";
  const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$118, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$119, [_p$123, _p$124])]);
  if (_bind$68.$tag === 1) {
    const _ok = _bind$68;
    _ok._0;
  } else {
    return _bind$68;
  }
  const _tmp$120 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$125 = "golden_draw_town_snapshot_installations";
  const _p$126 = "";
  const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$120, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$121, [_p$125, _p$126])]);
  if (_bind$69.$tag === 1) {
    const _ok = _bind$69;
    _ok._0;
  } else {
    return _bind$69;
  }
  const _tmp$122 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$123 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$127 = "intersection_road_preview_graph_walkers";
  const _p$128 = "";
  const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$122, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$123, [_p$127, _p$128])]);
  if (_bind$70.$tag === 1) {
    const _ok = _bind$70;
    _ok._0;
  } else {
    return _bind$70;
  }
  const _tmp$124 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$125 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$129 = "reference_intersection_preview_graph_walker_coordinate";
  const _p$130 = "";
  const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$124, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$125, [_p$129, _p$130])]);
  if (_bind$71.$tag === 1) {
    const _ok = _bind$71;
    _ok._0;
  } else {
    return _bind$71;
  }
  const _tmp$126 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$127 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$131 = "town_snapshot_canvas_agents";
  const _p$132 = "";
  const _bind$72 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$126, "doesNotMatch", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$127, [_p$131, _p$132])]);
  if (_bind$72.$tag === 1) {
    const _ok = _bind$72;
    _ok._0;
  } else {
    return _bind$72;
  }
  const _tmp$128 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$129 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$133 = "intersection_road_preview_buildings_by_depth";
  const _p$134 = "";
  const _bind$73 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$128, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$129, [_p$133, _p$134])]);
  if (_bind$73.$tag === 1) {
    const _ok = _bind$73;
    _ok._0;
  } else {
    return _bind$73;
  }
  const _tmp$130 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$131 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$135 = "intersection_road_preview_curated_buildings";
  const _p$136 = "";
  const _bind$74 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$130, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$131, [_p$135, _p$136])]);
  if (_bind$74.$tag === 1) {
    const _ok = _bind$74;
    _ok._0;
  } else {
    return _bind$74;
  }
  const _tmp$132 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$133 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$137 = "intersection_road_preview_building_land_cells";
  const _p$138 = "";
  const _bind$75 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$132, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$133, [_p$137, _p$138])]);
  if (_bind$75.$tag === 1) {
    const _ok = _bind$75;
    _ok._0;
  } else {
    return _bind$75;
  }
  const _tmp$134 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$135 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$139 = "building_land_cells";
  const _p$140 = "";
  const _bind$76 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$134, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$135, [_p$139, _p$140])]);
  if (_bind$76.$tag === 1) {
    const _ok = _bind$76;
    _ok._0;
  } else {
    return _bind$76;
  }
  const _p$141 = "match building_land_cells.get(key)";
  const _bind$77 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_preview, "indexOf", [_p$141]);
  let v_lot_land_override;
  if (_bind$77.$tag === 1) {
    const _ok = _bind$77;
    v_lot_land_override = _ok._0;
  } else {
    return _bind$77;
  }
  const _p$142 = "None if road is Some(_)";
  const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_preview, "indexOf", [_p$142]);
  let v_stale_road_fallback;
  if (_bind$78.$tag === 1) {
    const _ok = _bind$78;
    v_stale_road_fallback = _ok._0;
  } else {
    return _bind$78;
  }
  const _tmp$136 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$143 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_lot_land_override, 0, ">=");
  const _bind$79 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$136, "ok", [_p$143]);
  if (_bind$79.$tag === 1) {
    const _ok = _bind$79;
    _ok._0;
  } else {
    return _bind$79;
  }
  const _tmp$137 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$144 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_stale_road_fallback, v_lot_land_override, ">");
  const _bind$80 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$137, "ok", [_p$144]);
  if (_bind$80.$tag === 1) {
    const _ok = _bind$80;
    _ok._0;
  } else {
    return _bind$80;
  }
  const _tmp$138 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$139 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$145 = "land_type";
  const _p$146 = "";
  const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$138, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$139, [_p$145, _p$146])]);
  if (_bind$81.$tag === 1) {
    const _ok = _bind$81;
    _ok._0;
  } else {
    return _bind$81;
  }
  const _tmp$140 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$141 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$147 = "golden_draw_intersection_road_preview_building_lot";
  const _p$148 = "";
  const _bind$82 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$140, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$141, [_p$147, _p$148])]);
  if (_bind$82.$tag === 1) {
    const _ok = _bind$82;
    _ok._0;
  } else {
    return _bind$82;
  }
  const _tmp$142 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$143 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$149 = "previewBuildings|PreviewBuildingsValidated";
  const _p$150 = "";
  const _bind$83 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$142, "doesNotMatch", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$143, [_p$149, _p$150])]);
  if (_bind$83.$tag === 1) {
    const _ok = _bind$83;
    _ok._0;
  } else {
    return _bind$83;
  }
  const _tmp$144 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$145 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$151 = "buildings\\.sort_by\\(\\(left, right\\) => left\\.id\\.compare\\(right\\.id\\)\\)";
  const _p$152 = "";
  const _bind$84 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$144, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$145, [_p$151, _p$152])]);
  if (_bind$84.$tag === 1) {
    const _ok = _bind$84;
    _ok._0;
  } else {
    return _bind$84;
  }
  const _tmp$146 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$147 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$153 = "golden_draw_spring_civic_building_asset";
  const _p$154 = "";
  const _bind$85 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$146, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$147, [_p$153, _p$154])]);
  if (_bind$85.$tag === 1) {
    const _ok = _bind$85;
    _ok._0;
  } else {
    return _bind$85;
  }
  const _tmp$148 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$149 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$155 = "golden_draw_intersection_road_preview_building_shadow";
  const _p$156 = "";
  const _bind$86 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$148, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$149, [_p$155, _p$156])]);
  if (_bind$86.$tag === 1) {
    const _ok = _bind$86;
    _ok._0;
  } else {
    return _bind$86;
  }
  const _tmp$150 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$151 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$157 = "call\\(v_context, \"clip\", \\[\\]\\)";
  const _p$158 = "";
  const _bind$87 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$150, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$151, [_p$157, _p$158])]);
  if (_bind$87.$tag === 1) {
    const _ok = _bind$87;
    _ok._0;
  } else {
    return _bind$87;
  }
  const _tmp$152 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$153 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$159 = "golden_draw_reference_building_shadow";
  const _p$160 = "";
  const _bind$88 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$152, "doesNotMatch", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$153, [_p$159, _p$160])]);
  if (_bind$88.$tag === 1) {
    const _ok = _bind$88;
    _ok._0;
  } else {
    return _bind$88;
  }
  const _tmp$154 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$155 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$161 = "town_snapshot_canvas_buildings";
  const _p$162 = "";
  const _bind$89 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$154, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$155, [_p$161, _p$162])]);
  if (_bind$89.$tag === 1) {
    const _ok = _bind$89;
    _ok._0;
  } else {
    return _bind$89;
  }
  const _tmp$156 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$157 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$163 = "golden_draw_building\\(";
  const _p$164 = "";
  const _bind$90 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$156, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$157, [_p$163, _p$164])]);
  if (_bind$90.$tag === 1) {
    const _ok = _bind$90;
    _ok._0;
  } else {
    return _bind$90;
  }
  const _tmp$158 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$159 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$165 = "Some\\(road\\) if road\\.custom";
  const _p$166 = "";
  const _bind$91 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$158, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$159, [_p$165, _p$166])]);
  if (_bind$91.$tag === 1) {
    const _ok = _bind$91;
    _ok._0;
  } else {
    return _bind$91;
  }
  const _tmp$160 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$161 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$167 = "golden_draw_road_overlay_tile\\(";
  const _p$168 = "";
  const _bind$92 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$160, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$161, [_p$167, _p$168])]);
  if (_bind$92.$tag === 1) {
    const _ok = _bind$92;
    _ok._0;
  } else {
    return _bind$92;
  }
  const _tmp$162 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$163 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$169 = "golden_draw_ecosystem_place_layer\\(";
  const _p$170 = "";
  const _bind$93 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$162, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$163, [_p$169, _p$170])]);
  if (_bind$93.$tag === 1) {
    const _ok = _bind$93;
    _ok._0;
  } else {
    return _bind$93;
  }
  const _tmp$164 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$165 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$171 = "golden_draw_weather";
  const _p$172 = "";
  const _bind$94 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$164, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$165, [_p$171, _p$172])]);
  if (_bind$94.$tag === 1) {
    const _ok = _bind$94;
    _ok._0;
  } else {
    return _bind$94;
  }
  const _tmp$166 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$167 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$173 = "golden_draw_day_night";
  const _p$174 = "";
  const _bind$95 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$166, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$167, [_p$173, _p$174])]);
  if (_bind$95.$tag === 1) {
    const _ok = _bind$95;
    _ok._0;
  } else {
    return _bind$95;
  }
  const _tmp$168 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$169 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$175 = "golden_draw_energy_valley_coordinate_grid";
  const _p$176 = "";
  const _bind$96 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$168, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$169, [_p$175, _p$176])]);
  if (_bind$96.$tag === 1) {
    const _ok = _bind$96;
    _ok._0;
  } else {
    return _bind$96;
  }
  const _tmp$170 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$171 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$177 = "golden_valley_clear_canvas_frame\\(\\)";
  const _p$178 = "";
  const _bind$97 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$170, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$171, [_p$177, _p$178])]);
  if (_bind$97.$tag === 1) {
    const _ok = _bind$97;
    _ok._0;
  } else {
    return _bind$97;
  }
  const _tmp$172 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$173 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$179 = "golden_draw_(?:bridge_detail|town_snapshot_metro|selected_town_snapshot_relations|active_ecosystem_exchanges|ecosystem_pedestrian_spurs)";
  const _p$180 = "";
  const _bind$98 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$172, "doesNotMatch", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$173, [_p$179, _p$180])]);
  if (_bind$98.$tag === 1) {
    const _ok = _bind$98;
    _ok._0;
  } else {
    return _bind$98;
  }
  const _tmp$174 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$175 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$181 = "golden_valley_accept_canvas_frame_with_runtime_eligibility\\(snapshot, false\\)";
  const _p$182 = "";
  const _bind$99 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$174, "match", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$175, [_p$181, _p$182])]);
  if (_bind$99.$tag === 1) {
    const _ok = _bind$99;
    _ok._0;
  } else {
    return _bind$99;
  }
  const _tmp$176 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$177 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$183 = "\\.intersection-reference-legend \\{";
  const _p$184 = "";
  const _bind$100 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$176, "match", [v_hud_css, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$177, [_p$183, _p$184])]);
  if (_bind$100.$tag === 1) {
    const _ok = _bind$100;
    _ok._0;
  } else {
    return _bind$100;
  }
  const _tmp$178 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$179 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$185 = "\\.intersection-reference-coordinate \\{";
  const _p$186 = "";
  const _bind$101 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$178, "match", [v_hud_css, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$179, [_p$185, _p$186])]);
  if (_bind$101.$tag === 1) {
    const _ok = _bind$101;
    _ok._0;
  } else {
    return _bind$101;
  }
  const _tmp$180 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$181 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$187 = "right: calc\\(12px \\+ var\\(--town-safe-right\\)\\);";
  const _p$188 = "";
  const _bind$102 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$180, "match", [v_hud_css, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$181, [_p$187, _p$188])]);
  if (_bind$102.$tag === 1) {
    const _ok = _bind$102;
    _ok._0;
  } else {
    return _bind$102;
  }
  const _tmp$182 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$183 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$189 = "\\.intersection-reference-badge,\\n\\s+\\.intersection-reference-detail \\{\\n\\s+display: none;";
  const _p$190 = "";
  const _bind$103 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$182, "match", [v_hud_css, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$183, [_p$189, _p$190])]);
  if (_bind$103.$tag === 1) {
    const _ok = _bind$103;
    _ok._0;
  } else {
    return _bind$103;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb32runtime__intersections__test__js10initializeN16_2aasync__driverS844(_state) {
  const _State_0 = _state;
  const _arg = _State_0._4;
  const v_intersection_fixture = _State_0._3;
  const v_canonical_intersection_asset = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg, "parse", [_cont_param]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  v_canonical_intersection_asset.val = _tmp$2;
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$2 = "strict v2 fixture is accepted only as authoring preview evidence";
  const _p$3 = () => {
    const v_fixture = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "schema");
    const _p$4 = "moontown.wenyu_reference_intersections.v2";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "equal", [_tmp$5, _p$4]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Reflect");
    const _p$5 = "previewBuildings";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "equal", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "has", [v_fixture, _p$5]), false]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "previewGraph"), "method");
    const _p$6 = "exact-seed 8-neighbor source-skeleton geodesics, unique-segment union, degree-not-two routing-node compression";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "equal", [_tmp$9, _p$6]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "previewGraph"), "metrics"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "nodes", _1: 145 }, { _0: "routingNodes", _1: 38 }, { _0: "totalGraphNodes", _1: 183 }, { _0: "edges", _1: 216 }, { _0: "components", _1: 1 }, { _0: "cycleRank", _1: 34 }, { _0: "terminalsOmitted", _1: 160 }, { _0: "unrepresentedVerifiedArms", _1: 193 }, { _0: "bridges", _1: 5 }, { _0: "bridgeEvidenceVertices", _1: 66 }, { _0: "bridgeSpanVertices", _1: 68 }, { _0: "sourceSegments", _1: 14141 }, { _0: "enclosedBlocks", _1: 34 }, { _0: "waterConflicts", _1: 0 }], 14))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersectionPoints"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, [])]), true]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, [])]), true]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections");
    const object_1585 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1585, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, [])]);
    const object_1647 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1647, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []), "authoringCalibration")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_1647, "runtimeEligible", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_1585, "authoringCalibration", object_1647);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [object_1585]), false]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$2, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$4 = "intersection validator rejects duplicate ids and coordinates";
  const _p$5 = () => {
    const v_duplicate_id = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_id, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "id", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_id, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "id"));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_duplicate_id]), false]);
    const v_duplicate_coordinate = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_coordinate, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "xMillis", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_coordinate, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "xMillis"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_coordinate, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "yMillis", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_coordinate, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "yMillis"));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_duplicate_coordinate]), false]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$4, _p$5]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$6 = "intersection validator rejects kind, arm, and metric drift";
  const _p$7 = () => {
    const v_wrong_arms = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wrong_arms, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "externalArms", 4);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_wrong_arms]), false]);
    const v_wrong_metrics = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wrong_metrics, "metrics"), "semanticConfidence"), "high", 32);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_wrong_metrics]), false]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$6, _p$7]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$8 = "intersection confidence is derived from the locked distance thresholds";
  const _p$9 = () => {
    const v_wrong_confidence = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wrong_confidence, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "semanticEvidence");
    const _p$10 = "review";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "confidence", _p$10);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_wrong_confidence]), false]);
    const v_applied_calibration = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_applied_calibration, "authoringCalibration"), "appliedToPoints", true);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_applied_calibration]), false]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$8, _p$9]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$10 = "acceptance clears invalid points instead of exposing them";
  const _p$11 = () => {
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const object_3313 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3313, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, [])]);
    const _p$12 = "wrong-schema";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3313, "schema", _p$12);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "__wenyuReferenceIntersections", object_3313);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "acceptWenyuReferenceIntersections"), []), false]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionsValidated"), false]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionPreviewGraphValidated"), false]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersections"), _M0FP36vectie14moontown_2dweb6bridge11null__value]);
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersections");
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionsValidated");
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionPreviewGraphValidated");
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$10, _p$11]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$12 = "rejected v2 graph keeps valid points available for old-map fallback";
  const _p$13 = () => {
    const v_invalid_graph = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_invalid_graph, "previewGraph"), "metrics"), "waterConflicts", 1);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersections", v_invalid_graph);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "acceptWenyuReferenceIntersections"), []), false]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionsValidated"), true]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionPreviewGraphValidated"), false]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersections"), v_invalid_graph]);
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersections");
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionsValidated");
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionPreviewGraphValidated");
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$12, _p$13]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$14 = "preview graph rejects topology, endpoint, bridge, and metric drift";
  const _p$15 = () => {
    const v_unknown_endpoint = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_unknown_endpoint, "previewGraph"), "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$16 = "junction-999";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "from", _p$16);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_unknown_endpoint]), false]);
    const v_endpoint_drift = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_endpoint_drift, "previewGraph"), "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "pathMillis"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(0), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_endpoint_drift, "previewGraph"), "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "pathMillis"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), 1));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_endpoint_drift]), false]);
    const v_duplicate_edge = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_edge, "previewGraph"), "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "id", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_edge, "previewGraph"), "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "id"));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_duplicate_edge]), false]);
    const v_invalid_bridge = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_invalid_bridge, "previewGraph"), "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "bridgeSpans", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fromIndex", _1: 0 }, { _0: "toIndex", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_invalid_bridge, "previewGraph"), "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "pathMillis"), "length") }], 2))]));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_invalid_bridge]), false]);
    const v_overlapping_bridge = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_overlapping_bridge, "previewGraph"), "edges");
    const _p$17 = (v_edge) => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "pathMillis"), "length"), 4, ">=");
      return _p$18;
    };
    const v_bridge_edge = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "find", [_p$17]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "ok", [v_bridge_edge]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_bridge_edge, "bridgeSpans", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fromIndex", _1: 0 }, { _0: "toIndex", _1: 2 }], 2)), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fromIndex", _1: 2 }, { _0: "toIndex", _1: 3 }], 2))]));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_overlapping_bridge]), false]);
    const v_metric_drift = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric_drift, "previewGraph"), "metrics"), "cycleRank", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric_drift, "previewGraph"), "metrics"), "cycleRank"), 1));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_metric_drift]), false]);
    const v_simplified_chord = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_simplified_chord, "previewGraph"), "edges");
    const _p$18 = (v_edge) => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "pathMillis"), "length"), 2, ">");
      return _p$19;
    };
    const v_chord = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "find", [_p$18]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "ok", [v_chord]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_chord, "pathMillis"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge4text(0), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_chord, "pathMillis"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), 155));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_simplified_chord]), false]);
    const v_invented_microstep = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_invented_microstep, "previewGraph"), "edges");
    const _p$19 = (v_edge) => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "pathMillis"), "length"), 2, ">");
      return _p$20;
    };
    const v_microstep = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "find", [_p$19]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "ok", [v_microstep]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_microstep, "pathMillis"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge4text(0), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_microstep, "pathMillis"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), 1));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_microstep, "pathMillis"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge4text(1), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_microstep, "pathMillis"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_invented_microstep]), false]);
    const v_source_length_drift = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_source_length_drift, "previewGraph"), "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "sourceLengthPixels", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_source_length_drift, "previewGraph"), "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "sourceLengthPixels"), 1));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_source_length_drift]), false]);
    const v_overstated_confidence = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_overstated_confidence, "points");
    const _p$20 = (v_point) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "semanticEvidence"), "confidence")]);
    const v_confidence_by_point = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "map", [_p$20])]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_overstated_confidence, "previewGraph"), "edges");
    const _p$21 = (v_edge) => {
      const _p$22 = "medium";
      const _p$23 = "review";
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _p$23]), "includes", [_M0FP36vectie14moontown_2dweb6bridge4call(v_confidence_by_point, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "from")])]), () => {
        const _p$24 = "medium";
        const _p$25 = "review";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25]), "includes", [_M0FP36vectie14moontown_2dweb6bridge4call(v_confidence_by_point, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "to")])]);
      });
    };
    const v_lower_confidence_edge = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "find", [_p$21]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "ok", [v_lower_confidence_edge]);
    const _p$22 = "high";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_lower_confidence_edge, "confidence", _p$22);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_overstated_confidence]), false]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$14, _p$15]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$16 = "routing nodes are strict, unique, in bounds, and used by the graph";
  const _p$17 = () => {
    const v_fixture = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "previewGraph"), "routingNodes")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "previewGraph"), "routingNodes"), "length"), 0);
      return _p$19;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "ok", [true]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_wrong_reason = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wrong_reason, "previewGraph"), "routingNodes"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$19 = "runtime-shortcut";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "reason", _p$19);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_wrong_reason]), false]);
    const v_duplicate_coordinate = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_coordinate, "previewGraph"), "routingNodes"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "xMillis", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_coordinate, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "xMillis"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_coordinate, "previewGraph"), "routingNodes"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "yMillis", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_duplicate_coordinate, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "yMillis"));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "validateWenyuReferenceIntersections"), [v_duplicate_coordinate]), false]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$16, _p$17]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$18 = "all source-skeleton branch intersections extend the visible set";
  const _p$19 = () => {
    const v_fixture = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_intersection_fixture.val, []);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "previewGraph"), "routingNodes");
    const _p$20 = (v_node) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_node, "id"), 0]);
    const v_degree_by_id = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$12, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "map", [_p$20])]);
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "previewGraph"), "edges"));
    const _bind$13 = _bind$12.len;
    const _bind$14 = _bind$12.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$13) {
        const item_8508 = _bind$14[_];
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_degree_by_id, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8508, "from")]))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_degree_by_id, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8508, "from"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(v_degree_by_id, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8508, "from")]), 1)]);
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_degree_by_id, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8508, "to")]))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_degree_by_id, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8508, "to"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(v_degree_by_id, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8508, "to")]), 1)]);
        }
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "points"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_degree_by_id, "size")), 183]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_degree_by_id, "values", [])])]));
    const _p$21 = (v_left, v_right) => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_left) - _M0FP36vectie14moontown_2dweb6bridge6number(v_right);
      return _p$22;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "deepEqual", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "sort", [_p$21]), _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), [36]), "fill", [3])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), [2]), "fill", [4])])]))]);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "points");
    const _p$22 = (v_point) => {
      const _p$23 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "xMillis"))},${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "yMillis"))}`;
      return _p$23;
    };
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "map", [_p$22])]);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "previewGraph"), "routingNodes");
    const _p$23 = (v_point) => {
      const _p$24 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "xMillis"))},${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "yMillis"))}`;
      return _p$24;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$18, [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$21, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "map", [_p$23])])]))]), "size"), 183]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [_p$18, _p$19]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$20 = "thirty curated lots keep a one-tile graph frontage and apron";
  const _p$21 = () => {
    const v_placements = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([201, 5]), _M0FP36vectie14moontown_2dweb6bridge4list([10, 119]), _M0FP36vectie14moontown_2dweb6bridge4list([130, 130]), _M0FP36vectie14moontown_2dweb6bridge4list([93, 22]), _M0FP36vectie14moontown_2dweb6bridge4list([213, 98]), _M0FP36vectie14moontown_2dweb6bridge4list([11, 50]), _M0FP36vectie14moontown_2dweb6bridge4list([121, 74]), _M0FP36vectie14moontown_2dweb6bridge4list([67, 119]), _M0FP36vectie14moontown_2dweb6bridge4list([164, 43]), _M0FP36vectie14moontown_2dweb6bridge4list([70, 68]), _M0FP36vectie14moontown_2dweb6bridge4list([45, 19]), _M0FP36vectie14moontown_2dweb6bridge4list([249, 70]), _M0FP36vectie14moontown_2dweb6bridge4list([127, 37]), _M0FP36vectie14moontown_2dweb6bridge4list([38, 84]), _M0FP36vectie14moontown_2dweb6bridge4list([188, 86]), _M0FP36vectie14moontown_2dweb6bridge4list([102, 133]), _M0FP36vectie14moontown_2dweb6bridge4list([6, 77]), _M0FP36vectie14moontown_2dweb6bridge4list([57, 41]), _M0FP36vectie14moontown_2dweb6bridge4list([93, 63]), _M0FP36vectie14moontown_2dweb6bridge4list([37, 61]), _M0FP36vectie14moontown_2dweb6bridge4list([91, 43]), _M0FP36vectie14moontown_2dweb6bridge4list([136, 54]), _M0FP36vectie14moontown_2dweb6bridge4list([218, 16]), _M0FP36vectie14moontown_2dweb6bridge4list([111, 13]), _M0FP36vectie14moontown_2dweb6bridge4list([9, 97]), _M0FP36vectie14moontown_2dweb6bridge4list([82, 133]), _M0FP36vectie14moontown_2dweb6bridge4list([127, 114]), _M0FP36vectie14moontown_2dweb6bridge4list([24, 70]), _M0FP36vectie14moontown_2dweb6bridge4list([201, 91]), _M0FP36vectie14moontown_2dweb6bridge4list([45, 73])]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_canonical_intersection_asset.val, "previewGraph"), "edges");
    const _p$22 = (v_edge) => _M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "pathMillis");
    const v_graph_vertices = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "flatMap", [_p$22]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _p$23 = (arg_0) => {
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "floor", [_p$24]));
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
      const _p$26 = `${_tmp$16},${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "floor", [_p$25]))}`;
      return _p$26;
    };
    const v_graph_cells = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_M0FP36vectie14moontown_2dweb6bridge4call(v_graph_vertices, "map", [_p$23])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_placements, "length"), 30]);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_placements);
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$14) {
        const item_9930 = _bind$15[_];
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_9930, "0");
        const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(item_9930, "1");
        let v_frontage = false;
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_yy = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$24);
        let first_9994 = true;
        while (true) {
          if (first_9994) {
            first_9994 = false;
          } else {
            v_yy.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_yy.val, 1);
            v_yy.val;
          }
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_yy.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 5), "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
            break;
          }
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const v_xx = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$26);
          let first_10045 = true;
          while (true) {
            if (first_10045) {
              first_10045 = false;
            } else {
              v_xx.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_xx.val, 1);
              v_xx.val;
            }
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_xx.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 5), "<=");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
              break;
            }
            const _tmp$16 = v_xx.val;
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _p$28);
            const v_on_apron = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$29, () => {
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_xx.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 5));
              return _p$30;
            }), () => {
              const _tmp$17 = v_yy.val;
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
              const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$30);
              return _p$31;
            }), () => {
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_yy.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 5));
              return _p$30;
            });
            const _p$30 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_xx.val)},${_M0FP36vectie14moontown_2dweb6bridge4text(v_yy.val)}`;
            const v_on_graph = _M0FP36vectie14moontown_2dweb6bridge4call(v_graph_cells, "has", [_p$30]);
            const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_on_apron);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
              const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
              const _p$32 = `graph crosses ${_M0FP36vectie14moontown_2dweb6bridge4text(v_x)},${_M0FP36vectie14moontown_2dweb6bridge4text(v_y)}`;
              _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "equal", [v_on_graph, false, _p$32]);
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_on_apron, () => v_on_graph))) {
              v_frontage = true;
              v_frontage;
            }
            continue;
          }
          continue;
        }
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$17 = v_frontage;
        const _p$25 = `lot ${_M0FP36vectie14moontown_2dweb6bridge4text(v_x)},${_M0FP36vectie14moontown_2dweb6bridge4text(v_y)} is not road-fronted`;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "equal", [_tmp$17, true, _p$25]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_left_index = 0;
    let first_10445 = true;
    while (true) {
      if (first_10445) {
        first_10445 = false;
      } else {
        v_left_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_left_index, 1);
        v_left_index;
      }
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_left_index, _M0FP36vectie14moontown_2dweb6bridge3get(v_placements, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
        break;
      }
      let v_right_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_left_index, 1);
      let first_10522 = true;
      while (true) {
        if (first_10522) {
          first_10522 = false;
        } else {
          v_right_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_right_index, 1);
          v_right_index;
        }
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_right_index, _M0FP36vectie14moontown_2dweb6bridge3get(v_placements, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
          break;
        }
        const group_10628 = _M0FP36vectie14moontown_2dweb6bridge3get(v_placements, _M0FP36vectie14moontown_2dweb6bridge4text(v_left_index));
        const v_left_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_10628, "0");
        const v_left_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_10628, "1");
        const group_10679 = _M0FP36vectie14moontown_2dweb6bridge3get(v_placements, _M0FP36vectie14moontown_2dweb6bridge4text(v_right_index));
        const v_right_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_10679, "0");
        const v_right_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_10679, "1");
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_left_x, 6), v_right_x, "<");
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_right_x, 6), v_left_x, "<");
          return _p$27;
        }), () => {
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_left_y, 6), v_right_y, "<");
          return _p$27;
        }), () => {
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_right_y, 6), v_left_y, "<");
          return _p$27;
        });
        const _p$27 = `lots ${_M0FP36vectie14moontown_2dweb6bridge4text(v_left_x)},${_M0FP36vectie14moontown_2dweb6bridge4text(v_left_y)} and ${_M0FP36vectie14moontown_2dweb6bridge4text(v_right_x)},${_M0FP36vectie14moontown_2dweb6bridge4text(v_right_y)} overlap`;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "ok", [_tmp$17, _p$27]);
        continue;
      }
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_p$20, _p$21]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$22 = "the single map view replaces stale presentation after graph validation";
  const _p$23 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$24 = "./main/energy_valley_page.mbt";
    const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$16, [_p$24, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$17;
    if (_bind$14.$tag === 1) {
      const _ok = _bind$14;
      _tmp$17 = _ok._0;
    } else {
      return _bind$14;
    }
    const _tmp$18 = _tmp$17;
    const _p$25 = "utf8";
    const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_tmp$18, _p$25]);
    let _tmp$19;
    if (_bind$15.$tag === 1) {
      const _ok = _bind$15;
      _tmp$19 = _ok._0;
    } else {
      return _bind$15;
    }
    const _tmp$20 = _tmp$19;
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$26 = "./main/energy_valley_canvas.mbt";
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$22, [_p$26, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$23;
    if (_bind$16.$tag === 1) {
      const _ok = _bind$16;
      _tmp$23 = _ok._0;
    } else {
      return _bind$16;
    }
    const _tmp$24 = _tmp$23;
    const _p$27 = "utf8";
    const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$21, [_tmp$24, _p$27]);
    let _tmp$25;
    if (_bind$17.$tag === 1) {
      const _ok = _bind$17;
      _tmp$25 = _ok._0;
    } else {
      return _bind$17;
    }
    const _tmp$26 = _tmp$25;
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$28 = "./main/energy_valley_intersection_reference.mbt";
    const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$28, [_p$28, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$29;
    if (_bind$18.$tag === 1) {
      const _ok = _bind$18;
      _tmp$29 = _ok._0;
    } else {
      return _bind$18;
    }
    const _tmp$30 = _tmp$29;
    const _p$29 = "utf8";
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$27, [_tmp$30, _p$29]);
    let _tmp$31;
    if (_bind$19.$tag === 1) {
      const _ok = _bind$19;
      _tmp$31 = _ok._0;
    } else {
      return _bind$19;
    }
    const _tmp$32 = _tmp$31;
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$30 = "./main/wenyu_reference_intersection_bridge.mbt";
    const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$34, [_p$30, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$35;
    if (_bind$20.$tag === 1) {
      const _ok = _bind$20;
      _tmp$35 = _ok._0;
    } else {
      return _bind$20;
    }
    const _tmp$36 = _tmp$35;
    const _p$31 = "utf8";
    const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$33, [_tmp$36, _p$31]);
    let _tmp$37;
    if (_bind$21.$tag === 1) {
      const _ok = _bind$21;
      _tmp$37 = _ok._0;
    } else {
      return _bind$21;
    }
    const _tmp$38 = _tmp$37;
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$32 = "./main/energy_valley_intersection_road_preview.mbt";
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$40, [_p$32, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$41;
    if (_bind$22.$tag === 1) {
      const _ok = _bind$22;
      _tmp$41 = _ok._0;
    } else {
      return _bind$22;
    }
    const _tmp$42 = _tmp$41;
    const _p$33 = "utf8";
    const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$39, [_tmp$42, _p$33]);
    let _tmp$43;
    if (_bind$23.$tag === 1) {
      const _ok = _bind$23;
      _tmp$43 = _ok._0;
    } else {
      return _bind$23;
    }
    const _tmp$44 = _tmp$43;
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$34 = "./main/town_snapshot_installation_canvas.mbt";
    const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$46, [_p$34, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$47;
    if (_bind$24.$tag === 1) {
      const _ok = _bind$24;
      _tmp$47 = _ok._0;
    } else {
      return _bind$24;
    }
    const _tmp$48 = _tmp$47;
    const _p$35 = "utf8";
    const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$45, [_tmp$48, _p$35]);
    let _tmp$49;
    if (_bind$25.$tag === 1) {
      const _ok = _bind$25;
      _tmp$49 = _ok._0;
    } else {
      return _bind$25;
    }
    const _tmp$50 = _tmp$49;
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$36 = "./styles/energy-valley-life-hud.css";
    const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$52, [_p$36, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$53;
    if (_bind$26.$tag === 1) {
      const _ok = _bind$26;
      _tmp$53 = _ok._0;
    } else {
      return _bind$26;
    }
    const _tmp$54 = _tmp$53;
    const _p$37 = "utf8";
    const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$51, [_tmp$54, _p$37]);
    let _tmp$55;
    if (_bind$27.$tag === 1) {
      const _ok = _bind$27;
      _tmp$55 = _ok._0;
    } else {
      return _bind$27;
    }
    const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "all", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, _tmp$26, _tmp$32, _tmp$38, _tmp$44, _tmp$50, _tmp$55])]);
    let _tmp$56;
    if (_bind$28.$tag === 1) {
      const _ok = _bind$28;
      _tmp$56 = _ok._0;
    } else {
      return _bind$28;
    }
    const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$56, (_cont_param$2) => {
      let _err;
      _L: {
        const _bind$30 = _M0FP36vectie14moontown_2dweb32runtime__intersections__test__js10initializeN16_2aasync__driverS843(new _M0DTP36vectie14moontown_2dweb32runtime__intersections__test__js74_24vectie_2fmoontown_2dweb_2fruntime__intersections__test__js_2einitializeL5StateS1138State__0(_cont_param$2, bindings));
        let _tmp$57;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$57 = _ok._0;
        } else {
          const _err$2 = _bind$30;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$58 = _tmp$57;
        if (_tmp$58.$tag === 1) {
          const _Some = _tmp$58;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$57;
    if (_bind$29.$tag === 1) {
      const _ok = _bind$29;
      _tmp$57 = _ok._0;
    } else {
      return _bind$29;
    }
    const _tmp$58 = _tmp$57;
    if (_tmp$58.$tag === 1) {
      const _Some = _tmp$58;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb32runtime__intersections__test__js10initializeN16_2aasync__driverS843(new _M0DTP36vectie14moontown_2dweb32runtime__intersections__test__js74_24vectie_2fmoontown_2dweb_2fruntime__intersections__test__js_2einitializeL5StateS1138State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$22, _p$23]);
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _ok._0;
  } else {
    return _bind$14;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
}
function _M0FP36vectie14moontown_2dweb32runtime__intersections__test__js10initialize(bindings) {
  return _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_canonical_intersection_asset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_intersection_fixture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$2 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [v_canonical_intersection_asset.val]);
    v_intersection_fixture.val = _p$2;
    const _arg = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$3 = "../assets/tilemap/wenyu_reference_intersections.json";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_p$3, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$5 = _tmp$4;
    const _p$4 = "utf8";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$5, _p$4]);
    let _tmp$6;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$6 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb32runtime__intersections__test__js10initializeN16_2aasync__driverS844(new _M0DTP36vectie14moontown_2dweb32runtime__intersections__test__js74_24vectie_2fmoontown_2dweb_2fruntime__intersections__test__js_2einitializeL5StateS1078State__0(_cont_param, bindings, v_canonical_intersection_asset, v_intersection_fixture, _arg));
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$7;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$7 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$8 = _tmp$7;
    if (_tmp$8.$tag === 1) {
      const _Some = _tmp$8;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb32runtime__intersections__test__js10initializeN16_2aasync__driverS844(new _M0DTP36vectie14moontown_2dweb32runtime__intersections__test__js74_24vectie_2fmoontown_2dweb_2fruntime__intersections__test__js_2einitializeL5StateS1078State__0(_payload, bindings, v_canonical_intersection_asset, v_intersection_fixture, _arg));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}

await _M0FP36vectie14moontown_2dweb32runtime__intersections__test__js10initialize({meta: import.meta, "assert": townImport0["default"], "readFile": townImport1["readFile"], "test": townImport2["default"], "acceptWenyuReferenceIntersections": townImport3["acceptWenyuReferenceIntersections"], "validateWenyuReferenceIntersectionPoints": townImport3["validateWenyuReferenceIntersectionPoints"], "validateWenyuReferenceIntersections": townImport3["validateWenyuReferenceIntersections"]});
