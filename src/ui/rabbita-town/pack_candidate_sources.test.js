// Generated from src/ui/town-web/pack_candidate_sources_test_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:test"
import * as townImport1 from "node:assert/strict"
import * as townImport2 from "node:fs/promises"
import * as townImport3 from "./pack_candidate_sources.js"
import * as townImport4 from "./pack_bridge_panel.js"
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
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5778State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5778State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5778State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5778State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6748State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6748State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6748State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6748State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7278State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7278State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS72719_2adefer__try_2f403(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS72719_2adefer__try_2f403.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7278State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7278State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8529_2afor__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8529_2afor__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__5(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__4.prototype.$tag = 4;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10968State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10968State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10918State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10918State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10919_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10919_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10918State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10918State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11968State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11968State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11968State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11968State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12298State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12248State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12248State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12249_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12249_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12248State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12248State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14108State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14108State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14109_2afor__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14109_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14108State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14108State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14659_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14659_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__4(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16338State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16338State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16338State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16338State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16919_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16919_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17898State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17898State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17898State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17898State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5738State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5738State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6338State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6338State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6708State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6708State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7418State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7418State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8438State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8438State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9928State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9928State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11608State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11608State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11568State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11568State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12898State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12898State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12858State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12858State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13418State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13418State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13328State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13328State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13788State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13788State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13698State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13698State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14068State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14068State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14568State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14568State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15428State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15428State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16878State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16878State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17808State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17808State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS18298State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS18298State__0.prototype.$tag = 0;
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
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS419 = 1;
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
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS419;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS425(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS425(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS425(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS439(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS479GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS521GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS544GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS610GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0FP36vectie14moontown_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moontown_2dweb6bridge4call(signal, "throwIfAborted", []);
}
function _M0FP36vectie14moontown_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moontown_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoontown_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS782(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS782(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS782(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS801(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS801(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS801(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb6bridge15factory_2einner(build, base) {
  const host = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "bind", [_M0FP36vectie14moontown_2dweb6bridge11null__value]);
  const proto = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moontown_2dweb6bridge3get(base, "prototype")]);
  _M0FP36vectie14moontown_2dweb6bridge3put(host, "prototype", proto);
  const _p$2 = (_discard_, args) => {
    const instance = build(args);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "setPrototypeOf", [instance, proto]);
  };
  const init = _p$2;
  return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Proxy"), [host, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "construct", _1: init }], 1))]);
}
function _M0FP36vectie14moontown_2dweb6bridge7factory(build, base$46$opt) {
  let base;
  if (base$46$opt.$tag === 1) {
    const _Some = base$46$opt;
    base = _Some._0;
  } else {
    base = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  }
  return _M0FP36vectie14moontown_2dweb6bridge15factory_2einner(build, base);
}
function _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(_state) {
  if (_state.$tag === 0) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(_cont_param));
  } else {
    const _$42$try$47$222 = _state;
    const _try_err = _$42$try$47$222._0;
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause));
      }
      case 3: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause$2));
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$2])));
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb6bridge14attempt__async(action, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = action((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS837(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
}
function _M0FP36vectie14moontown_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moontown_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moontown_2dweb6bridge8variadic(f) {
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Proxy");
  const _p$2 = (_discard_, _discard_$2, args) => _M0FP36vectie14moontown_2dweb6bridge6invoke(f, [args]);
  return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [f, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p$2 }], 1))]);
}
function _M0FP36vectie14moontown_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moontown_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(target, key, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge10method__if(target, key, args));
}
function _M0FP36vectie14moontown_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS881(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS882(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_calls = _State_0._2;
      const bindings = _State_0._1;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, "length"), 2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_form = _State_1._5;
      const v_refreshed = _State_1._4;
      const v_calls = _State_1._3;
      const v_d = _State_1._2;
      const bindings = _State_1._1;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, "length"), 2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "url");
      const _p$2 = "/api/pack-bridge";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "opts"), "body")]);
      let v_sent;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_sent = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sent, "contract_id");
      const _p$3 = "moontown.pack-candidate-intake.v1";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _p$3]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sent, "domain_payload"), "moontown_source_context"), "sources"), "length"), 2]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_refreshed.val, 1]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
      let _tmp$8;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$8 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$9 = _tmp$8;
      const _p$4 = (v_n) => {
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
        const _p$5 = "<script>source one</script>";
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$5);
        return _p$6;
      };
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "some", [_p$4]);
      let _tmp$10;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$10 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "ok", [_tmp$10]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _p$5 = (v_n) => {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "type");
        const _p$6 = "submit";
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$6);
        return _p$7;
      };
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$5]);
      let _tmp$12;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$12 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "ok", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$12, "disabled")]);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      const _p$6 = "submit";
      const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$6]);
      let _tmp$13;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$13 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
        let _err;
        _L: {
          const _bind$16 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS882(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5778State__0(_cont_param, bindings, v_calls));
          let _bind$17;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _bind$17 = _ok._0;
          } else {
            const _err$2 = _bind$16;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$17 === undefined) {
            return;
          } else {
            const _Some = _bind$17;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5778State__0(_payload, bindings, v_calls);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS883(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS884(_state) {
  const _State_0 = _state;
  const v_posts = _State_0._3;
  const v_d = _State_0._2;
  const bindings = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_posts.val, 0]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _tmp$3;
  const _p$2 = (v_n) => {
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
    const _p$3 = "source content changed";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "includes", [_p$3]);
  };
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "some", [_p$2]);
  let _tmp$5;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$5 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "ok", [_tmp$5]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
  let _tmp$7;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$7 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$8 = _tmp$7;
  const _p$3 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceConnection");
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "filter", [_p$3]);
  let _tmp$9;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$9 = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$10 = _tmp$9;
  const _p$4 = (v_n) => {
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "disabled"));
    return _p$5;
  };
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "every", [_p$4]);
  let _tmp$11;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$11 = _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "ok", [_tmp$11]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS885(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS886(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_gets = _State_0._3;
      const v_bodies = _State_0._2;
      const bindings = _State_0._1;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_bodies, "length"), 2]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_bodies, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_bodies, _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_gets.val, 1]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_form = _State_1._5;
      const v_gets = _State_1._4;
      const v_bodies = _State_1._3;
      const v_d = _State_1._2;
      const bindings = _State_1._1;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _p$2 = (v_n) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "type");
        const _p$3 = "submit";
        const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$3);
        return _p$4;
      };
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "textContent");
      const _p$3 = "核对并重试";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _p$3]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
      let _tmp$7;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$7 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$8 = _tmp$7;
      const _p$4 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceConnection");
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "filter", [_p$4]);
      let _tmp$9;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$9 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$10 = _tmp$9;
      const _p$5 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "disabled");
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "every", [_p$5]);
      let _tmp$11;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$11 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "ok", [_tmp$11]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _p$6 = "submit";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$6]);
      let _tmp$12;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$12 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS886(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6748State__0(_cont_param, bindings, v_bodies, v_gets));
          let _bind$12;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _bind$12 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$12 === undefined) {
            return;
          } else {
            const _Some = _bind$12;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6748State__0(_payload, bindings, v_bodies, v_gets);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS887(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$403 = _state$2;
        const _defer = _$42$defer_try$47$403._1;
        const _err = _$42$defer_try$47$403._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._2;
        const v_release = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            _defer$2();
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          let _err$2;
          _L$2: {
            _L$3: {
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_release.val, []);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                const _err$3 = _bind$3;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS72719_2adefer__try_2f403(_err$2, _defer$2);
            continue _L;
          }
          let _bind$3;
          let _err$3;
          _L$3: {
            _L$4: {
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _bind$3 = _ok._0;
              } else {
                const _err$4 = _bind$4;
                _err$3 = _err$4._0;
                break _L$4;
              }
              break _L$3;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS72719_2adefer__try_2f403(_err$3, _defer$2);
            continue _L;
          }
          _defer$2();
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$3));
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7278State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN8_2adeferS888() {
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS889(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_active = _State_1._5;
        const v_dialog = _State_1._4;
        const v_posts = _State_1._3;
        const v_release = _State_1._2;
        const bindings = _State_1._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "open"), true]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_posts.val, 1]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_release.val, []);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(v_active, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__0(_cont_param));
            let _bind$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _bind$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$8 === undefined) {
              return;
            } else {
              const _Some = _bind$8;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$3 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_active$2 = _State_2._6;
        const v_dialog$2 = _State_2._5;
        const v_posts$2 = _State_2._4;
        const v_release$2 = _State_2._3;
        const v_d = _State_2._2;
        const bindings$2 = _State_2._1;
        const _p$2 = (v_n) => {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$3 = "关闭";
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$3);
          return _p$4;
        };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
        let _tmp$5;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$5 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$6 = _tmp$5;
        const _p$3 = "click";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "fire", [_p$3]);
        let _tmp$7;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$7 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__1(_cont_param, bindings$2, v_release$2, v_posts$2, v_dialog$2, v_active$2, _cont$2, _err_cont$2));
            let _bind$11;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _bind$11 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$11 === undefined) {
              return;
            } else {
              const _Some = _bind$11;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__1(_payload, bindings$2, v_release$2, v_posts$2, v_dialog$2, v_active$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const v_active$3 = _State_3._7;
        const v_form = _State_3._6;
        const v_dialog$3 = _State_3._5;
        const v_posts$3 = _State_3._4;
        const v_release$3 = _State_3._3;
        const v_d$2 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _p$4 = "submit";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$4]);
        let _tmp$10;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$10 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__2(_cont_param, bindings$3, v_d$2, v_release$3, v_posts$3, v_dialog$3, v_active$3, _cont$3, _err_cont$3));
            let _bind$13;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _bind$13 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$13 === undefined) {
              return;
            } else {
              const _Some = _bind$13;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__2(_payload, bindings$3, v_d$2, v_release$3, v_posts$3, v_dialog$3, v_active$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS890(_state) {
  const _State_0 = _state;
  const v_reply = _State_0._1;
  const _p$2 = "review-pending";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "receipt", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$2 }], 1)) }], 1))]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS891(_state) {
  const _State_0 = _state;
  const v_old = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old);
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS892(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceConnection");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "filter", [_p$2]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "length"), 2]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const v_d$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$3 = (v_n) => {
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$4 = "整理问题 · 2 份资料";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$4);
          return _p$5;
        };
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$3]);
        let v_open;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          v_open = _ok._0;
        } else {
          return _bind$6;
        }
        const _p$4 = "click";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_open, "fire", [_p$4]);
        let _tmp$7;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__0(_cont_param, bindings$2, v_d$2));
            let _bind$10;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _bind$10 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$10 === undefined) {
              return;
            } else {
              const _Some = _bind$10;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$8;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$8 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__0(_payload, bindings$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_filter = _State_2._3;
        const v_d$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "all", []);
        let _tmp$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$10 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$11 = _tmp$10;
        const _p$5 = (v_n) => {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "type");
          const _p$6 = "checkbox";
          const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$6);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => {
            const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceSubject"));
            return _p$8;
          });
        };
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "find", [_p$5]);
        let _tmp$12;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$12 = _ok._0;
        } else {
          return _bind$10;
        }
        v_filter.val = _tmp$12;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_filter.val, "checked", false);
        const _tmp$13 = v_filter.val;
        const _p$6 = "change";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "fire", [_p$6]);
        let _tmp$14;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$14 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__1(_cont_param, bindings$3, v_d$3, _cont$2, _err_cont$2));
            let _bind$14;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _bind$14 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$14 === undefined) {
              return;
            } else {
              const _Some = _bind$14;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$15;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$15 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__1(_payload, bindings$3, v_d$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _$42$for_3 = _state$2;
        const _err_cont$3 = _$42$for_3._7;
        const _cont$3 = _$42$for_3._6;
        const _bind$13 = _$42$for_3._5;
        const _bind$14 = _$42$for_3._4;
        const v_filter$2 = _$42$for_3._3;
        const v_d$4 = _$42$for_3._2;
        const bindings$4 = _$42$for_3._1;
        const _ = _$42$for_3._0;
        if (_ < _bind$14) {
          const item_9815 = _bind$13[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(item_9815, "checked", true);
          const _p$7 = "change";
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(item_9815, "fire", [_p$7]);
          let _tmp$17;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$17 = _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$17 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__4(_cont_param, bindings$4, v_d$4, v_filter$2, _, _bind$14, _bind$13, _cont$3, _err_cont$3));
              let _bind$18;
              if (_bind$17.$tag === 1) {
                const _ok = _bind$17;
                _bind$18 = _ok._0;
              } else {
                const _err$2 = _bind$17;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$18 === undefined) {
                return;
              } else {
                const _Some = _bind$18;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$18;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$18 = _ok._0;
          } else {
            return _bind$16;
          }
          const _tmp$19 = _tmp$18;
          if (_tmp$19.$tag === 1) {
            const _Some = _tmp$19;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__4(_payload, bindings$4, v_d$4, v_filter$2, _, _bind$14, _bind$13, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__2(undefined, bindings$4, v_d$4, v_filter$2, _cont$3, _err_cont$3);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _cont$4 = _State_4._7;
        const _bind$15 = _State_4._6;
        const _bind$16 = _State_4._5;
        const _$2 = _State_4._4;
        const v_filter$3 = _State_4._3;
        const v_d$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8529_2afor__3(_$2 + 1 | 0, bindings$5, v_d$5, v_filter$3, _bind$16, _bind$15, _cont$4, _err_cont$4);
        continue _L;
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._5;
        const _cont$5 = _State_5._4;
        const v_filter$4 = _State_5._3;
        const v_d$6 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$6, "all", []);
        let _tmp$17;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$17 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$18 = _tmp$17;
        const _p$7 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceSubject");
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$18, "filter", [_p$7]);
        let v_choices;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_choices = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_choices);
        const _bind$20 = _bind$19.len;
        const _bind$21 = _bind$19.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8529_2afor__3(0, bindings$6, v_d$6, v_filter$4, _bind$20, _bind$21, _cont$5, _err_cont$5);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS893(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_validation = _State_0._3;
        const v_types = _State_0._2;
        const bindings = _State_0._1;
        const _cont_param = _State_0._0;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$2 = "domain_payload : Json";
        const _p$3 = "";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "match", [v_types, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$2, _p$3])]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$4 = "candidate.domain_payload is Object";
        const _p$5 = "";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "match", [v_validation, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$4, _p$5])]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$6 = "candidate_envelopes.push\\(candidate\\)";
        const _p$7 = "";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "match", [_cont_param, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$6, _p$7])]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$8 = "candidate identity is already bound to another payload";
        const _p$9 = "";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "match", [_cont_param, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_p$8, _p$9])]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const v_types$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "readFile");
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
        const _p$10 = "../../pack_town_bridge_runtime/store.mbt";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$12, [_p$10, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "meta"), "url")]);
        let _tmp$13;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$13 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$14 = _tmp$13;
        const _p$11 = "utf8";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [_tmp$14, _p$11]);
        let _tmp$15;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$15 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__0(_cont_param$3, bindings$2, v_types$2, _cont_param$2));
            let _tmp$16;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$16;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$16 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__0(_payload, bindings$2, v_types$2, _cont_param$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "readFile");
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
        const _p$12 = "../../pack_town_bridge/validation.mbt";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$19, [_p$12, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "meta"), "url")]);
        let _tmp$20;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$20 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$21 = _tmp$20;
        const _p$13 = "utf8";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$18, [_tmp$21, _p$13]);
        let _tmp$22;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$22 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$22, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__1(_cont_param$4, bindings$3, _cont_param$3, _cont$2, _err_cont$2));
            let _tmp$23;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$23;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$23 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__1(_payload, bindings$3, _cont_param$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._3;
        const _cont$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_cont_param$4]);
        let _tmp$26;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$26 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$27 = _tmp$26;
        const _p$14 = "pack_candidate_sources.js";
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$27, "includes", [_p$14]);
        let _tmp$28;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$28 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$25, "ok", [_tmp$28]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "readFile");
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
        const _p$15 = "../../pack_town_bridge/types.mbt";
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$30, [_p$15, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "meta"), "url")]);
        let _tmp$31;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$31 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$32 = _tmp$31;
        const _p$16 = "utf8";
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$29, [_tmp$32, _p$16]);
        let _tmp$33;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$33 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$33, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__2(_cont_param$5, bindings$4, _cont$3, _err_cont$3));
            let _tmp$34;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$34 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$35 = _tmp$34;
            if (_tmp$35.$tag === 1) {
              const _Some = _tmp$35;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$34;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$34 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$35 = _tmp$34;
        if (_tmp$35.$tag === 1) {
          const _Some = _tmp$35;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__2(_payload, bindings$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS894(_state) {
  const _State_0 = _state;
  const v_old = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old);
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS895(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_dialog = _State_0._3;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_n) => {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
          const _p$3 = "dialog";
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$3);
          return _p$4;
        };
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "filter", [_p$2]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "length"), 1]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "open"), true]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$3 = (v_n) => {
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "type");
          const _p$4 = "submit";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$4);
          return _p$5;
        };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, "textContent");
        const _p$4 = "核对并重试";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$9, _p$4]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_dialog$2 = _State_1._5;
        const v_launch = _State_1._4;
        const v_posts = _State_1._3;
        const v_d$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert"), "equal", [v_posts.val, 1]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog$2, "dataset"), "candidatePending");
        const _p$5 = "true";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$11, _p$5]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dialog$2, "close", []);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _p$6 = "click";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_launch, "fire", [_p$6]);
        let _tmp$12;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$12 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__0(_cont_param, bindings$2, v_d$2, v_dialog$2));
            let _bind$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _bind$15 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$15 === undefined) {
              return;
            } else {
              const _Some = _bind$15;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$13;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$13 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__0(_payload, bindings$2, v_d$2, v_dialog$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_launch$2 = _State_2._5;
        const v_posts$2 = _State_2._4;
        const v_d$3 = _State_2._3;
        const v_fill = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$7 = (v_n) => {
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
          const _p$8 = "dialog";
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$8);
          return _p$9;
        };
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "find", [_p$7]);
        let v_dialog$3;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_dialog$3 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d$3]);
        let _tmp$15;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$15 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$16 = _tmp$15;
        const _p$8 = "submit";
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$16, "fire", [_p$8]);
        let _tmp$17;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$17 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__1(_cont_param, bindings$3, v_d$3, v_posts$2, v_launch$2, v_dialog$3, _cont$2, _err_cont$2));
            let _bind$19;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _bind$19 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$19 === undefined) {
              return;
            } else {
              const _Some = _bind$19;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$18;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$18 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__1(_payload, bindings$3, v_d$3, v_posts$2, v_launch$2, v_dialog$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_posts$3 = _State_3._4;
        const v_d$4 = _State_3._3;
        const v_fill$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$9 = (v_n) => {
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$10 = "整理问题 · 1 份资料";
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$20, _p$10);
          return _p$11;
        };
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "find", [_p$9]);
        let v_launch$3;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_launch$3 = _ok._0;
        } else {
          return _bind$18;
        }
        const _p$10 = "click";
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_launch$3, "fire", [_p$10]);
        let _tmp$20;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$20 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__2(_cont_param, bindings$4, v_fill$2, v_d$4, v_posts$3, v_launch$3, _cont$3, _err_cont$3));
            let _bind$22;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _bind$22 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$22 === undefined) {
              return;
            } else {
              const _Some = _bind$22;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$21;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$21 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__2(_payload, bindings$4, v_fill$2, v_d$4, v_posts$3, v_launch$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const v_posts$4 = _State_4._4;
        const v_d$5 = _State_4._3;
        const v_fill$3 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _p$11 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceSubject");
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$11]);
        let v_choice;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          v_choice = _ok._0;
        } else {
          return _bind$21;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_choice, "checked", true);
        const _p$12 = "change";
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_choice, "fire", [_p$12]);
        let _tmp$23;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$23 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__3(_cont_param, bindings$5, v_fill$3, v_d$5, v_posts$4, _cont$4, _err_cont$4));
            let _bind$25;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _bind$25 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$25 === undefined) {
              return;
            } else {
              const _Some = _bind$25;
              const _payload = _Some;
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$24;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$24 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__3(_payload, bindings$5, v_fill$3, v_d$5, v_posts$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS896(_state) {
  const _State_0 = _state;
  const v_posts = _State_0._3;
  const v_d = _State_0._2;
  const bindings = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_posts.val, 0]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$2 = (v_n) => {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "type");
    const _p$3 = "submit";
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$3);
    return _p$4;
  };
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$3, "textContent");
  const _p$3 = "提交审阅";
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$3]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
  let _tmp$6;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$6 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$7 = _tmp$6;
  const _p$4 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceConnection");
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "filter", [_p$4]);
  let _tmp$8;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$8 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$9 = _tmp$8;
  const _p$5 = (v_n) => {
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "disabled"));
    return _p$6;
  };
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "every", [_p$5]);
  let _tmp$10;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$10 = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "ok", [_tmp$10]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS897(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._10;
        const _cont = _$42$for_1._9;
        const _bind$3 = _$42$for_1._8;
        const _bind$4 = _$42$for_1._7;
        const v_reply = _$42$for_1._6;
        const v_sources_of = _$42$for_1._5;
        const v_make_state = _$42$for_1._4;
        const v_fill = _$42$for_1._3;
        const v_dom = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_12238 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
          let v_d;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            v_d = _ok._0;
          } else {
            return _bind$5;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
          let v_state;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            v_state = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
          let v_changed;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            v_changed = _ok._0;
          } else {
            return _bind$7;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_changed, "capabilities"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "intake_operation_ids", _M0FP36vectie14moontown_2dweb6bridge4list([]));
          const v_posts = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "candidateDialog");
            const _p$2 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing)));
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_sources_of, [v_state]);
            let _tmp$4;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$4 = _ok._0;
            } else {
              return _bind$9;
            }
            const _tmp$5 = _tmp$4;
            const _p$3 = (v_url) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
              const _p$4 = "candidates";
              const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$4]);
              let _tmp$6;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _tmp$6 = _ok._0;
              } else {
                return _bind$10;
              }
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$6)) {
                v_posts.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_posts.val, 1);
                v_posts.val;
              }
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(item_12238)) {
                const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), false]);
                let _tmp$7;
                if (_bind$11.$tag === 1) {
                  const _ok = _bind$11;
                  _tmp$7 = _ok._0;
                } else {
                  return _bind$11;
                }
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
              } else {
                const object_12584 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_12584, v_changed]);
                _M0FP36vectie14moontown_2dweb6bridge3put(object_12584, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_changed, "projections") }], 1)));
                const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_12584]);
                let _tmp$7;
                if (_bind$11.$tag === 1) {
                  const _ok = _bind$11;
                  _tmp$7 = _ok._0;
                } else {
                  return _bind$11;
                }
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
              }
            });
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [v_state, _p$2, _tmp$5, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$3 }], 1))]);
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _ok._0;
            } else {
              return _bind$10;
            }
            const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d]);
            let _tmp$6;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$6 = _ok._0;
            } else {
              return _bind$11;
            }
            const _tmp$7 = _tmp$6;
            const _p$4 = "submit";
            const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "fire", [_p$4]);
            let _tmp$8;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$8 = _ok._0;
            } else {
              return _bind$12;
            }
            const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$14 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS896(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10968State__0(_cont_param, bindings, v_d, v_posts));
                let _bind$15;
                if (_bind$14.$tag === 1) {
                  const _ok = _bind$14;
                  _bind$15 = _ok._0;
                } else {
                  const _err$2 = _bind$14;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$15 === undefined) {
                  return;
                } else {
                  const _Some = _bind$15;
                  const _payload = _Some;
                  _cont$2(_payload);
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$9;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$9 = _ok._0;
            } else {
              return _bind$13;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS896(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10968State__0(_payload, bindings, v_d, v_posts));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS897(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10918State__2(_cont_param, bindings, v_dom, v_fill, v_make_state, v_sources_of, v_reply, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$3;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$9;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$4 = _tmp$3;
              if (_tmp$4.$tag === 1) {
                const _Some = _tmp$4;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _bind$9;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _bind$9 = _ok._0;
          } else {
            return _bind$8;
          }
          if (_bind$9 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$9;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10918State__2(_payload, bindings, v_dom, v_fill, v_make_state, v_sources_of, v_reply, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10918State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._11;
        const _cont$2 = _State_2._10;
        const _bind$5 = _State_2._9;
        const _bind$6 = _State_2._8;
        const _$2 = _State_2._7;
        const v_reply$2 = _State_2._6;
        const v_sources_of$2 = _State_2._5;
        const v_make_state$2 = _State_2._4;
        const v_fill$2 = _State_2._3;
        const v_dom$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
          let _tmp$3;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$3 = _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10919_2afor__1(_$2 + 1 | 0, bindings$2, v_dom$2, v_fill$2, v_make_state$2, v_sources_of$2, v_reply$2, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS898(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS899(_state) {
  const _State_0 = _state;
  const v_calls = _State_0._2;
  const bindings = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, "length"), 1]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "url");
  const _p$2 = "/api/pack-bridge/candidates";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$3, _p$2]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "opts"), "body")]);
  let _tmp$5;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$5 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "deepEqual", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, "domain_payload"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS900(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$2 = "size < 0 \\|\\| size > 128 \\* 1024";
      const _p$3 = "";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "match", [_cont_param, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$2, _p$3])]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$4 = "path == @town_contract.desktop_pack_candidate_path\\(\\)[\\s\\S]*?reject_unsafe_operator_write\\(request, conn\\)";
      const _p$5 = "";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "match", [_cont_param, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$4, _p$5])]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_candidate = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const v_serialize_candidate = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "serializeCandidate");
      const v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "CANDIDATE_BODY_LIMIT");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t, 131072]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_candidate, []);
      let v_value;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_value = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$2 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_value, "domain_payload", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "padding", _1: _p$2 }], 1)));
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Buffer");
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_value]);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = _tmp$4;
      const _p$3 = "utf8";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "byteLength", [_tmp$5, _p$3]);
      let v_empty_bytes;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        v_empty_bytes = _ok._0;
      } else {
        return _bind$6;
      }
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t) - _M0FP36vectie14moontown_2dweb6bridge6number(v_empty_bytes);
      const v_room = _p$4;
      const _p$5 = "";
      const _p$6 = "é";
      const _p$7 = "雪";
      const _p$8 = "🌓";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$5, _p$6, _p$7, _p$8]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$8) {
          const item_13843 = _bind$9[_];
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Buffer");
          const _p$9 = "utf8";
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "byteLength", [item_13843, _p$9]);
          let v_suffix_bytes;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            v_suffix_bytes = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "domain_payload");
          const _p$10 = "x";
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_room) - _M0FP36vectie14moontown_2dweb6bridge6number(v_suffix_bytes);
          const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_p$10, "repeat", [_p$11]);
          let _tmp$9;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$9 = _ok._0;
          } else {
            return _bind$11;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "padding", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, item_13843));
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Buffer");
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_serialize_candidate, [v_value]);
          let _tmp$12;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$12 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$13 = _tmp$12;
          const _p$12 = "utf8";
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "byteLength", [_tmp$13, _p$12]);
          let _tmp$14;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$14 = _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "equal", [_tmp$14, 131072]);
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "domain_payload");
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "domain_payload"), "padding");
          const _p$13 = "a";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "padding", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$16, _p$13));
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
          const _p$14 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_serialize_candidate, [v_value]);
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$15 = "native 128 KiB";
          const _p$16 = "";
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "throws", [_p$14, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$18, [_p$15, _p$16])]);
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_candidate, []);
      let v_envelope;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        v_envelope = _ok._0;
      } else {
        return _bind$10;
      }
      const _p$9 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_envelope, "domain_payload", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "moontown_source_context", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "padding", _1: _p$9 }], 1)) }], 1)));
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Buffer");
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_envelope, "domain_payload"), "moontown_source_context")]);
      let _tmp$8;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$8 = _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "byteLength", [_tmp$8]);
      let v_context_bytes;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        v_context_bytes = _ok._0;
      } else {
        return _bind$12;
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_envelope, "domain_payload"), "moontown_source_context");
      const _p$10 = "x";
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(131072) - _M0FP36vectie14moontown_2dweb6bridge6number(v_context_bytes);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_p$10, "repeat", [_p$11]);
      let _tmp$10;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$10 = _ok._0;
      } else {
        return _bind$13;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "padding", _tmp$10);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Buffer");
      const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_envelope, "domain_payload"), "moontown_source_context")]);
      let _tmp$13;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$13 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "byteLength", [_tmp$13]);
      let _tmp$14;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$14 = _ok._0;
      } else {
        return _bind$15;
      }
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$14, 131072]);
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _ok._0;
      } else {
        return _bind$16;
      }
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _p$12 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_serialize_candidate, [v_envelope]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$13 = "including source context and JSON overhead";
      const _p$14 = "";
      const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "throws", [_p$12, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [_p$13, _p$14])]);
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _ok._0;
      } else {
        return _bind$17;
      }
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$15 = "../../cmd/desktop_server/main.mbt";
      const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$18, [_p$15, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
      let _tmp$19;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _tmp$19 = _ok._0;
      } else {
        return _bind$18;
      }
      const _tmp$20 = _tmp$19;
      const _p$16 = "utf8";
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$17, [_tmp$20, _p$16]);
      let _tmp$21;
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _tmp$21 = _ok._0;
      } else {
        return _bind$19;
      }
      const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$21, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$21 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11968State__0(_cont_param$2, bindings));
          let _tmp$22;
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _tmp$22 = _ok._0;
          } else {
            const _err$2 = _bind$21;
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
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _tmp$22 = _ok._0;
      } else {
        return _bind$20;
      }
      const _tmp$23 = _tmp$22;
      if (_tmp$23.$tag === 1) {
        const _Some = _tmp$23;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11968State__0(_payload, bindings);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS901(_state) {
  const _State_0 = _state;
  const v_calls = _State_0._3;
  const v_d = _State_0._2;
  const bindings = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_calls.val, 0]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _tmp$3;
  const _p$2 = (v_n) => {
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
    const _p$3 = "native 128 KiB request limit";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "includes", [_p$3]);
  };
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "some", [_p$2]);
  let _tmp$5;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$5 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "ok", [_tmp$5]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$3 = (v_n) => {
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "type");
    const _p$4 = "submit";
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$4);
    return _p$5;
  };
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
  let _tmp$7;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$7 = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$7, "disabled"), false]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$4 = (v_n) => {
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "spellcheck"), false);
    return _p$5;
  };
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$4]);
  let _tmp$9;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$9 = _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$9, "disabled"), false]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS902(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._8;
        const _cont = _$42$for_1._7;
        const _bind$3 = _$42$for_1._6;
        const _bind$4 = _$42$for_1._5;
        const v_make_state = _$42$for_1._4;
        const v_fill = _$42$for_1._3;
        const v_dom = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_15148 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
          let v_d;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            v_d = _ok._0;
          } else {
            return _bind$5;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
          const v_calls = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "candidateDialog");
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
            let _tmp$4;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$4 = _ok._0;
            } else {
              return _bind$7;
            }
            const _tmp$5 = _tmp$4;
            const _p$2 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing)));
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
            const _p$3 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
              v_calls.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_calls.val, 1);
              v_calls.val;
              const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
              const _p$4 = "Must reject locally";
              const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$4]);
              let _tmp$8;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$8 = _ok._0;
              } else {
                return _bind$8;
              }
              const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$8);
              let _tmp$9;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$9 = _ok._0;
              } else {
                return _bind$9;
              }
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$9));
            });
            const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$5, _p$2, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$3 }], 1))]);
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _ok._0;
            } else {
              return _bind$8;
            }
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d]);
            let v_form;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              v_form = _ok._0;
            } else {
              return _bind$9;
            }
            const _p$4 = (v_n) => {
              const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "spellcheck"), false);
              return _p$5;
            };
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$4]);
            let _tmp$7;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$7 = _ok._0;
            } else {
              return _bind$10;
            }
            const _tmp$8 = _tmp$7;
            const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "padding", _1: item_15148 }], 1))]);
            let _tmp$9;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$9 = _ok._0;
            } else {
              return _bind$11;
            }
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "value", _tmp$9);
            const _p$5 = "submit";
            const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$5]);
            let _tmp$10;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$10 = _ok._0;
            } else {
              return _bind$12;
            }
            const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$14 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12298State__0(_cont_param, bindings, v_d, v_calls));
                let _bind$15;
                if (_bind$14.$tag === 1) {
                  const _ok = _bind$14;
                  _bind$15 = _ok._0;
                } else {
                  const _err$2 = _bind$14;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$15 === undefined) {
                  return;
                } else {
                  const _Some = _bind$15;
                  const _payload = _Some;
                  _cont$2(_payload);
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$11;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$11 = _ok._0;
            } else {
              return _bind$13;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12298State__0(_payload, bindings, v_d, v_calls));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12248State__2(_cont_param, bindings, v_dom, v_fill, v_make_state, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$3;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$4 = _tmp$3;
              if (_tmp$4.$tag === 1) {
                const _Some = _tmp$4;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            return _bind$6;
          }
          if (_bind$7 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12248State__2(_payload, bindings, v_dom, v_fill, v_make_state, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12248State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._9;
        const _cont$2 = _State_2._8;
        const _bind$5 = _State_2._7;
        const _bind$6 = _State_2._6;
        const _$2 = _State_2._5;
        const v_make_state$2 = _State_2._4;
        const v_fill$2 = _State_2._3;
        const v_dom$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
          let _tmp$3;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$3 = _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12249_2afor__1(_$2 + 1 | 0, bindings$2, v_dom$2, v_fill$2, v_make_state$2, _bind$6, _bind$5, _cont$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS903(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS904(_state) {
  const _State_0 = _state;
  const v_dialog = _State_0._4;
  const v_calls = _State_0._3;
  const v_d = _State_0._2;
  const bindings = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_calls.val, 1]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "dataset"), "candidatePending");
  const _p$2 = "false";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$3, _p$2]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$3 = (v_n) => {
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "type");
    const _p$4 = "submit";
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$4);
    return _p$5;
  };
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
  let _tmp$5;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$5 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, "textContent");
  const _p$4 = "提交审阅";
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$6, _p$4]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$5 = (v_n) => {
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "spellcheck"), false);
    return _p$6;
  };
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$5]);
  let _tmp$8;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$8 = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, "disabled"), false]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
  let _tmp$10;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$10 = _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$11 = _tmp$10;
  const _p$6 = (v_n) => {
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
    const _p$7 = "before intake";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "includes", [_p$7]);
  };
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "some", [_p$6]);
  let _tmp$12;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$12 = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "ok", [_tmp$12]);
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _ok._0;
  } else {
    return _bind$11;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS905(_state) {
  const _State_0 = _state;
  const v_old_fetch = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_PUBLIC_PLATFORM");
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old_fetch);
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS906(_state) {
  const _State_0 = _state;
  const v_calls = _State_0._3;
  const v_d = _State_0._2;
  const bindings = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_calls.val, 0]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgeWorkspace");
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$3, "hidden"), true]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$3 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packAccountLink");
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
  let _tmp$5;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$5 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, "href");
  const _p$4 = "/user/";
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "equal", [_tmp$6, _p$4]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
  let _tmp$8;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$8 = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$9 = _tmp$8;
  const _p$5 = (v_n) => {
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
    const _p$6 = "登录账户不代表工作区已连接";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "includes", [_p$6]);
  };
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "some", [_p$5]);
  let _tmp$10;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$10 = _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "ok", [_tmp$10]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
  let _tmp$12;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$12 = _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$13 = _tmp$12;
  const _p$6 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "vocabularyExplorer"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "observationChanges")), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "materialDiscovery")), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "crossPackQuestion"));
  const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "filter", [_p$6]);
  let _tmp$14;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _tmp$14 = _ok._0;
  } else {
    return _bind$12;
  }
  const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$14, "length"), 0]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
  let _tmp$16;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _tmp$16 = _ok._0;
  } else {
    return _bind$14;
  }
  const _tmp$17 = _tmp$16;
  const _p$7 = (v_n) => {
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
    const _p$8 = "textarea";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$8);
    return _p$9;
  };
  const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "filter", [_p$7]);
  let _tmp$18;
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _tmp$18 = _ok._0;
  } else {
    return _bind$15;
  }
  const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$18, "length"), 0]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS907(_state) {
  const _State_0 = _state;
  const v_old_fetch = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_BASE_PATH");
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_SCOPE_READY");
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old_fetch);
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS908(_state) {
  const _State_0 = _state;
  const v_calls = _State_0._3;
  const v_d = _State_0._2;
  const bindings = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_calls.val, 0]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgeRetry");
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$3, "textContent");
  const _p$3 = "重新载入";
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "equal", [_tmp$4, _p$3]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
  let _tmp$6;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$6 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$7 = _tmp$6;
  const _p$4 = (v_n) => {
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
    const _p$5 = "textarea";
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$5);
    return _p$6;
  };
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "filter", [_p$4]);
  let _tmp$8;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$8 = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, "length"), 0]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS909(_state) {
  const _State_0 = _state;
  const v_old_fetch = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old_fetch);
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS910(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._5;
        const _bind$3 = _$42$for_1._4;
        const _bind$4 = _$42$for_1._3;
        const v_dom = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_18402 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
          let v_d;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            v_d = _ok._0;
          } else {
            return _bind$5;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
          const v_calls = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
          const _p$2 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
            v_calls.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_calls.val, 1);
            v_calls.val;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(item_18402));
          });
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "fetch", _p$2);
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _p$3 = (v_n) => {
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
            const _p$4 = "launch";
            const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$4);
            return _p$5;
          };
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
          let _tmp$4;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$4 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$5 = _tmp$4;
          const _p$4 = "click";
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "fire", [_p$4]);
          let _tmp$6;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$6 = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS910(_cont, new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14108State__2(_cont_param, bindings, v_dom, v_d, v_calls, _, _bind$4, _bind$3, _err_cont));
              let _bind$11;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _bind$11 = _ok._0;
              } else {
                const _err$2 = _bind$10;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$11 === undefined) {
                return;
              } else {
                const _Some = _bind$11;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$7;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$7 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14108State__2(_payload, bindings, v_dom, v_d, v_calls, _, _bind$4, _bind$3, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14108State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _bind$5 = _State_2._7;
        const _bind$6 = _State_2._6;
        const _$2 = _State_2._5;
        const v_calls = _State_2._4;
        const v_d = _State_2._3;
        const v_dom$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert"), "equal", [v_calls.val, 1]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgeWorkspace");
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
        let _tmp$4;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$4 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "hidden"), true]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _p$3 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgeEmpty");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
        let _tmp$6;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$6 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "hidden"), false]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$8;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$8 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$9 = _tmp$8;
        const _p$4 = (v_n) => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
          const _p$5 = "textarea";
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$5);
          return _p$6;
        };
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "filter", [_p$4]);
        let _tmp$10;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$10 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$10, "length"), 0]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _p$5 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgeRetry");
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$5]);
        let _tmp$12;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$12 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "ok", [_tmp$12]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$14;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$14 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$15 = _tmp$14;
        const _p$6 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "vocabularyExplorer");
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "filter", [_p$6]);
        let _tmp$16;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$16 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$16, "length"), 0]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14109_2afor__1(_$2 + 1 | 0, bindings$2, v_dom$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS911(_state) {
  const _State_0 = _state;
  const v_old_fetch = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old_fetch);
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS912(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_source = _State_0._3;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "checked"), true]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$2 = (v_n) => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$3 = "整理问题 · 1 份资料";
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$3);
          return _p$4;
        };
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "ok", [_tmp$4]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$7 = _tmp$6;
        const _p$3 = (v_n) => {
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
          const _p$4 = "details";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$4);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
            const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "open"));
            return _p$6;
          }), () => {
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "children");
            const _p$6 = (v_c) => {
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "textContent");
              const _p$7 = "高级 · 检索规则与文件";
              const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$7);
              return _p$8;
            };
            return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "some", [_p$6]);
          });
        };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "some", [_p$3]);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "ok", [_tmp$8]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._8;
        const _bind$9 = _$42$for_1._7;
        const _bind$10 = _$42$for_1._6;
        const v_source$2 = _$42$for_1._5;
        const v_mode = _$42$for_1._4;
        const v_panes = _$42$for_1._3;
        const v_d$2 = _$42$for_1._2;
        const bindings$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$10) {
          const item_19932 = _bind$9[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(v_mode, "value", item_19932);
          const _p$4 = "change";
          const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mode, "fire", [_p$4]);
          let _tmp$9;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$9 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS912(_cont, new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__2(_cont_param, bindings$2, v_d$2, v_panes, v_mode, v_source$2, item_19932, _, _bind$10, _bind$9, _err_cont));
              let _bind$14;
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _bind$14 = _ok._0;
              } else {
                const _err$2 = _bind$13;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$14 === undefined) {
                return;
              } else {
                const _Some = _bind$14;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$10;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$10 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__2(_payload, bindings$2, v_d$2, v_panes, v_mode, v_source$2, item_19932, _, _bind$10, _bind$9, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__0(undefined, bindings$2, v_d$2, v_source$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _bind$11 = _State_2._9;
        const _bind$12 = _State_2._8;
        const _$2 = _State_2._7;
        const v_key = _State_2._6;
        const v_source$3 = _State_2._5;
        const v_mode$2 = _State_2._4;
        const v_panes$2 = _State_2._3;
        const v_d$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert");
        const _p$4 = (v_n) => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "hidden"));
          return _p$5;
        };
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panes$2, "filter", [_p$4]);
        let _tmp$10;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$10 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$11 = _tmp$10;
        const _p$5 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packDiscoveryPane");
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "map", [_p$5]);
        let _tmp$12;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$12 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "deepEqual", [_tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([v_key])]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14659_2afor__1(_$2 + 1 | 0, bindings$3, v_d$3, v_panes$2, v_mode$2, v_source$3, _bind$12, _bind$11, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const v_source$4 = _State_3._5;
        const v_mode$3 = _State_3._4;
        const v_panes$3 = _State_3._3;
        const v_d$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$6 = "vocabulary";
        const _p$7 = "changes";
        const _p$8 = "shared";
        const _p$9 = "question";
        const _p$10 = "browse";
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, _p$7, _p$8, _p$9, _p$10]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14659_2afor__1(0, bindings$4, v_d$4, v_panes$3, v_mode$3, v_source$4, _bind$17, _bind$18, _err_cont$3);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._4;
        const _cont$2 = _State_4._3;
        const v_d$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "all", []);
        let _tmp$13;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$13 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$14 = _tmp$13;
        const _p$11 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packDiscoveryPane");
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "filter", [_p$11]);
        let v_panes$4;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          v_panes$4 = _ok._0;
        } else {
          return _bind$20;
        }
        const _p$12 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packDiscoveryMode");
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$12]);
        let v_mode$4;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          v_mode$4 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_panes$4, "length"), 5]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "assert");
        const _p$13 = (v_n) => {
          const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "hidden"));
          return _p$14;
        };
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panes$4, "filter", [_p$13]);
        let _tmp$16;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$16 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$17 = _tmp$16;
        const _p$14 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packDiscoveryPane");
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "map", [_p$14]);
        let _tmp$18;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$18 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$19 = _tmp$18;
        const _p$15 = "browse";
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "deepEqual", [_tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_p$15])]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _p$16 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceSubject");
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$16]);
        let v_source$5;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          v_source$5 = _ok._0;
        } else {
          return _bind$26;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_source$5, "checked", true);
        const _p$17 = "change";
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_source$5, "fire", [_p$17]);
        let _tmp$20;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$20 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS912(_cont, new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__3(_cont_param, bindings$5, v_d$5, v_panes$4, v_mode$4, v_source$5, _err_cont$4));
            let _bind$30;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _bind$30 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$30 === undefined) {
              return;
            } else {
              const _Some = _bind$30;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$21;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$21 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__3(_payload, bindings$5, v_d$5, v_panes$4, v_mode$4, v_source$5, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS913(_state) {
  const _State_0 = _state;
  const v_old_fetch = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old_fetch);
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS914(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_mode = _State_0._4;
        const v_posts = _State_0._3;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgeWorkspace");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "hidden"), false]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mode, "value");
        const _p$3 = "changes";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _p$3]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_posts.val, 0]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_mode$2 = _State_1._5;
        const v_posts$2 = _State_1._4;
        const v_fail = _State_1._3;
        const v_d$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _p$4 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgeWorkspace");
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$4]);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, "hidden"), true]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        v_fail.val = false;
        v_fail.val;
        const _p$5 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgeRetry");
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$5]);
        let _tmp$9;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$9 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$10 = _tmp$9;
        const _p$6 = "click";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "fire", [_p$6]);
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__0(_cont_param, bindings$2, v_d$2, v_posts$2, v_mode$2));
            let _bind$13;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _bind$13 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$13 === undefined) {
              return;
            } else {
              const _Some = _bind$13;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$12;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$12 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__0(_payload, bindings$2, v_d$2, v_posts$2, v_mode$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_mode$3 = _State_2._6;
        const v_launch = _State_2._5;
        const v_posts$3 = _State_2._4;
        const v_fail$2 = _State_2._3;
        const v_d$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        v_fail$2.val = true;
        v_fail$2.val;
        const _p$7 = "click";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_launch, "fire", [_p$7]);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__1(_cont_param, bindings$3, v_d$3, v_fail$2, v_posts$3, v_mode$3, _cont$2, _err_cont$2));
            let _bind$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _bind$15 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$15 === undefined) {
              return;
            } else {
              const _Some = _bind$15;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__1(_payload, bindings$3, v_d$3, v_fail$2, v_posts$3, v_mode$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_launch$2 = _State_3._5;
        const v_posts$4 = _State_3._4;
        const v_fail$3 = _State_3._3;
        const v_d$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$8 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packDiscoveryMode");
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "find", [_p$8]);
        let v_mode$4;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          v_mode$4 = _ok._0;
        } else {
          return _bind$14;
        }
        const _p$9 = "changes";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_mode$4, "value", _p$9);
        const _p$10 = "change";
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mode$4, "fire", [_p$10]);
        let _tmp$17;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$17 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__2(_cont_param, bindings$4, v_d$4, v_fail$3, v_posts$4, v_launch$2, v_mode$4, _cont$3, _err_cont$3));
            let _bind$18;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _bind$18 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$18 === undefined) {
              return;
            } else {
              const _Some = _bind$18;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$18;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$18 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__2(_payload, bindings$4, v_d$4, v_fail$3, v_posts$4, v_launch$2, v_mode$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS915(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_PUBLIC_PLATFORM");
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS916(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_calls = _State_0._3;
      const v_d = _State_0._2;
      const bindings = _State_0._1;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_calls.val, 0]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = _tmp$4;
      const _p$2 = (v_n) => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
        const _p$3 = "没有发送候选";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "includes", [_p$3]);
      };
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "some", [_p$2]);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "ok", [_tmp$6]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._8;
      const _cont = _State_1._7;
      const v_details = _State_1._6;
      const v_payload = _State_1._5;
      const v_form = _State_1._4;
      const v_calls = _State_1._3;
      const v_d = _State_1._2;
      const bindings = _State_1._1;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_details, "open"), true]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_calls.val, 0]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _p$2 = "{}";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, "value", _p$2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_PUBLIC_PLATFORM", true);
      const _p$3 = "submit";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$3]);
      let _tmp$3;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16338State__0(_cont_param, bindings, v_d, v_calls));
          let _bind$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _bind$8 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$8 === undefined) {
            return;
          } else {
            const _Some = _bind$8;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$4;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$4 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16338State__0(_payload, bindings, v_d, v_calls);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS917(_state) {
  const _State_0 = _state;
  const v_old_location = _State_0._2;
  const v_old_fetch = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_BASE_PATH");
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_SCOPE_READY");
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location", v_old_location);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old_fetch);
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS918(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._9;
        const _bind$3 = _$42$for_1._8;
        const _bind$4 = _$42$for_1._7;
        const v_reply = _$42$for_1._6;
        const v_sources_of = _$42$for_1._5;
        const v_make_state = _$42$for_1._4;
        const v_fill = _$42$for_1._3;
        const v_dom = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_22455 = _bind$3[_];
          const v_base = _M0FP36vectie14moontown_2dweb6bridge3get(item_22455, "0");
          const v_pathname = _M0FP36vectie14moontown_2dweb6bridge3get(item_22455, "1");
          const v_prefix = _M0FP36vectie14moontown_2dweb6bridge3get(item_22455, "2");
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_BASE_PATH", v_base);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pathname", _1: v_pathname }], 1)));
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_SCOPE_READY", true);
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "packProductPath");
          const _p$2 = "/api/pack-bridge";
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$2]);
          let _tmp$5;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$5 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$6 = _tmp$5;
          const _p$3 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_prefix)}/api/pack-bridge`;
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$6, _p$3]);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
          let v_d;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            v_d = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
          let v_state;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            v_state = _ok._0;
          } else {
            return _bind$8;
          }
          const v_calls = _M0FP36vectie14moontown_2dweb6bridge4list([]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
          const _p$4 = (v_url, v_opts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_calls, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: v_url }, { _0: "opts", _1: v_opts }], 2))]);
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _ok._0;
            } else {
              return _bind$9;
            }
            const object_23045 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_23045, v_state]);
            _M0FP36vectie14moontown_2dweb6bridge3put(object_23045, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_23045]);
            let _tmp$8;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$8 = _ok._0;
            } else {
              return _bind$10;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
          });
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "fetch", _p$4);
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _p$5 = (v_n) => {
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
            const _p$6 = "launch";
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$6);
            return _p$7;
          };
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$5]);
          let _tmp$8;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$8 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$9 = _tmp$8;
          const _p$6 = "click";
          const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "fire", [_p$6]);
          let _tmp$10;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$10 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$13 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS918(_cont, new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__3(_cont_param, bindings, v_dom, v_fill, v_make_state, v_sources_of, v_reply, v_prefix, v_d, v_state, v_calls, _, _bind$4, _bind$3, _cont, _err_cont));
              let _bind$14;
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _bind$14 = _ok._0;
              } else {
                const _err$2 = _bind$13;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$14 === undefined) {
                return;
              } else {
                const _Some = _bind$14;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$11;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$11 = _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$12 = _tmp$11;
          if (_tmp$12.$tag === 1) {
            const _Some = _tmp$12;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__3(_payload, bindings, v_dom, v_fill, v_make_state, v_sources_of, v_reply, v_prefix, v_d, v_state, v_calls, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._12;
        const _bind$5 = _State_2._11;
        const _bind$6 = _State_2._10;
        const _$2 = _State_2._9;
        const v_calls = _State_2._8;
        const v_prefix = _State_2._7;
        const v_reply$2 = _State_2._6;
        const v_sources_of$2 = _State_2._5;
        const v_make_state$2 = _State_2._4;
        const v_fill$2 = _State_2._3;
        const v_dom$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "url");
        const _p$2 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_prefix)}/api/pack-bridge`;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, _M0FP36vectie14moontown_2dweb6bridge4text(2)), "url");
        const _p$3 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_prefix)}/api/pack-bridge/candidates`;
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _p$3]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_calls, _M0FP36vectie14moontown_2dweb6bridge4text(2)), "opts"), "credentials");
        const _p$4 = "same-origin";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$8, _p$4]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16919_2afor__1(_$2 + 1 | 0, bindings$2, v_dom$2, v_fill$2, v_make_state$2, v_sources_of$2, v_reply$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._15;
        const _cont$2 = _State_3._14;
        const _bind$10 = _State_3._13;
        const _bind$11 = _State_3._12;
        const _$3 = _State_3._11;
        const v_calls$2 = _State_3._10;
        const v_state = _State_3._9;
        const v_d = _State_3._8;
        const v_prefix$2 = _State_3._7;
        const v_reply$3 = _State_3._6;
        const v_sources_of$3 = _State_3._5;
        const v_make_state$3 = _State_3._4;
        const v_fill$3 = _State_3._3;
        const v_dom$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_calls$2, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "url");
        const _p$5 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_prefix$2)}/api/pack-bridge`;
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "equal", [_tmp$10, _p$5]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert");
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_calls$2, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "opts"), "credentials");
        const _p$6 = "same-origin";
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$12, _p$6]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "candidateDialog");
        const _p$7 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$4) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing)));
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_sources_of$3, [v_state]);
        let _tmp$14;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$14 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$15 = _tmp$14;
        const _p$8 = (v_url, v_opts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$4) => {
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_calls$2, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: v_url }, { _0: "opts", _1: v_opts }], 2))]);
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          let _tmp$16;
          const _p$9 = "candidates";
          const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$9]);
          let _tmp$17;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$17 = _ok._0;
          } else {
            return _bind$16;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$17)) {
            const _p$10 = "review-pending";
            _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "receipt", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$10 }], 1)) }], 1));
          } else {
            const object_23490 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_23490, v_state]);
            _M0FP36vectie14moontown_2dweb6bridge3put(object_23490, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
            _tmp$16 = object_23490;
          }
          const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply$3, [_tmp$16]);
          let _tmp$18;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$18 = _ok._0;
          } else {
            return _bind$17;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$18));
        });
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [v_state, _p$7, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$8 }], 1))]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill$3.val, [v_d]);
        let _tmp$16;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$16 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$17 = _tmp$16;
        const _p$9 = "submit";
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "fire", [_p$9]);
        let _tmp$18;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$18 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS918(_cont, new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__2(_cont_param, bindings$3, v_dom$3, v_fill$3, v_make_state$3, v_sources_of$3, v_reply$3, v_prefix$2, v_calls$2, _$3, _bind$11, _bind$10, _err_cont$3));
            let _bind$20;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _bind$20 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$20 === undefined) {
              return;
            } else {
              const _Some = _bind$20;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$19;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$19 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16918State__2(_payload, bindings$3, v_dom$3, v_fill$3, v_make_state$3, v_sources_of$3, v_reply$3, v_prefix$2, v_calls$2, _$3, _bind$11, _bind$10, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS919(_state) {
  const _State_0 = _state;
  const v_old_fetch = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old_fetch);
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS920(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_d = _State_0._2;
      const bindings = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _tmp$4;
      const _p$2 = (v_n) => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
        const _p$3 = "dialog";
        const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$3);
        return _p$4;
      };
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "filter", [_p$2]);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "length"), 0]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_d = _State_1._2;
      const bindings = _State_1._1;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _tmp$4;
      const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceSubject");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "filter", [_p$2]);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "length"), 2]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _p$3 = (v_n) => {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
        const _p$4 = "整理问题";
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$4);
        return _p$5;
      };
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
      let v_launch;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        v_launch = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_launch, "disabled"), true]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _p$4 = "click";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_launch, "fire", [_p$4]);
      let _tmp$7;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$7 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17898State__0(_cont_param, bindings, v_d));
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$11 === undefined) {
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$8;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$8 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$9 = _tmp$8;
      if (_tmp$9.$tag === 1) {
        const _Some = _tmp$9;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17898State__0(_payload, bindings, v_d);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS921(_state) {
  const _State_0 = _state;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$2 = "\\.pack-bridge-panel \\[hidden\\],[\\s\\S]*?display: none !important";
  const _p$3 = "";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "match", [_cont_param, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$2, _p$3])]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
  const _p$4 = "\\.pack-bridge-panel \\.town-advanced,[\\s\\S]*?var\\(--town-ui-ink, #334155\\)";
  const _p$5 = "";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "match", [_cont_param, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$4, _p$5])]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initialize(bindings) {
  const v_dom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fill = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = () => {
    const v__node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_all = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v__node.val = _M0FP36vectie14moontown_2dweb6bridge7factory((arguments$$) => {
      const instance_4136 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "prototype")]);
      const _p$3 = (v_nodes) => {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_nodes);
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$4) {
            const item_4337 = _bind$5[_];
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_4136, "children"), "push", [item_4337]);
            _M0FP36vectie14moontown_2dweb6bridge3put(item_4337, "parent", instance_4136);
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_4136, "tagName");
            const _p$4 = "select";
            const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$4);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
              const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(item_4337, "tagName");
              const _p$6 = "option";
              const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$6);
              return _p$7;
            }), () => {
              const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_4136, "value"));
              return _p$6;
            }))) {
              _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "value", _M0FP36vectie14moontown_2dweb6bridge3get(item_4337, "value"));
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "append", _M0FP36vectie14moontown_2dweb6bridge8variadic(_p$3));
      const _p$4 = (v_name, v_value) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, _M0FP36vectie14moontown_2dweb6bridge4text(v_name), v_value);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "setAttribute", _p$4);
      const _p$5 = (v_type, v_fn) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_4136, "events"), _M0FP36vectie14moontown_2dweb6bridge4text(v_type), v_fn);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "addEventListener", _p$5);
      const _p$6 = (v_nodes) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "children", _M0FP36vectie14moontown_2dweb6bridge4list([]));
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_4136, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_nodes])]));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge8variadic(_p$6));
      const _p$7 = () => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_4136, "parent"))) {
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_4136, "parent");
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_4136, "parent"), "children");
          const _p$8 = (v_n) => {
            const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_n, instance_4136);
            return _p$9;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "children", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$8]));
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "removed", true);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "remove", _p$7);
      const _p$8 = () => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "open", true);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "showModal", _p$8);
      const _p$9 = () => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "open", false);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "close", _p$9);
      const _p$10 = (v_type) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_4136, "events");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4text(v_type);
        const _tmp$4 = { _0: "target", _1: instance_4136 };
        const _p$11 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$2, _tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "preventDefault", _1: _p$11 }], 2))]);
        let _tmp$5;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$5 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "fire", _p$10);
      const _p$11 = (v_tag) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "tagName", v_tag);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "children", _M0FP36vectie14moontown_2dweb6bridge4list([]));
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "events", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "dataset", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        const _p$12 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "value", _p$12);
        const _p$13 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "textContent", _p$13);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "disabled", false);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "checked", false);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_4136, "open", false);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_p$11, arguments$$);
      return instance_4136;
    }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    const _tmp$2 = v__node.val;
    const _p$3 = "body";
    const v_body = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$3]);
    const _p$4 = (arg_0) => {
      const v_node = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => v_body);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([v_node]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_node, "children");
      const _p$5 = (v_child) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_all.val, [v_child]);
      return _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$3, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "flatMap", [_p$5])])]));
    };
    v_all.val = _p$4;
    const _tmp$3 = { _0: "body", _1: v_body };
    const _p$5 = (v_tag) => _M0FP36vectie14moontown_2dweb6bridge9construct(v__node.val, [v_tag]);
    const _tmp$4 = { _0: "createElement", _1: _p$5 };
    const _p$6 = (v_selector) => {
      const _p$7 = "[data-pack-bridge-panel]";
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_selector, _p$7);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_all.val, []);
        const _p$9 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "find", [_p$9]);
      } else {
        return _M0FP36vectie14moontown_2dweb6bridge11null__value;
      }
    };
    const v_document = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "querySelector", _1: _p$6 }], 3));
    const _tmp$5 = { _0: "document", _1: v_document };
    const _tmp$6 = { _0: "all", _1: v_all.val };
    const _p$7 = (v_predicate) => {
      const v_found = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_all.val, []), "find", [v_predicate]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _p$8 = "Missing control";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "ok", [v_found, _p$8]);
      return v_found;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "find", _1: _p$7 }], 3));
  };
  v_dom.val = _p$2;
  const _p$3 = (v_d) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "all", []);
    const _p$4 = (v_n) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
      const _p$5 = "input";
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$5);
      return _p$6;
    };
    const v_fields = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$4]);
    const _p$5 = (v_n) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "placeholder");
      const _p$6 = "What emerged in MoonTown?";
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$6);
      return _p$7;
    };
    const v_title = _M0FP36vectie14moontown_2dweb6bridge4call(v_fields, "find", [_p$5]);
    const _p$6 = "Shared opportunity";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_title, "value", _p$6);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "all", []);
    const _p$7 = (v_n) => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "placeholder");
      const _p$8 = "Why this";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$4, "startsWith", [_p$8]);
    };
    const v_rationale = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "find", [_p$7]);
    const _p$8 = "Independent observations suggest testing";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_rationale, "value", _p$8);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "all", []);
    const _p$9 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceConnection");
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "filter", [_p$9]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$4) {
        const item_5629 = _bind$5[_];
        const _p$10 = "Relevant independent source";
        _M0FP36vectie14moontown_2dweb6bridge3put(item_5629, "value", _p$10);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "all", []);
    const _p$10 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceUncertainty");
    const v_uncertainty = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "find", [_p$10]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_uncertainty)) {
      const _p$11 = "Could reflect different dates; ask the owners";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_uncertainty, "value", _p$11);
    }
    const _p$11 = (v_n) => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
      const _p$12 = "form";
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$12);
      return _p$13;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "find", [_p$11]);
  };
  v_fill.val = _p$3;
  const _p$4 = () => {
    const _p$5 = "one";
    const _tmp$2 = { _0: "pack_id", _1: _p$5 };
    const _p$6 = "One";
    const _tmp$3 = { _0: "display_name", _1: _p$6 };
    const _p$7 = "intake";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, { _0: "intake_operation_ids", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$7]) }], 3));
    const _p$8 = "two";
    const _tmp$5 = { _0: "pack_id", _1: _p$8 };
    const _p$9 = "Two";
    const _tmp$6 = { _0: "capabilities", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "display_name", _1: _p$9 }, { _0: "intake_operation_ids", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 3))]) };
    const _p$10 = "one";
    const _tmp$7 = { _0: "pack_id", _1: _p$10 };
    const _p$11 = "projecting";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "stage", _1: _p$11 }], 2));
    const _p$12 = "two";
    const _tmp$9 = { _0: "pack_id", _1: _p$12 };
    const _p$13 = "projecting";
    const _tmp$10 = { _0: "lifecycles", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "stage", _1: _p$13 }], 2))]) };
    const _tmp$11 = { _0: "candidates", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) };
    const _p$14 = "one";
    const _p$15 = "two";
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15]);
    const _p$16 = (v_id) => {
      const _p$17 = "moontown.pack-projection.v1";
      const _tmp$13 = { _0: "contract_id", _1: _p$17 };
      const _tmp$14 = { _0: "pack_id", _1: v_id };
      const _tmp$15 = { _0: "product_id", _1: v_id };
      const _p$18 = "1.0.0";
      const _tmp$16 = { _0: "version", _1: _p$18 };
      const _p$19 = "2026-10-13";
      const _tmp$17 = { _0: "generated_at", _1: _p$19 };
      const _p$20 = `subjects/${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}.json`;
      const _tmp$18 = { _0: "subject_ref", _1: _p$20 };
      const _p$21 = "subject.v1";
      const _tmp$19 = { _0: "schema_id", _1: _p$21 };
      const _p$22 = `Title ${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}`;
      const _tmp$20 = { _0: "title", _1: _p$22 };
      const _p$23 = `<script>source ${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}</script>`;
      const _tmp$21 = { _0: "summary", _1: _p$23 };
      const _p$24 = "pending";
      const _tmp$22 = { _0: "lifecycle_state", _1: _p$24 };
      const _p$25 = `evidence/${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}.json`;
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "subjects", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, { _0: "evidence_refs", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$25]) }, { _0: "operation_ids", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 7))]) }], 6));
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$10, _tmp$11, { _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "map", [_p$16]) }], 4));
  };
  const v_make_state = _p$4;
  const _p$5 = (v_state) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections");
    const _p$6 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "captureSubject"), [v_p, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "subjects"), _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$6]);
  };
  const v_sources_of = _p$5;
  const _p$6 = () => {
    const _p$7 = "moontown.pack-candidate-intake.v1";
    const _tmp$2 = { _0: "contract_id", _1: _p$7 };
    const _p$8 = "town/candidates/fixture";
    const _tmp$3 = { _0: "candidate_ref", _1: _p$8 };
    const _p$9 = "town/ideas/fixture";
    const _tmp$4 = { _0: "origin_ref", _1: _p$9 };
    const _p$10 = "one";
    const _tmp$5 = { _0: "target_pack_id", _1: _p$10 };
    const _p$11 = "intake";
    const _tmp$6 = { _0: "intake_operation_id", _1: _p$11 };
    const _p$12 = "moontown-operator";
    const _tmp$7 = { _0: "submitted_by", _1: _p$12 };
    const _p$13 = "2026-10-13";
    const _tmp$8 = { _0: "submitted_at", _1: _p$13 };
    const _p$14 = "Idea";
    const _tmp$9 = { _0: "title", _1: _p$14 };
    const _p$15 = "Why";
    const _tmp$10 = { _0: "rationale", _1: _p$15 };
    const _p$16 = "research-evidence";
    const _tmp$11 = { _0: "claim_ceiling", _1: _p$16 };
    const _p$17 = "evidence/one.json";
    const _tmp$12 = { _0: "evidence_refs", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$17]) };
    const _p$18 = "Domain-specific value";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, { _0: "domain_payload", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "proposed_topic", _1: _p$18 }], 1)) }], 12));
  };
  const v_candidate = _p$6;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$7 = "attributed combination retains exact selected observations, independent connection notes and counterevidence";
  const _p$8 = () => {
    const v_state = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state, []);
    const v_sources = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sources_of, [v_state]);
    const v_before = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_state]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assertCurrentSources"), [v_sources, v_state]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachSourceContext");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_candidate, []);
    const _p$9 = "These costs suggest an opening";
    const _p$10 = "Independent user concern";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$9, _p$10]);
    const _p$11 = "Reject if no buyer confirms the need";
    const v_result = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, v_sources, _tmp$5, _p$11]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_state]), v_before]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_result, "evidence_refs");
    const _p$12 = "evidence/one.json";
    const _p$13 = "evidence/two.json";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "deepEqual", [_tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13])]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_result, "domain_payload"), "proposed_topic");
    const _p$14 = "Domain-specific value";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "equal", [_tmp$9, _p$14]);
    const v_context = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_result, "domain_payload"), "moontown_source_context");
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_context, "sources"), "length"), 2]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_context, "sources"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "summary");
    const _p$15 = "<script>source two</script>";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "equal", [_tmp$11, _p$15]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_context, "genuine_emergence_verified"), false]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_context, "accepted_knowledge"), false]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_result, "claim_ceiling");
    const _p$16 = "research-evidence";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "equal", [_tmp$13, _p$16]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_context, "sources"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "captured_generated_at");
    const _p$17 = "2026-10-13";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "equal", [_tmp$15, _p$17]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$7, _p$8]);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$9 = "source changes, ambiguous identities, inactive packs and disappearing subjects block a fresh submission";
  const _p$10 = () => {
    const v_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sources = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sources_of, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state, [])]);
    const _p$11 = (v_s$2) => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s$2, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "subjects"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$12 = "Changed";
      return _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "summary", _p$12);
    };
    const _p$12 = (v_s$2) => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s$2, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "subjects"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "evidence_refs", _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$13 = (v_s$2) => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s$2, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$14 = "2";
      return _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "version", _p$14);
    };
    const _p$14 = (v_s$2) => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s$2, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "subjects", _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$15 = (v_s$2) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_s$2, "projections"), "push", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s$2, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    const _p$16 = (v_s$2) => _M0FP36vectie14moontown_2dweb6bridge3put(v_s$2, "capabilities", _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$17 = (v_s$2) => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s$2, "lifecycles"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$18 = "degraded";
      return _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "stage", _p$18);
    };
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _p$12, _p$13, _p$14, _p$15, _p$16, _p$17]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$4) {
        const item_2611 = _bind$5[_];
        const v_s$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state, []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(item_2611, [v_s$2]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$18 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assertCurrentSources"), [v_sources, v_s$2]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "throws", [_p$18]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    v_s.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state, []);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s.val, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$18 = "later";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "generated_at", _p$18);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$19 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assertCurrentSources"), [v_sources, v_s.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "doesNotThrow", [_p$19]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assertCurrentSources"), [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_sources, _M0FP36vectie14moontown_2dweb6bridge4text(0))]), v_s.val]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$21 = "Duplicate";
    const _p$22 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "throws", [_p$20, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$21, _p$22])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$9, _p$10]);
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$11 = "bounded input and domain-reserved field fail closed without merging instructions";
  const _p$12 = () => {
    const v_sources = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sources_of, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state, [])]);
    const _p$13 = "one";
    const _p$14 = "";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14]);
    const _p$15 = "uncertain";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _p$15]);
    const _p$16 = "one";
    const _p$17 = "two";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17]);
    const _p$18 = "";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _p$18]);
    const _p$19 = "one";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$19]);
    const _p$20 = "uncertain";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _p$20])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$4) {
        const item_3307 = _bind$5[_];
        const v_notes = _M0FP36vectie14moontown_2dweb6bridge3get(item_3307, "0");
        const v_dissent = _M0FP36vectie14moontown_2dweb6bridge3get(item_3307, "1");
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "sourceContext"), [v_sources, v_notes, v_dissent]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "throws", [_p$21]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_c = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_candidate, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "domain_payload"), "moontown_source_context", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "accepted_knowledge", _1: true }], 1)));
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$21 = () => {
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachSourceContext");
      const _p$22 = "one";
      const _p$23 = "two";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _p$23]);
      const _p$24 = "unknown";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_c, v_sources, _tmp$13, _p$24]);
    };
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$22 = "reserved";
    const _p$23 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "throws", [_p$21, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$12, [_p$22, _p$23])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "domain_payload", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const _p$24 = "../escape";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "evidence_refs", _M0FP36vectie14moontown_2dweb6bridge4list([_p$24]));
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$25 = () => {
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachSourceContext");
      const _p$26 = "one";
      const _p$27 = "two";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27]);
      const _p$28 = "unknown";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_c, v_sources, _tmp$15, _p$28]);
    };
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$26 = "safe";
    const _p$27 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "throws", [_p$25, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_p$26, _p$27])]);
    const v_s = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state, []);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "subjects"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$28 = "x";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "summary", _M0FP36vectie14moontown_2dweb6bridge4call(_p$28, "repeat", [16385]));
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$29 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sources_of, [v_s]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "throws", [_p$29]);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$30 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assertCurrentSources"), [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), [13]), "fill", [_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, _M0FP36vectie14moontown_2dweb6bridge4text(0))]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state, [])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "throws", [_p$30]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$11, _p$12]);
  const _p$13 = (v_value, arg_1) => {
    const v_ok = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => true);
    const _tmp$5 = { _0: "ok", _1: v_ok };
    const _p$14 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_value)));
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "json", _1: _p$14 }], 2));
  };
  const v_reply = _p$13;
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$14 = "actual composer rechecks sources then sends the native v1 envelope with editable pack vocabulary and literal source text";
  const _p$15 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_state;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_state = _ok._0;
    } else {
      return _bind$4;
    }
    const v_calls = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_refreshed = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "candidateDialog");
      const _p$16 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        v_refreshed.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_refreshed.val, 1);
        v_refreshed.val;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      });
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_sources_of, [v_state]);
      let _tmp$7;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$7 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$8 = _tmp$7;
      const _p$17 = (v_url, v_opts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_calls, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: v_url }, { _0: "opts", _1: v_opts }], 2))]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        let _tmp$9;
        const _p$18 = "candidates";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$18]);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$10)) {
          const _p$19 = "review-pending";
          _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "receipt", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$19 }], 1)) }], 1));
        } else {
          const object_6339 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_6339, v_state]);
          _M0FP36vectie14moontown_2dweb6bridge3put(object_6339, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
          _tmp$9 = object_6339;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [_tmp$9]);
        let _tmp$11;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$11 = _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$11));
      });
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [v_state, _p$16, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$17 }], 1))]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d]);
      let v_form;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        v_form = _ok._0;
      } else {
        return _bind$8;
      }
      const _p$18 = "submit";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$18]);
      let _tmp$9;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$9 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS882(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5778State__1(_cont_param, bindings, v_d, v_calls, v_refreshed, v_form, _cont$2, _err_cont$2));
          let _bind$12;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _bind$12 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$12 === undefined) {
            return;
          } else {
            const _Some = _bind$12;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$10;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$10 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$11 = _tmp$10;
      if (_tmp$11.$tag === 1) {
        const _Some = _tmp$11;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS882(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5778State__1(_payload, bindings, v_d, v_calls, v_refreshed, v_form, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS881(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5738State__0(_cont_param));
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    if (_bind$6 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$6;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS881(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS5738State__0(_payload));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$14, _p$15]);
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$16 = "changed observation prevents POST, keeps notes editable and reports reselection";
  const _p$17 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_state;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_state = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_changed;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_changed = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_changed, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "subjects"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$18 = "new";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "summary", _p$18);
    const v_posts = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "candidateDialog");
      const _p$19 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing)));
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_sources_of, [v_state]);
      let _tmp$9;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$9 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$10 = _tmp$9;
      const _p$20 = (v_url) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const _p$21 = "candidates";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$21]);
        let _tmp$11;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$11 = _ok._0;
        } else {
          return _bind$8;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$11)) {
          v_posts.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_posts.val, 1);
          v_posts.val;
        }
        const object_7327 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_7327, v_changed]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_7327, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_changed, "projections") }], 1)));
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_7327]);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$12));
      });
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [v_state, _p$19, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$20 }], 1))]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d]);
      let _tmp$11;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$11 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$12 = _tmp$11;
      const _p$21 = "submit";
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "fire", [_p$21]);
      let _tmp$13;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$13 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS884(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6338State__0(_cont_param, bindings, v_d, v_posts));
          let _bind$13;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _bind$13 = _ok._0;
          } else {
            const _err$2 = _bind$12;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$13 === undefined) {
            return;
          } else {
            const _Some = _bind$13;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$14;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$14 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$15 = _tmp$14;
      if (_tmp$15.$tag === 1) {
        const _Some = _tmp$15;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS884(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6338State__0(_payload, bindings, v_d, v_posts));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS883(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6298State__0(_cont_param));
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$7;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _bind$7 = _ok._0;
    } else {
      return _bind$6;
    }
    if (_bind$7 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$7;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS883(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6298State__0(_payload));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$16, _p$17]);
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$18 = "uncertain POST retry preserves exact candidate identity and bytes, freezes form and avoids a second preflight";
  const _p$19 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_state;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_state = _ok._0;
    } else {
      return _bind$4;
    }
    const v_bodies = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_gets = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "candidateDialog");
      const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing)));
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_sources_of, [v_state]);
      let _tmp$9;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$9 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$10 = _tmp$9;
      const _p$21 = (v_url, v_opts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const _p$22 = "candidates";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$22]);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$11);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
          v_gets.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_gets.val, 1);
          v_gets.val;
          const object_7991 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_7991, v_state]);
          _M0FP36vectie14moontown_2dweb6bridge3put(object_7991, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_7991]);
          let _tmp$12;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$12 = _ok._0;
          } else {
            return _bind$8;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$12));
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_bodies, "push", [_M0FP36vectie14moontown_2dweb6bridge3get(v_opts, "body")]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_bodies, "length"), 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$25 = "Lost response";
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_p$25]);
          let _tmp$13;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$13 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$13);
          let _tmp$14;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$14 = _ok._0;
          } else {
            return _bind$10;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$14));
        }
        const _p$25 = "review-pending";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "receipt", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$25 }], 1)) }], 1))]);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$12));
      });
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [v_state, _p$20, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$21 }], 1))]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d]);
      let v_form;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        v_form = _ok._0;
      } else {
        return _bind$8;
      }
      const _p$22 = "submit";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$22]);
      let _tmp$11;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$11 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS886(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6748State__1(_cont_param, bindings, v_d, v_bodies, v_gets, v_form, _cont$2, _err_cont$2));
          let _bind$12;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _bind$12 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$12 === undefined) {
            return;
          } else {
            const _Some = _bind$12;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$12;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$12 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$13 = _tmp$12;
      if (_tmp$13.$tag === 1) {
        const _Some = _tmp$13;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS886(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6748State__1(_payload, bindings, v_d, v_bodies, v_gets, v_form, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS885(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6708State__0(_cont_param));
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    if (_bind$6 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$6;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS885(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS6708State__0(_payload));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$18, _p$19]);
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$20 = "double submission and dismissal while request is pending cannot send another candidate";
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const v_release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
    const _p$22 = (v_r) => {
      v_release.val = v_r;
      return v_release.val;
    };
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$9, [_p$22]);
    let v_promise;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_promise = _ok._0;
    } else {
      return _bind$4;
    }
    const v_posts = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_state;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_state = _ok._0;
    } else {
      return _bind$5;
    }
    let _err;
    _L: {
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "candidateDialog");
        const _p$23 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing)));
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_sources_of, [v_state]);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$12 = _tmp$11;
        const _p$24 = (v_url) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
          const _p$25 = "candidates";
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$25]);
          let _tmp$13;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$13 = _ok._0;
          } else {
            return _bind$8;
          }
          const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$13);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
            const object_8886 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_8886, v_state]);
            _M0FP36vectie14moontown_2dweb6bridge3put(object_8886, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_8886]);
            let _tmp$14;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$14 = _ok._0;
            } else {
              return _bind$9;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$14));
          }
          v_posts.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_posts.val, 1);
          v_posts.val;
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(v_promise, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7418State__0(_cont_param, v_reply));
              let _tmp$14;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _tmp$14 = _ok._0;
              } else {
                const _err$3 = _bind$10;
                _err$2 = _err$3._0;
                break _L$2;
              }
              const _tmp$15 = _tmp$14;
              if (_tmp$15.$tag === 1) {
                const _Some = _tmp$15;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err$2);
          }, _err_cont$3);
          let _tmp$14;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$14 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$15 = _tmp$14;
          if (_tmp$15.$tag === 1) {
            const _Some = _tmp$15;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7418State__0(_payload, v_reply));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [v_state, _p$23, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$24 }], 1))]);
        let v_dialog;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          v_dialog = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dialog, "showModal", []);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d]);
        let v_form;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          v_form = _ok._0;
        } else {
          return _bind$10;
        }
        const _p$25 = "submit";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$25]);
        let v_active;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          v_active = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
        const _p$26 = (v_r) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setTimeout"), [v_r, 0]);
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$13, [_p$26]);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__3(_cont_param, bindings, v_d, v_release, v_posts, v_dialog, v_form, v_active, _cont$2, _err_cont$2));
            let _bind$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _bind$15 = _ok._0;
            } else {
              const _err$3 = _bind$14;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$15 === undefined) {
              return;
            } else {
              const _Some = _bind$15;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err$2);
        }, _err_cont$2);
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
          return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7328State__3(_payload, bindings, v_d, v_release, v_posts, v_dialog, v_form, v_active, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$7 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7278State__2(_cont_param, v_release, _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN8_2adeferS888));
          let _tmp$10;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$10 = _ok._0;
          } else {
            const _err$3 = _bind$7;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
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
          const _bind$7 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS72719_2adefer__try_2f403(_cont_param, _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN8_2adeferS888));
          let _tmp$10;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$10 = _ok._0;
          } else {
            const _err$3 = _bind$7;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$7;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _bind$7 = _ok._0;
      } else {
        const _err$2 = _bind$6;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$7 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$7;
        const _payload = _Some;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS7278State__2(_payload, v_release, _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN8_2adeferS888));
      }
    }
    return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS72719_2adefer__try_2f403(_err, _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN8_2adeferS888));
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$20, _p$21]);
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$22 = "mounted Pack layers selects actual subjects, preserves selection across filters, opens linked proposal";
  const _p$23 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const v_old = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_state;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_state = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$24 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const object_9604 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_9604, v_state]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_9604, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_9604]);
      let _tmp$11;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$11 = _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$11));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "fetch", _p$24);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const v_filter = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$25 = (v_n) => {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        const _p$26 = "launch";
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$26);
        return _p$27;
      };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$25]);
      let _tmp$11;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$11 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$12 = _tmp$11;
      const _p$26 = "click";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "fire", [_p$26]);
      let _tmp$13;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$13 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__5(_cont_param, bindings, v_d, v_filter, _cont$2, _err_cont$2));
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$11 === undefined) {
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$14;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$14 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$15 = _tmp$14;
      if (_tmp$15.$tag === 1) {
        const _Some = _tmp$15;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS892(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8528State__5(_payload, bindings, v_d, v_filter, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8438State__0(_cont_param, v_old));
        let _tmp$11;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$11 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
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
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    if (_bind$6 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$6;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS8438State__0(_payload, v_old));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$22, _p$23]);
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$24 = "production asset declaration and native intake contract preserve source context without widening schema";
  const _p$25 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$26 = "./scripts/assemble-production-files.json";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$12, [_p$26, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$13;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$13 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$14 = _tmp$13;
    const _p$27 = "utf8";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [_tmp$14, _p$27]);
    let _tmp$15;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$15 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__3(_cont_param, bindings, _cont, _err_cont));
        let _tmp$16;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$16 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$16;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$16 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$17 = _tmp$16;
    if (_tmp$17.$tag === 1) {
      const _Some = _tmp$17;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS893(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9388State__3(_payload, bindings, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$24, _p$25]);
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$26 = "mounted uncertain candidate reopens the same dialog and cannot become an accidental duplicate";
  const _p$27 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const v_old = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_state;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_state = _ok._0;
    } else {
      return _bind$4;
    }
    const v_posts = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$28 = (v_url) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$29 = "candidates";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$29]);
      let _tmp$13;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$13 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$13)) {
        v_posts.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_posts.val, 1);
        v_posts.val;
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$30 = "Lost connection";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [_p$30]);
        let _tmp$15;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$15 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$15);
        let _tmp$16;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$16 = _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$16));
      }
      const object_11392 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_11392, v_state]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_11392, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_11392]);
      let _tmp$14;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$14 = _ok._0;
      } else {
        return _bind$6;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$14));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "fetch", _p$28);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$29 = (v_n) => {
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        const _p$30 = "launch";
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$30);
        return _p$31;
      };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$29]);
      let _tmp$13;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$13 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$14 = _tmp$13;
      const _p$30 = "click";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "fire", [_p$30]);
      let _tmp$15;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$15 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__4(_cont_param, bindings, v_fill, v_d, v_posts, _cont$2, _err_cont$2));
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$11 === undefined) {
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$16;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$16 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$17 = _tmp$16;
      if (_tmp$17.$tag === 1) {
        const _Some = _tmp$17;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10018State__4(_payload, bindings, v_fill, v_d, v_posts, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS894(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9928State__0(_cont_param, v_old));
        let _tmp$13;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$13 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    if (_bind$6 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$6;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS894(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS9928State__0(_payload, v_old));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$26, _p$27]);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$28 = "unavailable freshness fetch and removed destination retain unsent form without POST";
  const _p$29 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([true, false]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS897(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS10919_2afor__1(0, bindings, v_dom, v_fill, v_make_state, v_sources_of, v_reply, _bind$4, _bind$5, _cont, _err_cont));
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$28, _p$29]);
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$30 = "legacy manual candidate composer remains compatible without selected projection sources";
  const _p$31 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const v_calls = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "candidateDialog");
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
      let _tmp$15;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$15 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$16 = _tmp$15;
      const _p$32 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing)));
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _p$33 = (v_url, v_opts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_calls, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: v_url }, { _0: "opts", _1: v_opts }], 2))]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _p$34 = "review-pending";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "receipt", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$34 }], 1)) }], 1))]);
        let _tmp$18;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$18 = _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$18));
      });
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [_tmp$16, _p$32, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$33 }], 1))]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d]);
      let _tmp$18;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$18 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$19 = _tmp$18;
      const _p$34 = "submit";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "fire", [_p$34]);
      let _tmp$20;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$20 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11608State__0(_cont_param, bindings, v_calls));
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$11 === undefined) {
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$21;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$21 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$22 = _tmp$21;
      if (_tmp$22.$tag === 1) {
        const _Some = _tmp$22;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11608State__0(_payload, bindings, v_calls));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11568State__0(_cont_param));
        let _tmp$14;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$14 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    if (_bind$5 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$5;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11568State__0(_payload));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$30, _p$31]);
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$32 = "whole candidate serializer enforces the exact native UTF-8 byte boundary including envelope overhead";
  const _p$33 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./pack_candidate_sources.js"), []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11968State__1(_cont_param, bindings, v_candidate, _cont, _err_cont));
        let _tmp$15;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$15 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$15;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$15 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$16 = _tmp$15;
    if (_tmp$16.$tag === 1) {
      const _Some = _tmp$16;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS11968State__1(_payload, bindings, v_candidate, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$32, _p$33]);
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$34 = "oversized ASCII or multibyte envelope is rejected locally with editable form and zero fetches";
  const _p$35 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$36 = "x";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_p$36, "repeat", [131072]);
    let _tmp$16;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$16 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$17 = _tmp$16;
    const _p$37 = "雪";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_p$37, "repeat", [44000]);
    let _tmp$18;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$18 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$19 = _tmp$18;
    const _p$38 = "🌓";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_p$38, "repeat", [33000]);
    let _tmp$20;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$20 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$17, _tmp$19, _tmp$20]));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12249_2afor__1(0, bindings, v_dom, v_fill, v_make_state, _bind$7, _bind$8, _cont, _err_cont));
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$34, _p$35]);
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$36 = "definite native size rejection unlocks correction instead of trapping identical retry";
  const _p$37 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const v_calls = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "candidateDialog");
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
      let _tmp$18;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$18 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$19 = _tmp$18;
      const _p$38 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing)));
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _p$39 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        v_calls.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_calls.val, 1);
        v_calls.val;
        const _tmp$21 = { _0: "status", _1: 413 };
        const _tmp$22 = { _0: "ok", _1: false };
        const _p$40 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$4, _err_cont$4) => {
          const _tmp$23 = { _0: "ok", _1: false };
          const _p$41 = "request body too large";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$23, { _0: "error", _1: _p$41 }], 2))));
        });
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, { _0: "json", _1: _p$40 }], 3))));
      });
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$17, [_tmp$19, _p$38, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$39 }], 1))]);
      let v_dialog;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        v_dialog = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d]);
      let _tmp$21;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$21 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$22 = _tmp$21;
      const _p$40 = "submit";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$22, "fire", [_p$40]);
      let _tmp$23;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$23 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS904(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12898State__0(_cont_param, bindings, v_d, v_calls, v_dialog));
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$11 === undefined) {
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$24;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$24 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$25 = _tmp$24;
      if (_tmp$25.$tag === 1) {
        const _Some = _tmp$25;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS904(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12898State__0(_payload, bindings, v_d, v_calls, v_dialog));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12858State__0(_cont_param));
        let _tmp$17;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$17 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    if (_bind$5 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$5;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS12858State__0(_payload));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$36, _p$37]);
  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$38 = "public town shows one actionable account boundary without probing private Pack APIs or mounting forms";
  const _p$39 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    const v_old_fetch = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_PUBLIC_PLATFORM", true);
    const v_calls = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$40 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      v_calls.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_calls.val, 1);
      v_calls.val;
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$41 = "Public town must not probe Pack APIs";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$19, [_p$41]);
      let _tmp$20;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$20 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$20);
      let _tmp$21;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$21 = _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$21));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "fetch", _p$40);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _p$41 = (v_n) => {
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        const _p$42 = "launch";
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$19, _p$42);
        return _p$43;
      };
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$41]);
      let _tmp$19;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$19 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$20 = _tmp$19;
      const _p$42 = "click";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$20, "fire", [_p$42]);
      let _tmp$21;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$21 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13418State__0(_cont_param, bindings, v_d, v_calls));
          let _bind$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _bind$10 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$10 === undefined) {
            return;
          } else {
            const _Some = _bind$10;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$22;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$22 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$23 = _tmp$22;
      if (_tmp$23.$tag === 1) {
        const _Some = _tmp$23;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13418State__0(_payload, bindings, v_d, v_calls));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13328State__0(_cont_param, v_old_fetch));
        let _tmp$19;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$19 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    if (_bind$5 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$5;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13328State__0(_payload, v_old_fetch));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$38, _p$39]);
  const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$40 = "hosted scope failure never probes APIs and offers reload rather than a false empty research workspace";
  const _p$41 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    const v_old_fetch = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$42 = "/moontown/workspace";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "__MOONTOWN_BASE_PATH", _p$42);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_SCOPE_READY", false);
    const v_calls = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$43 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      v_calls.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_calls.val, 1);
      v_calls.val;
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$44 = "Scope is not ready";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$21, [_p$44]);
      let _tmp$22;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$22 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$22);
      let _tmp$23;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$23 = _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$23));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "fetch", _p$43);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _p$44 = (v_n) => {
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        const _p$45 = "launch";
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$45);
        return _p$46;
      };
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$44]);
      let _tmp$21;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$21 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$22 = _tmp$21;
      const _p$45 = "click";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$22, "fire", [_p$45]);
      let _tmp$23;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$23 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13788State__0(_cont_param, bindings, v_d, v_calls));
          let _bind$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _bind$10 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$10 === undefined) {
            return;
          } else {
            const _Some = _bind$10;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$24;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$24 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$25 = _tmp$24;
      if (_tmp$25.$tag === 1) {
        const _Some = _tmp$25;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13788State__0(_payload, bindings, v_d, v_calls));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13698State__0(_cont_param, v_old_fetch));
        let _tmp$21;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$21 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    if (_bind$5 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$5;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS13698State__0(_payload, v_old_fetch));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$40, _p$41]);
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$42 = "401, 403, 404, malformed and empty capabilities stay concise and never construct discovery forms";
  const _p$43 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_old_fetch = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: 401 }, { _0: "ok", _1: false }], 2));
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: 403 }, { _0: "ok", _1: false }], 2));
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: 404 }, { _0: "ok", _1: false }], 2));
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
      let _tmp$23;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$23 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$24 = _tmp$23;
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "capabilities", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "lifecycles", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 1)) }], 3))]);
      let _tmp$25;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$25 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, _tmp$21, _tmp$22, _tmp$24, _tmp$25]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS910(_cont$2, new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14109_2afor__1(0, bindings, v_dom, _bind$7, _bind$8, _err_cont$2));
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14068State__0(_cont_param, v_old_fetch));
        let _tmp$20;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$20 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14068State__0(_payload, v_old_fetch));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$42, _p$43]);
  const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$44 = "connected workspace exposes exactly one discovery mode while keeping source selections and drafts mounted";
  const _p$45 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    const v_old_fetch = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_state;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_state = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$46 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const object_19446 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_19446, v_state]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_19446, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_19446]);
      let _tmp$22;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$22 = _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$22));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "fetch", _p$46);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$47 = (v_n) => {
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        const _p$48 = "launch";
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$22, _p$48);
        return _p$49;
      };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$47]);
      let _tmp$22;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$22 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$23 = _tmp$22;
      const _p$48 = "click";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "fire", [_p$48]);
      let _tmp$24;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$24 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS912(_cont$2, new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__4(_cont_param, bindings, v_d, _cont$2, _err_cont$2));
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$11 === undefined) {
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$25;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$25 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$26 = _tmp$25;
      if (_tmp$26.$tag === 1) {
        const _Some = _tmp$26;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS912(_cont$2, new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14658State__4(_payload, bindings, v_d, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14568State__0(_cont_param, v_old_fetch));
        let _tmp$22;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$22 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    if (_bind$6 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$6;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS14568State__0(_payload, v_old_fetch));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$44, _p$45]);
  const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$46 = "outage hides the whole workspace and retry restores the selected mode without automatic POST";
  const _p$47 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    const v_old_fetch = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_state;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_state = _ok._0;
    } else {
      return _bind$4;
    }
    const v_fail = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const v_posts = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$48 = (v_url) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$49 = "candidates";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$49]);
      let _tmp$23;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$23 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$23)) {
        v_posts.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_posts.val, 1);
        v_posts.val;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fail.val)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: 404 }, { _0: "ok", _1: false }], 2))));
      }
      const object_20763 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_20763, v_state]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_20763, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_20763]);
      let _tmp$24;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$24 = _ok._0;
      } else {
        return _bind$6;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$24));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "fetch", _p$48);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$49 = (v_n) => {
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        const _p$50 = "launch";
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$23, _p$50);
        return _p$51;
      };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$49]);
      let v_launch;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        v_launch = _ok._0;
      } else {
        return _bind$7;
      }
      const _p$50 = "click";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_launch, "fire", [_p$50]);
      let _tmp$23;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$23 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__3(_cont_param, bindings, v_d, v_fail, v_posts, v_launch, _cont$2, _err_cont$2));
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$11 === undefined) {
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$24;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$24 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$25 = _tmp$24;
      if (_tmp$25.$tag === 1) {
        const _Some = _tmp$25;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15518State__3(_payload, bindings, v_d, v_fail, v_posts, v_launch, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15428State__0(_cont_param, v_old_fetch));
        let _tmp$23;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$23 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$6;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _bind$6 = _ok._0;
    } else {
      return _bind$5;
    }
    if (_bind$6 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$6;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS15428State__0(_payload, v_old_fetch));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$46, _p$47]);
  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$48 = "candidate parameters are advanced by default, invalid JSON reveals correction, and public mode never posts";
  const _p$49 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const v_calls = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "candidateDialog");
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
      let _tmp$24;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$24 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$25 = _tmp$24;
      const _p$50 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing)));
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _p$51 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        v_calls.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_calls.val, 1);
        v_calls.val;
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$52 = "Must not send";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$27, [_p$52]);
        let _tmp$28;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$28 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$28);
        let _tmp$29;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$29 = _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$29));
      });
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$23, [_tmp$25, _p$50, _tmp$26, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fetcher", _1: _p$51 }], 1))]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill.val, [v_d]);
      let v_form;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        v_form = _ok._0;
      } else {
        return _bind$7;
      }
      const _p$52 = (v_n) => {
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "spellcheck"), false);
        return _p$53;
      };
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$52]);
      let v_payload;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        v_payload = _ok._0;
      } else {
        return _bind$8;
      }
      const v_details = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "parent"), "parent");
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(v_details, "tagName");
      const _p$53 = "details";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$27, "equal", [_tmp$28, _p$53]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_details, "open")]);
      let _tmp$30;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$30 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$29, "equal", [_tmp$30, false]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _p$54 = "{bad";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, "value", _p$54);
      const _p$55 = "submit";
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$55]);
      let _tmp$31;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$31 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$31, (_cont_param) => {
        let _err;
        _L: {
          const _bind$14 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16338State__1(_cont_param, bindings, v_d, v_calls, v_form, v_payload, v_details, _cont$2, _err_cont$2));
          let _bind$15;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _bind$15 = _ok._0;
          } else {
            const _err$2 = _bind$14;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$15 === undefined) {
            return;
          } else {
            const _Some = _bind$15;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$32;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$32 = _ok._0;
      } else {
        return _bind$13;
      }
      const _tmp$33 = _tmp$32;
      if (_tmp$33.$tag === 1) {
        const _Some = _tmp$33;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16338State__1(_payload, bindings, v_d, v_calls, v_form, v_payload, v_details, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16298State__0(_cont_param));
        let _tmp$23;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$23 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      return _bind$4;
    }
    if (_bind$5 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$5;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16298State__0(_payload));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$48, _p$49]);
  const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$50 = "Pack requests resolve standalone, authenticated workspace and embedded product mounts without doubling the base";
  const _p$51 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_old_fetch = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    const v_old_location = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location");
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _p$52 = "";
      const _p$53 = "/index.html";
      const _p$54 = "";
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53, _p$54]);
      const _p$55 = "/moontown";
      const _p$56 = "/moontown/index.html";
      const _p$57 = "/moontown";
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$55, _p$56, _p$57]);
      const _p$58 = "/moontown/workspace";
      const _p$59 = "/moontown/workspace/index.html";
      const _p$60 = "/moontown/workspace";
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$58, _p$59, _p$60]);
      const _p$61 = "";
      const _p$62 = "/pack-apps/moontown/index.html";
      const _p$63 = "/pack-apps/moontown";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _tmp$26, _M0FP36vectie14moontown_2dweb6bridge4list([_p$61, _p$62, _p$63])]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS918(_cont$2, new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16919_2afor__1(0, bindings, v_dom, v_fill, v_make_state, v_sources_of, v_reply, _bind$5, _bind$6, _err_cont$2));
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16878State__0(_cont_param, v_old_fetch, v_old_location));
        let _tmp$24;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$24 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS16878State__0(_payload, v_old_fetch, v_old_location));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$50, _p$51]);
  const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$52 = "read-only Pack capabilities keep material browsing but cannot open a destinationless submission form";
  const _p$53 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    const v_old_fetch = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state, []);
    let v_state;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_state = _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "capabilities"));
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$25 = 0;
    while (true) {
      const _ = _tmp$25;
      if (_ < _bind$6) {
        const item_24160 = _bind$7[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(item_24160, "intake_operation_ids", _M0FP36vectie14moontown_2dweb6bridge4list([]));
        _tmp$25 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$54 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const object_24271 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_24271, v_state]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_24271, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reply, [object_24271]);
      let _tmp$27;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$27 = _ok._0;
      } else {
        return _bind$8;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$27));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "fetch", _p$54);
    const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _p$55 = (v_n) => {
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        const _p$56 = "launch";
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$27, _p$56);
        return _p$57;
      };
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$55]);
      let _tmp$27;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$27 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$28 = _tmp$27;
      const _p$56 = "click";
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$28, "fire", [_p$56]);
      let _tmp$29;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$29 = _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$29, (_cont_param) => {
        let _err;
        _L: {
          const _bind$13 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17898State__1(_cont_param, bindings, v_d, _cont$2, _err_cont$2));
          let _bind$14;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _bind$14 = _ok._0;
          } else {
            const _err$2 = _bind$13;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$14 === undefined) {
            return;
          } else {
            const _Some = _bind$14;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$30;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$30 = _ok._0;
      } else {
        return _bind$12;
      }
      const _tmp$31 = _tmp$30;
      if (_tmp$31.$tag === 1) {
        const _Some = _tmp$31;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17898State__1(_payload, bindings, v_d, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$9 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17808State__0(_cont_param, v_old_fetch));
        let _tmp$27;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$27 = _ok._0;
        } else {
          const _err$2 = _bind$9;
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
    let _bind$9;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _bind$9 = _ok._0;
    } else {
      return _bind$8;
    }
    if (_bind$9 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$9;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS17808State__0(_payload, v_old_fetch));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$52, _p$53]);
  const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$54 = "Pack disclosures retain light-surface contrast and hidden modes cannot be overridden by existing grid styles";
  const _p$55 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$56 = "./styles/pack-bridge-panel.css";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$27, [_p$56, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$28;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$28 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$29 = _tmp$28;
    const _p$57 = "utf8";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$26, [_tmp$29, _p$57]);
    let _tmp$30;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$30 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$30, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS18298State__0(_cont_param, bindings));
        let _tmp$31;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$31 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$32 = _tmp$31;
        if (_tmp$32.$tag === 1) {
          const _Some = _tmp$32;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$31;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$31 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$32 = _tmp$31;
    if (_tmp$32.$tag === 1) {
      const _Some = _tmp$32;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb34pack__candidate__sources__test__js76_24vectie_2fmoontown_2dweb_2fpack__candidate__sources__test__js_2einitializeL5StateS18298State__0(_payload, bindings));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$54, _p$55]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb34pack__candidate__sources__test__js10initialize({meta: import.meta, "test": townImport0["default"], "assert": townImport1["default"], "readFile": townImport2["readFile"], "captureSubject": townImport3["captureSubject"], "assertCurrentSources": townImport3["assertCurrentSources"], "sourceContext": townImport3["sourceContext"], "attachSourceContext": townImport3["attachSourceContext"], "candidateDialog": townImport4["candidateDialog"], "installPackBridgePanel": townImport4["installPackBridgePanel"], "packProductPath": townImport4["packProductPath"], "load:./pack_candidate_sources.js": () => import("./pack_candidate_sources.js")});
