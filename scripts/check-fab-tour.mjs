// Generated from src/ui/town-web/check_fab_tour_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./check-fab-tour-probes.mjs"
import * as townImport1 from "node:module"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1138State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1138State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1138State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1138State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS5968State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS5968State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS5968State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS5968State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__7(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__8(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__9(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__9.prototype.$tag = 9;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__10(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__10.prototype.$tag = 10;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__11(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__11.prototype.$tag = 11;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__12(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__12.prototype.$tag = 12;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__13(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__13.prototype.$tag = 13;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__14(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__14.prototype.$tag = 14;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__15(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__15.prototype.$tag = 15;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__16(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__16.prototype.$tag = 16;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__17(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__17.prototype.$tag = 17;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__18(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__18.prototype.$tag = 18;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__19(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__19.prototype.$tag = 19;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__20(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__20.prototype.$tag = 20;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__21(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__21.prototype.$tag = 21;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__22(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__22.prototype.$tag = 22;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__23(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__23.prototype.$tag = 23;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__24(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__24.prototype.$tag = 24;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__25(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__25.prototype.$tag = 25;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__26(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__26.prototype.$tag = 26;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__27(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__27.prototype.$tag = 27;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__28(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__28.prototype.$tag = 28;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__29(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__29.prototype.$tag = 29;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__30.prototype.$tag = 30;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__31.prototype.$tag = 31;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__32(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__32.prototype.$tag = 32;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__33(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__33.prototype.$tag = 33;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__34.prototype.$tag = 34;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__35(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__35.prototype.$tag = 35;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__36(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__36.prototype.$tag = 36;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__37(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__37.prototype.$tag = 37;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__38(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__38.prototype.$tag = 38;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__39(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__39.prototype.$tag = 39;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__40(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__40.prototype.$tag = 40;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__41(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__41.prototype.$tag = 41;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__42(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__42.prototype.$tag = 42;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__43(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__43.prototype.$tag = 43;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__44(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__44.prototype.$tag = 44;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__45(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__45.prototype.$tag = 45;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__46(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__46.prototype.$tag = 46;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__47(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__47.prototype.$tag = 47;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__48(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__48.prototype.$tag = 48;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__49(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__49.prototype.$tag = 49;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__50(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__50.prototype.$tag = 50;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__51(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__51.prototype.$tag = 51;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__52(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__52.prototype.$tag = 52;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__53(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__53.prototype.$tag = 53;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__54(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__54.prototype.$tag = 54;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__55(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__55.prototype.$tag = 55;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__56(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__56.prototype.$tag = 56;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__57(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__57.prototype.$tag = 57;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__58(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__58.prototype.$tag = 58;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__59(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__59.prototype.$tag = 59;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__60(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__60.prototype.$tag = 60;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__61(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__61.prototype.$tag = 61;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__62(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__62.prototype.$tag = 62;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__63(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__63.prototype.$tag = 63;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__64(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__64.prototype.$tag = 64;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__65(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__65.prototype.$tag = 65;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__66(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__66.prototype.$tag = 66;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__67(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__67.prototype.$tag = 67;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__68(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__68.prototype.$tag = 68;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__69(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__69.prototype.$tag = 69;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__70(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__70.prototype.$tag = 70;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__71(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__71.prototype.$tag = 71;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__72(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__72.prototype.$tag = 72;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__73(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__73.prototype.$tag = 73;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__74(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__74.prototype.$tag = 74;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__75(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__75.prototype.$tag = 75;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__76(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__76.prototype.$tag = 76;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__77(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__77.prototype.$tag = 77;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__78(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__78.prototype.$tag = 78;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__79(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__79.prototype.$tag = 79;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__80(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__80.prototype.$tag = 80;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__81(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__81.prototype.$tag = 81;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__82(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__82.prototype.$tag = 82;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__83(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__83.prototype.$tag = 83;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__84(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__84.prototype.$tag = 84;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__85(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__85.prototype.$tag = 85;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__86(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__86.prototype.$tag = 86;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__87(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__87.prototype.$tag = 87;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__88(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__88.prototype.$tag = 88;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__89(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__89.prototype.$tag = 89;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__90(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__90.prototype.$tag = 90;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__91(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__91.prototype.$tag = 91;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__92(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__92.prototype.$tag = 92;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__93(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__93.prototype.$tag = 93;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__94(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__94.prototype.$tag = 94;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__95(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__95.prototype.$tag = 95;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__96(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__96.prototype.$tag = 96;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__97(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__97.prototype.$tag = 97;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__98(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__98.prototype.$tag = 98;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__99(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__99.prototype.$tag = 99;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__100(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__100.prototype.$tag = 100;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__101(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__101.prototype.$tag = 101;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__102(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__102.prototype.$tag = 102;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__103(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__103.prototype.$tag = 103;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__104(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__104.prototype.$tag = 104;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__105(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__105.prototype.$tag = 105;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__106(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__106.prototype.$tag = 106;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__107(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__107.prototype.$tag = 107;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__108(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__108.prototype.$tag = 108;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__109(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__109.prototype.$tag = 109;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__110(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__110.prototype.$tag = 110;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__111(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__111.prototype.$tag = 111;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__112(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__112.prototype.$tag = 112;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__113(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__113.prototype.$tag = 113;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__114(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__114.prototype.$tag = 114;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__115(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__115.prototype.$tag = 115;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__116(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__116.prototype.$tag = 116;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__117(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__117.prototype.$tag = 117;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__118(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__118.prototype.$tag = 118;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__119(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__119.prototype.$tag = 119;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__120(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__120.prototype.$tag = 120;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__121(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__121.prototype.$tag = 121;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__122(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__122.prototype.$tag = 122;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__123(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__123.prototype.$tag = 123;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__124(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__124.prototype.$tag = 124;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__125(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__125.prototype.$tag = 125;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__126(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__126.prototype.$tag = 126;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__127(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__127.prototype.$tag = 127;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__128(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__128.prototype.$tag = 128;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__129(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__129.prototype.$tag = 129;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__130(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__130.prototype.$tag = 130;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__131(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__131.prototype.$tag = 131;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__132(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__132.prototype.$tag = 132;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__133(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__133.prototype.$tag = 133;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__134(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__134.prototype.$tag = 134;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__135(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__135.prototype.$tag = 135;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__136(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__136.prototype.$tag = 136;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__137(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__137.prototype.$tag = 137;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__138(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__138.prototype.$tag = 138;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__139(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__139.prototype.$tag = 139;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__140(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__140.prototype.$tag = 140;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__141(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__141.prototype.$tag = 141;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__142(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__142.prototype.$tag = 142;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__143(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__143.prototype.$tag = 143;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__144(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__144.prototype.$tag = 144;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__145(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__145.prototype.$tag = 145;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__146(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__146.prototype.$tag = 146;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__147(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__147.prototype.$tag = 147;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__148(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__148.prototype.$tag = 148;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__149(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__149.prototype.$tag = 149;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__150(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__150.prototype.$tag = 150;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__151(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__151.prototype.$tag = 151;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__152(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__152.prototype.$tag = 152;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__153(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__153.prototype.$tag = 153;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__9.prototype.$tag = 9;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__10.prototype.$tag = 10;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__11.prototype.$tag = 11;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__12.prototype.$tag = 12;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__13.prototype.$tag = 13;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__14.prototype.$tag = 14;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__15.prototype.$tag = 15;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__16.prototype.$tag = 16;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__17.prototype.$tag = 17;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__18.prototype.$tag = 18;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__19(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__19.prototype.$tag = 19;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__20(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__20.prototype.$tag = 20;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__21(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__21.prototype.$tag = 21;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__22(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__22.prototype.$tag = 22;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__23(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__23.prototype.$tag = 23;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__24(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__24.prototype.$tag = 24;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__25(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__25.prototype.$tag = 25;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__26(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__26.prototype.$tag = 26;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__27(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__27.prototype.$tag = 27;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__28(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__28.prototype.$tag = 28;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__29(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__29.prototype.$tag = 29;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__30.prototype.$tag = 30;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__31.prototype.$tag = 31;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__32(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__32.prototype.$tag = 32;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__33(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__33.prototype.$tag = 33;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__34.prototype.$tag = 34;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__35(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__35.prototype.$tag = 35;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__36(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__36.prototype.$tag = 36;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__37(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__37.prototype.$tag = 37;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__38(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__38.prototype.$tag = 38;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__39(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__39.prototype.$tag = 39;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__40(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__40.prototype.$tag = 40;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__41(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__41.prototype.$tag = 41;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__42(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__42.prototype.$tag = 42;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__43(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__43.prototype.$tag = 43;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__44(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__44.prototype.$tag = 44;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__45(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__45.prototype.$tag = 45;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__46(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__46.prototype.$tag = 46;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__47(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__47.prototype.$tag = 47;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__48(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__48.prototype.$tag = 48;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__49(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__49.prototype.$tag = 49;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__50(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__50.prototype.$tag = 50;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__51(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__51.prototype.$tag = 51;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__52(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__52.prototype.$tag = 52;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__53(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__53.prototype.$tag = 53;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__54(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__54.prototype.$tag = 54;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__55(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__55.prototype.$tag = 55;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__56(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__56.prototype.$tag = 56;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__57(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__57.prototype.$tag = 57;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__2.prototype.$tag = 2;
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
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430 = 1;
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
  const _p = (data) => _M0FP36vectie14moontown_2dweb6bridge4list([true, data]);
  const _p$2 = (cause) => _M0FP36vectie14moontown_2dweb6bridge4list([false, cause]);
  const guarded = _M0FP36vectie14moontown_2dweb6bridge4call(promise, "then", [_p, _p$2]);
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(_state) {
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
        const _p = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p])));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS866(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const v_name = _State_1._3;
      const v_page = _State_1._2;
      const v_out = _State_1._1;
      const _tmp$3 = v_out.val;
      const _p = "/";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p), v_name);
      const _p$2 = ".png";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page, "screenshot", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$2) }], 1))]);
      let _tmp$5;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$5 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1138State__0(_cont_param));
          let _tmp$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$6 = _ok._0;
          } else {
            const _err$2 = _bind$5;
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
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1138State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS867(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._3;
      const _arg$2 = _State_0._2;
      const v_error = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_arg$2, [_M0FP36vectie14moontown_2dweb6bridge3add(_arg, _cont_param), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cause", _1: v_error }], 1))]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$3);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
    } else {
      const _State_1 = _state$2;
      const _arg = _State_1._6;
      const _arg$2 = _State_1._5;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_error = _State_1._2;
      const v_stage = _State_1._1;
      const _cont_param = _State_1._0;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_arg, _cont_param);
      const _p = " ";
      const _arg$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p);
      const _p$2 = "data-camera";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage, "getAttribute", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS5968State__0(_cont_param$2, v_error, _arg$2, _arg$3));
          let _tmp$5;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$5 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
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
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$6 = _tmp$5;
      if (_tmp$6.$tag === 1) {
        const _Some = _tmp$6;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS5968State__0(_payload, v_error, _arg$2, _arg$3);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _cont_param = _State_0._4;
        const _cont_param$2 = _State_0._3;
        const _arg = _State_0._2;
        const _arg$2 = _State_0._1;
        const _cont_param$3 = _State_0._0;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$2, "log", [_arg, _cont_param$2, _cont_param, _cont_param$3]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _cont_param$4 = _State_1._6;
        const _arg$3 = _State_1._5;
        const _arg$4 = _State_1._4;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const v_stage = _State_1._1;
        const _cont_param$5 = _State_1._0;
        const _p = "data-buffer";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage, "getAttribute", [_p]);
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__0(_cont_param$6, _arg$4, _arg$3, _cont_param$4, _cont_param$5));
            let _tmp$4;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$6;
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__0(_payload, _arg$4, _arg$3, _cont_param$4, _cont_param$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg$5 = _State_2._5;
        const _arg$6 = _State_2._4;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const v_stage$2 = _State_2._1;
        const _cont_param$6 = _State_2._0;
        const _p$2 = "data-triangles";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$2, "getAttribute", [_p$2]);
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__1(_cont_param$7, v_stage$2, _cont$2, _err_cont$2, _arg$6, _arg$5, _cont_param$6));
            let _tmp$7;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$8;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__1(_payload, v_stage$2, _cont$2, _err_cont$2, _arg$6, _arg$5, _cont_param$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._3;
        const _cont$3 = _State_3._2;
        const v_stage$3 = _State_3._1;
        const _arg$7 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p$3 = "Fab draw budget";
        const _arg$8 = _p$3;
        const _p$4 = "data-draw-calls";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$3, "getAttribute", [_p$4]);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__2(_cont_param$7, v_stage$3, _cont$3, _err_cont$3, _arg$7, _arg$8));
            let _tmp$10;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$11 = _tmp$10;
            if (_tmp$11.$tag === 1) {
              const _Some = _tmp$11;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$10 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__2(_payload, v_stage$3, _cont$3, _err_cont$3, _arg$7, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg$9 = _State_4._6;
        const _err_cont$4 = _State_4._5;
        const _cont$4 = _State_4._4;
        const v_stage$4 = _State_4._3;
        const v_page = _State_4._2;
        const v_screenshot = _State_4._1;
        const _cont_param$7 = _State_4._0;
        const _p$5 = "true";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$9, "equal", [_cont_param$7, _p$5]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$12 = v_screenshot.val;
        const _p$6 = "follow";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [v_page, _p$6]);
        let _tmp$13;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$13 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$13, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__3(_cont_param$8, v_stage$4, _cont$4, _err_cont$4));
            let _tmp$14;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$13;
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
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__3(_payload, v_stage$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const v_stage$5 = _State_5._5;
        const v_view = _State_5._4;
        const v_page$2 = _State_5._3;
        const v_screenshot$2 = _State_5._2;
        const v_assert = _State_5._1;
        const _arg$10 = v_assert.val;
        const _p$7 = "button";
        const _p$8 = "跟随";
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view, "getByRole", [_p$7, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$8 }], 1))]);
        let _tmp$16;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$16 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$17 = _tmp$16;
        const _p$9 = "aria-pressed";
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "getAttribute", [_p$9]);
        let _tmp$18;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$18 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__4(_cont_param$8, v_screenshot$2, v_page$2, v_stage$5, _cont$5, _err_cont$5, _arg$10));
            let _tmp$19;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$19;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$19 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__4(_payload, v_screenshot$2, v_page$2, v_stage$5, _cont$5, _err_cont$5, _arg$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._7;
        const _cont$6 = _State_6._6;
        const v_stage$6 = _State_6._5;
        const v_view$2 = _State_6._4;
        const v_page$3 = _State_6._3;
        const v_screenshot$3 = _State_6._2;
        const v_assert$2 = _State_6._1;
        const _p$10 = "button";
        const _p$11 = "跟随";
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$2, "getByRole", [_p$10, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$11 }], 1))]);
        let _tmp$21;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$21 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "click", []);
        let _tmp$22;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$22 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$22, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__5(_cont_param$8, v_assert$2, v_screenshot$3, v_page$3, v_view$2, v_stage$6, _cont$6, _err_cont$6));
            let _tmp$23;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$23;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$23 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__5(_payload, v_assert$2, v_screenshot$3, v_page$3, v_view$2, v_stage$6, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._7;
        const _cont$7 = _State_7._6;
        const v_stage$7 = _State_7._5;
        const v_view$3 = _State_7._4;
        const v_page$4 = _State_7._3;
        const v_screenshot$4 = _State_7._2;
        const v_assert$3 = _State_7._1;
        const _p$12 = "button";
        const _p$13 = "步行";
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$3, "getByRole", [_p$12, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$13 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$25;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$25 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$25, "click", []);
        let _tmp$26;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$26 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$26, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__6(_cont_param$8, v_assert$3, v_screenshot$4, v_page$4, v_view$3, v_stage$7, _cont$7, _err_cont$7));
            let _tmp$27;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$27 = _ok._0;
            } else {
              const _err$2 = _bind$22;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$28 = _tmp$27;
            if (_tmp$28.$tag === 1) {
              const _Some = _tmp$28;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$27;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$27 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__6(_payload, v_assert$3, v_screenshot$4, v_page$4, v_view$3, v_stage$7, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._7;
        const _cont$8 = _State_8._6;
        const v_stage$8 = _State_8._5;
        const v_view$4 = _State_8._4;
        const v_page$5 = _State_8._3;
        const v_screenshot$5 = _State_8._2;
        const v_assert$4 = _State_8._1;
        const _p$14 = "#fab-stage[data-facility=stack][data-system=water]";
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$4, "locator", [_p$14]);
        let _tmp$29;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$29 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$29, "waitFor", []);
        let _tmp$30;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$30 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$30, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__7(_cont_param$8, v_assert$4, v_screenshot$5, v_page$5, v_view$4, v_stage$8, _cont$8, _err_cont$8));
            let _tmp$31;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$31 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$32 = _tmp$31;
            if (_tmp$32.$tag === 1) {
              const _Some = _tmp$32;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$31;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$31 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$32 = _tmp$31;
        if (_tmp$32.$tag === 1) {
          const _Some = _tmp$32;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__7(_payload, v_assert$4, v_screenshot$5, v_page$5, v_view$4, v_stage$8, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._7;
        const _cont$9 = _State_9._6;
        const v_stage$9 = _State_9._5;
        const v_view$5 = _State_9._4;
        const v_page$6 = _State_9._3;
        const v_screenshot$6 = _State_9._2;
        const v_assert$5 = _State_9._1;
        const _p$15 = "button";
        const _p$16 = "超纯水";
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$5, "getByRole", [_p$15, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$16 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$33;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$33 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$33, "click", []);
        let _tmp$34;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$34 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$34, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__8(_cont_param$8, v_assert$5, v_screenshot$6, v_page$6, v_view$5, v_stage$9, _cont$9, _err_cont$9));
            let _tmp$35;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$35 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$36 = _tmp$35;
            if (_tmp$36.$tag === 1) {
              const _Some = _tmp$36;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$35;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$35 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$36 = _tmp$35;
        if (_tmp$36.$tag === 1) {
          const _Some = _tmp$36;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__8(_payload, v_assert$5, v_screenshot$6, v_page$6, v_view$5, v_stage$9, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._7;
        const _cont$10 = _State_10._6;
        const v_stage$10 = _State_10._5;
        const v_view$6 = _State_10._4;
        const v_page$7 = _State_10._3;
        const v_screenshot$7 = _State_10._2;
        const v_assert$6 = _State_10._1;
        const _tmp$37 = v_screenshot$7.val;
        const _p$17 = "subfab";
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$37, [v_page$7, _p$17]);
        let _tmp$38;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$38 = _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$38, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$30 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__9(_cont_param$8, v_assert$6, v_screenshot$7, v_page$7, v_view$6, v_stage$10, _cont$10, _err_cont$10));
            let _tmp$39;
            if (_bind$30.$tag === 1) {
              const _ok = _bind$30;
              _tmp$39 = _ok._0;
            } else {
              const _err$2 = _bind$30;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$40 = _tmp$39;
            if (_tmp$40.$tag === 1) {
              const _Some = _tmp$40;
              const _payload = _Some._0;
              _cont$10(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$39;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$39 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$40 = _tmp$39;
        if (_tmp$40.$tag === 1) {
          const _Some = _tmp$40;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1418State__9(_payload, v_assert$6, v_screenshot$7, v_page$7, v_view$6, v_stage$10, _cont$10, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._7;
        const _cont$11 = _State_11._6;
        const v_stage$11 = _State_11._5;
        const v_view$7 = _State_11._4;
        const v_page$8 = _State_11._3;
        const v_screenshot$8 = _State_11._2;
        const v_assert$7 = _State_11._1;
        const _p$18 = "#fab-stage[data-facility=sub][data-system=\"\"]";
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$7, "locator", [_p$18]);
        let _tmp$41;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$41 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$41, "waitFor", []);
        let _tmp$42;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$42 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$42, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$33 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__10(_cont_param$8, v_assert$7, v_screenshot$8, v_page$8, v_view$7, v_stage$11, _cont$11, _err_cont$11));
            let _tmp$43;
            if (_bind$33.$tag === 1) {
              const _ok = _bind$33;
              _tmp$43 = _ok._0;
            } else {
              const _err$2 = _bind$33;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$44 = _tmp$43;
            if (_tmp$44.$tag === 1) {
              const _Some = _tmp$44;
              const _payload = _Some._0;
              _cont$11(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$43;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$43 = _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$44 = _tmp$43;
        if (_tmp$44.$tag === 1) {
          const _Some = _tmp$44;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__10(_payload, v_assert$7, v_screenshot$8, v_page$8, v_view$7, v_stage$11, _cont$11, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._7;
        const _cont$12 = _State_12._6;
        const v_stage$12 = _State_12._5;
        const v_view$8 = _State_12._4;
        const v_page$9 = _State_12._3;
        const v_screenshot$9 = _State_12._2;
        const v_assert$8 = _State_12._1;
        const _p$19 = "#fab-deck";
        const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$8, "locator", [_p$19]);
        let _tmp$45;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$45 = _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$46 = _tmp$45;
        const _p$20 = "sub";
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$46, "selectOption", [_p$20]);
        let _tmp$47;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$47 = _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$47, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$36 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__11(_cont_param$8, v_assert$8, v_screenshot$9, v_page$9, v_view$8, v_stage$12, _cont$12, _err_cont$12));
            let _tmp$48;
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _tmp$48 = _ok._0;
            } else {
              const _err$2 = _bind$36;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$49 = _tmp$48;
            if (_tmp$49.$tag === 1) {
              const _Some = _tmp$49;
              const _payload = _Some._0;
              _cont$12(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$48;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$48 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$49 = _tmp$48;
        if (_tmp$49.$tag === 1) {
          const _Some = _tmp$49;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__11(_payload, v_assert$8, v_screenshot$9, v_page$9, v_view$8, v_stage$12, _cont$12, _err_cont$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._7;
        const _cont$13 = _State_13._6;
        const v_stage$13 = _State_13._5;
        const v_view$9 = _State_13._4;
        const v_page$10 = _State_13._3;
        const v_screenshot$10 = _State_13._2;
        const v_assert$9 = _State_13._1;
        const _tmp$50 = v_screenshot$10.val;
        const _p$21 = "factory-air";
        const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$50, [v_page$10, _p$21]);
        let _tmp$51;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$51 = _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$51, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$38 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__12(_cont_param$8, v_assert$9, v_screenshot$10, v_page$10, v_view$9, v_stage$13, _cont$13, _err_cont$13));
            let _tmp$52;
            if (_bind$38.$tag === 1) {
              const _ok = _bind$38;
              _tmp$52 = _ok._0;
            } else {
              const _err$2 = _bind$38;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$53 = _tmp$52;
            if (_tmp$53.$tag === 1) {
              const _Some = _tmp$53;
              const _payload = _Some._0;
              _cont$13(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$52;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$52 = _ok._0;
        } else {
          return _bind$37;
        }
        const _tmp$53 = _tmp$52;
        if (_tmp$53.$tag === 1) {
          const _Some = _tmp$53;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__12(_payload, v_assert$9, v_screenshot$10, v_page$10, v_view$9, v_stage$13, _cont$13, _err_cont$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$14 = _State_14._7;
        const _cont$14 = _State_14._6;
        const v_stage$14 = _State_14._5;
        const v_view$10 = _State_14._4;
        const v_page$11 = _State_14._3;
        const v_screenshot$11 = _State_14._2;
        const v_assert$10 = _State_14._1;
        const _p$22 = "#fab-stage[data-system=air]";
        const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$10, "locator", [_p$22]);
        let _tmp$54;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$54 = _ok._0;
        } else {
          return _bind$38;
        }
        const _bind$39 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$54, "waitFor", []);
        let _tmp$55;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$55 = _ok._0;
        } else {
          return _bind$39;
        }
        const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$55, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$41 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__13(_cont_param$8, v_assert$10, v_screenshot$11, v_page$11, v_view$10, v_stage$14, _cont$14, _err_cont$14));
            let _tmp$56;
            if (_bind$41.$tag === 1) {
              const _ok = _bind$41;
              _tmp$56 = _ok._0;
            } else {
              const _err$2 = _bind$41;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$57 = _tmp$56;
            if (_tmp$57.$tag === 1) {
              const _Some = _tmp$57;
              const _payload = _Some._0;
              _cont$14(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$56;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$56 = _ok._0;
        } else {
          return _bind$40;
        }
        const _tmp$57 = _tmp$56;
        if (_tmp$57.$tag === 1) {
          const _Some = _tmp$57;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__13(_payload, v_assert$10, v_screenshot$11, v_page$11, v_view$10, v_stage$14, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$15 = _State_15._7;
        const _cont$15 = _State_15._6;
        const v_stage$15 = _State_15._5;
        const v_view$11 = _State_15._4;
        const v_page$12 = _State_15._3;
        const v_screenshot$12 = _State_15._2;
        const v_assert$11 = _State_15._1;
        const _p$23 = "button";
        const _p$24 = "洁净空气";
        const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$11, "getByRole", [_p$23, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$24 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$58;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$58 = _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$58, "click", []);
        let _tmp$59;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$59 = _ok._0;
        } else {
          return _bind$42;
        }
        const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$59, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$44 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__14(_cont_param$8, v_assert$11, v_screenshot$12, v_page$12, v_view$11, v_stage$15, _cont$15, _err_cont$15));
            let _tmp$60;
            if (_bind$44.$tag === 1) {
              const _ok = _bind$44;
              _tmp$60 = _ok._0;
            } else {
              const _err$2 = _bind$44;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$61 = _tmp$60;
            if (_tmp$61.$tag === 1) {
              const _Some = _tmp$61;
              const _payload = _Some._0;
              _cont$15(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$60;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$60 = _ok._0;
        } else {
          return _bind$43;
        }
        const _tmp$61 = _tmp$60;
        if (_tmp$61.$tag === 1) {
          const _Some = _tmp$61;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__14(_payload, v_assert$11, v_screenshot$12, v_page$12, v_view$11, v_stage$15, _cont$15, _err_cont$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$16 = _State_16._7;
        const _cont$16 = _State_16._6;
        const v_stage$16 = _State_16._5;
        const v_view$12 = _State_16._4;
        const v_page$13 = _State_16._3;
        const v_screenshot$13 = _State_16._2;
        const v_assert$12 = _State_16._1;
        const _p$25 = "#fab-stage[data-facility=stack]";
        const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$12, "locator", [_p$25]);
        let _tmp$62;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$62 = _ok._0;
        } else {
          return _bind$44;
        }
        const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$62, "waitFor", []);
        let _tmp$63;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$63 = _ok._0;
        } else {
          return _bind$45;
        }
        const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$63, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$47 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__15(_cont_param$8, v_assert$12, v_screenshot$13, v_page$13, v_view$12, v_stage$16, _cont$16, _err_cont$16));
            let _tmp$64;
            if (_bind$47.$tag === 1) {
              const _ok = _bind$47;
              _tmp$64 = _ok._0;
            } else {
              const _err$2 = _bind$47;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$65 = _tmp$64;
            if (_tmp$65.$tag === 1) {
              const _Some = _tmp$65;
              const _payload = _Some._0;
              _cont$16(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$64;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _tmp$64 = _ok._0;
        } else {
          return _bind$46;
        }
        const _tmp$65 = _tmp$64;
        if (_tmp$65.$tag === 1) {
          const _Some = _tmp$65;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__15(_payload, v_assert$12, v_screenshot$13, v_page$13, v_view$12, v_stage$16, _cont$16, _err_cont$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _err_cont$17 = _State_17._7;
        const _cont$17 = _State_17._6;
        const v_stage$17 = _State_17._5;
        const v_view$13 = _State_17._4;
        const v_page$14 = _State_17._3;
        const v_screenshot$14 = _State_17._2;
        const v_assert$13 = _State_17._1;
        const _p$26 = "button";
        const _p$27 = "设施";
        const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$13, "getByRole", [_p$26, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$27 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$66;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$66 = _ok._0;
        } else {
          return _bind$47;
        }
        const _bind$48 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$66, "click", []);
        let _tmp$67;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$67 = _ok._0;
        } else {
          return _bind$48;
        }
        const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$67, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$50 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__16(_cont_param$8, v_assert$13, v_screenshot$14, v_page$14, v_view$13, v_stage$17, _cont$17, _err_cont$17));
            let _tmp$68;
            if (_bind$50.$tag === 1) {
              const _ok = _bind$50;
              _tmp$68 = _ok._0;
            } else {
              const _err$2 = _bind$50;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$69 = _tmp$68;
            if (_tmp$69.$tag === 1) {
              const _Some = _tmp$69;
              const _payload = _Some._0;
              _cont$17(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$68;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$68 = _ok._0;
        } else {
          return _bind$49;
        }
        const _tmp$69 = _tmp$68;
        if (_tmp$69.$tag === 1) {
          const _Some = _tmp$69;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__16(_payload, v_assert$13, v_screenshot$14, v_page$14, v_view$13, v_stage$17, _cont$17, _err_cont$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$18 = _State_18._7;
        const _cont$18 = _State_18._6;
        const v_stage$18 = _State_18._5;
        const v_view$14 = _State_18._4;
        const v_page$15 = _State_18._3;
        const v_screenshot$15 = _State_18._2;
        const v_assert$14 = _State_18._1;
        const _tmp$70 = v_screenshot$15.val;
        const _p$28 = "overview";
        const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$70, [v_page$15, _p$28]);
        let _tmp$71;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$71 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$71, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$52 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__17(_cont_param$8, v_assert$14, v_screenshot$15, v_page$15, v_view$14, v_stage$18, _cont$18, _err_cont$18));
            let _tmp$72;
            if (_bind$52.$tag === 1) {
              const _ok = _bind$52;
              _tmp$72 = _ok._0;
            } else {
              const _err$2 = _bind$52;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$73 = _tmp$72;
            if (_tmp$73.$tag === 1) {
              const _Some = _tmp$73;
              const _payload = _Some._0;
              _cont$18(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$18(_err);
        }, _err_cont$18);
        let _tmp$72;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _tmp$72 = _ok._0;
        } else {
          return _bind$51;
        }
        const _tmp$73 = _tmp$72;
        if (_tmp$73.$tag === 1) {
          const _Some = _tmp$73;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__17(_payload, v_assert$14, v_screenshot$15, v_page$15, v_view$14, v_stage$18, _cont$18, _err_cont$18);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$19 = _State_19._7;
        const _cont$19 = _State_19._6;
        const v_stage$19 = _State_19._5;
        const v_view$15 = _State_19._4;
        const v_page$16 = _State_19._3;
        const v_screenshot$16 = _State_19._2;
        const v_assert$15 = _State_19._1;
        const _p$29 = "button";
        const _p$30 = "总览";
        const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$15, "getByRole", [_p$29, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$30 }], 1))]);
        let _tmp$74;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$74 = _ok._0;
        } else {
          return _bind$52;
        }
        const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$74, "click", []);
        let _tmp$75;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$75 = _ok._0;
        } else {
          return _bind$53;
        }
        const _bind$54 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$75, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$55 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__18(_cont_param$8, v_assert$15, v_screenshot$16, v_page$16, v_view$15, v_stage$19, _cont$19, _err_cont$19));
            let _tmp$76;
            if (_bind$55.$tag === 1) {
              const _ok = _bind$55;
              _tmp$76 = _ok._0;
            } else {
              const _err$2 = _bind$55;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$77 = _tmp$76;
            if (_tmp$77.$tag === 1) {
              const _Some = _tmp$77;
              const _payload = _Some._0;
              _cont$19(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$76;
        if (_bind$54.$tag === 1) {
          const _ok = _bind$54;
          _tmp$76 = _ok._0;
        } else {
          return _bind$54;
        }
        const _tmp$77 = _tmp$76;
        if (_tmp$77.$tag === 1) {
          const _Some = _tmp$77;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__18(_payload, v_assert$15, v_screenshot$16, v_page$16, v_view$15, v_stage$19, _cont$19, _err_cont$19);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 20: {
        const _State_20 = _state$2;
        const _arg$11 = _State_20._9;
        const _err_cont$20 = _State_20._8;
        const _cont$20 = _State_20._7;
        const v_stopped = _State_20._6;
        const v_stage$20 = _State_20._5;
        const v_view$16 = _State_20._4;
        const v_page$17 = _State_20._3;
        const v_screenshot$17 = _State_20._2;
        const v_assert$16 = _State_20._1;
        const _cont_param$8 = _State_20._0;
        const _bind$55 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$11, "equal", [_cont_param$8, v_stopped]);
        if (_bind$55.$tag === 1) {
          const _ok = _bind$55;
          _ok._0;
        } else {
          return _bind$55;
        }
        const _p$31 = "button";
        const _p$32 = "播放模拟";
        const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$16, "getByRole", [_p$31, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$32 }], 1))]);
        let _tmp$78;
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _tmp$78 = _ok._0;
        } else {
          return _bind$56;
        }
        const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$78, "click", []);
        let _tmp$79;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$79 = _ok._0;
        } else {
          return _bind$57;
        }
        const _bind$58 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$79, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$59 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__19(_cont_param$9, v_assert$16, v_screenshot$17, v_page$17, v_view$16, v_stage$20, _cont$20, _err_cont$20));
            let _tmp$80;
            if (_bind$59.$tag === 1) {
              const _ok = _bind$59;
              _tmp$80 = _ok._0;
            } else {
              const _err$2 = _bind$59;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$81 = _tmp$80;
            if (_tmp$81.$tag === 1) {
              const _Some = _tmp$81;
              const _payload = _Some._0;
              _cont$20(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$20(_err);
        }, _err_cont$20);
        let _tmp$80;
        if (_bind$58.$tag === 1) {
          const _ok = _bind$58;
          _tmp$80 = _ok._0;
        } else {
          return _bind$58;
        }
        const _tmp$81 = _tmp$80;
        if (_tmp$81.$tag === 1) {
          const _Some = _tmp$81;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__19(_payload, v_assert$16, v_screenshot$17, v_page$17, v_view$16, v_stage$20, _cont$20, _err_cont$20);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 21: {
        const _State_21 = _state$2;
        const _err_cont$21 = _State_21._8;
        const _cont$21 = _State_21._7;
        const v_stopped$2 = _State_21._6;
        const v_stage$21 = _State_21._5;
        const v_view$17 = _State_21._4;
        const v_page$18 = _State_21._3;
        const v_screenshot$18 = _State_21._2;
        const v_assert$17 = _State_21._1;
        const _arg$12 = v_assert$17.val;
        const _p$33 = "data-pods";
        const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$21, "getAttribute", [_p$33]);
        let _tmp$82;
        if (_bind$59.$tag === 1) {
          const _ok = _bind$59;
          _tmp$82 = _ok._0;
        } else {
          return _bind$59;
        }
        const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$82, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$61 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__20(_cont_param$9, v_assert$17, v_screenshot$18, v_page$18, v_view$17, v_stage$21, v_stopped$2, _cont$21, _err_cont$21, _arg$12));
            let _tmp$83;
            if (_bind$61.$tag === 1) {
              const _ok = _bind$61;
              _tmp$83 = _ok._0;
            } else {
              const _err$2 = _bind$61;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$84 = _tmp$83;
            if (_tmp$84.$tag === 1) {
              const _Some = _tmp$84;
              const _payload = _Some._0;
              _cont$21(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$21(_err);
        }, _err_cont$21);
        let _tmp$83;
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _tmp$83 = _ok._0;
        } else {
          return _bind$60;
        }
        const _tmp$84 = _tmp$83;
        if (_tmp$84.$tag === 1) {
          const _Some = _tmp$84;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__20(_payload, v_assert$17, v_screenshot$18, v_page$18, v_view$17, v_stage$21, v_stopped$2, _cont$21, _err_cont$21, _arg$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 22: {
        const _State_22 = _state$2;
        const _err_cont$22 = _State_22._7;
        const _cont$22 = _State_22._6;
        const v_stage$22 = _State_22._5;
        const v_view$18 = _State_22._4;
        const v_page$19 = _State_22._3;
        const v_screenshot$19 = _State_22._2;
        const v_assert$18 = _State_22._1;
        const _cont_param$9 = _State_22._0;
        const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$19, "waitForTimeout", [280]);
        let _tmp$85;
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          _tmp$85 = _ok._0;
        } else {
          return _bind$61;
        }
        const _bind$62 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$85, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$63 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__21(_cont_param$10, v_assert$18, v_screenshot$19, v_page$19, v_view$18, v_stage$22, _cont_param$9, _cont$22, _err_cont$22));
            let _tmp$86;
            if (_bind$63.$tag === 1) {
              const _ok = _bind$63;
              _tmp$86 = _ok._0;
            } else {
              const _err$2 = _bind$63;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$87 = _tmp$86;
            if (_tmp$87.$tag === 1) {
              const _Some = _tmp$87;
              const _payload = _Some._0;
              _cont$22(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$22(_err);
        }, _err_cont$22);
        let _tmp$86;
        if (_bind$62.$tag === 1) {
          const _ok = _bind$62;
          _tmp$86 = _ok._0;
        } else {
          return _bind$62;
        }
        const _tmp$87 = _tmp$86;
        if (_tmp$87.$tag === 1) {
          const _Some = _tmp$87;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__21(_payload, v_assert$18, v_screenshot$19, v_page$19, v_view$18, v_stage$22, _cont_param$9, _cont$22, _err_cont$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 23: {
        const _State_23 = _state$2;
        const _err_cont$23 = _State_23._7;
        const _cont$23 = _State_23._6;
        const v_stage$23 = _State_23._5;
        const v_view$19 = _State_23._4;
        const v_page$20 = _State_23._3;
        const v_screenshot$20 = _State_23._2;
        const v_assert$19 = _State_23._1;
        const _p$34 = "data-pods";
        const _bind$63 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$23, "getAttribute", [_p$34]);
        let _tmp$88;
        if (_bind$63.$tag === 1) {
          const _ok = _bind$63;
          _tmp$88 = _ok._0;
        } else {
          return _bind$63;
        }
        const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$88, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$65 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__22(_cont_param$10, v_assert$19, v_screenshot$20, v_page$20, v_view$19, v_stage$23, _cont$23, _err_cont$23));
            let _tmp$89;
            if (_bind$65.$tag === 1) {
              const _ok = _bind$65;
              _tmp$89 = _ok._0;
            } else {
              const _err$2 = _bind$65;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$90 = _tmp$89;
            if (_tmp$90.$tag === 1) {
              const _Some = _tmp$90;
              const _payload = _Some._0;
              _cont$23(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$23(_err);
        }, _err_cont$23);
        let _tmp$89;
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _tmp$89 = _ok._0;
        } else {
          return _bind$64;
        }
        const _tmp$90 = _tmp$89;
        if (_tmp$90.$tag === 1) {
          const _Some = _tmp$90;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__22(_payload, v_assert$19, v_screenshot$20, v_page$20, v_view$19, v_stage$23, _cont$23, _err_cont$23);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _err_cont$24 = _State_24._7;
        const _cont$24 = _State_24._6;
        const v_stage$24 = _State_24._5;
        const v_view$20 = _State_24._4;
        const v_page$21 = _State_24._3;
        const v_screenshot$21 = _State_24._2;
        const v_assert$20 = _State_24._1;
        const _p$35 = "button";
        const _p$36 = "暂停模拟";
        const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$20, "getByRole", [_p$35, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$36 }], 1))]);
        let _tmp$91;
        if (_bind$65.$tag === 1) {
          const _ok = _bind$65;
          _tmp$91 = _ok._0;
        } else {
          return _bind$65;
        }
        const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$91, "click", []);
        let _tmp$92;
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          _tmp$92 = _ok._0;
        } else {
          return _bind$66;
        }
        const _bind$67 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$92, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$68 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__23(_cont_param$10, v_assert$20, v_screenshot$21, v_page$21, v_view$20, v_stage$24, _cont$24, _err_cont$24));
            let _tmp$93;
            if (_bind$68.$tag === 1) {
              const _ok = _bind$68;
              _tmp$93 = _ok._0;
            } else {
              const _err$2 = _bind$68;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$94 = _tmp$93;
            if (_tmp$94.$tag === 1) {
              const _Some = _tmp$94;
              const _payload = _Some._0;
              _cont$24(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$24(_err);
        }, _err_cont$24);
        let _tmp$93;
        if (_bind$67.$tag === 1) {
          const _ok = _bind$67;
          _tmp$93 = _ok._0;
        } else {
          return _bind$67;
        }
        const _tmp$94 = _tmp$93;
        if (_tmp$94.$tag === 1) {
          const _Some = _tmp$94;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__23(_payload, v_assert$20, v_screenshot$21, v_page$21, v_view$20, v_stage$24, _cont$24, _err_cont$24);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 25: {
        const _State_25 = _state$2;
        const _err_cont$25 = _State_25._8;
        const _cont$25 = _State_25._7;
        const v_before_switch = _State_25._6;
        const v_stage$25 = _State_25._5;
        const v_view$21 = _State_25._4;
        const v_page$22 = _State_25._3;
        const v_screenshot$22 = _State_25._2;
        const v_assert$21 = _State_25._1;
        const _p$37 = "#fab-stage[data-mode=walk][data-camera=\"";
        const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, v_before_switch);
        const _p$38 = "\"]";
        const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$21, "locator", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$95, _p$38)]);
        let _tmp$96;
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          _tmp$96 = _ok._0;
        } else {
          return _bind$68;
        }
        const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$96, "waitFor", []);
        let _tmp$97;
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _tmp$97 = _ok._0;
        } else {
          return _bind$69;
        }
        const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$97, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$71 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__24(_cont_param$10, v_assert$21, v_screenshot$22, v_page$22, v_view$21, v_stage$25, _cont$25, _err_cont$25));
            let _tmp$98;
            if (_bind$71.$tag === 1) {
              const _ok = _bind$71;
              _tmp$98 = _ok._0;
            } else {
              const _err$2 = _bind$71;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$99 = _tmp$98;
            if (_tmp$99.$tag === 1) {
              const _Some = _tmp$99;
              const _payload = _Some._0;
              _cont$25(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$25(_err);
        }, _err_cont$25);
        let _tmp$98;
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _tmp$98 = _ok._0;
        } else {
          return _bind$70;
        }
        const _tmp$99 = _tmp$98;
        if (_tmp$99.$tag === 1) {
          const _Some = _tmp$99;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__24(_payload, v_assert$21, v_screenshot$22, v_page$22, v_view$21, v_stage$25, _cont$25, _err_cont$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 26: {
        const _State_26 = _state$2;
        const _err_cont$26 = _State_26._8;
        const _cont$26 = _State_26._7;
        const v_before_switch$2 = _State_26._6;
        const v_stage$26 = _State_26._5;
        const v_view$22 = _State_26._4;
        const v_page$23 = _State_26._3;
        const v_screenshot$23 = _State_26._2;
        const v_assert$22 = _State_26._1;
        const _p$39 = "button";
        const _p$40 = "返回洁净室";
        const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$22, "getByRole", [_p$39, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$40 }], 1))]);
        let _tmp$100;
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _tmp$100 = _ok._0;
        } else {
          return _bind$71;
        }
        const _bind$72 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$100, "click", []);
        let _tmp$101;
        if (_bind$72.$tag === 1) {
          const _ok = _bind$72;
          _tmp$101 = _ok._0;
        } else {
          return _bind$72;
        }
        const _bind$73 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$101, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$74 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__25(_cont_param$10, v_assert$22, v_screenshot$23, v_page$23, v_view$22, v_stage$26, v_before_switch$2, _cont$26, _err_cont$26));
            let _tmp$102;
            if (_bind$74.$tag === 1) {
              const _ok = _bind$74;
              _tmp$102 = _ok._0;
            } else {
              const _err$2 = _bind$74;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$103 = _tmp$102;
            if (_tmp$103.$tag === 1) {
              const _Some = _tmp$103;
              const _payload = _Some._0;
              _cont$26(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$26(_err);
        }, _err_cont$26);
        let _tmp$102;
        if (_bind$73.$tag === 1) {
          const _ok = _bind$73;
          _tmp$102 = _ok._0;
        } else {
          return _bind$73;
        }
        const _tmp$103 = _tmp$102;
        if (_tmp$103.$tag === 1) {
          const _Some = _tmp$103;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__25(_payload, v_assert$22, v_screenshot$23, v_page$23, v_view$22, v_stage$26, v_before_switch$2, _cont$26, _err_cont$26);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$27 = _State_27._8;
        const _cont$27 = _State_27._7;
        const v_before_switch$3 = _State_27._6;
        const v_stage$27 = _State_27._5;
        const v_view$23 = _State_27._4;
        const v_page$24 = _State_27._3;
        const v_screenshot$24 = _State_27._2;
        const v_assert$23 = _State_27._1;
        const _p$41 = "#fab-stage[data-machine=\"LI-03\"]";
        const _bind$74 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$23, "locator", [_p$41]);
        let _tmp$104;
        if (_bind$74.$tag === 1) {
          const _ok = _bind$74;
          _tmp$104 = _ok._0;
        } else {
          return _bind$74;
        }
        const _bind$75 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$104, "waitFor", []);
        let _tmp$105;
        if (_bind$75.$tag === 1) {
          const _ok = _bind$75;
          _tmp$105 = _ok._0;
        } else {
          return _bind$75;
        }
        const _bind$76 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$105, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$77 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__26(_cont_param$10, v_assert$23, v_screenshot$24, v_page$24, v_view$23, v_stage$27, v_before_switch$3, _cont$27, _err_cont$27));
            let _tmp$106;
            if (_bind$77.$tag === 1) {
              const _ok = _bind$77;
              _tmp$106 = _ok._0;
            } else {
              const _err$2 = _bind$77;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$107 = _tmp$106;
            if (_tmp$107.$tag === 1) {
              const _Some = _tmp$107;
              const _payload = _Some._0;
              _cont$27(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$27(_err);
        }, _err_cont$27);
        let _tmp$106;
        if (_bind$76.$tag === 1) {
          const _ok = _bind$76;
          _tmp$106 = _ok._0;
        } else {
          return _bind$76;
        }
        const _tmp$107 = _tmp$106;
        if (_tmp$107.$tag === 1) {
          const _Some = _tmp$107;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__26(_payload, v_assert$23, v_screenshot$24, v_page$24, v_view$23, v_stage$27, v_before_switch$3, _cont$27, _err_cont$27);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 28: {
        const _State_28 = _state$2;
        const _err_cont$28 = _State_28._8;
        const _cont$28 = _State_28._7;
        const v_before_switch$4 = _State_28._6;
        const v_stage$28 = _State_28._5;
        const v_view$24 = _State_28._4;
        const v_page$25 = _State_28._3;
        const v_screenshot$25 = _State_28._2;
        const v_assert$24 = _State_28._1;
        const _p$42 = "#fab-stations";
        const _bind$77 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$24, "locator", [_p$42]);
        let _tmp$108;
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          _tmp$108 = _ok._0;
        } else {
          return _bind$77;
        }
        const _tmp$109 = _tmp$108;
        const _p$43 = "button";
        const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$44 = "光刻";
        const _p$45 = "";
        const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$109, "getByRole", [_p$43, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$110, [_p$44, _p$45]) }], 1))]);
        let _tmp$111;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _tmp$111 = _ok._0;
        } else {
          return _bind$78;
        }
        const _bind$79 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$111, "click", []);
        let _tmp$112;
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _tmp$112 = _ok._0;
        } else {
          return _bind$79;
        }
        const _bind$80 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$112, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$81 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__27(_cont_param$10, v_assert$24, v_screenshot$25, v_page$25, v_view$24, v_stage$28, v_before_switch$4, _cont$28, _err_cont$28));
            let _tmp$113;
            if (_bind$81.$tag === 1) {
              const _ok = _bind$81;
              _tmp$113 = _ok._0;
            } else {
              const _err$2 = _bind$81;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$114 = _tmp$113;
            if (_tmp$114.$tag === 1) {
              const _Some = _tmp$114;
              const _payload = _Some._0;
              _cont$28(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$28(_err);
        }, _err_cont$28);
        let _tmp$113;
        if (_bind$80.$tag === 1) {
          const _ok = _bind$80;
          _tmp$113 = _ok._0;
        } else {
          return _bind$80;
        }
        const _tmp$114 = _tmp$113;
        if (_tmp$114.$tag === 1) {
          const _Some = _tmp$114;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__27(_payload, v_assert$24, v_screenshot$25, v_page$25, v_view$24, v_stage$28, v_before_switch$4, _cont$28, _err_cont$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 29: {
        const _State_29 = _state$2;
        const _err_cont$29 = _State_29._9;
        const _cont$29 = _State_29._8;
        const v_cycle_step = _State_29._7;
        const v_before_switch$5 = _State_29._6;
        const v_stage$29 = _State_29._5;
        const v_view$25 = _State_29._4;
        const v_page$26 = _State_29._3;
        const v_screenshot$26 = _State_29._2;
        const v_assert$25 = _State_29._1;
        const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_cycle_step, [0]);
        let _tmp$115;
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          _tmp$115 = _ok._0;
        } else {
          return _bind$81;
        }
        const _bind$82 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$115, "waitFor", []);
        let _tmp$116;
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          _tmp$116 = _ok._0;
        } else {
          return _bind$82;
        }
        const _bind$83 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$116, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$84 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__28(_cont_param$10, v_assert$25, v_screenshot$26, v_page$26, v_view$25, v_stage$29, v_before_switch$5, _cont$29, _err_cont$29));
            let _tmp$117;
            if (_bind$84.$tag === 1) {
              const _ok = _bind$84;
              _tmp$117 = _ok._0;
            } else {
              const _err$2 = _bind$84;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$118 = _tmp$117;
            if (_tmp$118.$tag === 1) {
              const _Some = _tmp$118;
              const _payload = _Some._0;
              _cont$29(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$29(_err);
        }, _err_cont$29);
        let _tmp$117;
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          _tmp$117 = _ok._0;
        } else {
          return _bind$83;
        }
        const _tmp$118 = _tmp$117;
        if (_tmp$118.$tag === 1) {
          const _Some = _tmp$118;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__28(_payload, v_assert$25, v_screenshot$26, v_page$26, v_view$25, v_stage$29, v_before_switch$5, _cont$29, _err_cont$29);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _err_cont$30 = _State_30._9;
        const _cont$30 = _State_30._8;
        const v_cycle_step$2 = _State_30._7;
        const v_before_switch$6 = _State_30._6;
        const v_stage$30 = _State_30._5;
        const v_view$26 = _State_30._4;
        const v_page$27 = _State_30._3;
        const v_screenshot$27 = _State_30._2;
        const v_assert$26 = _State_30._1;
        const _bind$84 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_cycle_step$2, [2]);
        let _tmp$119;
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          _tmp$119 = _ok._0;
        } else {
          return _bind$84;
        }
        const _bind$85 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$119, "waitFor", []);
        let _tmp$120;
        if (_bind$85.$tag === 1) {
          const _ok = _bind$85;
          _tmp$120 = _ok._0;
        } else {
          return _bind$85;
        }
        const _bind$86 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$120, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$87 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__29(_cont_param$10, v_assert$26, v_screenshot$27, v_page$27, v_view$26, v_stage$30, v_before_switch$6, v_cycle_step$2, _cont$30, _err_cont$30));
            let _tmp$121;
            if (_bind$87.$tag === 1) {
              const _ok = _bind$87;
              _tmp$121 = _ok._0;
            } else {
              const _err$2 = _bind$87;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$122 = _tmp$121;
            if (_tmp$122.$tag === 1) {
              const _Some = _tmp$122;
              const _payload = _Some._0;
              _cont$30(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$30(_err);
        }, _err_cont$30);
        let _tmp$121;
        if (_bind$86.$tag === 1) {
          const _ok = _bind$86;
          _tmp$121 = _ok._0;
        } else {
          return _bind$86;
        }
        const _tmp$122 = _tmp$121;
        if (_tmp$122.$tag === 1) {
          const _Some = _tmp$122;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__29(_payload, v_assert$26, v_screenshot$27, v_page$27, v_view$26, v_stage$30, v_before_switch$6, v_cycle_step$2, _cont$30, _err_cont$30);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 31: {
        const _State_31 = _state$2;
        const _arg$13 = _State_31._10;
        const _err_cont$31 = _State_31._9;
        const _cont$31 = _State_31._8;
        const v_cycle_step$3 = _State_31._7;
        const v_before_switch$7 = _State_31._6;
        const v_stage$31 = _State_31._5;
        const v_view$27 = _State_31._4;
        const v_page$28 = _State_31._3;
        const v_screenshot$28 = _State_31._2;
        const v_assert$27 = _State_31._1;
        const _cont_param$10 = _State_31._0;
        const _p$46 = "1";
        const _bind$87 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$13, "equal", [_cont_param$10, _p$46]);
        if (_bind$87.$tag === 1) {
          const _ok = _bind$87;
          _ok._0;
        } else {
          return _bind$87;
        }
        const _p$47 = "button";
        const _p$48 = "播放模拟";
        const _bind$88 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$27, "getByRole", [_p$47, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$48 }], 1))]);
        let _tmp$123;
        if (_bind$88.$tag === 1) {
          const _ok = _bind$88;
          _tmp$123 = _ok._0;
        } else {
          return _bind$88;
        }
        const _bind$89 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$123, "click", []);
        let _tmp$124;
        if (_bind$89.$tag === 1) {
          const _ok = _bind$89;
          _tmp$124 = _ok._0;
        } else {
          return _bind$89;
        }
        const _bind$90 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$124, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$91 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__30(_cont_param$11, v_assert$27, v_screenshot$28, v_page$28, v_view$27, v_stage$31, v_before_switch$7, v_cycle_step$3, _cont$31, _err_cont$31));
            let _tmp$125;
            if (_bind$91.$tag === 1) {
              const _ok = _bind$91;
              _tmp$125 = _ok._0;
            } else {
              const _err$2 = _bind$91;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$126 = _tmp$125;
            if (_tmp$126.$tag === 1) {
              const _Some = _tmp$126;
              const _payload = _Some._0;
              _cont$31(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$31(_err);
        }, _err_cont$31);
        let _tmp$125;
        if (_bind$90.$tag === 1) {
          const _ok = _bind$90;
          _tmp$125 = _ok._0;
        } else {
          return _bind$90;
        }
        const _tmp$126 = _tmp$125;
        if (_tmp$126.$tag === 1) {
          const _Some = _tmp$126;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__30(_payload, v_assert$27, v_screenshot$28, v_page$28, v_view$27, v_stage$31, v_before_switch$7, v_cycle_step$3, _cont$31, _err_cont$31);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 32: {
        const _State_32 = _state$2;
        const _arg$14 = _State_32._11;
        const _err_cont$32 = _State_32._10;
        const _cont$32 = _State_32._9;
        const v_paused_motion = _State_32._8;
        const v_cycle_step$4 = _State_32._7;
        const v_before_switch$8 = _State_32._6;
        const v_stage$32 = _State_32._5;
        const v_view$28 = _State_32._4;
        const v_page$29 = _State_32._3;
        const v_screenshot$29 = _State_32._2;
        const v_assert$28 = _State_32._1;
        const _cont_param$11 = _State_32._0;
        const _bind$91 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$14, "equal", [_cont_param$11, v_paused_motion]);
        if (_bind$91.$tag === 1) {
          const _ok = _bind$91;
          _ok._0;
        } else {
          return _bind$91;
        }
        const _arg$15 = v_assert$28.val;
        const _p$49 = "data-process-step";
        const _bind$92 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$32, "getAttribute", [_p$49]);
        let _tmp$127;
        if (_bind$92.$tag === 1) {
          const _ok = _bind$92;
          _tmp$127 = _ok._0;
        } else {
          return _bind$92;
        }
        const _bind$93 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$127, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$94 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__31(_cont_param$12, v_assert$28, v_screenshot$29, v_page$29, v_view$28, v_stage$32, v_before_switch$8, v_cycle_step$4, _cont$32, _err_cont$32, _arg$15));
            let _tmp$128;
            if (_bind$94.$tag === 1) {
              const _ok = _bind$94;
              _tmp$128 = _ok._0;
            } else {
              const _err$2 = _bind$94;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$129 = _tmp$128;
            if (_tmp$129.$tag === 1) {
              const _Some = _tmp$129;
              const _payload = _Some._0;
              _cont$32(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$32(_err);
        }, _err_cont$32);
        let _tmp$128;
        if (_bind$93.$tag === 1) {
          const _ok = _bind$93;
          _tmp$128 = _ok._0;
        } else {
          return _bind$93;
        }
        const _tmp$129 = _tmp$128;
        if (_tmp$129.$tag === 1) {
          const _Some = _tmp$129;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__31(_payload, v_assert$28, v_screenshot$29, v_page$29, v_view$28, v_stage$32, v_before_switch$8, v_cycle_step$4, _cont$32, _err_cont$32, _arg$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 33: {
        const _State_33 = _state$2;
        const _err_cont$33 = _State_33._10;
        const _cont$33 = _State_33._9;
        const v_paused_motion$2 = _State_33._8;
        const v_cycle_step$5 = _State_33._7;
        const v_before_switch$9 = _State_33._6;
        const v_stage$33 = _State_33._5;
        const v_view$29 = _State_33._4;
        const v_page$30 = _State_33._3;
        const v_screenshot$30 = _State_33._2;
        const v_assert$29 = _State_33._1;
        const _arg$16 = v_assert$29.val;
        const _p$50 = "data-process-motion";
        const _bind$94 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$33, "getAttribute", [_p$50]);
        let _tmp$130;
        if (_bind$94.$tag === 1) {
          const _ok = _bind$94;
          _tmp$130 = _ok._0;
        } else {
          return _bind$94;
        }
        const _bind$95 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$130, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$96 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__32(_cont_param$12, v_assert$29, v_screenshot$30, v_page$30, v_view$29, v_stage$33, v_before_switch$9, v_cycle_step$5, v_paused_motion$2, _cont$33, _err_cont$33, _arg$16));
            let _tmp$131;
            if (_bind$96.$tag === 1) {
              const _ok = _bind$96;
              _tmp$131 = _ok._0;
            } else {
              const _err$2 = _bind$96;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$132 = _tmp$131;
            if (_tmp$132.$tag === 1) {
              const _Some = _tmp$132;
              const _payload = _Some._0;
              _cont$33(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$33(_err);
        }, _err_cont$33);
        let _tmp$131;
        if (_bind$95.$tag === 1) {
          const _ok = _bind$95;
          _tmp$131 = _ok._0;
        } else {
          return _bind$95;
        }
        const _tmp$132 = _tmp$131;
        if (_tmp$132.$tag === 1) {
          const _Some = _tmp$132;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__32(_payload, v_assert$29, v_screenshot$30, v_page$30, v_view$29, v_stage$33, v_before_switch$9, v_cycle_step$5, v_paused_motion$2, _cont$33, _err_cont$33, _arg$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 34: {
        const _State_34 = _state$2;
        const _err_cont$34 = _State_34._9;
        const _cont$34 = _State_34._8;
        const v_cycle_step$6 = _State_34._7;
        const v_before_switch$10 = _State_34._6;
        const v_stage$34 = _State_34._5;
        const v_view$30 = _State_34._4;
        const v_page$31 = _State_34._3;
        const v_screenshot$31 = _State_34._2;
        const v_assert$30 = _State_34._1;
        const _cont_param$12 = _State_34._0;
        const _bind$96 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$31, "waitForTimeout", [260]);
        let _tmp$133;
        if (_bind$96.$tag === 1) {
          const _ok = _bind$96;
          _tmp$133 = _ok._0;
        } else {
          return _bind$96;
        }
        const _bind$97 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$133, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$98 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__33(_cont_param$13, v_assert$30, v_screenshot$31, v_page$31, v_view$30, v_stage$34, v_before_switch$10, v_cycle_step$6, _cont_param$12, _cont$34, _err_cont$34));
            let _tmp$134;
            if (_bind$98.$tag === 1) {
              const _ok = _bind$98;
              _tmp$134 = _ok._0;
            } else {
              const _err$2 = _bind$98;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$135 = _tmp$134;
            if (_tmp$135.$tag === 1) {
              const _Some = _tmp$135;
              const _payload = _Some._0;
              _cont$34(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$34(_err);
        }, _err_cont$34);
        let _tmp$134;
        if (_bind$97.$tag === 1) {
          const _ok = _bind$97;
          _tmp$134 = _ok._0;
        } else {
          return _bind$97;
        }
        const _tmp$135 = _tmp$134;
        if (_tmp$135.$tag === 1) {
          const _Some = _tmp$135;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__33(_payload, v_assert$30, v_screenshot$31, v_page$31, v_view$30, v_stage$34, v_before_switch$10, v_cycle_step$6, _cont_param$12, _cont$34, _err_cont$34);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 35: {
        const _State_35 = _state$2;
        const _err_cont$35 = _State_35._9;
        const _cont$35 = _State_35._8;
        const v_cycle_step$7 = _State_35._7;
        const v_before_switch$11 = _State_35._6;
        const v_stage$35 = _State_35._5;
        const v_view$31 = _State_35._4;
        const v_page$32 = _State_35._3;
        const v_screenshot$32 = _State_35._2;
        const v_assert$31 = _State_35._1;
        const _p$51 = "data-process-motion";
        const _bind$98 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$35, "getAttribute", [_p$51]);
        let _tmp$136;
        if (_bind$98.$tag === 1) {
          const _ok = _bind$98;
          _tmp$136 = _ok._0;
        } else {
          return _bind$98;
        }
        const _bind$99 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$136, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$100 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__34(_cont_param$13, v_assert$31, v_screenshot$32, v_page$32, v_view$31, v_stage$35, v_before_switch$11, v_cycle_step$7, _cont$35, _err_cont$35));
            let _tmp$137;
            if (_bind$100.$tag === 1) {
              const _ok = _bind$100;
              _tmp$137 = _ok._0;
            } else {
              const _err$2 = _bind$100;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$138 = _tmp$137;
            if (_tmp$138.$tag === 1) {
              const _Some = _tmp$138;
              const _payload = _Some._0;
              _cont$35(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$35(_err);
        }, _err_cont$35);
        let _tmp$137;
        if (_bind$99.$tag === 1) {
          const _ok = _bind$99;
          _tmp$137 = _ok._0;
        } else {
          return _bind$99;
        }
        const _tmp$138 = _tmp$137;
        if (_tmp$138.$tag === 1) {
          const _Some = _tmp$138;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__34(_payload, v_assert$31, v_screenshot$32, v_page$32, v_view$31, v_stage$35, v_before_switch$11, v_cycle_step$7, _cont$35, _err_cont$35);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 36: {
        const _State_36 = _state$2;
        const _err_cont$36 = _State_36._9;
        const _cont$36 = _State_36._8;
        const v_cycle_step$8 = _State_36._7;
        const v_before_switch$12 = _State_36._6;
        const v_stage$36 = _State_36._5;
        const v_view$32 = _State_36._4;
        const v_page$33 = _State_36._3;
        const v_screenshot$33 = _State_36._2;
        const v_assert$32 = _State_36._1;
        const _p$52 = "button";
        const _p$53 = "暂停模拟";
        const _bind$100 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$32, "getByRole", [_p$52, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$53 }], 1))]);
        let _tmp$139;
        if (_bind$100.$tag === 1) {
          const _ok = _bind$100;
          _tmp$139 = _ok._0;
        } else {
          return _bind$100;
        }
        const _bind$101 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$139, "click", []);
        let _tmp$140;
        if (_bind$101.$tag === 1) {
          const _ok = _bind$101;
          _tmp$140 = _ok._0;
        } else {
          return _bind$101;
        }
        const _bind$102 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$140, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$103 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__35(_cont_param$13, v_assert$32, v_screenshot$33, v_page$33, v_view$32, v_stage$36, v_before_switch$12, v_cycle_step$8, _cont$36, _err_cont$36));
            let _tmp$141;
            if (_bind$103.$tag === 1) {
              const _ok = _bind$103;
              _tmp$141 = _ok._0;
            } else {
              const _err$2 = _bind$103;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$142 = _tmp$141;
            if (_tmp$142.$tag === 1) {
              const _Some = _tmp$142;
              const _payload = _Some._0;
              _cont$36(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$36(_err);
        }, _err_cont$36);
        let _tmp$141;
        if (_bind$102.$tag === 1) {
          const _ok = _bind$102;
          _tmp$141 = _ok._0;
        } else {
          return _bind$102;
        }
        const _tmp$142 = _tmp$141;
        if (_tmp$142.$tag === 1) {
          const _Some = _tmp$142;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__35(_payload, v_assert$32, v_screenshot$33, v_page$33, v_view$32, v_stage$36, v_before_switch$12, v_cycle_step$8, _cont$36, _err_cont$36);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 37: {
        const _State_37 = _state$2;
        const _err_cont$37 = _State_37._8;
        const _cont$37 = _State_37._7;
        const v_before_switch$13 = _State_37._6;
        const v_stage$37 = _State_37._5;
        const v_view$33 = _State_37._4;
        const v_page$34 = _State_37._3;
        const v_screenshot$34 = _State_37._2;
        const v_assert$33 = _State_37._1;
        const _p$54 = (v_index) => {
          const _p$55 = "#fab-stage[data-machine=\"FT-12\"][data-process-step=\"";
          const _tmp$143 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$55, v_index);
          const _p$56 = "\"]";
          return _M0FP36vectie14moontown_2dweb6bridge4call(v_view$33, "locator", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$143, _p$56)]);
        };
        const v_cycle_step$9 = _p$54;
        const _bind$103 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_cycle_step$9, [1]);
        let _tmp$143;
        if (_bind$103.$tag === 1) {
          const _ok = _bind$103;
          _tmp$143 = _ok._0;
        } else {
          return _bind$103;
        }
        const _bind$104 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$143, "waitFor", []);
        let _tmp$144;
        if (_bind$104.$tag === 1) {
          const _ok = _bind$104;
          _tmp$144 = _ok._0;
        } else {
          return _bind$104;
        }
        const _bind$105 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$144, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$106 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__36(_cont_param$13, v_assert$33, v_screenshot$34, v_page$34, v_view$33, v_stage$37, v_before_switch$13, v_cycle_step$9, _cont$37, _err_cont$37));
            let _tmp$145;
            if (_bind$106.$tag === 1) {
              const _ok = _bind$106;
              _tmp$145 = _ok._0;
            } else {
              const _err$2 = _bind$106;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$146 = _tmp$145;
            if (_tmp$146.$tag === 1) {
              const _Some = _tmp$146;
              const _payload = _Some._0;
              _cont$37(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$37(_err);
        }, _err_cont$37);
        let _tmp$145;
        if (_bind$105.$tag === 1) {
          const _ok = _bind$105;
          _tmp$145 = _ok._0;
        } else {
          return _bind$105;
        }
        const _tmp$146 = _tmp$145;
        if (_tmp$146.$tag === 1) {
          const _Some = _tmp$146;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__36(_payload, v_assert$33, v_screenshot$34, v_page$34, v_view$33, v_stage$37, v_before_switch$13, v_cycle_step$9, _cont$37, _err_cont$37);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 38: {
        const _State_38 = _state$2;
        const _err_cont$38 = _State_38._8;
        const _cont$38 = _State_38._7;
        const v_before_switch$14 = _State_38._6;
        const v_stage$38 = _State_38._5;
        const v_view$34 = _State_38._4;
        const v_page$35 = _State_38._3;
        const v_screenshot$35 = _State_38._2;
        const v_assert$34 = _State_38._1;
        const _p$55 = "button";
        const _p$56 = "播放完整工艺";
        const _bind$106 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$34, "getByRole", [_p$55, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$56 }], 1))]);
        let _tmp$147;
        if (_bind$106.$tag === 1) {
          const _ok = _bind$106;
          _tmp$147 = _ok._0;
        } else {
          return _bind$106;
        }
        const _bind$107 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$147, "click", []);
        let _tmp$148;
        if (_bind$107.$tag === 1) {
          const _ok = _bind$107;
          _tmp$148 = _ok._0;
        } else {
          return _bind$107;
        }
        const _bind$108 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$148, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$109 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__37(_cont_param$13, v_assert$34, v_screenshot$35, v_page$35, v_view$34, v_stage$38, v_before_switch$14, _cont$38, _err_cont$38));
            let _tmp$149;
            if (_bind$109.$tag === 1) {
              const _ok = _bind$109;
              _tmp$149 = _ok._0;
            } else {
              const _err$2 = _bind$109;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$150 = _tmp$149;
            if (_tmp$150.$tag === 1) {
              const _Some = _tmp$150;
              const _payload = _Some._0;
              _cont$38(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$38(_err);
        }, _err_cont$38);
        let _tmp$149;
        if (_bind$108.$tag === 1) {
          const _ok = _bind$108;
          _tmp$149 = _ok._0;
        } else {
          return _bind$108;
        }
        const _tmp$150 = _tmp$149;
        if (_tmp$150.$tag === 1) {
          const _Some = _tmp$150;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__37(_payload, v_assert$34, v_screenshot$35, v_page$35, v_view$34, v_stage$38, v_before_switch$14, _cont$38, _err_cont$38);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 39: {
        const _State_39 = _state$2;
        const _err_cont$39 = _State_39._8;
        const _cont$39 = _State_39._7;
        const v_before_switch$15 = _State_39._6;
        const v_stage$39 = _State_39._5;
        const v_view$35 = _State_39._4;
        const v_page$36 = _State_39._3;
        const v_screenshot$36 = _State_39._2;
        const v_assert$35 = _State_39._1;
        const _p$57 = "#fab-stage[data-machine=\"FT-12\"]";
        const _bind$109 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$35, "locator", [_p$57]);
        let _tmp$151;
        if (_bind$109.$tag === 1) {
          const _ok = _bind$109;
          _tmp$151 = _ok._0;
        } else {
          return _bind$109;
        }
        const _bind$110 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$151, "waitFor", []);
        let _tmp$152;
        if (_bind$110.$tag === 1) {
          const _ok = _bind$110;
          _tmp$152 = _ok._0;
        } else {
          return _bind$110;
        }
        const _bind$111 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$152, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$112 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__38(_cont_param$13, v_assert$35, v_screenshot$36, v_page$36, v_view$35, v_stage$39, v_before_switch$15, _cont$39, _err_cont$39));
            let _tmp$153;
            if (_bind$112.$tag === 1) {
              const _ok = _bind$112;
              _tmp$153 = _ok._0;
            } else {
              const _err$2 = _bind$112;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$154 = _tmp$153;
            if (_tmp$154.$tag === 1) {
              const _Some = _tmp$154;
              const _payload = _Some._0;
              _cont$39(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$39(_err);
        }, _err_cont$39);
        let _tmp$153;
        if (_bind$111.$tag === 1) {
          const _ok = _bind$111;
          _tmp$153 = _ok._0;
        } else {
          return _bind$111;
        }
        const _tmp$154 = _tmp$153;
        if (_tmp$154.$tag === 1) {
          const _Some = _tmp$154;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__38(_payload, v_assert$35, v_screenshot$36, v_page$36, v_view$35, v_stage$39, v_before_switch$15, _cont$39, _err_cont$39);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 40: {
        const _State_40 = _state$2;
        const _err_cont$40 = _State_40._7;
        const _cont$40 = _State_40._6;
        const v_stage$40 = _State_40._5;
        const v_view$36 = _State_40._4;
        const v_page$37 = _State_40._3;
        const v_screenshot$37 = _State_40._2;
        const v_assert$36 = _State_40._1;
        const _cont_param$13 = _State_40._0;
        const _p$58 = "button";
        const _p$59 = "打开设备";
        const _bind$112 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$36, "getByRole", [_p$58, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$59 }], 1))]);
        let _tmp$155;
        if (_bind$112.$tag === 1) {
          const _ok = _bind$112;
          _tmp$155 = _ok._0;
        } else {
          return _bind$112;
        }
        const _bind$113 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$155, "click", []);
        let _tmp$156;
        if (_bind$113.$tag === 1) {
          const _ok = _bind$113;
          _tmp$156 = _ok._0;
        } else {
          return _bind$113;
        }
        const _bind$114 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$156, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$115 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__39(_cont_param$14, v_assert$36, v_screenshot$37, v_page$37, v_view$36, v_stage$40, _cont_param$13, _cont$40, _err_cont$40));
            let _tmp$157;
            if (_bind$115.$tag === 1) {
              const _ok = _bind$115;
              _tmp$157 = _ok._0;
            } else {
              const _err$2 = _bind$115;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$158 = _tmp$157;
            if (_tmp$158.$tag === 1) {
              const _Some = _tmp$158;
              const _payload = _Some._0;
              _cont$40(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$40(_err);
        }, _err_cont$40);
        let _tmp$157;
        if (_bind$114.$tag === 1) {
          const _ok = _bind$114;
          _tmp$157 = _ok._0;
        } else {
          return _bind$114;
        }
        const _tmp$158 = _tmp$157;
        if (_tmp$158.$tag === 1) {
          const _Some = _tmp$158;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__39(_payload, v_assert$36, v_screenshot$37, v_page$37, v_view$36, v_stage$40, _cont_param$13, _cont$40, _err_cont$40);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 41: {
        const _State_41 = _state$2;
        const _err_cont$41 = _State_41._7;
        const _cont$41 = _State_41._6;
        const v_stage$41 = _State_41._5;
        const v_view$37 = _State_41._4;
        const v_page$38 = _State_41._3;
        const v_screenshot$38 = _State_41._2;
        const v_assert$37 = _State_41._1;
        const _p$60 = "data-camera";
        const _bind$115 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$41, "getAttribute", [_p$60]);
        let _tmp$159;
        if (_bind$115.$tag === 1) {
          const _ok = _bind$115;
          _tmp$159 = _ok._0;
        } else {
          return _bind$115;
        }
        const _bind$116 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$159, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$117 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__40(_cont_param$14, v_assert$37, v_screenshot$38, v_page$38, v_view$37, v_stage$41, _cont$41, _err_cont$41));
            let _tmp$160;
            if (_bind$117.$tag === 1) {
              const _ok = _bind$117;
              _tmp$160 = _ok._0;
            } else {
              const _err$2 = _bind$117;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$161 = _tmp$160;
            if (_tmp$161.$tag === 1) {
              const _Some = _tmp$161;
              const _payload = _Some._0;
              _cont$41(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$41(_err);
        }, _err_cont$41);
        let _tmp$160;
        if (_bind$116.$tag === 1) {
          const _ok = _bind$116;
          _tmp$160 = _ok._0;
        } else {
          return _bind$116;
        }
        const _tmp$161 = _tmp$160;
        if (_tmp$161.$tag === 1) {
          const _Some = _tmp$161;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__40(_payload, v_assert$37, v_screenshot$38, v_page$38, v_view$37, v_stage$41, _cont$41, _err_cont$41);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 42: {
        const _$42$for_42 = _state$2;
        const _err_cont$42 = _$42$for_42._11;
        const _cont$42 = _$42$for_42._10;
        const _bind$117 = _$42$for_42._9;
        const _bind$118 = _$42$for_42._8;
        const v_canvas = _$42$for_42._7;
        const v_stage$42 = _$42$for_42._6;
        const v_view$38 = _$42$for_42._5;
        const v_page$39 = _$42$for_42._4;
        const v_screenshot$39 = _$42$for_42._3;
        const v_assert$38 = _$42$for_42._2;
        const bindings = _$42$for_42._1;
        const _ = _$42$for_42._0;
        if (_ < _bind$118) {
          const item_5064 = _bind$117[_];
          const v_name = _M0FP36vectie14moontown_2dweb6bridge3get(item_5064, "0");
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_5064, "1");
          const v_step = _M0FP36vectie14moontown_2dweb6bridge3get(item_5064, "2");
          const _p$61 = "data-camera";
          const _bind$119 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$42, "getAttribute", [_p$61]);
          let _tmp$162;
          if (_bind$119.$tag === 1) {
            const _ok = _bind$119;
            _tmp$162 = _ok._0;
          } else {
            return _bind$119;
          }
          const _bind$120 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$162, (_cont_param$14) => {
            let _err;
            _L$2: {
              const _bind$121 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__92(_cont_param$14, bindings, v_assert$38, v_screenshot$39, v_page$39, v_view$38, v_stage$42, v_canvas, v_name, v_id, v_step, _, _bind$118, _bind$117, _cont$42, _err_cont$42));
              let _tmp$163;
              if (_bind$121.$tag === 1) {
                const _ok = _bind$121;
                _tmp$163 = _ok._0;
              } else {
                const _err$2 = _bind$121;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$164 = _tmp$163;
              if (_tmp$164.$tag === 1) {
                const _Some = _tmp$164;
                const _payload = _Some._0;
                _cont$42(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$42(_err);
          }, _err_cont$42);
          let _tmp$163;
          if (_bind$120.$tag === 1) {
            const _ok = _bind$120;
            _tmp$163 = _ok._0;
          } else {
            return _bind$120;
          }
          const _tmp$164 = _tmp$163;
          if (_tmp$164.$tag === 1) {
            const _Some = _tmp$164;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__92(_payload, bindings, v_assert$38, v_screenshot$39, v_page$39, v_view$38, v_stage$42, v_canvas, v_name, v_id, v_step, _, _bind$118, _bind$117, _cont$42, _err_cont$42);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__41(undefined, v_assert$38, v_screenshot$39, v_page$39, v_view$38, v_stage$42, _cont$42, _err_cont$42);
          continue _L;
        }
      }
      case 43: {
        const _State_43 = _state$2;
        const _arg$17 = _State_43._14;
        const _err_cont$43 = _State_43._13;
        const _cont$43 = _State_43._12;
        const _bind$119 = _State_43._11;
        const _bind$120 = _State_43._10;
        const _$2 = _State_43._9;
        const v_from = _State_43._8;
        const v_canvas$2 = _State_43._7;
        const v_stage$43 = _State_43._6;
        const v_view$39 = _State_43._5;
        const v_page$40 = _State_43._4;
        const v_screenshot$40 = _State_43._3;
        const v_assert$39 = _State_43._2;
        const bindings$2 = _State_43._1;
        const _cont_param$14 = _State_43._0;
        const _bind$121 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$17, "equal", [_cont_param$14, v_from]);
        if (_bind$121.$tag === 1) {
          const _ok = _bind$121;
          _ok._0;
        } else {
          return _bind$121;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__42(_$2 + 1 | 0, bindings$2, v_assert$39, v_screenshot$40, v_page$40, v_view$39, v_stage$43, v_canvas$2, _bind$120, _bind$119, _cont$43, _err_cont$43);
        continue _L;
      }
      case 44: {
        const _State_44 = _state$2;
        const _err_cont$44 = _State_44._13;
        const _cont$44 = _State_44._12;
        const _bind$122 = _State_44._11;
        const _bind$123 = _State_44._10;
        const _$3 = _State_44._9;
        const v_from$2 = _State_44._8;
        const v_canvas$3 = _State_44._7;
        const v_stage$44 = _State_44._6;
        const v_view$40 = _State_44._5;
        const v_page$41 = _State_44._4;
        const v_screenshot$41 = _State_44._3;
        const v_assert$40 = _State_44._2;
        const bindings$3 = _State_44._1;
        const _arg$18 = v_assert$40.val;
        const _p$61 = "data-camera";
        const _bind$124 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$44, "getAttribute", [_p$61]);
        let _tmp$162;
        if (_bind$124.$tag === 1) {
          const _ok = _bind$124;
          _tmp$162 = _ok._0;
        } else {
          return _bind$124;
        }
        const _bind$125 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$162, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$126 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__43(_cont_param$15, bindings$3, v_assert$40, v_screenshot$41, v_page$41, v_view$40, v_stage$44, v_canvas$3, v_from$2, _$3, _bind$123, _bind$122, _cont$44, _err_cont$44, _arg$18));
            let _tmp$163;
            if (_bind$126.$tag === 1) {
              const _ok = _bind$126;
              _tmp$163 = _ok._0;
            } else {
              const _err$2 = _bind$126;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$164 = _tmp$163;
            if (_tmp$164.$tag === 1) {
              const _Some = _tmp$164;
              const _payload = _Some._0;
              _cont$44(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$44(_err);
        }, _err_cont$44);
        let _tmp$163;
        if (_bind$125.$tag === 1) {
          const _ok = _bind$125;
          _tmp$163 = _ok._0;
        } else {
          return _bind$125;
        }
        const _tmp$164 = _tmp$163;
        if (_tmp$164.$tag === 1) {
          const _Some = _tmp$164;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__43(_payload, bindings$3, v_assert$40, v_screenshot$41, v_page$41, v_view$40, v_stage$44, v_canvas$3, v_from$2, _$3, _bind$123, _bind$122, _cont$44, _err_cont$44, _arg$18);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 45: {
        const _State_45 = _state$2;
        const _err_cont$45 = _State_45._14;
        const _cont$45 = _State_45._13;
        const _bind$126 = _State_45._12;
        const _bind$127 = _State_45._11;
        const _$4 = _State_45._10;
        const v_from$3 = _State_45._9;
        const v_id = _State_45._8;
        const v_canvas$4 = _State_45._7;
        const v_stage$45 = _State_45._6;
        const v_view$41 = _State_45._5;
        const v_page$42 = _State_45._4;
        const v_screenshot$42 = _State_45._3;
        const v_assert$41 = _State_45._2;
        const bindings$4 = _State_45._1;
        const _p$62 = "#fab-stage[data-mode=walk][data-camera=\"";
        const _tmp$165 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$62, v_from$3);
        const _p$63 = "\"]";
        const _bind$128 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$41, "locator", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$165, _p$63)]);
        let _tmp$166;
        if (_bind$128.$tag === 1) {
          const _ok = _bind$128;
          _tmp$166 = _ok._0;
        } else {
          return _bind$128;
        }
        const _bind$129 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$166, "waitFor", []);
        let _tmp$167;
        if (_bind$129.$tag === 1) {
          const _ok = _bind$129;
          _tmp$167 = _ok._0;
        } else {
          return _bind$129;
        }
        const _tmp$168 = _tmp$167;
        const _p$64 = (v_error) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$46, _err_cont$46) => {
          const _arg$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$65 = " return expected ";
          const _tmp$169 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_id, _p$65), v_from$3);
          const _p$66 = "; got ";
          const _arg$20 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$169, _p$66);
          const _p$67 = "data-mode";
          const _bind$130 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$45, "getAttribute", [_p$67]);
          let _tmp$170;
          if (_bind$130.$tag === 1) {
            const _ok = _bind$130;
            _tmp$170 = _ok._0;
          } else {
            return _bind$130;
          }
          const _bind$131 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$170, (_cont_param$15) => {
            let _err;
            _L$2: {
              const _bind$132 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS5968State__1(_cont_param$15, v_stage$45, v_error, _cont$46, _err_cont$46, _arg$19, _arg$20));
              let _tmp$171;
              if (_bind$132.$tag === 1) {
                const _ok = _bind$132;
                _tmp$171 = _ok._0;
              } else {
                const _err$2 = _bind$132;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$172 = _tmp$171;
              if (_tmp$172.$tag === 1) {
                const _Some = _tmp$172;
                const _payload = _Some._0;
                _cont$46(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$46(_err);
          }, _err_cont$46);
          let _tmp$171;
          if (_bind$131.$tag === 1) {
            const _ok = _bind$131;
            _tmp$171 = _ok._0;
          } else {
            return _bind$131;
          }
          const _tmp$172 = _tmp$171;
          if (_tmp$172.$tag === 1) {
            const _Some = _tmp$172;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS5968State__1(_payload, v_stage$45, v_error, _cont$46, _err_cont$46, _arg$19, _arg$20));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        const _bind$130 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$168, "catch", [_p$64]);
        let _tmp$169;
        if (_bind$130.$tag === 1) {
          const _ok = _bind$130;
          _tmp$169 = _ok._0;
        } else {
          return _bind$130;
        }
        const _bind$131 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$169, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$132 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__44(_cont_param$15, bindings$4, v_assert$41, v_screenshot$42, v_page$42, v_view$41, v_stage$45, v_canvas$4, v_from$3, _$4, _bind$127, _bind$126, _cont$45, _err_cont$45));
            let _tmp$170;
            if (_bind$132.$tag === 1) {
              const _ok = _bind$132;
              _tmp$170 = _ok._0;
            } else {
              const _err$2 = _bind$132;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$171 = _tmp$170;
            if (_tmp$171.$tag === 1) {
              const _Some = _tmp$171;
              const _payload = _Some._0;
              _cont$45(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$45(_err);
        }, _err_cont$45);
        let _tmp$170;
        if (_bind$131.$tag === 1) {
          const _ok = _bind$131;
          _tmp$170 = _ok._0;
        } else {
          return _bind$131;
        }
        const _tmp$171 = _tmp$170;
        if (_tmp$171.$tag === 1) {
          const _Some = _tmp$171;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__44(_payload, bindings$4, v_assert$41, v_screenshot$42, v_page$42, v_view$41, v_stage$45, v_canvas$4, v_from$3, _$4, _bind$127, _bind$126, _cont$45, _err_cont$45);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 46: {
        const _State_46 = _state$2;
        const _err_cont$46 = _State_46._14;
        const _cont$46 = _State_46._13;
        const _bind$132 = _State_46._12;
        const _bind$133 = _State_46._11;
        const _$5 = _State_46._10;
        const v_from$4 = _State_46._9;
        const v_id$2 = _State_46._8;
        const v_canvas$5 = _State_46._7;
        const v_stage$46 = _State_46._6;
        const v_view$42 = _State_46._5;
        const v_page$43 = _State_46._4;
        const v_screenshot$43 = _State_46._3;
        const v_assert$42 = _State_46._2;
        const bindings$5 = _State_46._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__45(undefined, bindings$5, v_assert$42, v_screenshot$43, v_page$43, v_view$42, v_stage$46, v_canvas$5, v_id$2, v_from$4, _$5, _bind$133, _bind$132, _cont$46, _err_cont$46);
        continue _L;
      }
      case 47: {
        const _State_47 = _state$2;
        const _err_cont$47 = _State_47._14;
        const _cont$47 = _State_47._13;
        const _bind$134 = _State_47._12;
        const _bind$135 = _State_47._11;
        const _$6 = _State_47._10;
        const v_from$5 = _State_47._9;
        const v_id$3 = _State_47._8;
        const v_canvas$6 = _State_47._7;
        const v_stage$47 = _State_47._6;
        const v_view$43 = _State_47._5;
        const v_page$44 = _State_47._4;
        const v_screenshot$44 = _State_47._3;
        const v_assert$43 = _State_47._2;
        const bindings$6 = _State_47._1;
        const _tmp$172 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page$44, "keyboard");
        const _p$65 = "Escape";
        const _bind$136 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$172, "press", [_p$65]);
        let _tmp$173;
        if (_bind$136.$tag === 1) {
          const _ok = _bind$136;
          _tmp$173 = _ok._0;
        } else {
          return _bind$136;
        }
        const _bind$137 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$173, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$138 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__46(_cont_param$15, bindings$6, v_assert$43, v_screenshot$44, v_page$44, v_view$43, v_stage$47, v_canvas$6, v_id$3, v_from$5, _$6, _bind$135, _bind$134, _cont$47, _err_cont$47));
            let _tmp$174;
            if (_bind$138.$tag === 1) {
              const _ok = _bind$138;
              _tmp$174 = _ok._0;
            } else {
              const _err$2 = _bind$138;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$175 = _tmp$174;
            if (_tmp$175.$tag === 1) {
              const _Some = _tmp$175;
              const _payload = _Some._0;
              _cont$47(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$47(_err);
        }, _err_cont$47);
        let _tmp$174;
        if (_bind$137.$tag === 1) {
          const _ok = _bind$137;
          _tmp$174 = _ok._0;
        } else {
          return _bind$137;
        }
        const _tmp$175 = _tmp$174;
        if (_tmp$175.$tag === 1) {
          const _Some = _tmp$175;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__46(_payload, bindings$6, v_assert$43, v_screenshot$44, v_page$44, v_view$43, v_stage$47, v_canvas$6, v_id$3, v_from$5, _$6, _bind$135, _bind$134, _cont$47, _err_cont$47);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 48: {
        const _State_48 = _state$2;
        const _err_cont$48 = _State_48._14;
        const _cont$48 = _State_48._13;
        const _bind$138 = _State_48._12;
        const _bind$139 = _State_48._11;
        const _$7 = _State_48._10;
        const v_from$6 = _State_48._9;
        const v_id$4 = _State_48._8;
        const v_canvas$7 = _State_48._7;
        const v_stage$48 = _State_48._6;
        const v_view$44 = _State_48._5;
        const v_page$45 = _State_48._4;
        const v_screenshot$45 = _State_48._3;
        const v_assert$44 = _State_48._2;
        const bindings$7 = _State_48._1;
        const _bind$140 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_canvas$7, "focus", []);
        let _tmp$176;
        if (_bind$140.$tag === 1) {
          const _ok = _bind$140;
          _tmp$176 = _ok._0;
        } else {
          return _bind$140;
        }
        const _bind$141 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$176, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$142 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__47(_cont_param$15, bindings$7, v_assert$44, v_screenshot$45, v_page$45, v_view$44, v_stage$48, v_canvas$7, v_id$4, v_from$6, _$7, _bind$139, _bind$138, _cont$48, _err_cont$48));
            let _tmp$177;
            if (_bind$142.$tag === 1) {
              const _ok = _bind$142;
              _tmp$177 = _ok._0;
            } else {
              const _err$2 = _bind$142;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$178 = _tmp$177;
            if (_tmp$178.$tag === 1) {
              const _Some = _tmp$178;
              const _payload = _Some._0;
              _cont$48(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$48(_err);
        }, _err_cont$48);
        let _tmp$177;
        if (_bind$141.$tag === 1) {
          const _ok = _bind$141;
          _tmp$177 = _ok._0;
        } else {
          return _bind$141;
        }
        const _tmp$178 = _tmp$177;
        if (_tmp$178.$tag === 1) {
          const _Some = _tmp$178;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__47(_payload, bindings$7, v_assert$44, v_screenshot$45, v_page$45, v_view$44, v_stage$48, v_canvas$7, v_id$4, v_from$6, _$7, _bind$139, _bind$138, _cont$48, _err_cont$48);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 49: {
        const _State_49 = _state$2;
        const _err_cont$49 = _State_49._14;
        const _cont$49 = _State_49._13;
        const _bind$142 = _State_49._12;
        const _bind$143 = _State_49._11;
        const _$8 = _State_49._10;
        const v_from$7 = _State_49._9;
        const v_id$5 = _State_49._8;
        const v_canvas$8 = _State_49._7;
        const v_stage$49 = _State_49._6;
        const v_view$45 = _State_49._5;
        const v_page$46 = _State_49._4;
        const v_screenshot$46 = _State_49._3;
        const v_assert$45 = _State_49._2;
        const bindings$8 = _State_49._1;
        const _tmp$179 = v_screenshot$46.val;
        const _p$66 = "euv-twinscan";
        const _bind$144 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$179, [v_page$46, _p$66]);
        let _tmp$180;
        if (_bind$144.$tag === 1) {
          const _ok = _bind$144;
          _tmp$180 = _ok._0;
        } else {
          return _bind$144;
        }
        const _bind$145 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$180, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$146 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__48(_cont_param$15, bindings$8, v_assert$45, v_screenshot$46, v_page$46, v_view$45, v_stage$49, v_canvas$8, v_id$5, v_from$7, _$8, _bind$143, _bind$142, _cont$49, _err_cont$49));
            let _tmp$181;
            if (_bind$146.$tag === 1) {
              const _ok = _bind$146;
              _tmp$181 = _ok._0;
            } else {
              const _err$2 = _bind$146;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$182 = _tmp$181;
            if (_tmp$182.$tag === 1) {
              const _Some = _tmp$182;
              const _payload = _Some._0;
              _cont$49(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$49(_err);
        }, _err_cont$49);
        let _tmp$181;
        if (_bind$145.$tag === 1) {
          const _ok = _bind$145;
          _tmp$181 = _ok._0;
        } else {
          return _bind$145;
        }
        const _tmp$182 = _tmp$181;
        if (_tmp$182.$tag === 1) {
          const _Some = _tmp$182;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__48(_payload, bindings$8, v_assert$45, v_screenshot$46, v_page$46, v_view$45, v_stage$49, v_canvas$8, v_id$5, v_from$7, _$8, _bind$143, _bind$142, _cont$49, _err_cont$49);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 50: {
        const _State_50 = _state$2;
        const _err_cont$50 = _State_50._14;
        const _cont$50 = _State_50._13;
        const _bind$146 = _State_50._12;
        const _bind$147 = _State_50._11;
        const _$9 = _State_50._10;
        const v_from$8 = _State_50._9;
        const v_id$6 = _State_50._8;
        const v_canvas$9 = _State_50._7;
        const v_stage$50 = _State_50._6;
        const v_view$46 = _State_50._5;
        const v_page$47 = _State_50._4;
        const v_screenshot$47 = _State_50._3;
        const v_assert$46 = _State_50._2;
        const bindings$9 = _State_50._1;
        const _p$67 = "#fab-stage[data-process-step=\"2\"][data-process-motion^=\"0.6\"]";
        const _bind$148 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$46, "locator", [_p$67]);
        let _tmp$183;
        if (_bind$148.$tag === 1) {
          const _ok = _bind$148;
          _tmp$183 = _ok._0;
        } else {
          return _bind$148;
        }
        const _bind$149 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$183, "waitFor", []);
        let _tmp$184;
        if (_bind$149.$tag === 1) {
          const _ok = _bind$149;
          _tmp$184 = _ok._0;
        } else {
          return _bind$149;
        }
        const _bind$150 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$184, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$151 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__49(_cont_param$15, bindings$9, v_assert$46, v_screenshot$47, v_page$47, v_view$46, v_stage$50, v_canvas$9, v_id$6, v_from$8, _$9, _bind$147, _bind$146, _cont$50, _err_cont$50));
            let _tmp$185;
            if (_bind$151.$tag === 1) {
              const _ok = _bind$151;
              _tmp$185 = _ok._0;
            } else {
              const _err$2 = _bind$151;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$186 = _tmp$185;
            if (_tmp$186.$tag === 1) {
              const _Some = _tmp$186;
              const _payload = _Some._0;
              _cont$50(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$50(_err);
        }, _err_cont$50);
        let _tmp$185;
        if (_bind$150.$tag === 1) {
          const _ok = _bind$150;
          _tmp$185 = _ok._0;
        } else {
          return _bind$150;
        }
        const _tmp$186 = _tmp$185;
        if (_tmp$186.$tag === 1) {
          const _Some = _tmp$186;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__49(_payload, bindings$9, v_assert$46, v_screenshot$47, v_page$47, v_view$46, v_stage$50, v_canvas$9, v_id$6, v_from$8, _$9, _bind$147, _bind$146, _cont$50, _err_cont$50);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 51: {
        const _State_51 = _state$2;
        const _err_cont$51 = _State_51._14;
        const _cont$51 = _State_51._13;
        const _bind$151 = _State_51._12;
        const _bind$152 = _State_51._11;
        const _$10 = _State_51._10;
        const v_from$9 = _State_51._9;
        const v_id$7 = _State_51._8;
        const v_canvas$10 = _State_51._7;
        const v_stage$51 = _State_51._6;
        const v_view$47 = _State_51._5;
        const v_page$48 = _State_51._4;
        const v_screenshot$48 = _State_51._3;
        const v_assert$47 = _State_51._2;
        const bindings$10 = _State_51._1;
        const _p$68 = "button";
        const _p$69 = "双台扫描";
        const _bind$153 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$47, "getByRole", [_p$68, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$69 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$187;
        if (_bind$153.$tag === 1) {
          const _ok = _bind$153;
          _tmp$187 = _ok._0;
        } else {
          return _bind$153;
        }
        const _bind$154 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$187, "click", []);
        let _tmp$188;
        if (_bind$154.$tag === 1) {
          const _ok = _bind$154;
          _tmp$188 = _ok._0;
        } else {
          return _bind$154;
        }
        const _bind$155 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$188, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$156 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__50(_cont_param$15, bindings$10, v_assert$47, v_screenshot$48, v_page$48, v_view$47, v_stage$51, v_canvas$10, v_id$7, v_from$9, _$10, _bind$152, _bind$151, _cont$51, _err_cont$51));
            let _tmp$189;
            if (_bind$156.$tag === 1) {
              const _ok = _bind$156;
              _tmp$189 = _ok._0;
            } else {
              const _err$2 = _bind$156;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$190 = _tmp$189;
            if (_tmp$190.$tag === 1) {
              const _Some = _tmp$190;
              const _payload = _Some._0;
              _cont$51(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$51(_err);
        }, _err_cont$51);
        let _tmp$189;
        if (_bind$155.$tag === 1) {
          const _ok = _bind$155;
          _tmp$189 = _ok._0;
        } else {
          return _bind$155;
        }
        const _tmp$190 = _tmp$189;
        if (_tmp$190.$tag === 1) {
          const _Some = _tmp$190;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__50(_payload, bindings$10, v_assert$47, v_screenshot$48, v_page$48, v_view$47, v_stage$51, v_canvas$10, v_id$7, v_from$9, _$10, _bind$152, _bind$151, _cont$51, _err_cont$51);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 52: {
        const _State_52 = _state$2;
        const _err_cont$52 = _State_52._14;
        const _cont$52 = _State_52._13;
        const _bind$156 = _State_52._12;
        const _bind$157 = _State_52._11;
        const _$11 = _State_52._10;
        const v_from$10 = _State_52._9;
        const v_id$8 = _State_52._8;
        const v_canvas$11 = _State_52._7;
        const v_stage$52 = _State_52._6;
        const v_view$48 = _State_52._5;
        const v_page$49 = _State_52._4;
        const v_screenshot$49 = _State_52._3;
        const v_assert$48 = _State_52._2;
        const bindings$11 = _State_52._1;
        const _tmp$191 = v_screenshot$49.val;
        const _p$70 = "euv-source";
        const _bind$158 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$191, [v_page$49, _p$70]);
        let _tmp$192;
        if (_bind$158.$tag === 1) {
          const _ok = _bind$158;
          _tmp$192 = _ok._0;
        } else {
          return _bind$158;
        }
        const _bind$159 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$192, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$160 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__51(_cont_param$15, bindings$11, v_assert$48, v_screenshot$49, v_page$49, v_view$48, v_stage$52, v_canvas$11, v_id$8, v_from$10, _$11, _bind$157, _bind$156, _cont$52, _err_cont$52));
            let _tmp$193;
            if (_bind$160.$tag === 1) {
              const _ok = _bind$160;
              _tmp$193 = _ok._0;
            } else {
              const _err$2 = _bind$160;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$194 = _tmp$193;
            if (_tmp$194.$tag === 1) {
              const _Some = _tmp$194;
              const _payload = _Some._0;
              _cont$52(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$52(_err);
        }, _err_cont$52);
        let _tmp$193;
        if (_bind$159.$tag === 1) {
          const _ok = _bind$159;
          _tmp$193 = _ok._0;
        } else {
          return _bind$159;
        }
        const _tmp$194 = _tmp$193;
        if (_tmp$194.$tag === 1) {
          const _Some = _tmp$194;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__51(_payload, bindings$11, v_assert$48, v_screenshot$49, v_page$49, v_view$48, v_stage$52, v_canvas$11, v_id$8, v_from$10, _$11, _bind$157, _bind$156, _cont$52, _err_cont$52);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 53: {
        const _State_53 = _state$2;
        const _err_cont$53 = _State_53._14;
        const _cont$53 = _State_53._13;
        const _bind$160 = _State_53._12;
        const _bind$161 = _State_53._11;
        const _$12 = _State_53._10;
        const v_from$11 = _State_53._9;
        const v_id$9 = _State_53._8;
        const v_canvas$12 = _State_53._7;
        const v_stage$53 = _State_53._6;
        const v_view$49 = _State_53._5;
        const v_page$50 = _State_53._4;
        const v_screenshot$50 = _State_53._3;
        const v_assert$49 = _State_53._2;
        const bindings$12 = _State_53._1;
        const _p$71 = "#fab-stage[data-process-step=\"0\"][data-process-motion^=\"0.7\"]";
        const _bind$162 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$49, "locator", [_p$71]);
        let _tmp$195;
        if (_bind$162.$tag === 1) {
          const _ok = _bind$162;
          _tmp$195 = _ok._0;
        } else {
          return _bind$162;
        }
        const _bind$163 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$195, "waitFor", []);
        let _tmp$196;
        if (_bind$163.$tag === 1) {
          const _ok = _bind$163;
          _tmp$196 = _ok._0;
        } else {
          return _bind$163;
        }
        const _bind$164 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$196, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$165 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__52(_cont_param$15, bindings$12, v_assert$49, v_screenshot$50, v_page$50, v_view$49, v_stage$53, v_canvas$12, v_id$9, v_from$11, _$12, _bind$161, _bind$160, _cont$53, _err_cont$53));
            let _tmp$197;
            if (_bind$165.$tag === 1) {
              const _ok = _bind$165;
              _tmp$197 = _ok._0;
            } else {
              const _err$2 = _bind$165;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$198 = _tmp$197;
            if (_tmp$198.$tag === 1) {
              const _Some = _tmp$198;
              const _payload = _Some._0;
              _cont$53(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$53(_err);
        }, _err_cont$53);
        let _tmp$197;
        if (_bind$164.$tag === 1) {
          const _ok = _bind$164;
          _tmp$197 = _ok._0;
        } else {
          return _bind$164;
        }
        const _tmp$198 = _tmp$197;
        if (_tmp$198.$tag === 1) {
          const _Some = _tmp$198;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__52(_payload, bindings$12, v_assert$49, v_screenshot$50, v_page$50, v_view$49, v_stage$53, v_canvas$12, v_id$9, v_from$11, _$12, _bind$161, _bind$160, _cont$53, _err_cont$53);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 54: {
        const _State_54 = _state$2;
        const _err_cont$54 = _State_54._14;
        const _cont$54 = _State_54._13;
        const _bind$165 = _State_54._12;
        const _bind$166 = _State_54._11;
        const _$13 = _State_54._10;
        const v_from$12 = _State_54._9;
        const v_id$10 = _State_54._8;
        const v_canvas$13 = _State_54._7;
        const v_stage$54 = _State_54._6;
        const v_view$50 = _State_54._5;
        const v_page$51 = _State_54._4;
        const v_screenshot$51 = _State_54._3;
        const v_assert$50 = _State_54._2;
        const bindings$13 = _State_54._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__45(undefined, bindings$13, v_assert$50, v_screenshot$51, v_page$51, v_view$50, v_stage$54, v_canvas$13, v_id$10, v_from$12, _$13, _bind$166, _bind$165, _cont$54, _err_cont$54);
        continue _L;
      }
      case 55: {
        const _State_55 = _state$2;
        const _err_cont$55 = _State_55._14;
        const _cont$55 = _State_55._13;
        const _bind$167 = _State_55._12;
        const _bind$168 = _State_55._11;
        const _$14 = _State_55._10;
        const v_from$13 = _State_55._9;
        const v_id$11 = _State_55._8;
        const v_canvas$14 = _State_55._7;
        const v_stage$55 = _State_55._6;
        const v_view$51 = _State_55._5;
        const v_page$52 = _State_55._4;
        const v_screenshot$52 = _State_55._3;
        const v_assert$51 = _State_55._2;
        const bindings$14 = _State_55._1;
        const _p$72 = "LI-03";
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id$11, _p$72);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$73)) {
          const _p$74 = "button";
          const _p$75 = "锡滴光源";
          const _bind$169 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$51, "getByRole", [_p$74, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$75 }, { _0: "exact", _1: true }], 2))]);
          let _tmp$199;
          if (_bind$169.$tag === 1) {
            const _ok = _bind$169;
            _tmp$199 = _ok._0;
          } else {
            return _bind$169;
          }
          const _bind$170 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$199, "click", []);
          let _tmp$200;
          if (_bind$170.$tag === 1) {
            const _ok = _bind$170;
            _tmp$200 = _ok._0;
          } else {
            return _bind$170;
          }
          const _bind$171 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$200, (_cont_param$15) => {
            let _err;
            _L$2: {
              const _bind$172 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__53(_cont_param$15, bindings$14, v_assert$51, v_screenshot$52, v_page$52, v_view$51, v_stage$55, v_canvas$14, v_id$11, v_from$13, _$14, _bind$168, _bind$167, _cont$55, _err_cont$55));
              let _tmp$201;
              if (_bind$172.$tag === 1) {
                const _ok = _bind$172;
                _tmp$201 = _ok._0;
              } else {
                const _err$2 = _bind$172;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$202 = _tmp$201;
              if (_tmp$202.$tag === 1) {
                const _Some = _tmp$202;
                const _payload = _Some._0;
                _cont$55(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$55(_err);
          }, _err_cont$55);
          let _tmp$201;
          if (_bind$171.$tag === 1) {
            const _ok = _bind$171;
            _tmp$201 = _ok._0;
          } else {
            return _bind$171;
          }
          const _tmp$202 = _tmp$201;
          if (_tmp$202.$tag === 1) {
            const _Some = _tmp$202;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__53(_payload, bindings$14, v_assert$51, v_screenshot$52, v_page$52, v_view$51, v_stage$55, v_canvas$14, v_id$11, v_from$13, _$14, _bind$168, _bind$167, _cont$55, _err_cont$55);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _p$74 = "button";
          const _p$75 = "返回洁净室";
          const _bind$169 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$51, "getByRole", [_p$74, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$75 }], 1))]);
          let _tmp$199;
          if (_bind$169.$tag === 1) {
            const _ok = _bind$169;
            _tmp$199 = _ok._0;
          } else {
            return _bind$169;
          }
          const _bind$170 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$199, "click", []);
          let _tmp$200;
          if (_bind$170.$tag === 1) {
            const _ok = _bind$170;
            _tmp$200 = _ok._0;
          } else {
            return _bind$170;
          }
          const _bind$171 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$200, (_cont_param$15) => {
            let _err;
            _L$2: {
              const _bind$172 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__54(_cont_param$15, bindings$14, v_assert$51, v_screenshot$52, v_page$52, v_view$51, v_stage$55, v_canvas$14, v_id$11, v_from$13, _$14, _bind$168, _bind$167, _cont$55, _err_cont$55));
              let _tmp$201;
              if (_bind$172.$tag === 1) {
                const _ok = _bind$172;
                _tmp$201 = _ok._0;
              } else {
                const _err$2 = _bind$172;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$202 = _tmp$201;
              if (_tmp$202.$tag === 1) {
                const _Some = _tmp$202;
                const _payload = _Some._0;
                _cont$55(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$55(_err);
          }, _err_cont$55);
          let _tmp$201;
          if (_bind$171.$tag === 1) {
            const _ok = _bind$171;
            _tmp$201 = _ok._0;
          } else {
            return _bind$171;
          }
          const _tmp$202 = _tmp$201;
          if (_tmp$202.$tag === 1) {
            const _Some = _tmp$202;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__54(_payload, bindings$14, v_assert$51, v_screenshot$52, v_page$52, v_view$51, v_stage$55, v_canvas$14, v_id$11, v_from$13, _$14, _bind$168, _bind$167, _cont$55, _err_cont$55);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        }
      }
      case 56: {
        const _State_56 = _state$2;
        const _arg$19 = _State_56._15;
        const _err_cont$56 = _State_56._14;
        const _cont$56 = _State_56._13;
        const _bind$169 = _State_56._12;
        const _bind$170 = _State_56._11;
        const _$15 = _State_56._10;
        const v_from$14 = _State_56._9;
        const v_id$12 = _State_56._8;
        const v_canvas$15 = _State_56._7;
        const v_stage$56 = _State_56._6;
        const v_view$52 = _State_56._5;
        const v_page$53 = _State_56._4;
        const v_screenshot$53 = _State_56._3;
        const v_assert$52 = _State_56._2;
        const bindings$15 = _State_56._1;
        const _cont_param$15 = _State_56._0;
        const _bind$171 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$19, "ok", [_cont_param$15]);
        if (_bind$171.$tag === 1) {
          const _ok = _bind$171;
          _ok._0;
        } else {
          return _bind$171;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__55(undefined, bindings$15, v_assert$52, v_screenshot$53, v_page$53, v_view$52, v_stage$56, v_canvas$15, v_id$12, v_from$14, _$15, _bind$170, _bind$169, _cont$56, _err_cont$56);
        continue _L;
      }
      case 57: {
        const _State_57 = _state$2;
        const _arg$20 = _State_57._15;
        const _err_cont$57 = _State_57._14;
        const _cont$57 = _State_57._13;
        const _bind$172 = _State_57._12;
        const _bind$173 = _State_57._11;
        const _$16 = _State_57._10;
        const v_from$15 = _State_57._9;
        const v_id$13 = _State_57._8;
        const v_canvas$16 = _State_57._7;
        const v_stage$57 = _State_57._6;
        const v_view$53 = _State_57._5;
        const v_page$54 = _State_57._4;
        const v_screenshot$54 = _State_57._3;
        const v_assert$53 = _State_57._2;
        const bindings$16 = _State_57._1;
        const _cont_param$16 = _State_57._0;
        const _p$74 = "2";
        const _bind$174 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$20, "equal", [_cont_param$16, _p$74]);
        if (_bind$174.$tag === 1) {
          const _ok = _bind$174;
          _ok._0;
        } else {
          return _bind$174;
        }
        const _arg$21 = v_assert$53.val;
        const _p$75 = "#fab-step-detail";
        const _bind$175 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$53, "locator", [_p$75]);
        let _tmp$199;
        if (_bind$175.$tag === 1) {
          const _ok = _bind$175;
          _tmp$199 = _ok._0;
        } else {
          return _bind$175;
        }
        const _bind$176 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$199, "textContent", []);
        let _tmp$200;
        if (_bind$176.$tag === 1) {
          const _ok = _bind$176;
          _tmp$200 = _ok._0;
        } else {
          return _bind$176;
        }
        const _bind$177 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$200, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$178 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__56(_cont_param$17, bindings$16, v_assert$53, v_screenshot$54, v_page$54, v_view$53, v_stage$57, v_canvas$16, v_id$13, v_from$15, _$16, _bind$173, _bind$172, _cont$57, _err_cont$57, _arg$21));
            let _tmp$201;
            if (_bind$178.$tag === 1) {
              const _ok = _bind$178;
              _tmp$201 = _ok._0;
            } else {
              const _err$2 = _bind$178;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$202 = _tmp$201;
            if (_tmp$202.$tag === 1) {
              const _Some = _tmp$202;
              const _payload = _Some._0;
              _cont$57(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$57(_err);
        }, _err_cont$57);
        let _tmp$201;
        if (_bind$177.$tag === 1) {
          const _ok = _bind$177;
          _tmp$201 = _ok._0;
        } else {
          return _bind$177;
        }
        const _tmp$202 = _tmp$201;
        if (_tmp$202.$tag === 1) {
          const _Some = _tmp$202;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__56(_payload, bindings$16, v_assert$53, v_screenshot$54, v_page$54, v_view$53, v_stage$57, v_canvas$16, v_id$13, v_from$15, _$16, _bind$173, _bind$172, _cont$57, _err_cont$57, _arg$21);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 58: {
        const _State_58 = _state$2;
        const _err_cont$58 = _State_58._14;
        const _cont$58 = _State_58._13;
        const _bind$178 = _State_58._12;
        const _bind$179 = _State_58._11;
        const _$17 = _State_58._10;
        const v_from$16 = _State_58._9;
        const v_id$14 = _State_58._8;
        const v_canvas$17 = _State_58._7;
        const v_stage$58 = _State_58._6;
        const v_view$54 = _State_58._5;
        const v_page$55 = _State_58._4;
        const v_screenshot$55 = _State_58._3;
        const v_assert$54 = _State_58._2;
        const bindings$17 = _State_58._1;
        const _arg$22 = v_assert$54.val;
        const _p$76 = "data-process-step";
        const _bind$180 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$58, "getAttribute", [_p$76]);
        let _tmp$203;
        if (_bind$180.$tag === 1) {
          const _ok = _bind$180;
          _tmp$203 = _ok._0;
        } else {
          return _bind$180;
        }
        const _bind$181 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$203, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$182 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__57(_cont_param$17, bindings$17, v_assert$54, v_screenshot$55, v_page$55, v_view$54, v_stage$58, v_canvas$17, v_id$14, v_from$16, _$17, _bind$179, _bind$178, _cont$58, _err_cont$58, _arg$22));
            let _tmp$204;
            if (_bind$182.$tag === 1) {
              const _ok = _bind$182;
              _tmp$204 = _ok._0;
            } else {
              const _err$2 = _bind$182;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$205 = _tmp$204;
            if (_tmp$205.$tag === 1) {
              const _Some = _tmp$205;
              const _payload = _Some._0;
              _cont$58(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$58(_err);
        }, _err_cont$58);
        let _tmp$204;
        if (_bind$181.$tag === 1) {
          const _ok = _bind$181;
          _tmp$204 = _ok._0;
        } else {
          return _bind$181;
        }
        const _tmp$205 = _tmp$204;
        if (_tmp$205.$tag === 1) {
          const _Some = _tmp$205;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__57(_payload, bindings$17, v_assert$54, v_screenshot$55, v_page$55, v_view$54, v_stage$58, v_canvas$17, v_id$14, v_from$16, _$17, _bind$179, _bind$178, _cont$58, _err_cont$58, _arg$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 59: {
        const _State_59 = _state$2;
        const _err_cont$59 = _State_59._14;
        const _cont$59 = _State_59._13;
        const _bind$182 = _State_59._12;
        const _bind$183 = _State_59._11;
        const _$18 = _State_59._10;
        const v_from$17 = _State_59._9;
        const v_id$15 = _State_59._8;
        const v_canvas$18 = _State_59._7;
        const v_stage$59 = _State_59._6;
        const v_view$55 = _State_59._5;
        const v_page$56 = _State_59._4;
        const v_screenshot$56 = _State_59._3;
        const v_assert$55 = _State_59._2;
        const bindings$18 = _State_59._1;
        const _p$77 = "LI-03";
        const _p$78 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_id$15, _p$77);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$78)) {
          const _p$79 = "#fab-steps";
          const _bind$184 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$55, "locator", [_p$79]);
          let _tmp$206;
          if (_bind$184.$tag === 1) {
            const _ok = _bind$184;
            _tmp$206 = _ok._0;
          } else {
            return _bind$184;
          }
          const _tmp$207 = _tmp$206;
          const _p$80 = "button";
          const _bind$185 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$207, "getByRole", [_p$80]);
          let _tmp$208;
          if (_bind$185.$tag === 1) {
            const _ok = _bind$185;
            _tmp$208 = _ok._0;
          } else {
            return _bind$185;
          }
          const _bind$186 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$208, "nth", [2]);
          let _tmp$209;
          if (_bind$186.$tag === 1) {
            const _ok = _bind$186;
            _tmp$209 = _ok._0;
          } else {
            return _bind$186;
          }
          const _bind$187 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$209, "click", []);
          let _tmp$210;
          if (_bind$187.$tag === 1) {
            const _ok = _bind$187;
            _tmp$210 = _ok._0;
          } else {
            return _bind$187;
          }
          const _bind$188 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$210, (_cont_param$17) => {
            let _err;
            _L$2: {
              const _bind$189 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__58(_cont_param$17, bindings$18, v_assert$55, v_screenshot$56, v_page$56, v_view$55, v_stage$59, v_canvas$18, v_id$15, v_from$17, _$18, _bind$183, _bind$182, _cont$59, _err_cont$59));
              let _tmp$211;
              if (_bind$189.$tag === 1) {
                const _ok = _bind$189;
                _tmp$211 = _ok._0;
              } else {
                const _err$2 = _bind$189;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$212 = _tmp$211;
              if (_tmp$212.$tag === 1) {
                const _Some = _tmp$212;
                const _payload = _Some._0;
                _cont$59(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$59(_err);
          }, _err_cont$59);
          let _tmp$211;
          if (_bind$188.$tag === 1) {
            const _ok = _bind$188;
            _tmp$211 = _ok._0;
          } else {
            return _bind$188;
          }
          const _tmp$212 = _tmp$211;
          if (_tmp$212.$tag === 1) {
            const _Some = _tmp$212;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__58(_payload, bindings$18, v_assert$55, v_screenshot$56, v_page$56, v_view$55, v_stage$59, v_canvas$18, v_id$15, v_from$17, _$18, _bind$183, _bind$182, _cont$59, _err_cont$59);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__55(undefined, bindings$18, v_assert$55, v_screenshot$56, v_page$56, v_view$55, v_stage$59, v_canvas$18, v_id$15, v_from$17, _$18, _bind$183, _bind$182, _cont$59, _err_cont$59);
          continue _L;
        }
      }
      case 60: {
        const _State_60 = _state$2;
        const _err_cont$60 = _State_60._14;
        const _cont$60 = _State_60._13;
        const _bind$184 = _State_60._12;
        const _bind$185 = _State_60._11;
        const _$19 = _State_60._10;
        const v_from$18 = _State_60._9;
        const v_id$16 = _State_60._8;
        const v_canvas$19 = _State_60._7;
        const v_stage$60 = _State_60._6;
        const v_view$56 = _State_60._5;
        const v_page$57 = _State_60._4;
        const v_screenshot$57 = _State_60._3;
        const v_assert$56 = _State_60._2;
        const bindings$19 = _State_60._1;
        const _p$79 = "机械总成";
        const _bind$186 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$56, "getByText", [_p$79, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$206;
        if (_bind$186.$tag === 1) {
          const _ok = _bind$186;
          _tmp$206 = _ok._0;
        } else {
          return _bind$186;
        }
        const _bind$187 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$206, "click", []);
        let _tmp$207;
        if (_bind$187.$tag === 1) {
          const _ok = _bind$187;
          _tmp$207 = _ok._0;
        } else {
          return _bind$187;
        }
        const _bind$188 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$207, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$189 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__59(_cont_param$17, bindings$19, v_assert$56, v_screenshot$57, v_page$57, v_view$56, v_stage$60, v_canvas$19, v_id$16, v_from$18, _$19, _bind$185, _bind$184, _cont$60, _err_cont$60));
            let _tmp$208;
            if (_bind$189.$tag === 1) {
              const _ok = _bind$189;
              _tmp$208 = _ok._0;
            } else {
              const _err$2 = _bind$189;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$209 = _tmp$208;
            if (_tmp$209.$tag === 1) {
              const _Some = _tmp$209;
              const _payload = _Some._0;
              _cont$60(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$60(_err);
        }, _err_cont$60);
        let _tmp$208;
        if (_bind$188.$tag === 1) {
          const _ok = _bind$188;
          _tmp$208 = _ok._0;
        } else {
          return _bind$188;
        }
        const _tmp$209 = _tmp$208;
        if (_tmp$209.$tag === 1) {
          const _Some = _tmp$209;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__59(_payload, bindings$19, v_assert$56, v_screenshot$57, v_page$57, v_view$56, v_stage$60, v_canvas$19, v_id$16, v_from$18, _$19, _bind$185, _bind$184, _cont$60, _err_cont$60);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 61: {
        const _State_61 = _state$2;
        const _arg$23 = _State_61._15;
        const _err_cont$61 = _State_61._14;
        const _cont$61 = _State_61._13;
        const _bind$189 = _State_61._12;
        const _bind$190 = _State_61._11;
        const _$20 = _State_61._10;
        const v_from$19 = _State_61._9;
        const v_id$17 = _State_61._8;
        const v_canvas$20 = _State_61._7;
        const v_stage$61 = _State_61._6;
        const v_view$57 = _State_61._5;
        const v_page$58 = _State_61._4;
        const v_screenshot$58 = _State_61._3;
        const v_assert$57 = _State_61._2;
        const bindings$20 = _State_61._1;
        const _cont_param$17 = _State_61._0;
        const _p$80 = "1";
        const _bind$191 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$23, "equal", [_cont_param$17, _p$80]);
        if (_bind$191.$tag === 1) {
          const _ok = _bind$191;
          _ok._0;
        } else {
          return _bind$191;
        }
        const _tmp$210 = v_screenshot$58.val;
        const _p$81 = "machine-";
        const _bind$192 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$210, [v_page$58, _M0FP36vectie14moontown_2dweb6bridge3add(_p$81, v_id$17)]);
        let _tmp$211;
        if (_bind$192.$tag === 1) {
          const _ok = _bind$192;
          _tmp$211 = _ok._0;
        } else {
          return _bind$192;
        }
        const _bind$193 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$211, (_cont_param$18) => {
          let _err;
          _L$2: {
            const _bind$194 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__60(_cont_param$18, bindings$20, v_assert$57, v_screenshot$58, v_page$58, v_view$57, v_stage$61, v_canvas$20, v_id$17, v_from$19, _$20, _bind$190, _bind$189, _cont$61, _err_cont$61));
            let _tmp$212;
            if (_bind$194.$tag === 1) {
              const _ok = _bind$194;
              _tmp$212 = _ok._0;
            } else {
              const _err$2 = _bind$194;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$213 = _tmp$212;
            if (_tmp$213.$tag === 1) {
              const _Some = _tmp$213;
              const _payload = _Some._0;
              _cont$61(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$61(_err);
        }, _err_cont$61);
        let _tmp$212;
        if (_bind$193.$tag === 1) {
          const _ok = _bind$193;
          _tmp$212 = _ok._0;
        } else {
          return _bind$193;
        }
        const _tmp$213 = _tmp$212;
        if (_tmp$213.$tag === 1) {
          const _Some = _tmp$213;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__60(_payload, bindings$20, v_assert$57, v_screenshot$58, v_page$58, v_view$57, v_stage$61, v_canvas$20, v_id$17, v_from$19, _$20, _bind$190, _bind$189, _cont$61, _err_cont$61);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 62: {
        const _State_62 = _state$2;
        const _err_cont$62 = _State_62._14;
        const _cont$62 = _State_62._13;
        const _bind$194 = _State_62._12;
        const _bind$195 = _State_62._11;
        const _$21 = _State_62._10;
        const v_from$20 = _State_62._9;
        const v_id$18 = _State_62._8;
        const v_canvas$21 = _State_62._7;
        const v_stage$62 = _State_62._6;
        const v_view$58 = _State_62._5;
        const v_page$59 = _State_62._4;
        const v_screenshot$59 = _State_62._3;
        const v_assert$58 = _State_62._2;
        const bindings$21 = _State_62._1;
        const _arg$24 = v_assert$58.val;
        const _p$82 = "data-process-step";
        const _bind$196 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$62, "getAttribute", [_p$82]);
        let _tmp$214;
        if (_bind$196.$tag === 1) {
          const _ok = _bind$196;
          _tmp$214 = _ok._0;
        } else {
          return _bind$196;
        }
        const _bind$197 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$214, (_cont_param$18) => {
          let _err;
          _L$2: {
            const _bind$198 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__61(_cont_param$18, bindings$21, v_assert$58, v_screenshot$59, v_page$59, v_view$58, v_stage$62, v_canvas$21, v_id$18, v_from$20, _$21, _bind$195, _bind$194, _cont$62, _err_cont$62, _arg$24));
            let _tmp$215;
            if (_bind$198.$tag === 1) {
              const _ok = _bind$198;
              _tmp$215 = _ok._0;
            } else {
              const _err$2 = _bind$198;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$216 = _tmp$215;
            if (_tmp$216.$tag === 1) {
              const _Some = _tmp$216;
              const _payload = _Some._0;
              _cont$62(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$62(_err);
        }, _err_cont$62);
        let _tmp$215;
        if (_bind$197.$tag === 1) {
          const _ok = _bind$197;
          _tmp$215 = _ok._0;
        } else {
          return _bind$197;
        }
        const _tmp$216 = _tmp$215;
        if (_tmp$216.$tag === 1) {
          const _Some = _tmp$216;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__61(_payload, bindings$21, v_assert$58, v_screenshot$59, v_page$59, v_view$58, v_stage$62, v_canvas$21, v_id$18, v_from$20, _$21, _bind$195, _bind$194, _cont$62, _err_cont$62, _arg$24);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 63: {
        const _State_63 = _state$2;
        const _err_cont$63 = _State_63._15;
        const _cont$63 = _State_63._14;
        const _bind$198 = _State_63._13;
        const _bind$199 = _State_63._12;
        const _$22 = _State_63._11;
        const v_selector = _State_63._10;
        const v_from$21 = _State_63._9;
        const v_id$19 = _State_63._8;
        const v_canvas$22 = _State_63._7;
        const v_stage$63 = _State_63._6;
        const v_view$59 = _State_63._5;
        const v_page$60 = _State_63._4;
        const v_screenshot$60 = _State_63._3;
        const v_assert$59 = _State_63._2;
        const bindings$22 = _State_63._1;
        const _p$83 = "";
        const _bind$200 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_selector, "selectOption", [_p$83]);
        let _tmp$217;
        if (_bind$200.$tag === 1) {
          const _ok = _bind$200;
          _tmp$217 = _ok._0;
        } else {
          return _bind$200;
        }
        const _bind$201 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$217, (_cont_param$18) => {
          let _err;
          _L$2: {
            const _bind$202 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__62(_cont_param$18, bindings$22, v_assert$59, v_screenshot$60, v_page$60, v_view$59, v_stage$63, v_canvas$22, v_id$19, v_from$21, _$22, _bind$199, _bind$198, _cont$63, _err_cont$63));
            let _tmp$218;
            if (_bind$202.$tag === 1) {
              const _ok = _bind$202;
              _tmp$218 = _ok._0;
            } else {
              const _err$2 = _bind$202;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$219 = _tmp$218;
            if (_tmp$219.$tag === 1) {
              const _Some = _tmp$219;
              const _payload = _Some._0;
              _cont$63(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$63(_err);
        }, _err_cont$63);
        let _tmp$218;
        if (_bind$201.$tag === 1) {
          const _ok = _bind$201;
          _tmp$218 = _ok._0;
        } else {
          return _bind$201;
        }
        const _tmp$219 = _tmp$218;
        if (_tmp$219.$tag === 1) {
          const _Some = _tmp$219;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__62(_payload, bindings$22, v_assert$59, v_screenshot$60, v_page$60, v_view$59, v_stage$63, v_canvas$22, v_id$19, v_from$21, _$22, _bind$199, _bind$198, _cont$63, _err_cont$63);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 64: {
        const _$42$for_64 = _state$2;
        const _err_cont$64 = _$42$for_64._17;
        const _cont$64 = _$42$for_64._16;
        const _bind$202 = _$42$for_64._15;
        const _bind$203 = _$42$for_64._14;
        const _bind$204 = _$42$for_64._13;
        const _bind$205 = _$42$for_64._12;
        const _$23 = _$42$for_64._11;
        const v_selector$2 = _$42$for_64._10;
        const v_from$22 = _$42$for_64._9;
        const v_id$20 = _$42$for_64._8;
        const v_canvas$23 = _$42$for_64._7;
        const v_stage$64 = _$42$for_64._6;
        const v_view$60 = _$42$for_64._5;
        const v_page$61 = _$42$for_64._4;
        const v_screenshot$61 = _$42$for_64._3;
        const v_assert$60 = _$42$for_64._2;
        const bindings$23 = _$42$for_64._1;
        const _$24 = _$42$for_64._0;
        if (_$24 < _bind$203) {
          const item_6993 = _bind$202[_$24];
          const _bind$206 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_selector$2, "selectOption", [item_6993]);
          let _tmp$220;
          if (_bind$206.$tag === 1) {
            const _ok = _bind$206;
            _tmp$220 = _ok._0;
          } else {
            return _bind$206;
          }
          const _bind$207 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$220, (_cont_param$18) => {
            let _err;
            _L$2: {
              const _bind$208 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__69(_cont_param$18, bindings$23, v_assert$60, v_screenshot$61, v_page$61, v_view$60, v_stage$64, v_canvas$23, v_id$20, v_from$22, v_selector$2, item_6993, _$23, _bind$205, _bind$204, _$24, _bind$203, _bind$202, _cont$64, _err_cont$64));
              let _tmp$221;
              if (_bind$208.$tag === 1) {
                const _ok = _bind$208;
                _tmp$221 = _ok._0;
              } else {
                const _err$2 = _bind$208;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$222 = _tmp$221;
              if (_tmp$222.$tag === 1) {
                const _Some = _tmp$222;
                const _payload = _Some._0;
                _cont$64(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$64(_err);
          }, _err_cont$64);
          let _tmp$221;
          if (_bind$207.$tag === 1) {
            const _ok = _bind$207;
            _tmp$221 = _ok._0;
          } else {
            return _bind$207;
          }
          const _tmp$222 = _tmp$221;
          if (_tmp$222.$tag === 1) {
            const _Some = _tmp$222;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__69(_payload, bindings$23, v_assert$60, v_screenshot$61, v_page$61, v_view$60, v_stage$64, v_canvas$23, v_id$20, v_from$22, v_selector$2, item_6993, _$23, _bind$205, _bind$204, _$24, _bind$203, _bind$202, _cont$64, _err_cont$64);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__63(undefined, bindings$23, v_assert$60, v_screenshot$61, v_page$61, v_view$60, v_stage$64, v_canvas$23, v_id$20, v_from$22, v_selector$2, _$23, _bind$205, _bind$204, _cont$64, _err_cont$64);
          continue _L;
        }
      }
      case 65: {
        const _State_65 = _state$2;
        const _err_cont$65 = _State_65._18;
        const _cont$65 = _State_65._17;
        const _bind$206 = _State_65._16;
        const _bind$207 = _State_65._15;
        const _$25 = _State_65._14;
        const _bind$208 = _State_65._13;
        const _bind$209 = _State_65._12;
        const _$26 = _State_65._11;
        const v_selector$3 = _State_65._10;
        const v_from$23 = _State_65._9;
        const v_id$21 = _State_65._8;
        const v_canvas$24 = _State_65._7;
        const v_stage$65 = _State_65._6;
        const v_view$61 = _State_65._5;
        const v_page$62 = _State_65._4;
        const v_screenshot$62 = _State_65._3;
        const v_assert$61 = _State_65._2;
        const bindings$24 = _State_65._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__64(_$25 + 1 | 0, bindings$24, v_assert$61, v_screenshot$62, v_page$62, v_view$61, v_stage$65, v_canvas$24, v_id$21, v_from$23, v_selector$3, _$26, _bind$209, _bind$208, _bind$207, _bind$206, _cont$65, _err_cont$65);
        continue _L;
      }
      case 66: {
        const _State_66 = _state$2;
        const _err_cont$66 = _State_66._18;
        const _cont$66 = _State_66._17;
        const _bind$210 = _State_66._16;
        const _bind$211 = _State_66._15;
        const _$27 = _State_66._14;
        const _bind$212 = _State_66._13;
        const _bind$213 = _State_66._12;
        const _$28 = _State_66._11;
        const v_selector$4 = _State_66._10;
        const v_from$24 = _State_66._9;
        const v_id$22 = _State_66._8;
        const v_canvas$25 = _State_66._7;
        const v_stage$66 = _State_66._6;
        const v_view$62 = _State_66._5;
        const v_page$63 = _State_66._4;
        const v_screenshot$63 = _State_66._3;
        const v_assert$62 = _State_66._2;
        const bindings$25 = _State_66._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__65(undefined, bindings$25, v_assert$62, v_screenshot$63, v_page$63, v_view$62, v_stage$66, v_canvas$25, v_id$22, v_from$24, v_selector$4, _$28, _bind$213, _bind$212, _$27, _bind$211, _bind$210, _cont$66, _err_cont$66);
        continue _L;
      }
      case 67: {
        const _State_67 = _state$2;
        const _arg$25 = _State_67._20;
        const _err_cont$67 = _State_67._19;
        const _cont$67 = _State_67._18;
        const _bind$214 = _State_67._17;
        const _bind$215 = _State_67._16;
        const _$29 = _State_67._15;
        const _bind$216 = _State_67._14;
        const _bind$217 = _State_67._13;
        const _$30 = _State_67._12;
        const v_part = _State_67._11;
        const v_selector$5 = _State_67._10;
        const v_from$25 = _State_67._9;
        const v_id$23 = _State_67._8;
        const v_canvas$26 = _State_67._7;
        const v_stage$67 = _State_67._6;
        const v_view$63 = _State_67._5;
        const v_page$64 = _State_67._4;
        const v_screenshot$64 = _State_67._3;
        const v_assert$63 = _State_67._2;
        const bindings$26 = _State_67._1;
        const _cont_param$18 = _State_67._0;
        const _tmp$220 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$84 = "\\d+ 个建模部件";
        const _p$85 = "";
        const _bind$218 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$25, "match", [_cont_param$18, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$220, [_p$84, _p$85])]);
        if (_bind$218.$tag === 1) {
          const _ok = _bind$218;
          _ok._0;
        } else {
          return _bind$218;
        }
        const _p$86 = "source";
        const _p$87 = "controls";
        const _p$88 = "stages";
        const _p$89 = "spindles";
        const _p$90 = "scrub";
        const _bind$219 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$86, _p$87, _p$88, _p$89, _p$90]), "includes", [v_part]);
        let _tmp$221;
        if (_bind$219.$tag === 1) {
          const _ok = _bind$219;
          _tmp$221 = _ok._0;
        } else {
          return _bind$219;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$221)) {
          const _tmp$222 = v_screenshot$64.val;
          const _p$91 = "-";
          const _bind$220 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$222, [v_page$64, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_id$23, _p$91), v_part)]);
          let _tmp$223;
          if (_bind$220.$tag === 1) {
            const _ok = _bind$220;
            _tmp$223 = _ok._0;
          } else {
            return _bind$220;
          }
          const _bind$221 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$223, (_cont_param$19) => {
            let _err;
            _L$2: {
              const _bind$222 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__66(_cont_param$19, bindings$26, v_assert$63, v_screenshot$64, v_page$64, v_view$63, v_stage$67, v_canvas$26, v_id$23, v_from$25, v_selector$5, _$30, _bind$217, _bind$216, _$29, _bind$215, _bind$214, _cont$67, _err_cont$67));
              let _tmp$224;
              if (_bind$222.$tag === 1) {
                const _ok = _bind$222;
                _tmp$224 = _ok._0;
              } else {
                const _err$2 = _bind$222;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$225 = _tmp$224;
              if (_tmp$225.$tag === 1) {
                const _Some = _tmp$225;
                const _payload = _Some._0;
                _cont$67(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$67(_err);
          }, _err_cont$67);
          let _tmp$224;
          if (_bind$221.$tag === 1) {
            const _ok = _bind$221;
            _tmp$224 = _ok._0;
          } else {
            return _bind$221;
          }
          const _tmp$225 = _tmp$224;
          if (_tmp$225.$tag === 1) {
            const _Some = _tmp$225;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__66(_payload, bindings$26, v_assert$63, v_screenshot$64, v_page$64, v_view$63, v_stage$67, v_canvas$26, v_id$23, v_from$25, v_selector$5, _$30, _bind$217, _bind$216, _$29, _bind$215, _bind$214, _cont$67, _err_cont$67);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__65(undefined, bindings$26, v_assert$63, v_screenshot$64, v_page$64, v_view$63, v_stage$67, v_canvas$26, v_id$23, v_from$25, v_selector$5, _$30, _bind$217, _bind$216, _$29, _bind$215, _bind$214, _cont$67, _err_cont$67);
          continue _L;
        }
      }
      case 68: {
        const _State_68 = _state$2;
        const _arg$26 = _State_68._20;
        const _err_cont$68 = _State_68._19;
        const _cont$68 = _State_68._18;
        const _bind$220 = _State_68._17;
        const _bind$221 = _State_68._16;
        const _$31 = _State_68._15;
        const _bind$222 = _State_68._14;
        const _bind$223 = _State_68._13;
        const _$32 = _State_68._12;
        const v_part$2 = _State_68._11;
        const v_selector$6 = _State_68._10;
        const v_from$26 = _State_68._9;
        const v_id$24 = _State_68._8;
        const v_canvas$27 = _State_68._7;
        const v_stage$68 = _State_68._6;
        const v_view$64 = _State_68._5;
        const v_page$65 = _State_68._4;
        const v_screenshot$65 = _State_68._3;
        const v_assert$64 = _State_68._2;
        const bindings$27 = _State_68._1;
        const _cont_param$19 = _State_68._0;
        const _bind$224 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$26, "equal", [_cont_param$19, v_part$2]);
        if (_bind$224.$tag === 1) {
          const _ok = _bind$224;
          _ok._0;
        } else {
          return _bind$224;
        }
        const _arg$27 = v_assert$64.val;
        const _p$91 = "#fab-assembly-detail";
        const _bind$225 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$64, "locator", [_p$91]);
        let _tmp$222;
        if (_bind$225.$tag === 1) {
          const _ok = _bind$225;
          _tmp$222 = _ok._0;
        } else {
          return _bind$225;
        }
        const _bind$226 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$222, "textContent", []);
        let _tmp$223;
        if (_bind$226.$tag === 1) {
          const _ok = _bind$226;
          _tmp$223 = _ok._0;
        } else {
          return _bind$226;
        }
        const _bind$227 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$223, (_cont_param$20) => {
          let _err;
          _L$2: {
            const _bind$228 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__67(_cont_param$20, bindings$27, v_assert$64, v_screenshot$65, v_page$65, v_view$64, v_stage$68, v_canvas$27, v_id$24, v_from$26, v_selector$6, v_part$2, _$32, _bind$223, _bind$222, _$31, _bind$221, _bind$220, _cont$68, _err_cont$68, _arg$27));
            let _tmp$224;
            if (_bind$228.$tag === 1) {
              const _ok = _bind$228;
              _tmp$224 = _ok._0;
            } else {
              const _err$2 = _bind$228;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$225 = _tmp$224;
            if (_tmp$225.$tag === 1) {
              const _Some = _tmp$225;
              const _payload = _Some._0;
              _cont$68(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$68(_err);
        }, _err_cont$68);
        let _tmp$224;
        if (_bind$227.$tag === 1) {
          const _ok = _bind$227;
          _tmp$224 = _ok._0;
        } else {
          return _bind$227;
        }
        const _tmp$225 = _tmp$224;
        if (_tmp$225.$tag === 1) {
          const _Some = _tmp$225;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__67(_payload, bindings$27, v_assert$64, v_screenshot$65, v_page$65, v_view$64, v_stage$68, v_canvas$27, v_id$24, v_from$26, v_selector$6, v_part$2, _$32, _bind$223, _bind$222, _$31, _bind$221, _bind$220, _cont$68, _err_cont$68, _arg$27);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 69: {
        const _State_69 = _state$2;
        const _err_cont$69 = _State_69._19;
        const _cont$69 = _State_69._18;
        const _bind$228 = _State_69._17;
        const _bind$229 = _State_69._16;
        const _$33 = _State_69._15;
        const _bind$230 = _State_69._14;
        const _bind$231 = _State_69._13;
        const _$34 = _State_69._12;
        const v_part$3 = _State_69._11;
        const v_selector$7 = _State_69._10;
        const v_from$27 = _State_69._9;
        const v_id$25 = _State_69._8;
        const v_canvas$28 = _State_69._7;
        const v_stage$69 = _State_69._6;
        const v_view$65 = _State_69._5;
        const v_page$66 = _State_69._4;
        const v_screenshot$66 = _State_69._3;
        const v_assert$65 = _State_69._2;
        const bindings$28 = _State_69._1;
        const _arg$28 = v_assert$65.val;
        const _bind$232 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_selector$7, "inputValue", []);
        let _tmp$226;
        if (_bind$232.$tag === 1) {
          const _ok = _bind$232;
          _tmp$226 = _ok._0;
        } else {
          return _bind$232;
        }
        const _bind$233 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$226, (_cont_param$20) => {
          let _err;
          _L$2: {
            const _bind$234 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__68(_cont_param$20, bindings$28, v_assert$65, v_screenshot$66, v_page$66, v_view$65, v_stage$69, v_canvas$28, v_id$25, v_from$27, v_selector$7, v_part$3, _$34, _bind$231, _bind$230, _$33, _bind$229, _bind$228, _cont$69, _err_cont$69, _arg$28));
            let _tmp$227;
            if (_bind$234.$tag === 1) {
              const _ok = _bind$234;
              _tmp$227 = _ok._0;
            } else {
              const _err$2 = _bind$234;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$228 = _tmp$227;
            if (_tmp$228.$tag === 1) {
              const _Some = _tmp$228;
              const _payload = _Some._0;
              _cont$69(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$69(_err);
        }, _err_cont$69);
        let _tmp$227;
        if (_bind$233.$tag === 1) {
          const _ok = _bind$233;
          _tmp$227 = _ok._0;
        } else {
          return _bind$233;
        }
        const _tmp$228 = _tmp$227;
        if (_tmp$228.$tag === 1) {
          const _Some = _tmp$228;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__68(_payload, bindings$28, v_assert$65, v_screenshot$66, v_page$66, v_view$65, v_stage$69, v_canvas$28, v_id$25, v_from$27, v_selector$7, v_part$3, _$34, _bind$231, _bind$230, _$33, _bind$229, _bind$228, _cont$69, _err_cont$69, _arg$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 70: {
        const _State_70 = _state$2;
        const _err_cont$70 = _State_70._16;
        const _cont$70 = _State_70._15;
        const _bind$234 = _State_70._14;
        const _bind$235 = _State_70._13;
        const _$35 = _State_70._12;
        const v_part_ids = _State_70._11;
        const v_selector$8 = _State_70._10;
        const v_from$28 = _State_70._9;
        const v_id$26 = _State_70._8;
        const v_canvas$29 = _State_70._7;
        const v_stage$70 = _State_70._6;
        const v_view$66 = _State_70._5;
        const v_page$67 = _State_70._4;
        const v_screenshot$67 = _State_70._3;
        const v_assert$66 = _State_70._2;
        const bindings$29 = _State_70._1;
        const _cont_param$20 = _State_70._0;
        const _tmp$229 = v_assert$66.val;
        const _bind$236 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "parseInt", [_cont_param$20, 10]);
        let _tmp$230;
        if (_bind$236.$tag === 1) {
          const _ok = _bind$236;
          _tmp$230 = _ok._0;
        } else {
          return _bind$236;
        }
        const _tmp$231 = _tmp$230;
        let _tmp$232;
        const _p$92 = "LI-03";
        const _p$93 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id$26, _p$92);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$93)) {
          _tmp$232 = 1000;
        } else {
          _tmp$232 = 90;
        }
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$231, _tmp$232, ">=");
        const _p$95 = " missing hardware";
        const _bind$237 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$229, "ok", [_p$94, _M0FP36vectie14moontown_2dweb6bridge3add(v_id$26, _p$95)]);
        if (_bind$237.$tag === 1) {
          const _ok = _bind$237;
          _ok._0;
        } else {
          return _bind$237;
        }
        const _tmp$233 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p$96 = "assembly detail:";
        const _bind$238 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$233, "log", [v_id$26, _p$96, _cont_param$20]);
        if (_bind$238.$tag === 1) {
          const _ok = _bind$238;
          _ok._0;
        } else {
          return _bind$238;
        }
        const _bind$239 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_part_ids);
        const _bind$240 = _bind$239.len;
        const _bind$241 = _bind$239.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__64(0, bindings$29, v_assert$66, v_screenshot$67, v_page$67, v_view$66, v_stage$70, v_canvas$29, v_id$26, v_from$28, v_selector$8, _$35, _bind$235, _bind$234, _bind$240, _bind$241, _cont$70, _err_cont$70);
        continue _L;
      }
      case 71: {
        const _State_71 = _state$2;
        const _err_cont$71 = _State_71._15;
        const _cont$71 = _State_71._14;
        const _bind$242 = _State_71._13;
        const _bind$243 = _State_71._12;
        const _$36 = _State_71._11;
        const v_selector$9 = _State_71._10;
        const v_from$29 = _State_71._9;
        const v_id$27 = _State_71._8;
        const v_canvas$30 = _State_71._7;
        const v_stage$71 = _State_71._6;
        const v_view$67 = _State_71._5;
        const v_page$68 = _State_71._4;
        const v_screenshot$68 = _State_71._3;
        const v_assert$67 = _State_71._2;
        const bindings$30 = _State_71._1;
        const _cont_param$21 = _State_71._0;
        const _tmp$234 = v_assert$67.val;
        const _tmp$235 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$21, "length");
        let _tmp$236;
        const _p$97 = "LI-03";
        const _p$98 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id$27, _p$97);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$98)) {
          _tmp$236 = 10;
        } else {
          _tmp$236 = 4;
        }
        const _bind$244 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$234, "equal", [_tmp$235, _tmp$236]);
        if (_bind$244.$tag === 1) {
          const _ok = _bind$244;
          _ok._0;
        } else {
          return _bind$244;
        }
        const _tmp$237 = v_assert$67.val;
        const _bind$245 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [_cont_param$21]);
        let _tmp$238;
        if (_bind$245.$tag === 1) {
          const _ok = _bind$245;
          _tmp$238 = _ok._0;
        } else {
          return _bind$245;
        }
        const _bind$246 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$237, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$238, "size"), _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$21, "length")]);
        if (_bind$246.$tag === 1) {
          const _ok = _bind$246;
          _ok._0;
        } else {
          return _bind$246;
        }
        const _p$99 = "#fab-assembly-detail";
        const _bind$247 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$67, "locator", [_p$99]);
        let _tmp$239;
        if (_bind$247.$tag === 1) {
          const _ok = _bind$247;
          _tmp$239 = _ok._0;
        } else {
          return _bind$247;
        }
        const _bind$248 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$239, "textContent", []);
        let _tmp$240;
        if (_bind$248.$tag === 1) {
          const _ok = _bind$248;
          _tmp$240 = _ok._0;
        } else {
          return _bind$248;
        }
        const _bind$249 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$240, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$250 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__70(_cont_param$22, bindings$30, v_assert$67, v_screenshot$68, v_page$68, v_view$67, v_stage$71, v_canvas$30, v_id$27, v_from$29, v_selector$9, _cont_param$21, _$36, _bind$243, _bind$242, _cont$71, _err_cont$71));
            let _tmp$241;
            if (_bind$250.$tag === 1) {
              const _ok = _bind$250;
              _tmp$241 = _ok._0;
            } else {
              const _err$2 = _bind$250;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$242 = _tmp$241;
            if (_tmp$242.$tag === 1) {
              const _Some = _tmp$242;
              const _payload = _Some._0;
              _cont$71(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$71(_err);
        }, _err_cont$71);
        let _tmp$241;
        if (_bind$249.$tag === 1) {
          const _ok = _bind$249;
          _tmp$241 = _ok._0;
        } else {
          return _bind$249;
        }
        const _tmp$242 = _tmp$241;
        if (_tmp$242.$tag === 1) {
          const _Some = _tmp$242;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__70(_payload, bindings$30, v_assert$67, v_screenshot$68, v_page$68, v_view$67, v_stage$71, v_canvas$30, v_id$27, v_from$29, v_selector$9, _cont_param$21, _$36, _bind$243, _bind$242, _cont$71, _err_cont$71);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 72: {
        const _State_72 = _state$2;
        const _err_cont$72 = _State_72._14;
        const _cont$72 = _State_72._13;
        const _bind$250 = _State_72._12;
        const _bind$251 = _State_72._11;
        const _$37 = _State_72._10;
        const v_from$30 = _State_72._9;
        const v_id$28 = _State_72._8;
        const v_canvas$31 = _State_72._7;
        const v_stage$72 = _State_72._6;
        const v_view$68 = _State_72._5;
        const v_page$69 = _State_72._4;
        const v_screenshot$69 = _State_72._3;
        const v_assert$68 = _State_72._2;
        const bindings$31 = _State_72._1;
        const _p$100 = "#fab-assembly";
        const _bind$252 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$68, "locator", [_p$100]);
        let v_selector$10;
        if (_bind$252.$tag === 1) {
          const _ok = _bind$252;
          v_selector$10 = _ok._0;
        } else {
          return _bind$252;
        }
        const _p$101 = "option";
        const _bind$253 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_selector$10, "locator", [_p$101]);
        let _tmp$243;
        if (_bind$253.$tag === 1) {
          const _ok = _bind$253;
          _tmp$243 = _ok._0;
        } else {
          return _bind$253;
        }
        const _bind$254 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$243, "evaluateAll", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$31, "probes"), "probe2")]);
        let _tmp$244;
        if (_bind$254.$tag === 1) {
          const _ok = _bind$254;
          _tmp$244 = _ok._0;
        } else {
          return _bind$254;
        }
        const _bind$255 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$244, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$256 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__71(_cont_param$22, bindings$31, v_assert$68, v_screenshot$69, v_page$69, v_view$68, v_stage$72, v_canvas$31, v_id$28, v_from$30, v_selector$10, _$37, _bind$251, _bind$250, _cont$72, _err_cont$72));
            let _tmp$245;
            if (_bind$256.$tag === 1) {
              const _ok = _bind$256;
              _tmp$245 = _ok._0;
            } else {
              const _err$2 = _bind$256;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$246 = _tmp$245;
            if (_tmp$246.$tag === 1) {
              const _Some = _tmp$246;
              const _payload = _Some._0;
              _cont$72(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$72(_err);
        }, _err_cont$72);
        let _tmp$245;
        if (_bind$255.$tag === 1) {
          const _ok = _bind$255;
          _tmp$245 = _ok._0;
        } else {
          return _bind$255;
        }
        const _tmp$246 = _tmp$245;
        if (_tmp$246.$tag === 1) {
          const _Some = _tmp$246;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__71(_payload, bindings$31, v_assert$68, v_screenshot$69, v_page$69, v_view$68, v_stage$72, v_canvas$31, v_id$28, v_from$30, v_selector$10, _$37, _bind$251, _bind$250, _cont$72, _err_cont$72);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 73: {
        const _State_73 = _state$2;
        const _err_cont$73 = _State_73._14;
        const _cont$73 = _State_73._13;
        const _bind$256 = _State_73._12;
        const _bind$257 = _State_73._11;
        const _$38 = _State_73._10;
        const v_from$31 = _State_73._9;
        const v_id$29 = _State_73._8;
        const v_canvas$32 = _State_73._7;
        const v_stage$73 = _State_73._6;
        const v_view$69 = _State_73._5;
        const v_page$70 = _State_73._4;
        const v_screenshot$70 = _State_73._3;
        const v_assert$69 = _State_73._2;
        const bindings$32 = _State_73._1;
        const _p$102 = "机械总成";
        const _bind$258 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$69, "getByText", [_p$102, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$247;
        if (_bind$258.$tag === 1) {
          const _ok = _bind$258;
          _tmp$247 = _ok._0;
        } else {
          return _bind$258;
        }
        const _bind$259 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$247, "click", []);
        let _tmp$248;
        if (_bind$259.$tag === 1) {
          const _ok = _bind$259;
          _tmp$248 = _ok._0;
        } else {
          return _bind$259;
        }
        const _bind$260 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$248, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$261 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__72(_cont_param$22, bindings$32, v_assert$69, v_screenshot$70, v_page$70, v_view$69, v_stage$73, v_canvas$32, v_id$29, v_from$31, _$38, _bind$257, _bind$256, _cont$73, _err_cont$73));
            let _tmp$249;
            if (_bind$261.$tag === 1) {
              const _ok = _bind$261;
              _tmp$249 = _ok._0;
            } else {
              const _err$2 = _bind$261;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$250 = _tmp$249;
            if (_tmp$250.$tag === 1) {
              const _Some = _tmp$250;
              const _payload = _Some._0;
              _cont$73(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$73(_err);
        }, _err_cont$73);
        let _tmp$249;
        if (_bind$260.$tag === 1) {
          const _ok = _bind$260;
          _tmp$249 = _ok._0;
        } else {
          return _bind$260;
        }
        const _tmp$250 = _tmp$249;
        if (_tmp$250.$tag === 1) {
          const _Some = _tmp$250;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__72(_payload, bindings$32, v_assert$69, v_screenshot$70, v_page$70, v_view$69, v_stage$73, v_canvas$32, v_id$29, v_from$31, _$38, _bind$257, _bind$256, _cont$73, _err_cont$73);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 74: {
        const _State_74 = _state$2;
        const _err_cont$74 = _State_74._14;
        const _cont$74 = _State_74._13;
        const _bind$261 = _State_74._12;
        const _bind$262 = _State_74._11;
        const _$39 = _State_74._10;
        const v_from$32 = _State_74._9;
        const v_id$30 = _State_74._8;
        const v_canvas$33 = _State_74._7;
        const v_stage$74 = _State_74._6;
        const v_view$70 = _State_74._5;
        const v_page$71 = _State_74._4;
        const v_screenshot$71 = _State_74._3;
        const v_assert$70 = _State_74._2;
        const bindings$33 = _State_74._1;
        const _tmp$251 = v_screenshot$71.val;
        const _p$103 = "cutaway-";
        const _bind$263 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$251, [v_page$71, _M0FP36vectie14moontown_2dweb6bridge3add(_p$103, v_id$30)]);
        let _tmp$252;
        if (_bind$263.$tag === 1) {
          const _ok = _bind$263;
          _tmp$252 = _ok._0;
        } else {
          return _bind$263;
        }
        const _bind$264 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$252, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$265 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__73(_cont_param$22, bindings$33, v_assert$70, v_screenshot$71, v_page$71, v_view$70, v_stage$74, v_canvas$33, v_id$30, v_from$32, _$39, _bind$262, _bind$261, _cont$74, _err_cont$74));
            let _tmp$253;
            if (_bind$265.$tag === 1) {
              const _ok = _bind$265;
              _tmp$253 = _ok._0;
            } else {
              const _err$2 = _bind$265;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$254 = _tmp$253;
            if (_tmp$254.$tag === 1) {
              const _Some = _tmp$254;
              const _payload = _Some._0;
              _cont$74(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$74(_err);
        }, _err_cont$74);
        let _tmp$253;
        if (_bind$264.$tag === 1) {
          const _ok = _bind$264;
          _tmp$253 = _ok._0;
        } else {
          return _bind$264;
        }
        const _tmp$254 = _tmp$253;
        if (_tmp$254.$tag === 1) {
          const _Some = _tmp$254;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__73(_payload, bindings$33, v_assert$70, v_screenshot$71, v_page$71, v_view$70, v_stage$74, v_canvas$33, v_id$30, v_from$32, _$39, _bind$262, _bind$261, _cont$74, _err_cont$74);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 75: {
        const _State_75 = _state$2;
        const _arg$29 = _State_75._15;
        const _err_cont$75 = _State_75._14;
        const _cont$75 = _State_75._13;
        const _bind$265 = _State_75._12;
        const _bind$266 = _State_75._11;
        const _$40 = _State_75._10;
        const v_from$33 = _State_75._9;
        const v_id$31 = _State_75._8;
        const v_canvas$34 = _State_75._7;
        const v_stage$75 = _State_75._6;
        const v_view$71 = _State_75._5;
        const v_page$72 = _State_75._4;
        const v_screenshot$72 = _State_75._3;
        const v_assert$71 = _State_75._2;
        const bindings$34 = _State_75._1;
        const _cont_param$22 = _State_75._0;
        const _bind$267 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$29, "ok", [_cont_param$22]);
        if (_bind$267.$tag === 1) {
          const _ok = _bind$267;
          _ok._0;
        } else {
          return _bind$267;
        }
        const _p$104 = "#fab-stage[data-process-motion^=\"0.6\"], #fab-stage[data-process-motion^=\"0.7\"]";
        const _bind$268 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$71, "locator", [_p$104]);
        let _tmp$255;
        if (_bind$268.$tag === 1) {
          const _ok = _bind$268;
          _tmp$255 = _ok._0;
        } else {
          return _bind$268;
        }
        const _bind$269 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$255, "first", []);
        let _tmp$256;
        if (_bind$269.$tag === 1) {
          const _ok = _bind$269;
          _tmp$256 = _ok._0;
        } else {
          return _bind$269;
        }
        const _bind$270 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$256, "waitFor", []);
        let _tmp$257;
        if (_bind$270.$tag === 1) {
          const _ok = _bind$270;
          _tmp$257 = _ok._0;
        } else {
          return _bind$270;
        }
        const _bind$271 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$257, (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$272 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__74(_cont_param$23, bindings$34, v_assert$71, v_screenshot$72, v_page$72, v_view$71, v_stage$75, v_canvas$34, v_id$31, v_from$33, _$40, _bind$266, _bind$265, _cont$75, _err_cont$75));
            let _tmp$258;
            if (_bind$272.$tag === 1) {
              const _ok = _bind$272;
              _tmp$258 = _ok._0;
            } else {
              const _err$2 = _bind$272;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$259 = _tmp$258;
            if (_tmp$259.$tag === 1) {
              const _Some = _tmp$259;
              const _payload = _Some._0;
              _cont$75(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$75(_err);
        }, _err_cont$75);
        let _tmp$258;
        if (_bind$271.$tag === 1) {
          const _ok = _bind$271;
          _tmp$258 = _ok._0;
        } else {
          return _bind$271;
        }
        const _tmp$259 = _tmp$258;
        if (_tmp$259.$tag === 1) {
          const _Some = _tmp$259;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__74(_payload, bindings$34, v_assert$71, v_screenshot$72, v_page$72, v_view$71, v_stage$75, v_canvas$34, v_id$31, v_from$33, _$40, _bind$266, _bind$265, _cont$75, _err_cont$75);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 76: {
        const _State_76 = _state$2;
        const _err_cont$76 = _State_76._14;
        const _cont$76 = _State_76._13;
        const _bind$272 = _State_76._12;
        const _bind$273 = _State_76._11;
        const _$41 = _State_76._10;
        const v_from$34 = _State_76._9;
        const v_id$32 = _State_76._8;
        const v_canvas$35 = _State_76._7;
        const v_stage$76 = _State_76._6;
        const v_view$72 = _State_76._5;
        const v_page$73 = _State_76._4;
        const v_screenshot$73 = _State_76._3;
        const v_assert$72 = _State_76._2;
        const bindings$35 = _State_76._1;
        const _arg$30 = v_assert$72.val;
        const _p$105 = "#fab-step-detail";
        const _bind$274 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$72, "locator", [_p$105]);
        let _tmp$260;
        if (_bind$274.$tag === 1) {
          const _ok = _bind$274;
          _tmp$260 = _ok._0;
        } else {
          return _bind$274;
        }
        const _bind$275 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$260, "textContent", []);
        let _tmp$261;
        if (_bind$275.$tag === 1) {
          const _ok = _bind$275;
          _tmp$261 = _ok._0;
        } else {
          return _bind$275;
        }
        const _bind$276 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$261, (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$277 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__75(_cont_param$23, bindings$35, v_assert$72, v_screenshot$73, v_page$73, v_view$72, v_stage$76, v_canvas$35, v_id$32, v_from$34, _$41, _bind$273, _bind$272, _cont$76, _err_cont$76, _arg$30));
            let _tmp$262;
            if (_bind$277.$tag === 1) {
              const _ok = _bind$277;
              _tmp$262 = _ok._0;
            } else {
              const _err$2 = _bind$277;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$263 = _tmp$262;
            if (_tmp$263.$tag === 1) {
              const _Some = _tmp$263;
              const _payload = _Some._0;
              _cont$76(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$76(_err);
        }, _err_cont$76);
        let _tmp$262;
        if (_bind$276.$tag === 1) {
          const _ok = _bind$276;
          _tmp$262 = _ok._0;
        } else {
          return _bind$276;
        }
        const _tmp$263 = _tmp$262;
        if (_tmp$263.$tag === 1) {
          const _Some = _tmp$263;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__75(_payload, bindings$35, v_assert$72, v_screenshot$73, v_page$73, v_view$72, v_stage$76, v_canvas$35, v_id$32, v_from$34, _$41, _bind$273, _bind$272, _cont$76, _err_cont$76, _arg$30);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 77: {
        const _State_77 = _state$2;
        const _arg$31 = _State_77._16;
        const _err_cont$77 = _State_77._15;
        const _cont$77 = _State_77._14;
        const _bind$277 = _State_77._13;
        const _bind$278 = _State_77._12;
        const _$42 = _State_77._11;
        const v_first_chapter_camera = _State_77._10;
        const v_from$35 = _State_77._9;
        const v_id$33 = _State_77._8;
        const v_canvas$36 = _State_77._7;
        const v_stage$77 = _State_77._6;
        const v_view$73 = _State_77._5;
        const v_page$74 = _State_77._4;
        const v_screenshot$74 = _State_77._3;
        const v_assert$73 = _State_77._2;
        const bindings$36 = _State_77._1;
        const _cont_param$23 = _State_77._0;
        const _p$106 = "1";
        const _bind$279 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$31, "equal", [_cont_param$23, _p$106]);
        if (_bind$279.$tag === 1) {
          const _ok = _bind$279;
          _ok._0;
        } else {
          return _bind$279;
        }
        const _p$107 = "#fab-stage:not([data-camera=\"";
        const _tmp$264 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$107, v_first_chapter_camera);
        const _p$108 = "\"])";
        const _bind$280 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$73, "locator", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$264, _p$108)]);
        let _tmp$265;
        if (_bind$280.$tag === 1) {
          const _ok = _bind$280;
          _tmp$265 = _ok._0;
        } else {
          return _bind$280;
        }
        const _bind$281 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$265, "waitFor", []);
        let _tmp$266;
        if (_bind$281.$tag === 1) {
          const _ok = _bind$281;
          _tmp$266 = _ok._0;
        } else {
          return _bind$281;
        }
        const _bind$282 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$266, (_cont_param$24) => {
          let _err;
          _L$2: {
            const _bind$283 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__76(_cont_param$24, bindings$36, v_assert$73, v_screenshot$74, v_page$74, v_view$73, v_stage$77, v_canvas$36, v_id$33, v_from$35, _$42, _bind$278, _bind$277, _cont$77, _err_cont$77));
            let _tmp$267;
            if (_bind$283.$tag === 1) {
              const _ok = _bind$283;
              _tmp$267 = _ok._0;
            } else {
              const _err$2 = _bind$283;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$268 = _tmp$267;
            if (_tmp$268.$tag === 1) {
              const _Some = _tmp$268;
              const _payload = _Some._0;
              _cont$77(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$77(_err);
        }, _err_cont$77);
        let _tmp$267;
        if (_bind$282.$tag === 1) {
          const _ok = _bind$282;
          _tmp$267 = _ok._0;
        } else {
          return _bind$282;
        }
        const _tmp$268 = _tmp$267;
        if (_tmp$268.$tag === 1) {
          const _Some = _tmp$268;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__76(_payload, bindings$36, v_assert$73, v_screenshot$74, v_page$74, v_view$73, v_stage$77, v_canvas$36, v_id$33, v_from$35, _$42, _bind$278, _bind$277, _cont$77, _err_cont$77);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 78: {
        const _State_78 = _state$2;
        const _err_cont$78 = _State_78._15;
        const _cont$78 = _State_78._14;
        const _bind$283 = _State_78._13;
        const _bind$284 = _State_78._12;
        const _$43 = _State_78._11;
        const v_first_chapter_camera$2 = _State_78._10;
        const v_from$36 = _State_78._9;
        const v_id$34 = _State_78._8;
        const v_canvas$37 = _State_78._7;
        const v_stage$78 = _State_78._6;
        const v_view$74 = _State_78._5;
        const v_page$75 = _State_78._4;
        const v_screenshot$75 = _State_78._3;
        const v_assert$74 = _State_78._2;
        const bindings$37 = _State_78._1;
        const _arg$32 = v_assert$74.val;
        const _p$109 = "data-process-step";
        const _bind$285 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$78, "getAttribute", [_p$109]);
        let _tmp$269;
        if (_bind$285.$tag === 1) {
          const _ok = _bind$285;
          _tmp$269 = _ok._0;
        } else {
          return _bind$285;
        }
        const _bind$286 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$269, (_cont_param$24) => {
          let _err;
          _L$2: {
            const _bind$287 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__77(_cont_param$24, bindings$37, v_assert$74, v_screenshot$75, v_page$75, v_view$74, v_stage$78, v_canvas$37, v_id$34, v_from$36, v_first_chapter_camera$2, _$43, _bind$284, _bind$283, _cont$78, _err_cont$78, _arg$32));
            let _tmp$270;
            if (_bind$287.$tag === 1) {
              const _ok = _bind$287;
              _tmp$270 = _ok._0;
            } else {
              const _err$2 = _bind$287;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$271 = _tmp$270;
            if (_tmp$271.$tag === 1) {
              const _Some = _tmp$271;
              const _payload = _Some._0;
              _cont$78(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$78(_err);
        }, _err_cont$78);
        let _tmp$270;
        if (_bind$286.$tag === 1) {
          const _ok = _bind$286;
          _tmp$270 = _ok._0;
        } else {
          return _bind$286;
        }
        const _tmp$271 = _tmp$270;
        if (_tmp$271.$tag === 1) {
          const _Some = _tmp$271;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__77(_payload, bindings$37, v_assert$74, v_screenshot$75, v_page$75, v_view$74, v_stage$78, v_canvas$37, v_id$34, v_from$36, v_first_chapter_camera$2, _$43, _bind$284, _bind$283, _cont$78, _err_cont$78, _arg$32);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 79: {
        const _State_79 = _state$2;
        const _err_cont$79 = _State_79._15;
        const _cont$79 = _State_79._14;
        const _bind$287 = _State_79._13;
        const _bind$288 = _State_79._12;
        const _$44 = _State_79._11;
        const v_from$37 = _State_79._10;
        const v_step = _State_79._9;
        const v_id$35 = _State_79._8;
        const v_canvas$38 = _State_79._7;
        const v_stage$79 = _State_79._6;
        const v_view$75 = _State_79._5;
        const v_page$76 = _State_79._4;
        const v_screenshot$76 = _State_79._3;
        const v_assert$75 = _State_79._2;
        const bindings$38 = _State_79._1;
        const _cont_param$24 = _State_79._0;
        const _p$110 = "button";
        const _bind$289 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$75, "getByRole", [_p$110, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_step }, { _0: "exact", _1: true }], 2))]);
        let _tmp$272;
        if (_bind$289.$tag === 1) {
          const _ok = _bind$289;
          _tmp$272 = _ok._0;
        } else {
          return _bind$289;
        }
        const _bind$290 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$272, "click", []);
        let _tmp$273;
        if (_bind$290.$tag === 1) {
          const _ok = _bind$290;
          _tmp$273 = _ok._0;
        } else {
          return _bind$290;
        }
        const _bind$291 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$273, (_cont_param$25) => {
          let _err;
          _L$2: {
            const _bind$292 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__78(_cont_param$25, bindings$38, v_assert$75, v_screenshot$76, v_page$76, v_view$75, v_stage$79, v_canvas$38, v_id$35, v_from$37, _cont_param$24, _$44, _bind$288, _bind$287, _cont$79, _err_cont$79));
            let _tmp$274;
            if (_bind$292.$tag === 1) {
              const _ok = _bind$292;
              _tmp$274 = _ok._0;
            } else {
              const _err$2 = _bind$292;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$275 = _tmp$274;
            if (_tmp$275.$tag === 1) {
              const _Some = _tmp$275;
              const _payload = _Some._0;
              _cont$79(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$79(_err);
        }, _err_cont$79);
        let _tmp$274;
        if (_bind$291.$tag === 1) {
          const _ok = _bind$291;
          _tmp$274 = _ok._0;
        } else {
          return _bind$291;
        }
        const _tmp$275 = _tmp$274;
        if (_tmp$275.$tag === 1) {
          const _Some = _tmp$275;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__78(_payload, bindings$38, v_assert$75, v_screenshot$76, v_page$76, v_view$75, v_stage$79, v_canvas$38, v_id$35, v_from$37, _cont_param$24, _$44, _bind$288, _bind$287, _cont$79, _err_cont$79);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 80: {
        const _State_80 = _state$2;
        const _err_cont$80 = _State_80._15;
        const _cont$80 = _State_80._14;
        const _bind$292 = _State_80._13;
        const _bind$293 = _State_80._12;
        const _$45 = _State_80._11;
        const v_from$38 = _State_80._10;
        const v_step$2 = _State_80._9;
        const v_id$36 = _State_80._8;
        const v_canvas$39 = _State_80._7;
        const v_stage$80 = _State_80._6;
        const v_view$76 = _State_80._5;
        const v_page$77 = _State_80._4;
        const v_screenshot$77 = _State_80._3;
        const v_assert$76 = _State_80._2;
        const bindings$39 = _State_80._1;
        const _p$111 = "data-camera";
        const _bind$294 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$80, "getAttribute", [_p$111]);
        let _tmp$276;
        if (_bind$294.$tag === 1) {
          const _ok = _bind$294;
          _tmp$276 = _ok._0;
        } else {
          return _bind$294;
        }
        const _bind$295 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$276, (_cont_param$25) => {
          let _err;
          _L$2: {
            const _bind$296 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__79(_cont_param$25, bindings$39, v_assert$76, v_screenshot$77, v_page$77, v_view$76, v_stage$80, v_canvas$39, v_id$36, v_step$2, v_from$38, _$45, _bind$293, _bind$292, _cont$80, _err_cont$80));
            let _tmp$277;
            if (_bind$296.$tag === 1) {
              const _ok = _bind$296;
              _tmp$277 = _ok._0;
            } else {
              const _err$2 = _bind$296;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$278 = _tmp$277;
            if (_tmp$278.$tag === 1) {
              const _Some = _tmp$278;
              const _payload = _Some._0;
              _cont$80(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$80(_err);
        }, _err_cont$80);
        let _tmp$277;
        if (_bind$295.$tag === 1) {
          const _ok = _bind$295;
          _tmp$277 = _ok._0;
        } else {
          return _bind$295;
        }
        const _tmp$278 = _tmp$277;
        if (_tmp$278.$tag === 1) {
          const _Some = _tmp$278;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__79(_payload, bindings$39, v_assert$76, v_screenshot$77, v_page$77, v_view$76, v_stage$80, v_canvas$39, v_id$36, v_step$2, v_from$38, _$45, _bind$293, _bind$292, _cont$80, _err_cont$80);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 81: {
        const _State_81 = _state$2;
        const _err_cont$81 = _State_81._15;
        const _cont$81 = _State_81._14;
        const _bind$296 = _State_81._13;
        const _bind$297 = _State_81._12;
        const _$46 = _State_81._11;
        const v_from$39 = _State_81._10;
        const v_step$3 = _State_81._9;
        const v_id$37 = _State_81._8;
        const v_canvas$40 = _State_81._7;
        const v_stage$81 = _State_81._6;
        const v_view$77 = _State_81._5;
        const v_page$78 = _State_81._4;
        const v_screenshot$78 = _State_81._3;
        const v_assert$77 = _State_81._2;
        const bindings$40 = _State_81._1;
        const _p$112 = "设备与原理";
        const _bind$298 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$77, "getByText", [_p$112, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$279;
        if (_bind$298.$tag === 1) {
          const _ok = _bind$298;
          _tmp$279 = _ok._0;
        } else {
          return _bind$298;
        }
        const _bind$299 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$279, "click", []);
        let _tmp$280;
        if (_bind$299.$tag === 1) {
          const _ok = _bind$299;
          _tmp$280 = _ok._0;
        } else {
          return _bind$299;
        }
        const _bind$300 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$280, (_cont_param$25) => {
          let _err;
          _L$2: {
            const _bind$301 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__80(_cont_param$25, bindings$40, v_assert$77, v_screenshot$78, v_page$78, v_view$77, v_stage$81, v_canvas$40, v_id$37, v_step$3, v_from$39, _$46, _bind$297, _bind$296, _cont$81, _err_cont$81));
            let _tmp$281;
            if (_bind$301.$tag === 1) {
              const _ok = _bind$301;
              _tmp$281 = _ok._0;
            } else {
              const _err$2 = _bind$301;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$282 = _tmp$281;
            if (_tmp$282.$tag === 1) {
              const _Some = _tmp$282;
              const _payload = _Some._0;
              _cont$81(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$81(_err);
        }, _err_cont$81);
        let _tmp$281;
        if (_bind$300.$tag === 1) {
          const _ok = _bind$300;
          _tmp$281 = _ok._0;
        } else {
          return _bind$300;
        }
        const _tmp$282 = _tmp$281;
        if (_tmp$282.$tag === 1) {
          const _Some = _tmp$282;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__80(_payload, bindings$40, v_assert$77, v_screenshot$78, v_page$78, v_view$77, v_stage$81, v_canvas$40, v_id$37, v_step$3, v_from$39, _$46, _bind$297, _bind$296, _cont$81, _err_cont$81);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 82: {
        const _$42$for_82 = _state$2;
        const _err_cont$82 = _$42$for_82._17;
        const _cont$82 = _$42$for_82._16;
        const _bind$301 = _$42$for_82._15;
        const _bind$302 = _$42$for_82._14;
        const _bind$303 = _$42$for_82._13;
        const _bind$304 = _$42$for_82._12;
        const _$47 = _$42$for_82._11;
        const v_from$40 = _$42$for_82._10;
        const v_step$4 = _$42$for_82._9;
        const v_id$38 = _$42$for_82._8;
        const v_canvas$41 = _$42$for_82._7;
        const v_stage$82 = _$42$for_82._6;
        const v_view$78 = _$42$for_82._5;
        const v_page$79 = _$42$for_82._4;
        const v_screenshot$79 = _$42$for_82._3;
        const v_assert$78 = _$42$for_82._2;
        const bindings$41 = _$42$for_82._1;
        const _$48 = _$42$for_82._0;
        if (_$48 < _bind$302) {
          const item_5673 = _bind$301[_$48];
          const _arg$33 = v_assert$78.val;
          const _bind$305 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$78, "locator", [item_5673]);
          let _tmp$283;
          if (_bind$305.$tag === 1) {
            const _ok = _bind$305;
            _tmp$283 = _ok._0;
          } else {
            return _bind$305;
          }
          const _tmp$284 = _tmp$283;
          const _p$113 = "href";
          const _bind$306 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$284, "getAttribute", [_p$113]);
          let _tmp$285;
          if (_bind$306.$tag === 1) {
            const _ok = _bind$306;
            _tmp$285 = _ok._0;
          } else {
            return _bind$306;
          }
          const _bind$307 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$285, (_cont_param$25) => {
            let _err;
            _L$2: {
              const _bind$308 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__84(_cont_param$25, bindings$41, v_assert$78, v_screenshot$79, v_page$79, v_view$78, v_stage$82, v_canvas$41, v_id$38, v_step$4, v_from$40, item_5673, _$47, _bind$304, _bind$303, _$48, _bind$302, _bind$301, _cont$82, _err_cont$82, _arg$33));
              let _tmp$286;
              if (_bind$308.$tag === 1) {
                const _ok = _bind$308;
                _tmp$286 = _ok._0;
              } else {
                const _err$2 = _bind$308;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$287 = _tmp$286;
              if (_tmp$287.$tag === 1) {
                const _Some = _tmp$287;
                const _payload = _Some._0;
                _cont$82(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$82(_err);
          }, _err_cont$82);
          let _tmp$286;
          if (_bind$307.$tag === 1) {
            const _ok = _bind$307;
            _tmp$286 = _ok._0;
          } else {
            return _bind$307;
          }
          const _tmp$287 = _tmp$286;
          if (_tmp$287.$tag === 1) {
            const _Some = _tmp$287;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__84(_payload, bindings$41, v_assert$78, v_screenshot$79, v_page$79, v_view$78, v_stage$82, v_canvas$41, v_id$38, v_step$4, v_from$40, item_5673, _$47, _bind$304, _bind$303, _$48, _bind$302, _bind$301, _cont$82, _err_cont$82, _arg$33);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__81(undefined, bindings$41, v_assert$78, v_screenshot$79, v_page$79, v_view$78, v_stage$82, v_canvas$41, v_id$38, v_step$4, v_from$40, _$47, _bind$304, _bind$303, _cont$82, _err_cont$82);
          continue _L;
        }
      }
      case 83: {
        const _State_83 = _state$2;
        const _arg$33 = _State_83._19;
        const _err_cont$83 = _State_83._18;
        const _cont$83 = _State_83._17;
        const _bind$305 = _State_83._16;
        const _bind$306 = _State_83._15;
        const _$49 = _State_83._14;
        const _bind$307 = _State_83._13;
        const _bind$308 = _State_83._12;
        const _$50 = _State_83._11;
        const v_from$41 = _State_83._10;
        const v_step$5 = _State_83._9;
        const v_id$39 = _State_83._8;
        const v_canvas$42 = _State_83._7;
        const v_stage$83 = _State_83._6;
        const v_view$79 = _State_83._5;
        const v_page$80 = _State_83._4;
        const v_screenshot$80 = _State_83._3;
        const v_assert$79 = _State_83._2;
        const bindings$42 = _State_83._1;
        const _cont_param$25 = _State_83._0;
        const _bind$309 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$33, "ok", [_cont_param$25]);
        if (_bind$309.$tag === 1) {
          const _ok = _bind$309;
          _ok._0;
        } else {
          return _bind$309;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__82(_$49 + 1 | 0, bindings$42, v_assert$79, v_screenshot$80, v_page$80, v_view$79, v_stage$83, v_canvas$42, v_id$39, v_step$5, v_from$41, _$50, _bind$308, _bind$307, _bind$306, _bind$305, _cont$83, _err_cont$83);
        continue _L;
      }
      case 84: {
        const _State_84 = _state$2;
        const _arg$34 = _State_84._20;
        const _err_cont$84 = _State_84._19;
        const _cont$84 = _State_84._18;
        const _bind$310 = _State_84._17;
        const _bind$311 = _State_84._16;
        const _$51 = _State_84._15;
        const _bind$312 = _State_84._14;
        const _bind$313 = _State_84._13;
        const _$52 = _State_84._12;
        const v_source = _State_84._11;
        const v_from$42 = _State_84._10;
        const v_step$6 = _State_84._9;
        const v_id$40 = _State_84._8;
        const v_canvas$43 = _State_84._7;
        const v_stage$84 = _State_84._6;
        const v_view$80 = _State_84._5;
        const v_page$81 = _State_84._4;
        const v_screenshot$81 = _State_84._3;
        const v_assert$80 = _State_84._2;
        const bindings$43 = _State_84._1;
        const _cont_param$26 = _State_84._0;
        const _tmp$283 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$113 = "^https:\\/\\/";
        const _p$114 = "";
        const _bind$314 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$34, "match", [_cont_param$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$283, [_p$113, _p$114])]);
        if (_bind$314.$tag === 1) {
          const _ok = _bind$314;
          _ok._0;
        } else {
          return _bind$314;
        }
        const _arg$35 = v_assert$80.val;
        const _bind$315 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$80, "locator", [v_source]);
        let _tmp$284;
        if (_bind$315.$tag === 1) {
          const _ok = _bind$315;
          _tmp$284 = _ok._0;
        } else {
          return _bind$315;
        }
        const _bind$316 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$284, "isVisible", []);
        let _tmp$285;
        if (_bind$316.$tag === 1) {
          const _ok = _bind$316;
          _tmp$285 = _ok._0;
        } else {
          return _bind$316;
        }
        const _bind$317 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$285, (_cont_param$27) => {
          let _err;
          _L$2: {
            const _bind$318 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__83(_cont_param$27, bindings$43, v_assert$80, v_screenshot$81, v_page$81, v_view$80, v_stage$84, v_canvas$43, v_id$40, v_step$6, v_from$42, _$52, _bind$313, _bind$312, _$51, _bind$311, _bind$310, _cont$84, _err_cont$84, _arg$35));
            let _tmp$286;
            if (_bind$318.$tag === 1) {
              const _ok = _bind$318;
              _tmp$286 = _ok._0;
            } else {
              const _err$2 = _bind$318;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$287 = _tmp$286;
            if (_tmp$287.$tag === 1) {
              const _Some = _tmp$287;
              const _payload = _Some._0;
              _cont$84(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$84(_err);
        }, _err_cont$84);
        let _tmp$286;
        if (_bind$317.$tag === 1) {
          const _ok = _bind$317;
          _tmp$286 = _ok._0;
        } else {
          return _bind$317;
        }
        const _tmp$287 = _tmp$286;
        if (_tmp$287.$tag === 1) {
          const _Some = _tmp$287;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__83(_payload, bindings$43, v_assert$80, v_screenshot$81, v_page$81, v_view$80, v_stage$84, v_canvas$43, v_id$40, v_step$6, v_from$42, _$52, _bind$313, _bind$312, _$51, _bind$311, _bind$310, _cont$84, _err_cont$84, _arg$35);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 85: {
        const _State_85 = _state$2;
        const _err_cont$85 = _State_85._15;
        const _cont$85 = _State_85._14;
        const _bind$318 = _State_85._13;
        const _bind$319 = _State_85._12;
        const _$53 = _State_85._11;
        const v_from$43 = _State_85._10;
        const v_step$7 = _State_85._9;
        const v_id$41 = _State_85._8;
        const v_canvas$44 = _State_85._7;
        const v_stage$85 = _State_85._6;
        const v_view$81 = _State_85._5;
        const v_page$82 = _State_85._4;
        const v_screenshot$82 = _State_85._3;
        const v_assert$81 = _State_85._2;
        const bindings$44 = _State_85._1;
        const _p$115 = "#fab-tool-reference";
        const _p$116 = "#fab-process-reference";
        const _bind$320 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$115, _p$116]));
        const _bind$321 = _bind$320.len;
        const _bind$322 = _bind$320.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__82(0, bindings$44, v_assert$81, v_screenshot$82, v_page$82, v_view$81, v_stage$85, v_canvas$44, v_id$41, v_step$7, v_from$43, _$53, _bind$319, _bind$318, _bind$321, _bind$322, _cont$85, _err_cont$85);
        continue _L;
      }
      case 86: {
        const _State_86 = _state$2;
        const _arg$36 = _State_86._16;
        const _err_cont$86 = _State_86._15;
        const _cont$86 = _State_86._14;
        const _bind$323 = _State_86._13;
        const _bind$324 = _State_86._12;
        const _$54 = _State_86._11;
        const v_from$44 = _State_86._10;
        const v_step$8 = _State_86._9;
        const v_id$42 = _State_86._8;
        const v_canvas$45 = _State_86._7;
        const v_stage$86 = _State_86._6;
        const v_view$82 = _State_86._5;
        const v_page$83 = _State_86._4;
        const v_screenshot$83 = _State_86._3;
        const v_assert$82 = _State_86._2;
        const bindings$45 = _State_86._1;
        const _cont_param$27 = _State_86._0;
        const _bind$325 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$36, "equal", [_cont_param$27, false]);
        if (_bind$325.$tag === 1) {
          const _ok = _bind$325;
          _ok._0;
        } else {
          return _bind$325;
        }
        const _p$117 = "设备与原理";
        const _bind$326 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$82, "getByText", [_p$117, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$288;
        if (_bind$326.$tag === 1) {
          const _ok = _bind$326;
          _tmp$288 = _ok._0;
        } else {
          return _bind$326;
        }
        const _bind$327 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$288, "click", []);
        let _tmp$289;
        if (_bind$327.$tag === 1) {
          const _ok = _bind$327;
          _tmp$289 = _ok._0;
        } else {
          return _bind$327;
        }
        const _bind$328 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$289, (_cont_param$28) => {
          let _err;
          _L$2: {
            const _bind$329 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__85(_cont_param$28, bindings$45, v_assert$82, v_screenshot$83, v_page$83, v_view$82, v_stage$86, v_canvas$45, v_id$42, v_step$8, v_from$44, _$54, _bind$324, _bind$323, _cont$86, _err_cont$86));
            let _tmp$290;
            if (_bind$329.$tag === 1) {
              const _ok = _bind$329;
              _tmp$290 = _ok._0;
            } else {
              const _err$2 = _bind$329;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$291 = _tmp$290;
            if (_tmp$291.$tag === 1) {
              const _Some = _tmp$291;
              const _payload = _Some._0;
              _cont$86(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$86(_err);
        }, _err_cont$86);
        let _tmp$290;
        if (_bind$328.$tag === 1) {
          const _ok = _bind$328;
          _tmp$290 = _ok._0;
        } else {
          return _bind$328;
        }
        const _tmp$291 = _tmp$290;
        if (_tmp$291.$tag === 1) {
          const _Some = _tmp$291;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__85(_payload, bindings$45, v_assert$82, v_screenshot$83, v_page$83, v_view$82, v_stage$86, v_canvas$45, v_id$42, v_step$8, v_from$44, _$54, _bind$324, _bind$323, _cont$86, _err_cont$86);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 87: {
        const _State_87 = _state$2;
        const _err_cont$87 = _State_87._15;
        const _cont$87 = _State_87._14;
        const _bind$329 = _State_87._13;
        const _bind$330 = _State_87._12;
        const _$55 = _State_87._11;
        const v_from$45 = _State_87._10;
        const v_step$9 = _State_87._9;
        const v_id$43 = _State_87._8;
        const v_canvas$46 = _State_87._7;
        const v_stage$87 = _State_87._6;
        const v_view$83 = _State_87._5;
        const v_page$84 = _State_87._4;
        const v_screenshot$84 = _State_87._3;
        const v_assert$83 = _State_87._2;
        const bindings$46 = _State_87._1;
        const _arg$37 = v_assert$83.val;
        const _p$118 = "#fab-route-nav";
        const _bind$331 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$83, "locator", [_p$118]);
        let _tmp$292;
        if (_bind$331.$tag === 1) {
          const _ok = _bind$331;
          _tmp$292 = _ok._0;
        } else {
          return _bind$331;
        }
        const _bind$332 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$292, "isVisible", []);
        let _tmp$293;
        if (_bind$332.$tag === 1) {
          const _ok = _bind$332;
          _tmp$293 = _ok._0;
        } else {
          return _bind$332;
        }
        const _bind$333 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$293, (_cont_param$28) => {
          let _err;
          _L$2: {
            const _bind$334 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__86(_cont_param$28, bindings$46, v_assert$83, v_screenshot$84, v_page$84, v_view$83, v_stage$87, v_canvas$46, v_id$43, v_step$9, v_from$45, _$55, _bind$330, _bind$329, _cont$87, _err_cont$87, _arg$37));
            let _tmp$294;
            if (_bind$334.$tag === 1) {
              const _ok = _bind$334;
              _tmp$294 = _ok._0;
            } else {
              const _err$2 = _bind$334;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$295 = _tmp$294;
            if (_tmp$295.$tag === 1) {
              const _Some = _tmp$295;
              const _payload = _Some._0;
              _cont$87(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$87(_err);
        }, _err_cont$87);
        let _tmp$294;
        if (_bind$333.$tag === 1) {
          const _ok = _bind$333;
          _tmp$294 = _ok._0;
        } else {
          return _bind$333;
        }
        const _tmp$295 = _tmp$294;
        if (_tmp$295.$tag === 1) {
          const _Some = _tmp$295;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__86(_payload, bindings$46, v_assert$83, v_screenshot$84, v_page$84, v_view$83, v_stage$87, v_canvas$46, v_id$43, v_step$9, v_from$45, _$55, _bind$330, _bind$329, _cont$87, _err_cont$87, _arg$37);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 88: {
        const _State_88 = _state$2;
        const _err_cont$88 = _State_88._15;
        const _cont$88 = _State_88._14;
        const _bind$334 = _State_88._13;
        const _bind$335 = _State_88._12;
        const _$56 = _State_88._11;
        const v_from$46 = _State_88._10;
        const v_step$10 = _State_88._9;
        const v_id$44 = _State_88._8;
        const v_canvas$47 = _State_88._7;
        const v_stage$88 = _State_88._6;
        const v_view$84 = _State_88._5;
        const v_page$85 = _State_88._4;
        const v_screenshot$85 = _State_88._3;
        const v_assert$84 = _State_88._2;
        const bindings$47 = _State_88._1;
        const _p$119 = "#fab-stage[data-machine=\"";
        const _tmp$296 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$119, v_id$44);
        const _p$120 = "\"][data-cover-lift=\"1.000\"]";
        const _bind$336 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$84, "locator", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$296, _p$120)]);
        let _tmp$297;
        if (_bind$336.$tag === 1) {
          const _ok = _bind$336;
          _tmp$297 = _ok._0;
        } else {
          return _bind$336;
        }
        const _bind$337 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$297, "waitFor", []);
        let _tmp$298;
        if (_bind$337.$tag === 1) {
          const _ok = _bind$337;
          _tmp$298 = _ok._0;
        } else {
          return _bind$337;
        }
        const _bind$338 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$298, (_cont_param$28) => {
          let _err;
          _L$2: {
            const _bind$339 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__87(_cont_param$28, bindings$47, v_assert$84, v_screenshot$85, v_page$85, v_view$84, v_stage$88, v_canvas$47, v_id$44, v_step$10, v_from$46, _$56, _bind$335, _bind$334, _cont$88, _err_cont$88));
            let _tmp$299;
            if (_bind$339.$tag === 1) {
              const _ok = _bind$339;
              _tmp$299 = _ok._0;
            } else {
              const _err$2 = _bind$339;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$300 = _tmp$299;
            if (_tmp$300.$tag === 1) {
              const _Some = _tmp$300;
              const _payload = _Some._0;
              _cont$88(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$88(_err);
        }, _err_cont$88);
        let _tmp$299;
        if (_bind$338.$tag === 1) {
          const _ok = _bind$338;
          _tmp$299 = _ok._0;
        } else {
          return _bind$338;
        }
        const _tmp$300 = _tmp$299;
        if (_tmp$300.$tag === 1) {
          const _Some = _tmp$300;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__87(_payload, bindings$47, v_assert$84, v_screenshot$85, v_page$85, v_view$84, v_stage$88, v_canvas$47, v_id$44, v_step$10, v_from$46, _$56, _bind$335, _bind$334, _cont$88, _err_cont$88);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 89: {
        const _State_89 = _state$2;
        const _err_cont$89 = _State_89._14;
        const _cont$89 = _State_89._13;
        const _bind$339 = _State_89._12;
        const _bind$340 = _State_89._11;
        const _$57 = _State_89._10;
        const v_step$11 = _State_89._9;
        const v_id$45 = _State_89._8;
        const v_canvas$48 = _State_89._7;
        const v_stage$89 = _State_89._6;
        const v_view$85 = _State_89._5;
        const v_page$86 = _State_89._4;
        const v_screenshot$86 = _State_89._3;
        const v_assert$85 = _State_89._2;
        const bindings$48 = _State_89._1;
        const _cont_param$28 = _State_89._0;
        const _p$121 = "button";
        const _p$122 = "打开设备";
        const _bind$341 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$85, "getByRole", [_p$121, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$122 }], 1))]);
        let _tmp$301;
        if (_bind$341.$tag === 1) {
          const _ok = _bind$341;
          _tmp$301 = _ok._0;
        } else {
          return _bind$341;
        }
        const _bind$342 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$301, "click", []);
        let _tmp$302;
        if (_bind$342.$tag === 1) {
          const _ok = _bind$342;
          _tmp$302 = _ok._0;
        } else {
          return _bind$342;
        }
        const _bind$343 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$302, (_cont_param$29) => {
          let _err;
          _L$2: {
            const _bind$344 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__88(_cont_param$29, bindings$48, v_assert$85, v_screenshot$86, v_page$86, v_view$85, v_stage$89, v_canvas$48, v_id$45, v_step$11, _cont_param$28, _$57, _bind$340, _bind$339, _cont$89, _err_cont$89));
            let _tmp$303;
            if (_bind$344.$tag === 1) {
              const _ok = _bind$344;
              _tmp$303 = _ok._0;
            } else {
              const _err$2 = _bind$344;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$304 = _tmp$303;
            if (_tmp$304.$tag === 1) {
              const _Some = _tmp$304;
              const _payload = _Some._0;
              _cont$89(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$89(_err);
        }, _err_cont$89);
        let _tmp$303;
        if (_bind$343.$tag === 1) {
          const _ok = _bind$343;
          _tmp$303 = _ok._0;
        } else {
          return _bind$343;
        }
        const _tmp$304 = _tmp$303;
        if (_tmp$304.$tag === 1) {
          const _Some = _tmp$304;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__88(_payload, bindings$48, v_assert$85, v_screenshot$86, v_page$86, v_view$85, v_stage$89, v_canvas$48, v_id$45, v_step$11, _cont_param$28, _$57, _bind$340, _bind$339, _cont$89, _err_cont$89);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 90: {
        const _State_90 = _state$2;
        const _err_cont$90 = _State_90._14;
        const _cont$90 = _State_90._13;
        const _bind$344 = _State_90._12;
        const _bind$345 = _State_90._11;
        const _$58 = _State_90._10;
        const v_step$12 = _State_90._9;
        const v_id$46 = _State_90._8;
        const v_canvas$49 = _State_90._7;
        const v_stage$90 = _State_90._6;
        const v_view$86 = _State_90._5;
        const v_page$87 = _State_90._4;
        const v_screenshot$87 = _State_90._3;
        const v_assert$86 = _State_90._2;
        const bindings$49 = _State_90._1;
        const _p$123 = "data-camera";
        const _bind$346 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$90, "getAttribute", [_p$123]);
        let _tmp$305;
        if (_bind$346.$tag === 1) {
          const _ok = _bind$346;
          _tmp$305 = _ok._0;
        } else {
          return _bind$346;
        }
        const _bind$347 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$305, (_cont_param$29) => {
          let _err;
          _L$2: {
            const _bind$348 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__89(_cont_param$29, bindings$49, v_assert$86, v_screenshot$87, v_page$87, v_view$86, v_stage$90, v_canvas$49, v_id$46, v_step$12, _$58, _bind$345, _bind$344, _cont$90, _err_cont$90));
            let _tmp$306;
            if (_bind$348.$tag === 1) {
              const _ok = _bind$348;
              _tmp$306 = _ok._0;
            } else {
              const _err$2 = _bind$348;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$307 = _tmp$306;
            if (_tmp$307.$tag === 1) {
              const _Some = _tmp$307;
              const _payload = _Some._0;
              _cont$90(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$90(_err);
        }, _err_cont$90);
        let _tmp$306;
        if (_bind$347.$tag === 1) {
          const _ok = _bind$347;
          _tmp$306 = _ok._0;
        } else {
          return _bind$347;
        }
        const _tmp$307 = _tmp$306;
        if (_tmp$307.$tag === 1) {
          const _Some = _tmp$307;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__89(_payload, bindings$49, v_assert$86, v_screenshot$87, v_page$87, v_view$86, v_stage$90, v_canvas$49, v_id$46, v_step$12, _$58, _bind$345, _bind$344, _cont$90, _err_cont$90);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 91: {
        const _State_91 = _state$2;
        const _err_cont$91 = _State_91._15;
        const _cont$91 = _State_91._14;
        const _bind$348 = _State_91._13;
        const _bind$349 = _State_91._12;
        const _$59 = _State_91._11;
        const v_prior = _State_91._10;
        const v_step$13 = _State_91._9;
        const v_id$47 = _State_91._8;
        const v_canvas$50 = _State_91._7;
        const v_stage$91 = _State_91._6;
        const v_view$87 = _State_91._5;
        const v_page$88 = _State_91._4;
        const v_screenshot$88 = _State_91._3;
        const v_assert$87 = _State_91._2;
        const bindings$50 = _State_91._1;
        const _p$124 = "#fab-stage:not([data-camera=\"";
        const _tmp$308 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$124, v_prior);
        const _p$125 = "\"])";
        const _bind$350 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$87, "locator", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$308, _p$125)]);
        let _tmp$309;
        if (_bind$350.$tag === 1) {
          const _ok = _bind$350;
          _tmp$309 = _ok._0;
        } else {
          return _bind$350;
        }
        const _bind$351 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$309, "waitFor", []);
        let _tmp$310;
        if (_bind$351.$tag === 1) {
          const _ok = _bind$351;
          _tmp$310 = _ok._0;
        } else {
          return _bind$351;
        }
        const _bind$352 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$310, (_cont_param$29) => {
          let _err;
          _L$2: {
            const _bind$353 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__90(_cont_param$29, bindings$50, v_assert$87, v_screenshot$88, v_page$88, v_view$87, v_stage$91, v_canvas$50, v_id$47, v_step$13, _$59, _bind$349, _bind$348, _cont$91, _err_cont$91));
            let _tmp$311;
            if (_bind$353.$tag === 1) {
              const _ok = _bind$353;
              _tmp$311 = _ok._0;
            } else {
              const _err$2 = _bind$353;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$312 = _tmp$311;
            if (_tmp$312.$tag === 1) {
              const _Some = _tmp$312;
              const _payload = _Some._0;
              _cont$91(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$91(_err);
        }, _err_cont$91);
        let _tmp$311;
        if (_bind$352.$tag === 1) {
          const _ok = _bind$352;
          _tmp$311 = _ok._0;
        } else {
          return _bind$352;
        }
        const _tmp$312 = _tmp$311;
        if (_tmp$312.$tag === 1) {
          const _Some = _tmp$312;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__90(_payload, bindings$50, v_assert$87, v_screenshot$88, v_page$88, v_view$87, v_stage$91, v_canvas$50, v_id$47, v_step$13, _$59, _bind$349, _bind$348, _cont$91, _err_cont$91);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 92: {
        const _State_92 = _state$2;
        const _err_cont$92 = _State_92._15;
        const _cont$92 = _State_92._14;
        const _bind$353 = _State_92._13;
        const _bind$354 = _State_92._12;
        const _$60 = _State_92._11;
        const v_step$14 = _State_92._10;
        const v_id$48 = _State_92._9;
        const v_name = _State_92._8;
        const v_canvas$51 = _State_92._7;
        const v_stage$92 = _State_92._6;
        const v_view$88 = _State_92._5;
        const v_page$89 = _State_92._4;
        const v_screenshot$89 = _State_92._3;
        const v_assert$88 = _State_92._2;
        const bindings$51 = _State_92._1;
        const _cont_param$29 = _State_92._0;
        const _p$126 = "#fab-stations";
        const _bind$355 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$88, "locator", [_p$126]);
        let _tmp$313;
        if (_bind$355.$tag === 1) {
          const _ok = _bind$355;
          _tmp$313 = _ok._0;
        } else {
          return _bind$355;
        }
        const _tmp$314 = _tmp$313;
        const _p$127 = "button";
        const _bind$356 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("RegExp"), [v_name]);
        let _tmp$315;
        if (_bind$356.$tag === 1) {
          const _ok = _bind$356;
          _tmp$315 = _ok._0;
        } else {
          return _bind$356;
        }
        const _bind$357 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$314, "getByRole", [_p$127, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _tmp$315 }], 1))]);
        let _tmp$316;
        if (_bind$357.$tag === 1) {
          const _ok = _bind$357;
          _tmp$316 = _ok._0;
        } else {
          return _bind$357;
        }
        const _bind$358 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$316, "click", []);
        let _tmp$317;
        if (_bind$358.$tag === 1) {
          const _ok = _bind$358;
          _tmp$317 = _ok._0;
        } else {
          return _bind$358;
        }
        const _bind$359 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$317, (_cont_param$30) => {
          let _err;
          _L$2: {
            const _bind$360 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__91(_cont_param$30, bindings$51, v_assert$88, v_screenshot$89, v_page$89, v_view$88, v_stage$92, v_canvas$51, v_id$48, v_step$14, _cont_param$29, _$60, _bind$354, _bind$353, _cont$92, _err_cont$92));
            let _tmp$318;
            if (_bind$360.$tag === 1) {
              const _ok = _bind$360;
              _tmp$318 = _ok._0;
            } else {
              const _err$2 = _bind$360;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$319 = _tmp$318;
            if (_tmp$319.$tag === 1) {
              const _Some = _tmp$319;
              const _payload = _Some._0;
              _cont$92(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$92(_err);
        }, _err_cont$92);
        let _tmp$318;
        if (_bind$359.$tag === 1) {
          const _ok = _bind$359;
          _tmp$318 = _ok._0;
        } else {
          return _bind$359;
        }
        const _tmp$319 = _tmp$318;
        if (_tmp$319.$tag === 1) {
          const _Some = _tmp$319;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__91(_payload, bindings$51, v_assert$88, v_screenshot$89, v_page$89, v_view$88, v_stage$92, v_canvas$51, v_id$48, v_step$14, _cont_param$29, _$60, _bind$354, _bind$353, _cont$92, _err_cont$92);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 93: {
        const _State_93 = _state$2;
        const _err_cont$93 = _State_93._9;
        const _cont$93 = _State_93._8;
        const v_canvas$52 = _State_93._7;
        const v_stage$93 = _State_93._6;
        const v_view$89 = _State_93._5;
        const v_page$90 = _State_93._4;
        const v_screenshot$90 = _State_93._3;
        const v_assert$89 = _State_93._2;
        const bindings$52 = _State_93._1;
        const _p$128 = "晶圆入库";
        const _p$129 = "ST-01";
        const _p$130 = "提升";
        const _tmp$320 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$128, _p$129, _p$130]);
        const _p$131 = "薄膜沉积";
        const _p$132 = "DP-02";
        const _p$133 = "沉积";
        const _tmp$321 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$131, _p$132, _p$133]);
        const _p$134 = "光刻";
        const _p$135 = "LI-03";
        const _p$136 = "反射光路";
        const _tmp$322 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$134, _p$135, _p$136]);
        const _p$137 = "刻蚀";
        const _p$138 = "ET-04";
        const _p$139 = "等离子刻蚀";
        const _tmp$323 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$137, _p$138, _p$139]);
        const _p$140 = "量测";
        const _p$141 = "IN-05";
        const _p$142 = "采样";
        const _tmp$324 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$140, _p$141, _p$142]);
        const _p$143 = "电性测试";
        const _p$144 = "TE-06";
        const _p$145 = "探针接触";
        const _tmp$325 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$143, _p$144, _p$145]);
        const _p$146 = "单片清洗";
        const _p$147 = "WC-07";
        const _p$148 = "喷淋";
        const _tmp$326 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$146, _p$147, _p$148]);
        const _p$149 = "涂胶显影";
        const _p$150 = "CT-08";
        const _p$151 = "烘烤";
        const _tmp$327 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$149, _p$150, _p$151]);
        const _p$152 = "离子注入";
        const _p$153 = "IM-09";
        const _p$154 = "质量筛选";
        const _tmp$328 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$152, _p$153, _p$154]);
        const _p$155 = "CMP 抛光";
        const _p$156 = "CP-10";
        const _p$157 = "抛光";
        const _tmp$329 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$155, _p$156, _p$157]);
        const _p$158 = "划片贴装";
        const _p$159 = "PK-11";
        const _p$160 = "沿划片道切割";
        const _tmp$330 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$158, _p$159, _p$160]);
        const _p$161 = "封装终测";
        const _p$162 = "FT-12";
        const _p$163 = "插座测试";
        const v_tools = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$320, _tmp$321, _tmp$322, _tmp$323, _tmp$324, _tmp$325, _tmp$326, _tmp$327, _tmp$328, _tmp$329, _tmp$330, _M0FP36vectie14moontown_2dweb6bridge4list([_p$161, _p$162, _p$163])]);
        const _bind$360 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_tools);
        const _bind$361 = _bind$360.len;
        const _bind$362 = _bind$360.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110_2afor__42(0, bindings$52, v_assert$89, v_screenshot$90, v_page$90, v_view$89, v_stage$93, v_canvas$52, _bind$361, _bind$362, _cont$93, _err_cont$93);
        continue _L;
      }
      case 94: {
        const _State_94 = _state$2;
        const _err_cont$94 = _State_94._9;
        const _cont$94 = _State_94._8;
        const v_canvas$53 = _State_94._7;
        const v_stage$94 = _State_94._6;
        const v_view$90 = _State_94._5;
        const v_page$91 = _State_94._4;
        const v_screenshot$91 = _State_94._3;
        const v_assert$90 = _State_94._2;
        const bindings$53 = _State_94._1;
        const _tmp$331 = v_screenshot$91.val;
        const _p$164 = "lithography";
        const _bind$363 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$331, [v_page$91, _p$164]);
        let _tmp$332;
        if (_bind$363.$tag === 1) {
          const _ok = _bind$363;
          _tmp$332 = _ok._0;
        } else {
          return _bind$363;
        }
        const _bind$364 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$332, (_cont_param$30) => {
          let _err;
          _L$2: {
            const _bind$365 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__93(_cont_param$30, bindings$53, v_assert$90, v_screenshot$91, v_page$91, v_view$90, v_stage$94, v_canvas$53, _cont$94, _err_cont$94));
            let _tmp$333;
            if (_bind$365.$tag === 1) {
              const _ok = _bind$365;
              _tmp$333 = _ok._0;
            } else {
              const _err$2 = _bind$365;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$334 = _tmp$333;
            if (_tmp$334.$tag === 1) {
              const _Some = _tmp$334;
              const _payload = _Some._0;
              _cont$94(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$94(_err);
        }, _err_cont$94);
        let _tmp$333;
        if (_bind$364.$tag === 1) {
          const _ok = _bind$364;
          _tmp$333 = _ok._0;
        } else {
          return _bind$364;
        }
        const _tmp$334 = _tmp$333;
        if (_tmp$334.$tag === 1) {
          const _Some = _tmp$334;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__93(_payload, bindings$53, v_assert$90, v_screenshot$91, v_page$91, v_view$90, v_stage$94, v_canvas$53, _cont$94, _err_cont$94);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 95: {
        const _State_95 = _state$2;
        const _arg$38 = _State_95._10;
        const _err_cont$95 = _State_95._9;
        const _cont$95 = _State_95._8;
        const v_canvas$54 = _State_95._7;
        const v_stage$95 = _State_95._6;
        const v_view$91 = _State_95._5;
        const v_page$92 = _State_95._4;
        const v_screenshot$92 = _State_95._3;
        const v_assert$91 = _State_95._2;
        const bindings$54 = _State_95._1;
        const _cont_param$30 = _State_95._0;
        const _tmp$335 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$165 = "光刻";
        const _p$166 = "";
        const _bind$365 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$38, "match", [_cont_param$30, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$335, [_p$165, _p$166])]);
        if (_bind$365.$tag === 1) {
          const _ok = _bind$365;
          _ok._0;
        } else {
          return _bind$365;
        }
        const _bind$366 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$95, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$54, "probes"), "probe1")]);
        let _tmp$336;
        if (_bind$366.$tag === 1) {
          const _ok = _bind$366;
          _tmp$336 = _ok._0;
        } else {
          return _bind$366;
        }
        const _bind$367 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$336, (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$368 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__94(_cont_param$31, bindings$54, v_assert$91, v_screenshot$92, v_page$92, v_view$91, v_stage$95, v_canvas$54, _cont$95, _err_cont$95));
            let _tmp$337;
            if (_bind$368.$tag === 1) {
              const _ok = _bind$368;
              _tmp$337 = _ok._0;
            } else {
              const _err$2 = _bind$368;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$338 = _tmp$337;
            if (_tmp$338.$tag === 1) {
              const _Some = _tmp$338;
              const _payload = _Some._0;
              _cont$95(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$95(_err);
        }, _err_cont$95);
        let _tmp$337;
        if (_bind$367.$tag === 1) {
          const _ok = _bind$367;
          _tmp$337 = _ok._0;
        } else {
          return _bind$367;
        }
        const _tmp$338 = _tmp$337;
        if (_tmp$338.$tag === 1) {
          const _Some = _tmp$338;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__94(_payload, bindings$54, v_assert$91, v_screenshot$92, v_page$92, v_view$91, v_stage$95, v_canvas$54, _cont$95, _err_cont$95);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 96: {
        const _State_96 = _state$2;
        const _err_cont$96 = _State_96._9;
        const _cont$96 = _State_96._8;
        const v_canvas$55 = _State_96._7;
        const v_stage$96 = _State_96._6;
        const v_view$92 = _State_96._5;
        const v_page$93 = _State_96._4;
        const v_screenshot$93 = _State_96._3;
        const v_assert$92 = _State_96._2;
        const bindings$55 = _State_96._1;
        const _arg$39 = v_assert$92.val;
        const _p$167 = "#fab-tool-name";
        const _bind$368 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$92, "locator", [_p$167]);
        let _tmp$339;
        if (_bind$368.$tag === 1) {
          const _ok = _bind$368;
          _tmp$339 = _ok._0;
        } else {
          return _bind$368;
        }
        const _bind$369 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$339, "innerText", []);
        let _tmp$340;
        if (_bind$369.$tag === 1) {
          const _ok = _bind$369;
          _tmp$340 = _ok._0;
        } else {
          return _bind$369;
        }
        const _bind$370 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$340, (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$371 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__95(_cont_param$31, bindings$55, v_assert$92, v_screenshot$93, v_page$93, v_view$92, v_stage$96, v_canvas$55, _cont$96, _err_cont$96, _arg$39));
            let _tmp$341;
            if (_bind$371.$tag === 1) {
              const _ok = _bind$371;
              _tmp$341 = _ok._0;
            } else {
              const _err$2 = _bind$371;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$342 = _tmp$341;
            if (_tmp$342.$tag === 1) {
              const _Some = _tmp$342;
              const _payload = _Some._0;
              _cont$96(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$96(_err);
        }, _err_cont$96);
        let _tmp$341;
        if (_bind$370.$tag === 1) {
          const _ok = _bind$370;
          _tmp$341 = _ok._0;
        } else {
          return _bind$370;
        }
        const _tmp$342 = _tmp$341;
        if (_tmp$342.$tag === 1) {
          const _Some = _tmp$342;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__95(_payload, bindings$55, v_assert$92, v_screenshot$93, v_page$93, v_view$92, v_stage$96, v_canvas$55, _cont$96, _err_cont$96, _arg$39);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 97: {
        const _State_97 = _state$2;
        const _err_cont$97 = _State_97._9;
        const _cont$97 = _State_97._8;
        const v_canvas$56 = _State_97._7;
        const v_stage$97 = _State_97._6;
        const v_view$93 = _State_97._5;
        const v_page$94 = _State_97._4;
        const v_screenshot$94 = _State_97._3;
        const v_assert$93 = _State_97._2;
        const bindings$56 = _State_97._1;
        const _p$168 = "button";
        const _tmp$343 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$169 = "光刻";
        const _p$170 = "";
        const _bind$371 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$93, "getByRole", [_p$168, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$343, [_p$169, _p$170]) }], 1))]);
        let _tmp$344;
        if (_bind$371.$tag === 1) {
          const _ok = _bind$371;
          _tmp$344 = _ok._0;
        } else {
          return _bind$371;
        }
        const _bind$372 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$344, "click", []);
        let _tmp$345;
        if (_bind$372.$tag === 1) {
          const _ok = _bind$372;
          _tmp$345 = _ok._0;
        } else {
          return _bind$372;
        }
        const _bind$373 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$345, (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$374 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__96(_cont_param$31, bindings$56, v_assert$93, v_screenshot$94, v_page$94, v_view$93, v_stage$97, v_canvas$56, _cont$97, _err_cont$97));
            let _tmp$346;
            if (_bind$374.$tag === 1) {
              const _ok = _bind$374;
              _tmp$346 = _ok._0;
            } else {
              const _err$2 = _bind$374;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$347 = _tmp$346;
            if (_tmp$347.$tag === 1) {
              const _Some = _tmp$347;
              const _payload = _Some._0;
              _cont$97(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$97(_err);
        }, _err_cont$97);
        let _tmp$346;
        if (_bind$373.$tag === 1) {
          const _ok = _bind$373;
          _tmp$346 = _ok._0;
        } else {
          return _bind$373;
        }
        const _tmp$347 = _tmp$346;
        if (_tmp$347.$tag === 1) {
          const _Some = _tmp$347;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__96(_payload, bindings$56, v_assert$93, v_screenshot$94, v_page$94, v_view$93, v_stage$97, v_canvas$56, _cont$97, _err_cont$97);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 98: {
        const _State_98 = _state$2;
        const _err_cont$98 = _State_98._9;
        const _cont$98 = _State_98._8;
        const v_canvas$57 = _State_98._7;
        const v_stage$98 = _State_98._6;
        const v_view$94 = _State_98._5;
        const v_page$95 = _State_98._4;
        const v_screenshot$95 = _State_98._3;
        const v_assert$94 = _State_98._2;
        const bindings$57 = _State_98._1;
        const _p$171 = "#fab-stage[data-working-wafers=\"2\"]";
        const _bind$374 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$94, "locator", [_p$171]);
        let _tmp$348;
        if (_bind$374.$tag === 1) {
          const _ok = _bind$374;
          _tmp$348 = _ok._0;
        } else {
          return _bind$374;
        }
        const _bind$375 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$348, "waitFor", []);
        let _tmp$349;
        if (_bind$375.$tag === 1) {
          const _ok = _bind$375;
          _tmp$349 = _ok._0;
        } else {
          return _bind$375;
        }
        const _bind$376 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$349, (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$377 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__97(_cont_param$31, bindings$57, v_assert$94, v_screenshot$95, v_page$95, v_view$94, v_stage$98, v_canvas$57, _cont$98, _err_cont$98));
            let _tmp$350;
            if (_bind$377.$tag === 1) {
              const _ok = _bind$377;
              _tmp$350 = _ok._0;
            } else {
              const _err$2 = _bind$377;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$351 = _tmp$350;
            if (_tmp$351.$tag === 1) {
              const _Some = _tmp$351;
              const _payload = _Some._0;
              _cont$98(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$98(_err);
        }, _err_cont$98);
        let _tmp$350;
        if (_bind$376.$tag === 1) {
          const _ok = _bind$376;
          _tmp$350 = _ok._0;
        } else {
          return _bind$376;
        }
        const _tmp$351 = _tmp$350;
        if (_tmp$351.$tag === 1) {
          const _Some = _tmp$351;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__97(_payload, bindings$57, v_assert$94, v_screenshot$95, v_page$95, v_view$94, v_stage$98, v_canvas$57, _cont$98, _err_cont$98);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 99: {
        const _State_99 = _state$2;
        const _arg$40 = _State_99._11;
        const _err_cont$99 = _State_99._10;
        const _cont$99 = _State_99._9;
        const v_canvas$58 = _State_99._8;
        const v_agents = _State_99._7;
        const v_stage$99 = _State_99._6;
        const v_view$95 = _State_99._5;
        const v_page$96 = _State_99._4;
        const v_screenshot$96 = _State_99._3;
        const v_assert$95 = _State_99._2;
        const bindings$58 = _State_99._1;
        const _cont_param$31 = _State_99._0;
        const _p$172 = "agent should walk";
        const _bind$377 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$40, "notEqual", [_cont_param$31, v_agents, _p$172]);
        if (_bind$377.$tag === 1) {
          const _ok = _bind$377;
          _ok._0;
        } else {
          return _bind$377;
        }
        const _tmp$352 = v_screenshot$96.val;
        const _p$173 = "cleanroom";
        const _bind$378 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$352, [v_page$96, _p$173]);
        let _tmp$353;
        if (_bind$378.$tag === 1) {
          const _ok = _bind$378;
          _tmp$353 = _ok._0;
        } else {
          return _bind$378;
        }
        const _bind$379 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$353, (_cont_param$32) => {
          let _err;
          _L$2: {
            const _bind$380 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__98(_cont_param$32, bindings$58, v_assert$95, v_screenshot$96, v_page$96, v_view$95, v_stage$99, v_canvas$58, _cont$99, _err_cont$99));
            let _tmp$354;
            if (_bind$380.$tag === 1) {
              const _ok = _bind$380;
              _tmp$354 = _ok._0;
            } else {
              const _err$2 = _bind$380;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$355 = _tmp$354;
            if (_tmp$355.$tag === 1) {
              const _Some = _tmp$355;
              const _payload = _Some._0;
              _cont$99(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$99(_err);
        }, _err_cont$99);
        let _tmp$354;
        if (_bind$379.$tag === 1) {
          const _ok = _bind$379;
          _tmp$354 = _ok._0;
        } else {
          return _bind$379;
        }
        const _tmp$355 = _tmp$354;
        if (_tmp$355.$tag === 1) {
          const _Some = _tmp$355;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__98(_payload, bindings$58, v_assert$95, v_screenshot$96, v_page$96, v_view$95, v_stage$99, v_canvas$58, _cont$99, _err_cont$99);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 100: {
        const _State_100 = _state$2;
        const _arg$41 = _State_100._12;
        const _err_cont$100 = _State_100._11;
        const _cont$100 = _State_100._10;
        const v_canvas$59 = _State_100._9;
        const v_agents$2 = _State_100._8;
        const v_carrier = _State_100._7;
        const v_stage$100 = _State_100._6;
        const v_view$96 = _State_100._5;
        const v_page$97 = _State_100._4;
        const v_screenshot$97 = _State_100._3;
        const v_assert$96 = _State_100._2;
        const bindings$59 = _State_100._1;
        const _cont_param$32 = _State_100._0;
        const _p$174 = "carrier should move";
        const _bind$380 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$41, "notEqual", [_cont_param$32, v_carrier, _p$174]);
        if (_bind$380.$tag === 1) {
          const _ok = _bind$380;
          _ok._0;
        } else {
          return _bind$380;
        }
        const _arg$42 = v_assert$96.val;
        const _p$175 = "data-agent-positions";
        const _bind$381 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$100, "getAttribute", [_p$175]);
        let _tmp$356;
        if (_bind$381.$tag === 1) {
          const _ok = _bind$381;
          _tmp$356 = _ok._0;
        } else {
          return _bind$381;
        }
        const _bind$382 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$356, (_cont_param$33) => {
          let _err;
          _L$2: {
            const _bind$383 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__99(_cont_param$33, bindings$59, v_assert$96, v_screenshot$97, v_page$97, v_view$96, v_stage$100, v_agents$2, v_canvas$59, _cont$100, _err_cont$100, _arg$42));
            let _tmp$357;
            if (_bind$383.$tag === 1) {
              const _ok = _bind$383;
              _tmp$357 = _ok._0;
            } else {
              const _err$2 = _bind$383;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$358 = _tmp$357;
            if (_tmp$358.$tag === 1) {
              const _Some = _tmp$358;
              const _payload = _Some._0;
              _cont$100(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$100(_err);
        }, _err_cont$100);
        let _tmp$357;
        if (_bind$382.$tag === 1) {
          const _ok = _bind$382;
          _tmp$357 = _ok._0;
        } else {
          return _bind$382;
        }
        const _tmp$358 = _tmp$357;
        if (_tmp$358.$tag === 1) {
          const _Some = _tmp$358;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1419State__99(_payload, bindings$59, v_assert$96, v_screenshot$97, v_page$97, v_view$96, v_stage$100, v_agents$2, v_canvas$59, _cont$100, _err_cont$100, _arg$42);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 101: {
        const _State_101 = _state$2;
        const _arg$43 = _State_101._14;
        const _arg$44 = _State_101._13;
        const _arg$45 = _State_101._12;
        const _err_cont$101 = _State_101._11;
        const _cont$101 = _State_101._10;
        const v_canvas$60 = _State_101._9;
        const v_agents$3 = _State_101._8;
        const v_carrier$2 = _State_101._7;
        const v_stage$101 = _State_101._6;
        const v_view$97 = _State_101._5;
        const v_page$98 = _State_101._4;
        const v_screenshot$98 = _State_101._3;
        const v_assert$97 = _State_101._2;
        const bindings$60 = _State_101._1;
        const _cont_param$33 = _State_101._0;
        const _p$176 = ",";
        const _bind$383 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$33, "split", [_p$176]);
        let _tmp$359;
        if (_bind$383.$tag === 1) {
          const _ok = _bind$383;
          _tmp$359 = _ok._0;
        } else {
          return _bind$383;
        }
        const _bind$384 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_arg$43, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$359, _M0FP36vectie14moontown_2dweb6bridge4text(2))]);
        let _tmp$360;
        if (_bind$384.$tag === 1) {
          const _ok = _bind$384;
          _tmp$360 = _ok._0;
        } else {
          return _bind$384;
        }
        const _p$177 = _arg$44 - _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$360);
        const _p$178 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$177, 0.4, ">");
        const _bind$385 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$45, "ok", [_p$178]);
        if (_bind$385.$tag === 1) {
          const _ok = _bind$385;
          _ok._0;
        } else {
          return _bind$385;
        }
        const _arg$46 = v_assert$97.val;
        const _p$179 = "data-pods";
        const _bind$386 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$101, "getAttribute", [_p$179]);
        let _tmp$361;
        if (_bind$386.$tag === 1) {
          const _ok = _bind$386;
          _tmp$361 = _ok._0;
        } else {
          return _bind$386;
        }
        const _bind$387 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$361, (_cont_param$34) => {
          let _err;
          _L$2: {
            const _bind$388 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__100(_cont_param$34, bindings$60, v_assert$97, v_screenshot$98, v_page$98, v_view$97, v_stage$101, v_carrier$2, v_agents$3, v_canvas$60, _cont$101, _err_cont$101, _arg$46));
            let _tmp$362;
            if (_bind$388.$tag === 1) {
              const _ok = _bind$388;
              _tmp$362 = _ok._0;
            } else {
              const _err$2 = _bind$388;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$363 = _tmp$362;
            if (_tmp$363.$tag === 1) {
              const _Some = _tmp$363;
              const _payload = _Some._0;
              _cont$101(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$101(_err);
        }, _err_cont$101);
        let _tmp$362;
        if (_bind$387.$tag === 1) {
          const _ok = _bind$387;
          _tmp$362 = _ok._0;
        } else {
          return _bind$387;
        }
        const _tmp$363 = _tmp$362;
        if (_tmp$363.$tag === 1) {
          const _Some = _tmp$363;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__100(_payload, bindings$60, v_assert$97, v_screenshot$98, v_page$98, v_view$97, v_stage$101, v_carrier$2, v_agents$3, v_canvas$60, _cont$101, _err_cont$101, _arg$46);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 102: {
        const _State_102 = _state$2;
        const _arg$47 = _State_102._13;
        const _err_cont$102 = _State_102._12;
        const _cont$102 = _State_102._11;
        const v_canvas$61 = _State_102._10;
        const v_agents$4 = _State_102._9;
        const v_carrier$3 = _State_102._8;
        const v_initial = _State_102._7;
        const v_stage$102 = _State_102._6;
        const v_view$98 = _State_102._5;
        const v_page$99 = _State_102._4;
        const v_screenshot$99 = _State_102._3;
        const v_assert$98 = _State_102._2;
        const bindings$61 = _State_102._1;
        const _cont_param$34 = _State_102._0;
        const _p$180 = "W must walk";
        const _bind$388 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$47, "notEqual", [_cont_param$34, v_initial, _p$180]);
        if (_bind$388.$tag === 1) {
          const _ok = _bind$388;
          _ok._0;
        } else {
          return _bind$388;
        }
        const _arg$48 = v_assert$98.val;
        const _tmp$364 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
        const _p$181 = ",";
        const _bind$389 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_initial, "split", [_p$181]);
        let _tmp$365;
        if (_bind$389.$tag === 1) {
          const _ok = _bind$389;
          _tmp$365 = _ok._0;
        } else {
          return _bind$389;
        }
        const _bind$390 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$364, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$365, _M0FP36vectie14moontown_2dweb6bridge4text(2))]);
        let _tmp$366;
        if (_bind$390.$tag === 1) {
          const _ok = _bind$390;
          _tmp$366 = _ok._0;
        } else {
          return _bind$390;
        }
        const _arg$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$366);
        const _arg$50 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
        const _p$182 = "data-camera";
        const _bind$391 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$102, "getAttribute", [_p$182]);
        let _tmp$367;
        if (_bind$391.$tag === 1) {
          const _ok = _bind$391;
          _tmp$367 = _ok._0;
        } else {
          return _bind$391;
        }
        const _bind$392 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$367, (_cont_param$35) => {
          let _err;
          _L$2: {
            const _bind$393 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__101(_cont_param$35, bindings$61, v_assert$98, v_screenshot$99, v_page$99, v_view$98, v_stage$102, v_carrier$3, v_agents$4, v_canvas$61, _cont$102, _err_cont$102, _arg$48, _arg$49, _arg$50));
            let _tmp$368;
            if (_bind$393.$tag === 1) {
              const _ok = _bind$393;
              _tmp$368 = _ok._0;
            } else {
              const _err$2 = _bind$393;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$369 = _tmp$368;
            if (_tmp$369.$tag === 1) {
              const _Some = _tmp$369;
              const _payload = _Some._0;
              _cont$102(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$102(_err);
        }, _err_cont$102);
        let _tmp$368;
        if (_bind$392.$tag === 1) {
          const _ok = _bind$392;
          _tmp$368 = _ok._0;
        } else {
          return _bind$392;
        }
        const _tmp$369 = _tmp$368;
        if (_tmp$369.$tag === 1) {
          const _Some = _tmp$369;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__101(_payload, bindings$61, v_assert$98, v_screenshot$99, v_page$99, v_view$98, v_stage$102, v_carrier$3, v_agents$4, v_canvas$61, _cont$102, _err_cont$102, _arg$48, _arg$49, _arg$50);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 103: {
        const _State_103 = _state$2;
        const _err_cont$103 = _State_103._12;
        const _cont$103 = _State_103._11;
        const v_canvas$62 = _State_103._10;
        const v_agents$5 = _State_103._9;
        const v_carrier$4 = _State_103._8;
        const v_initial$2 = _State_103._7;
        const v_stage$103 = _State_103._6;
        const v_view$99 = _State_103._5;
        const v_page$100 = _State_103._4;
        const v_screenshot$100 = _State_103._3;
        const v_assert$99 = _State_103._2;
        const bindings$62 = _State_103._1;
        const _arg$51 = v_assert$99.val;
        const _p$183 = "data-camera";
        const _bind$393 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$103, "getAttribute", [_p$183]);
        let _tmp$370;
        if (_bind$393.$tag === 1) {
          const _ok = _bind$393;
          _tmp$370 = _ok._0;
        } else {
          return _bind$393;
        }
        const _bind$394 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$370, (_cont_param$35) => {
          let _err;
          _L$2: {
            const _bind$395 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__102(_cont_param$35, bindings$62, v_assert$99, v_screenshot$100, v_page$100, v_view$99, v_stage$103, v_initial$2, v_carrier$4, v_agents$5, v_canvas$62, _cont$103, _err_cont$103, _arg$51));
            let _tmp$371;
            if (_bind$395.$tag === 1) {
              const _ok = _bind$395;
              _tmp$371 = _ok._0;
            } else {
              const _err$2 = _bind$395;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$372 = _tmp$371;
            if (_tmp$372.$tag === 1) {
              const _Some = _tmp$372;
              const _payload = _Some._0;
              _cont$103(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$103(_err);
        }, _err_cont$103);
        let _tmp$371;
        if (_bind$394.$tag === 1) {
          const _ok = _bind$394;
          _tmp$371 = _ok._0;
        } else {
          return _bind$394;
        }
        const _tmp$372 = _tmp$371;
        if (_tmp$372.$tag === 1) {
          const _Some = _tmp$372;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__102(_payload, bindings$62, v_assert$99, v_screenshot$100, v_page$100, v_view$99, v_stage$103, v_initial$2, v_carrier$4, v_agents$5, v_canvas$62, _cont$103, _err_cont$103, _arg$51);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 104: {
        const _State_104 = _state$2;
        const _err_cont$104 = _State_104._12;
        const _cont$104 = _State_104._11;
        const v_canvas$63 = _State_104._10;
        const v_agents$6 = _State_104._9;
        const v_carrier$5 = _State_104._8;
        const v_initial$3 = _State_104._7;
        const v_stage$104 = _State_104._6;
        const v_view$100 = _State_104._5;
        const v_page$101 = _State_104._4;
        const v_screenshot$101 = _State_104._3;
        const v_assert$100 = _State_104._2;
        const bindings$63 = _State_104._1;
        const _tmp$373 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page$101, "keyboard");
        const _p$184 = "w";
        const _bind$395 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$373, "up", [_p$184]);
        let _tmp$374;
        if (_bind$395.$tag === 1) {
          const _ok = _bind$395;
          _tmp$374 = _ok._0;
        } else {
          return _bind$395;
        }
        const _bind$396 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$374, (_cont_param$35) => {
          let _err;
          _L$2: {
            const _bind$397 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__103(_cont_param$35, bindings$63, v_assert$100, v_screenshot$101, v_page$101, v_view$100, v_stage$104, v_initial$3, v_carrier$5, v_agents$6, v_canvas$63, _cont$104, _err_cont$104));
            let _tmp$375;
            if (_bind$397.$tag === 1) {
              const _ok = _bind$397;
              _tmp$375 = _ok._0;
            } else {
              const _err$2 = _bind$397;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$376 = _tmp$375;
            if (_tmp$376.$tag === 1) {
              const _Some = _tmp$376;
              const _payload = _Some._0;
              _cont$104(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$104(_err);
        }, _err_cont$104);
        let _tmp$375;
        if (_bind$396.$tag === 1) {
          const _ok = _bind$396;
          _tmp$375 = _ok._0;
        } else {
          return _bind$396;
        }
        const _tmp$376 = _tmp$375;
        if (_tmp$376.$tag === 1) {
          const _Some = _tmp$376;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__103(_payload, bindings$63, v_assert$100, v_screenshot$101, v_page$101, v_view$100, v_stage$104, v_initial$3, v_carrier$5, v_agents$6, v_canvas$63, _cont$104, _err_cont$104);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 105: {
        const _State_105 = _state$2;
        const _err_cont$105 = _State_105._12;
        const _cont$105 = _State_105._11;
        const v_canvas$64 = _State_105._10;
        const v_agents$7 = _State_105._9;
        const v_carrier$6 = _State_105._8;
        const v_initial$4 = _State_105._7;
        const v_stage$105 = _State_105._6;
        const v_view$101 = _State_105._5;
        const v_page$102 = _State_105._4;
        const v_screenshot$102 = _State_105._3;
        const v_assert$101 = _State_105._2;
        const bindings$64 = _State_105._1;
        const _bind$397 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$102, "waitForTimeout", [650]);
        let _tmp$377;
        if (_bind$397.$tag === 1) {
          const _ok = _bind$397;
          _tmp$377 = _ok._0;
        } else {
          return _bind$397;
        }
        const _bind$398 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$377, (_cont_param$35) => {
          let _err;
          _L$2: {
            const _bind$399 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__104(_cont_param$35, bindings$64, v_assert$101, v_screenshot$102, v_page$102, v_view$101, v_stage$105, v_initial$4, v_carrier$6, v_agents$7, v_canvas$64, _cont$105, _err_cont$105));
            let _tmp$378;
            if (_bind$399.$tag === 1) {
              const _ok = _bind$399;
              _tmp$378 = _ok._0;
            } else {
              const _err$2 = _bind$399;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$379 = _tmp$378;
            if (_tmp$379.$tag === 1) {
              const _Some = _tmp$379;
              const _payload = _Some._0;
              _cont$105(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$105(_err);
        }, _err_cont$105);
        let _tmp$378;
        if (_bind$398.$tag === 1) {
          const _ok = _bind$398;
          _tmp$378 = _ok._0;
        } else {
          return _bind$398;
        }
        const _tmp$379 = _tmp$378;
        if (_tmp$379.$tag === 1) {
          const _Some = _tmp$379;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__104(_payload, bindings$64, v_assert$101, v_screenshot$102, v_page$102, v_view$101, v_stage$105, v_initial$4, v_carrier$6, v_agents$7, v_canvas$64, _cont$105, _err_cont$105);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 106: {
        const _State_106 = _state$2;
        const _err_cont$106 = _State_106._12;
        const _cont$106 = _State_106._11;
        const v_canvas$65 = _State_106._10;
        const v_agents$8 = _State_106._9;
        const v_carrier$7 = _State_106._8;
        const v_initial$5 = _State_106._7;
        const v_stage$106 = _State_106._6;
        const v_view$102 = _State_106._5;
        const v_page$103 = _State_106._4;
        const v_screenshot$103 = _State_106._3;
        const v_assert$102 = _State_106._2;
        const bindings$65 = _State_106._1;
        const _tmp$380 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page$103, "keyboard");
        const _p$185 = "w";
        const _bind$399 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$380, "down", [_p$185]);
        let _tmp$381;
        if (_bind$399.$tag === 1) {
          const _ok = _bind$399;
          _tmp$381 = _ok._0;
        } else {
          return _bind$399;
        }
        const _bind$400 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$381, (_cont_param$35) => {
          let _err;
          _L$2: {
            const _bind$401 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__105(_cont_param$35, bindings$65, v_assert$102, v_screenshot$103, v_page$103, v_view$102, v_stage$106, v_initial$5, v_carrier$7, v_agents$8, v_canvas$65, _cont$106, _err_cont$106));
            let _tmp$382;
            if (_bind$401.$tag === 1) {
              const _ok = _bind$401;
              _tmp$382 = _ok._0;
            } else {
              const _err$2 = _bind$401;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$383 = _tmp$382;
            if (_tmp$383.$tag === 1) {
              const _Some = _tmp$383;
              const _payload = _Some._0;
              _cont$106(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$106(_err);
        }, _err_cont$106);
        let _tmp$382;
        if (_bind$400.$tag === 1) {
          const _ok = _bind$400;
          _tmp$382 = _ok._0;
        } else {
          return _bind$400;
        }
        const _tmp$383 = _tmp$382;
        if (_tmp$383.$tag === 1) {
          const _Some = _tmp$383;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__105(_payload, bindings$65, v_assert$102, v_screenshot$103, v_page$103, v_view$102, v_stage$106, v_initial$5, v_carrier$7, v_agents$8, v_canvas$65, _cont$106, _err_cont$106);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 107: {
        const _State_107 = _state$2;
        const _err_cont$107 = _State_107._10;
        const _cont$107 = _State_107._9;
        const v_carrier$8 = _State_107._8;
        const v_initial$6 = _State_107._7;
        const v_stage$107 = _State_107._6;
        const v_view$103 = _State_107._5;
        const v_page$104 = _State_107._4;
        const v_screenshot$104 = _State_107._3;
        const v_assert$103 = _State_107._2;
        const bindings$66 = _State_107._1;
        const _cont_param$35 = _State_107._0;
        const _p$186 = "#fab-canvas";
        const _bind$401 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$103, "locator", [_p$186]);
        let v_canvas$66;
        if (_bind$401.$tag === 1) {
          const _ok = _bind$401;
          v_canvas$66 = _ok._0;
        } else {
          return _bind$401;
        }
        const _bind$402 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_canvas$66, "focus", []);
        let _tmp$384;
        if (_bind$402.$tag === 1) {
          const _ok = _bind$402;
          _tmp$384 = _ok._0;
        } else {
          return _bind$402;
        }
        const _bind$403 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$384, (_cont_param$36) => {
          let _err;
          _L$2: {
            const _bind$404 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__106(_cont_param$36, bindings$66, v_assert$103, v_screenshot$104, v_page$104, v_view$103, v_stage$107, v_initial$6, v_carrier$8, _cont_param$35, v_canvas$66, _cont$107, _err_cont$107));
            let _tmp$385;
            if (_bind$404.$tag === 1) {
              const _ok = _bind$404;
              _tmp$385 = _ok._0;
            } else {
              const _err$2 = _bind$404;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$386 = _tmp$385;
            if (_tmp$386.$tag === 1) {
              const _Some = _tmp$386;
              const _payload = _Some._0;
              _cont$107(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$107(_err);
        }, _err_cont$107);
        let _tmp$385;
        if (_bind$403.$tag === 1) {
          const _ok = _bind$403;
          _tmp$385 = _ok._0;
        } else {
          return _bind$403;
        }
        const _tmp$386 = _tmp$385;
        if (_tmp$386.$tag === 1) {
          const _Some = _tmp$386;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__106(_payload, bindings$66, v_assert$103, v_screenshot$104, v_page$104, v_view$103, v_stage$107, v_initial$6, v_carrier$8, _cont_param$35, v_canvas$66, _cont$107, _err_cont$107);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 108: {
        const _State_108 = _state$2;
        const _err_cont$108 = _State_108._9;
        const _cont$108 = _State_108._8;
        const v_initial$7 = _State_108._7;
        const v_stage$108 = _State_108._6;
        const v_view$104 = _State_108._5;
        const v_page$105 = _State_108._4;
        const v_screenshot$105 = _State_108._3;
        const v_assert$104 = _State_108._2;
        const bindings$67 = _State_108._1;
        const _cont_param$36 = _State_108._0;
        const _p$187 = "data-agent-positions";
        const _bind$404 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$108, "getAttribute", [_p$187]);
        let _tmp$387;
        if (_bind$404.$tag === 1) {
          const _ok = _bind$404;
          _tmp$387 = _ok._0;
        } else {
          return _bind$404;
        }
        const _bind$405 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$387, (_cont_param$37) => {
          let _err;
          _L$2: {
            const _bind$406 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__107(_cont_param$37, bindings$67, v_assert$104, v_screenshot$105, v_page$105, v_view$104, v_stage$108, v_initial$7, _cont_param$36, _cont$108, _err_cont$108));
            let _tmp$388;
            if (_bind$406.$tag === 1) {
              const _ok = _bind$406;
              _tmp$388 = _ok._0;
            } else {
              const _err$2 = _bind$406;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$389 = _tmp$388;
            if (_tmp$389.$tag === 1) {
              const _Some = _tmp$389;
              const _payload = _Some._0;
              _cont$108(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$108(_err);
        }, _err_cont$108);
        let _tmp$388;
        if (_bind$405.$tag === 1) {
          const _ok = _bind$405;
          _tmp$388 = _ok._0;
        } else {
          return _bind$405;
        }
        const _tmp$389 = _tmp$388;
        if (_tmp$389.$tag === 1) {
          const _Some = _tmp$389;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__107(_payload, bindings$67, v_assert$104, v_screenshot$105, v_page$105, v_view$104, v_stage$108, v_initial$7, _cont_param$36, _cont$108, _err_cont$108);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 109: {
        const _State_109 = _state$2;
        const _err_cont$109 = _State_109._8;
        const _cont$109 = _State_109._7;
        const v_stage$109 = _State_109._6;
        const v_view$105 = _State_109._5;
        const v_page$106 = _State_109._4;
        const v_screenshot$106 = _State_109._3;
        const v_assert$105 = _State_109._2;
        const bindings$68 = _State_109._1;
        const _cont_param$37 = _State_109._0;
        const _p$188 = "data-pods";
        const _bind$406 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$109, "getAttribute", [_p$188]);
        let _tmp$390;
        if (_bind$406.$tag === 1) {
          const _ok = _bind$406;
          _tmp$390 = _ok._0;
        } else {
          return _bind$406;
        }
        const _bind$407 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$390, (_cont_param$38) => {
          let _err;
          _L$2: {
            const _bind$408 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__108(_cont_param$38, bindings$68, v_assert$105, v_screenshot$106, v_page$106, v_view$105, v_stage$109, _cont_param$37, _cont$109, _err_cont$109));
            let _tmp$391;
            if (_bind$408.$tag === 1) {
              const _ok = _bind$408;
              _tmp$391 = _ok._0;
            } else {
              const _err$2 = _bind$408;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$392 = _tmp$391;
            if (_tmp$392.$tag === 1) {
              const _Some = _tmp$392;
              const _payload = _Some._0;
              _cont$109(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$109(_err);
        }, _err_cont$109);
        let _tmp$391;
        if (_bind$407.$tag === 1) {
          const _ok = _bind$407;
          _tmp$391 = _ok._0;
        } else {
          return _bind$407;
        }
        const _tmp$392 = _tmp$391;
        if (_tmp$392.$tag === 1) {
          const _Some = _tmp$392;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__108(_payload, bindings$68, v_assert$105, v_screenshot$106, v_page$106, v_view$105, v_stage$109, _cont_param$37, _cont$109, _err_cont$109);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 110: {
        const _State_110 = _state$2;
        const _err_cont$110 = _State_110._8;
        const _cont$110 = _State_110._7;
        const v_stage$110 = _State_110._6;
        const v_view$106 = _State_110._5;
        const v_page$107 = _State_110._4;
        const v_screenshot$107 = _State_110._3;
        const v_assert$106 = _State_110._2;
        const bindings$69 = _State_110._1;
        const _p$189 = "data-camera";
        const _bind$408 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$110, "getAttribute", [_p$189]);
        let _tmp$393;
        if (_bind$408.$tag === 1) {
          const _ok = _bind$408;
          _tmp$393 = _ok._0;
        } else {
          return _bind$408;
        }
        const _bind$409 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$393, (_cont_param$38) => {
          let _err;
          _L$2: {
            const _bind$410 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__109(_cont_param$38, bindings$69, v_assert$106, v_screenshot$107, v_page$107, v_view$106, v_stage$110, _cont$110, _err_cont$110));
            let _tmp$394;
            if (_bind$410.$tag === 1) {
              const _ok = _bind$410;
              _tmp$394 = _ok._0;
            } else {
              const _err$2 = _bind$410;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$395 = _tmp$394;
            if (_tmp$395.$tag === 1) {
              const _Some = _tmp$395;
              const _payload = _Some._0;
              _cont$110(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$110(_err);
        }, _err_cont$110);
        let _tmp$394;
        if (_bind$409.$tag === 1) {
          const _ok = _bind$409;
          _tmp$394 = _ok._0;
        } else {
          return _bind$409;
        }
        const _tmp$395 = _tmp$394;
        if (_tmp$395.$tag === 1) {
          const _Some = _tmp$395;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__109(_payload, bindings$69, v_assert$106, v_screenshot$107, v_page$107, v_view$106, v_stage$110, _cont$110, _err_cont$110);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 111: {
        const _State_111 = _state$2;
        const _err_cont$111 = _State_111._8;
        const _cont$111 = _State_111._7;
        const v_stage$111 = _State_111._6;
        const v_view$107 = _State_111._5;
        const v_page$108 = _State_111._4;
        const v_screenshot$108 = _State_111._3;
        const v_assert$107 = _State_111._2;
        const bindings$70 = _State_111._1;
        const _p$190 = "#fab-pause";
        const _bind$410 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$107, "locator", [_p$190]);
        let _tmp$396;
        if (_bind$410.$tag === 1) {
          const _ok = _bind$410;
          _tmp$396 = _ok._0;
        } else {
          return _bind$410;
        }
        const _bind$411 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$396, "click", []);
        let _tmp$397;
        if (_bind$411.$tag === 1) {
          const _ok = _bind$411;
          _tmp$397 = _ok._0;
        } else {
          return _bind$411;
        }
        const _bind$412 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$397, (_cont_param$38) => {
          let _err;
          _L$2: {
            const _bind$413 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__110(_cont_param$38, bindings$70, v_assert$107, v_screenshot$108, v_page$108, v_view$107, v_stage$111, _cont$111, _err_cont$111));
            let _tmp$398;
            if (_bind$413.$tag === 1) {
              const _ok = _bind$413;
              _tmp$398 = _ok._0;
            } else {
              const _err$2 = _bind$413;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$399 = _tmp$398;
            if (_tmp$399.$tag === 1) {
              const _Some = _tmp$399;
              const _payload = _Some._0;
              _cont$111(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$111(_err);
        }, _err_cont$111);
        let _tmp$398;
        if (_bind$412.$tag === 1) {
          const _ok = _bind$412;
          _tmp$398 = _ok._0;
        } else {
          return _bind$412;
        }
        const _tmp$399 = _tmp$398;
        if (_tmp$399.$tag === 1) {
          const _Some = _tmp$399;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__110(_payload, bindings$70, v_assert$107, v_screenshot$108, v_page$108, v_view$107, v_stage$111, _cont$111, _err_cont$111);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 112: {
        const _State_112 = _state$2;
        const _err_cont$112 = _State_112._8;
        const _cont$112 = _State_112._7;
        const v_stage$112 = _State_112._6;
        const v_view$108 = _State_112._5;
        const v_page$109 = _State_112._4;
        const v_screenshot$109 = _State_112._3;
        const v_assert$108 = _State_112._2;
        const bindings$71 = _State_112._1;
        const _p$191 = "工艺路线";
        const _bind$413 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$108, "getByText", [_p$191, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$400;
        if (_bind$413.$tag === 1) {
          const _ok = _bind$413;
          _tmp$400 = _ok._0;
        } else {
          return _bind$413;
        }
        const _bind$414 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$400, "click", []);
        let _tmp$401;
        if (_bind$414.$tag === 1) {
          const _ok = _bind$414;
          _tmp$401 = _ok._0;
        } else {
          return _bind$414;
        }
        const _bind$415 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$401, (_cont_param$38) => {
          let _err;
          _L$2: {
            const _bind$416 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__111(_cont_param$38, bindings$71, v_assert$108, v_screenshot$109, v_page$109, v_view$108, v_stage$112, _cont$112, _err_cont$112));
            let _tmp$402;
            if (_bind$416.$tag === 1) {
              const _ok = _bind$416;
              _tmp$402 = _ok._0;
            } else {
              const _err$2 = _bind$416;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$403 = _tmp$402;
            if (_tmp$403.$tag === 1) {
              const _Some = _tmp$403;
              const _payload = _Some._0;
              _cont$112(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$112(_err);
        }, _err_cont$112);
        let _tmp$402;
        if (_bind$415.$tag === 1) {
          const _ok = _bind$415;
          _tmp$402 = _ok._0;
        } else {
          return _bind$415;
        }
        const _tmp$403 = _tmp$402;
        if (_tmp$403.$tag === 1) {
          const _Some = _tmp$403;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__111(_payload, bindings$71, v_assert$108, v_screenshot$109, v_page$109, v_view$108, v_stage$112, _cont$112, _err_cont$112);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 113: {
        const _State_113 = _state$2;
        const _arg$52 = _State_113._9;
        const _err_cont$113 = _State_113._8;
        const _cont$113 = _State_113._7;
        const v_stage$113 = _State_113._6;
        const v_view$109 = _State_113._5;
        const v_page$110 = _State_113._4;
        const v_screenshot$110 = _State_113._3;
        const v_assert$109 = _State_113._2;
        const bindings$72 = _State_113._1;
        const _cont_param$38 = _State_113._0;
        const _bind$416 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$52, "ok", [_cont_param$38]);
        if (_bind$416.$tag === 1) {
          const _ok = _bind$416;
          _ok._0;
        } else {
          return _bind$416;
        }
        const _p$192 = "#fab-close-tool";
        const _bind$417 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$109, "locator", [_p$192]);
        let _tmp$404;
        if (_bind$417.$tag === 1) {
          const _ok = _bind$417;
          _tmp$404 = _ok._0;
        } else {
          return _bind$417;
        }
        const _tmp$405 = _tmp$404;
        const _p$193 = "Escape";
        const _bind$418 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$405, "press", [_p$193]);
        let _tmp$406;
        if (_bind$418.$tag === 1) {
          const _ok = _bind$418;
          _tmp$406 = _ok._0;
        } else {
          return _bind$418;
        }
        const _bind$419 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$406, (_cont_param$39) => {
          let _err;
          _L$2: {
            const _bind$420 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__112(_cont_param$39, bindings$72, v_assert$109, v_screenshot$110, v_page$110, v_view$109, v_stage$113, _cont$113, _err_cont$113));
            let _tmp$407;
            if (_bind$420.$tag === 1) {
              const _ok = _bind$420;
              _tmp$407 = _ok._0;
            } else {
              const _err$2 = _bind$420;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$408 = _tmp$407;
            if (_tmp$408.$tag === 1) {
              const _Some = _tmp$408;
              const _payload = _Some._0;
              _cont$113(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$113(_err);
        }, _err_cont$113);
        let _tmp$407;
        if (_bind$419.$tag === 1) {
          const _ok = _bind$419;
          _tmp$407 = _ok._0;
        } else {
          return _bind$419;
        }
        const _tmp$408 = _tmp$407;
        if (_tmp$408.$tag === 1) {
          const _Some = _tmp$408;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__112(_payload, bindings$72, v_assert$109, v_screenshot$110, v_page$110, v_view$109, v_stage$113, _cont$113, _err_cont$113);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 114: {
        const _State_114 = _state$2;
        const _arg$53 = _State_114._10;
        const _err_cont$114 = _State_114._9;
        const _cont$114 = _State_114._8;
        const v_previous = _State_114._7;
        const v_stage$114 = _State_114._6;
        const v_view$110 = _State_114._5;
        const v_page$111 = _State_114._4;
        const v_screenshot$111 = _State_114._3;
        const v_assert$110 = _State_114._2;
        const bindings$73 = _State_114._1;
        const _cont_param$39 = _State_114._0;
        const _bind$420 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$53, "equal", [_cont_param$39, true]);
        if (_bind$420.$tag === 1) {
          const _ok = _bind$420;
          _ok._0;
        } else {
          return _bind$420;
        }
        const _arg$54 = v_assert$110.val;
        const _bind$421 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_previous, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$73, "probes"), "probe0")]);
        let _tmp$409;
        if (_bind$421.$tag === 1) {
          const _ok = _bind$421;
          _tmp$409 = _ok._0;
        } else {
          return _bind$421;
        }
        const _bind$422 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$409, (_cont_param$40) => {
          let _err;
          _L$2: {
            const _bind$423 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__113(_cont_param$40, bindings$73, v_assert$110, v_screenshot$111, v_page$111, v_view$110, v_stage$114, _cont$114, _err_cont$114, _arg$54));
            let _tmp$410;
            if (_bind$423.$tag === 1) {
              const _ok = _bind$423;
              _tmp$410 = _ok._0;
            } else {
              const _err$2 = _bind$423;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$411 = _tmp$410;
            if (_tmp$411.$tag === 1) {
              const _Some = _tmp$411;
              const _payload = _Some._0;
              _cont$114(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$114(_err);
        }, _err_cont$114);
        let _tmp$410;
        if (_bind$422.$tag === 1) {
          const _ok = _bind$422;
          _tmp$410 = _ok._0;
        } else {
          return _bind$422;
        }
        const _tmp$411 = _tmp$410;
        if (_tmp$411.$tag === 1) {
          const _Some = _tmp$411;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__113(_payload, bindings$73, v_assert$110, v_screenshot$111, v_page$111, v_view$110, v_stage$114, _cont$114, _err_cont$114, _arg$54);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 115: {
        const _State_115 = _state$2;
        const _arg$55 = _State_115._11;
        const _err_cont$115 = _State_115._10;
        const _cont$115 = _State_115._9;
        const v_next = _State_115._8;
        const v_previous$2 = _State_115._7;
        const v_stage$115 = _State_115._6;
        const v_view$111 = _State_115._5;
        const v_page$112 = _State_115._4;
        const v_screenshot$112 = _State_115._3;
        const v_assert$111 = _State_115._2;
        const bindings$74 = _State_115._1;
        const _cont_param$40 = _State_115._0;
        const _p$194 = "20 / 20";
        const _bind$423 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$55, "equal", [_cont_param$40, _p$194]);
        if (_bind$423.$tag === 1) {
          const _ok = _bind$423;
          _ok._0;
        } else {
          return _bind$423;
        }
        const _arg$56 = v_assert$111.val;
        const _bind$424 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_next, "isDisabled", []);
        let _tmp$412;
        if (_bind$424.$tag === 1) {
          const _ok = _bind$424;
          _tmp$412 = _ok._0;
        } else {
          return _bind$424;
        }
        const _bind$425 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$412, (_cont_param$41) => {
          let _err;
          _L$2: {
            const _bind$426 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__114(_cont_param$41, bindings$74, v_assert$111, v_screenshot$112, v_page$112, v_view$111, v_stage$115, v_previous$2, _cont$115, _err_cont$115, _arg$56));
            let _tmp$413;
            if (_bind$426.$tag === 1) {
              const _ok = _bind$426;
              _tmp$413 = _ok._0;
            } else {
              const _err$2 = _bind$426;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$414 = _tmp$413;
            if (_tmp$414.$tag === 1) {
              const _Some = _tmp$414;
              const _payload = _Some._0;
              _cont$115(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$115(_err);
        }, _err_cont$115);
        let _tmp$413;
        if (_bind$425.$tag === 1) {
          const _ok = _bind$425;
          _tmp$413 = _ok._0;
        } else {
          return _bind$425;
        }
        const _tmp$414 = _tmp$413;
        if (_tmp$414.$tag === 1) {
          const _Some = _tmp$414;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__114(_payload, bindings$74, v_assert$111, v_screenshot$112, v_page$112, v_view$111, v_stage$115, v_previous$2, _cont$115, _err_cont$115, _arg$56);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 116: {
        const _State_116 = _state$2;
        const _err_cont$116 = _State_116._11;
        const _cont$116 = _State_116._10;
        const v_position = _State_116._9;
        const v_next$2 = _State_116._8;
        const v_previous$3 = _State_116._7;
        const v_stage$116 = _State_116._6;
        const v_view$112 = _State_116._5;
        const v_page$113 = _State_116._4;
        const v_screenshot$113 = _State_116._3;
        const v_assert$112 = _State_116._2;
        const bindings$75 = _State_116._1;
        const _arg$57 = v_assert$112.val;
        const _bind$426 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_position, "textContent", []);
        let _tmp$415;
        if (_bind$426.$tag === 1) {
          const _ok = _bind$426;
          _tmp$415 = _ok._0;
        } else {
          return _bind$426;
        }
        const _bind$427 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$415, (_cont_param$41) => {
          let _err;
          _L$2: {
            const _bind$428 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__115(_cont_param$41, bindings$75, v_assert$112, v_screenshot$113, v_page$113, v_view$112, v_stage$116, v_previous$3, v_next$2, _cont$116, _err_cont$116, _arg$57));
            let _tmp$416;
            if (_bind$428.$tag === 1) {
              const _ok = _bind$428;
              _tmp$416 = _ok._0;
            } else {
              const _err$2 = _bind$428;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$417 = _tmp$416;
            if (_tmp$417.$tag === 1) {
              const _Some = _tmp$417;
              const _payload = _Some._0;
              _cont$116(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$116(_err);
        }, _err_cont$116);
        let _tmp$416;
        if (_bind$427.$tag === 1) {
          const _ok = _bind$427;
          _tmp$416 = _ok._0;
        } else {
          return _bind$427;
        }
        const _tmp$417 = _tmp$416;
        if (_tmp$417.$tag === 1) {
          const _Some = _tmp$417;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__115(_payload, bindings$75, v_assert$112, v_screenshot$113, v_page$113, v_view$112, v_stage$116, v_previous$3, v_next$2, _cont$116, _err_cont$116, _arg$57);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 117: {
        const _State_117 = _state$2;
        const _err_cont$117 = _State_117._11;
        const _cont$117 = _State_117._10;
        const v_position$2 = _State_117._9;
        const v_next$3 = _State_117._8;
        const v_previous$4 = _State_117._7;
        const v_stage$117 = _State_117._6;
        const v_view$113 = _State_117._5;
        const v_page$114 = _State_117._4;
        const v_screenshot$114 = _State_117._3;
        const v_assert$113 = _State_117._2;
        const bindings$76 = _State_117._1;
        const _bind$428 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_next$3, "click", []);
        let _tmp$418;
        if (_bind$428.$tag === 1) {
          const _ok = _bind$428;
          _tmp$418 = _ok._0;
        } else {
          return _bind$428;
        }
        const _bind$429 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$418, (_cont_param$41) => {
          let _err;
          _L$2: {
            const _bind$430 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__116(_cont_param$41, bindings$76, v_assert$113, v_screenshot$114, v_page$114, v_view$113, v_stage$117, v_previous$4, v_next$3, v_position$2, _cont$117, _err_cont$117));
            let _tmp$419;
            if (_bind$430.$tag === 1) {
              const _ok = _bind$430;
              _tmp$419 = _ok._0;
            } else {
              const _err$2 = _bind$430;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$420 = _tmp$419;
            if (_tmp$420.$tag === 1) {
              const _Some = _tmp$420;
              const _payload = _Some._0;
              _cont$117(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$117(_err);
        }, _err_cont$117);
        let _tmp$419;
        if (_bind$429.$tag === 1) {
          const _ok = _bind$429;
          _tmp$419 = _ok._0;
        } else {
          return _bind$429;
        }
        const _tmp$420 = _tmp$419;
        if (_tmp$420.$tag === 1) {
          const _Some = _tmp$420;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__116(_payload, bindings$76, v_assert$113, v_screenshot$114, v_page$114, v_view$113, v_stage$117, v_previous$4, v_next$3, v_position$2, _cont$117, _err_cont$117);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 118: {
        const _State_118 = _state$2;
        const _arg$58 = _State_118._14;
        const _err_cont$118 = _State_118._13;
        const _cont$118 = _State_118._12;
        const v_position$3 = _State_118._11;
        const v_next$4 = _State_118._10;
        const v_previous$5 = _State_118._9;
        const v_before_lots = _State_118._8;
        const v_itinerary = _State_118._7;
        const v_stage$118 = _State_118._6;
        const v_view$114 = _State_118._5;
        const v_page$115 = _State_118._4;
        const v_screenshot$115 = _State_118._3;
        const v_assert$114 = _State_118._2;
        const bindings$77 = _State_118._1;
        const _cont_param$41 = _State_118._0;
        const _bind$430 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$58, "equal", [_cont_param$41, v_before_lots]);
        if (_bind$430.$tag === 1) {
          const _ok = _bind$430;
          _ok._0;
        } else {
          return _bind$430;
        }
        const _p$195 = "button";
        const _p$196 = "划片贴装与封装";
        const _bind$431 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_itinerary, "getByRole", [_p$195, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$196 }], 1))]);
        let _tmp$421;
        if (_bind$431.$tag === 1) {
          const _ok = _bind$431;
          _tmp$421 = _ok._0;
        } else {
          return _bind$431;
        }
        const _bind$432 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$421, "click", []);
        let _tmp$422;
        if (_bind$432.$tag === 1) {
          const _ok = _bind$432;
          _tmp$422 = _ok._0;
        } else {
          return _bind$432;
        }
        const _bind$433 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$422, (_cont_param$42) => {
          let _err;
          _L$2: {
            const _bind$434 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__117(_cont_param$42, bindings$77, v_assert$114, v_screenshot$115, v_page$115, v_view$114, v_stage$118, v_previous$5, v_next$4, v_position$3, _cont$118, _err_cont$118));
            let _tmp$423;
            if (_bind$434.$tag === 1) {
              const _ok = _bind$434;
              _tmp$423 = _ok._0;
            } else {
              const _err$2 = _bind$434;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$424 = _tmp$423;
            if (_tmp$424.$tag === 1) {
              const _Some = _tmp$424;
              const _payload = _Some._0;
              _cont$118(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$118(_err);
        }, _err_cont$118);
        let _tmp$423;
        if (_bind$433.$tag === 1) {
          const _ok = _bind$433;
          _tmp$423 = _ok._0;
        } else {
          return _bind$433;
        }
        const _tmp$424 = _tmp$423;
        if (_tmp$424.$tag === 1) {
          const _Some = _tmp$424;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__117(_payload, bindings$77, v_assert$114, v_screenshot$115, v_page$115, v_view$114, v_stage$118, v_previous$5, v_next$4, v_position$3, _cont$118, _err_cont$118);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 119: {
        const _State_119 = _state$2;
        const _err_cont$119 = _State_119._13;
        const _cont$119 = _State_119._12;
        const v_position$4 = _State_119._11;
        const v_next$5 = _State_119._10;
        const v_previous$6 = _State_119._9;
        const v_before_lots$2 = _State_119._8;
        const v_itinerary$2 = _State_119._7;
        const v_stage$119 = _State_119._6;
        const v_view$115 = _State_119._5;
        const v_page$116 = _State_119._4;
        const v_screenshot$116 = _State_119._3;
        const v_assert$115 = _State_119._2;
        const bindings$78 = _State_119._1;
        const _arg$59 = v_assert$115.val;
        const _p$197 = "data-pods";
        const _bind$434 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$119, "getAttribute", [_p$197]);
        let _tmp$425;
        if (_bind$434.$tag === 1) {
          const _ok = _bind$434;
          _tmp$425 = _ok._0;
        } else {
          return _bind$434;
        }
        const _bind$435 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$425, (_cont_param$42) => {
          let _err;
          _L$2: {
            const _bind$436 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__118(_cont_param$42, bindings$78, v_assert$115, v_screenshot$116, v_page$116, v_view$115, v_stage$119, v_itinerary$2, v_before_lots$2, v_previous$6, v_next$5, v_position$4, _cont$119, _err_cont$119, _arg$59));
            let _tmp$426;
            if (_bind$436.$tag === 1) {
              const _ok = _bind$436;
              _tmp$426 = _ok._0;
            } else {
              const _err$2 = _bind$436;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$427 = _tmp$426;
            if (_tmp$427.$tag === 1) {
              const _Some = _tmp$427;
              const _payload = _Some._0;
              _cont$119(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$119(_err);
        }, _err_cont$119);
        let _tmp$426;
        if (_bind$435.$tag === 1) {
          const _ok = _bind$435;
          _tmp$426 = _ok._0;
        } else {
          return _bind$435;
        }
        const _tmp$427 = _tmp$426;
        if (_tmp$427.$tag === 1) {
          const _Some = _tmp$427;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__118(_payload, bindings$78, v_assert$115, v_screenshot$116, v_page$116, v_view$115, v_stage$119, v_itinerary$2, v_before_lots$2, v_previous$6, v_next$5, v_position$4, _cont$119, _err_cont$119, _arg$59);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 120: {
        const _State_120 = _state$2;
        const _arg$60 = _State_120._15;
        const _err_cont$120 = _State_120._14;
        const _cont$120 = _State_120._13;
        const v_position$5 = _State_120._12;
        const v_next$6 = _State_120._11;
        const v_previous$7 = _State_120._10;
        const v_before_lots$3 = _State_120._9;
        const v_before_route_inspection = _State_120._8;
        const v_itinerary$3 = _State_120._7;
        const v_stage$120 = _State_120._6;
        const v_view$116 = _State_120._5;
        const v_page$117 = _State_120._4;
        const v_screenshot$117 = _State_120._3;
        const v_assert$116 = _State_120._2;
        const bindings$79 = _State_120._1;
        const _cont_param$42 = _State_120._0;
        const _bind$436 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$60, "ok", [_cont_param$42]);
        if (_bind$436.$tag === 1) {
          const _ok = _bind$436;
          _ok._0;
        } else {
          return _bind$436;
        }
        const _p$198 = `#fab-stage[data-camera=\"${_M0FP36vectie14moontown_2dweb6bridge4text(v_before_route_inspection)}\"]`;
        const _bind$437 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$116, "locator", [_p$198]);
        let _tmp$428;
        if (_bind$437.$tag === 1) {
          const _ok = _bind$437;
          _tmp$428 = _ok._0;
        } else {
          return _bind$437;
        }
        const _bind$438 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$428, "waitFor", []);
        let _tmp$429;
        if (_bind$438.$tag === 1) {
          const _ok = _bind$438;
          _tmp$429 = _ok._0;
        } else {
          return _bind$438;
        }
        const _bind$439 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$429, (_cont_param$43) => {
          let _err;
          _L$2: {
            const _bind$440 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__119(_cont_param$43, bindings$79, v_assert$116, v_screenshot$117, v_page$117, v_view$116, v_stage$120, v_itinerary$3, v_before_lots$3, v_previous$7, v_next$6, v_position$5, _cont$120, _err_cont$120));
            let _tmp$430;
            if (_bind$440.$tag === 1) {
              const _ok = _bind$440;
              _tmp$430 = _ok._0;
            } else {
              const _err$2 = _bind$440;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$431 = _tmp$430;
            if (_tmp$431.$tag === 1) {
              const _Some = _tmp$431;
              const _payload = _Some._0;
              _cont$120(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$120(_err);
        }, _err_cont$120);
        let _tmp$430;
        if (_bind$439.$tag === 1) {
          const _ok = _bind$439;
          _tmp$430 = _ok._0;
        } else {
          return _bind$439;
        }
        const _tmp$431 = _tmp$430;
        if (_tmp$431.$tag === 1) {
          const _Some = _tmp$431;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__119(_payload, bindings$79, v_assert$116, v_screenshot$117, v_page$117, v_view$116, v_stage$120, v_itinerary$3, v_before_lots$3, v_previous$7, v_next$6, v_position$5, _cont$120, _err_cont$120);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 121: {
        const _State_121 = _state$2;
        const _err_cont$121 = _State_121._15;
        const _cont$121 = _State_121._14;
        const v_position$6 = _State_121._13;
        const v_next$7 = _State_121._12;
        const v_previous$8 = _State_121._11;
        const v_develop = _State_121._10;
        const v_before_lots$4 = _State_121._9;
        const v_before_route_inspection$2 = _State_121._8;
        const v_itinerary$4 = _State_121._7;
        const v_stage$121 = _State_121._6;
        const v_view$117 = _State_121._5;
        const v_page$118 = _State_121._4;
        const v_screenshot$118 = _State_121._3;
        const v_assert$117 = _State_121._2;
        const bindings$80 = _State_121._1;
        const _arg$61 = v_assert$117.val;
        const _bind$440 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_develop, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$80, "probes"), "probe0")]);
        let _tmp$432;
        if (_bind$440.$tag === 1) {
          const _ok = _bind$440;
          _tmp$432 = _ok._0;
        } else {
          return _bind$440;
        }
        const _bind$441 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$432, (_cont_param$43) => {
          let _err;
          _L$2: {
            const _bind$442 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__120(_cont_param$43, bindings$80, v_assert$117, v_screenshot$118, v_page$118, v_view$117, v_stage$121, v_itinerary$4, v_before_route_inspection$2, v_before_lots$4, v_previous$8, v_next$7, v_position$6, _cont$121, _err_cont$121, _arg$61));
            let _tmp$433;
            if (_bind$442.$tag === 1) {
              const _ok = _bind$442;
              _tmp$433 = _ok._0;
            } else {
              const _err$2 = _bind$442;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$434 = _tmp$433;
            if (_tmp$434.$tag === 1) {
              const _Some = _tmp$434;
              const _payload = _Some._0;
              _cont$121(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$121(_err);
        }, _err_cont$121);
        let _tmp$433;
        if (_bind$441.$tag === 1) {
          const _ok = _bind$441;
          _tmp$433 = _ok._0;
        } else {
          return _bind$441;
        }
        const _tmp$434 = _tmp$433;
        if (_tmp$434.$tag === 1) {
          const _Some = _tmp$434;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__120(_payload, bindings$80, v_assert$117, v_screenshot$118, v_page$118, v_view$117, v_stage$121, v_itinerary$4, v_before_route_inspection$2, v_before_lots$4, v_previous$8, v_next$7, v_position$6, _cont$121, _err_cont$121, _arg$61);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 122: {
        const _State_122 = _state$2;
        const _arg$62 = _State_122._16;
        const _err_cont$122 = _State_122._15;
        const _cont$122 = _State_122._14;
        const v_position$7 = _State_122._13;
        const v_next$8 = _State_122._12;
        const v_previous$9 = _State_122._11;
        const v_develop$2 = _State_122._10;
        const v_before_lots$5 = _State_122._9;
        const v_before_route_inspection$3 = _State_122._8;
        const v_itinerary$5 = _State_122._7;
        const v_stage$122 = _State_122._6;
        const v_view$118 = _State_122._5;
        const v_page$119 = _State_122._4;
        const v_screenshot$119 = _State_122._3;
        const v_assert$118 = _State_122._2;
        const bindings$81 = _State_122._1;
        const _cont_param$43 = _State_122._0;
        const _tmp$435 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$199 = "注入掩模烘烤与显影";
        const _p$200 = "";
        const _bind$442 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$62, "match", [_cont_param$43, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$435, [_p$199, _p$200])]);
        if (_bind$442.$tag === 1) {
          const _ok = _bind$442;
          _ok._0;
        } else {
          return _bind$442;
        }
        const _p$201 = "#fab-close-tool";
        const _bind$443 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$118, "locator", [_p$201]);
        let _tmp$436;
        if (_bind$443.$tag === 1) {
          const _ok = _bind$443;
          _tmp$436 = _ok._0;
        } else {
          return _bind$443;
        }
        const _tmp$437 = _tmp$436;
        const _p$202 = "Escape";
        const _bind$444 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$437, "press", [_p$202]);
        let _tmp$438;
        if (_bind$444.$tag === 1) {
          const _ok = _bind$444;
          _tmp$438 = _ok._0;
        } else {
          return _bind$444;
        }
        const _bind$445 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$438, (_cont_param$44) => {
          let _err;
          _L$2: {
            const _bind$446 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__121(_cont_param$44, bindings$81, v_assert$118, v_screenshot$119, v_page$119, v_view$118, v_stage$122, v_itinerary$5, v_before_route_inspection$3, v_before_lots$5, v_develop$2, v_previous$9, v_next$8, v_position$7, _cont$122, _err_cont$122));
            let _tmp$439;
            if (_bind$446.$tag === 1) {
              const _ok = _bind$446;
              _tmp$439 = _ok._0;
            } else {
              const _err$2 = _bind$446;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$440 = _tmp$439;
            if (_tmp$440.$tag === 1) {
              const _Some = _tmp$440;
              const _payload = _Some._0;
              _cont$122(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$122(_err);
        }, _err_cont$122);
        let _tmp$439;
        if (_bind$445.$tag === 1) {
          const _ok = _bind$445;
          _tmp$439 = _ok._0;
        } else {
          return _bind$445;
        }
        const _tmp$440 = _tmp$439;
        if (_tmp$440.$tag === 1) {
          const _Some = _tmp$440;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__121(_payload, bindings$81, v_assert$118, v_screenshot$119, v_page$119, v_view$118, v_stage$122, v_itinerary$5, v_before_route_inspection$3, v_before_lots$5, v_develop$2, v_previous$9, v_next$8, v_position$7, _cont$122, _err_cont$122);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 123: {
        const _State_123 = _state$2;
        const _err_cont$123 = _State_123._15;
        const _cont$123 = _State_123._14;
        const v_position$8 = _State_123._13;
        const v_next$9 = _State_123._12;
        const v_previous$10 = _State_123._11;
        const v_develop$3 = _State_123._10;
        const v_before_lots$6 = _State_123._9;
        const v_before_route_inspection$4 = _State_123._8;
        const v_itinerary$6 = _State_123._7;
        const v_stage$123 = _State_123._6;
        const v_view$119 = _State_123._5;
        const v_page$120 = _State_123._4;
        const v_screenshot$120 = _State_123._3;
        const v_assert$119 = _State_123._2;
        const bindings$82 = _State_123._1;
        const _arg$63 = v_assert$119.val;
        const _p$203 = "#fab-tool-name";
        const _bind$446 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$119, "locator", [_p$203]);
        let _tmp$441;
        if (_bind$446.$tag === 1) {
          const _ok = _bind$446;
          _tmp$441 = _ok._0;
        } else {
          return _bind$446;
        }
        const _bind$447 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$441, "textContent", []);
        let _tmp$442;
        if (_bind$447.$tag === 1) {
          const _ok = _bind$447;
          _tmp$442 = _ok._0;
        } else {
          return _bind$447;
        }
        const _bind$448 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$442, (_cont_param$44) => {
          let _err;
          _L$2: {
            const _bind$449 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__122(_cont_param$44, bindings$82, v_assert$119, v_screenshot$120, v_page$120, v_view$119, v_stage$123, v_itinerary$6, v_before_route_inspection$4, v_before_lots$6, v_develop$3, v_previous$10, v_next$9, v_position$8, _cont$123, _err_cont$123, _arg$63));
            let _tmp$443;
            if (_bind$449.$tag === 1) {
              const _ok = _bind$449;
              _tmp$443 = _ok._0;
            } else {
              const _err$2 = _bind$449;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$444 = _tmp$443;
            if (_tmp$444.$tag === 1) {
              const _Some = _tmp$444;
              const _payload = _Some._0;
              _cont$123(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$123(_err);
        }, _err_cont$123);
        let _tmp$443;
        if (_bind$448.$tag === 1) {
          const _ok = _bind$448;
          _tmp$443 = _ok._0;
        } else {
          return _bind$448;
        }
        const _tmp$444 = _tmp$443;
        if (_tmp$444.$tag === 1) {
          const _Some = _tmp$444;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__122(_payload, bindings$82, v_assert$119, v_screenshot$120, v_page$120, v_view$119, v_stage$123, v_itinerary$6, v_before_route_inspection$4, v_before_lots$6, v_develop$3, v_previous$10, v_next$9, v_position$8, _cont$123, _err_cont$123, _arg$63);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 124: {
        const _State_124 = _state$2;
        const _err_cont$124 = _State_124._15;
        const _cont$124 = _State_124._14;
        const v_position$9 = _State_124._13;
        const v_next$10 = _State_124._12;
        const v_previous$11 = _State_124._11;
        const v_develop$4 = _State_124._10;
        const v_before_lots$7 = _State_124._9;
        const v_before_route_inspection$5 = _State_124._8;
        const v_itinerary$7 = _State_124._7;
        const v_stage$124 = _State_124._6;
        const v_view$120 = _State_124._5;
        const v_page$121 = _State_124._4;
        const v_screenshot$121 = _State_124._3;
        const v_assert$120 = _State_124._2;
        const bindings$83 = _State_124._1;
        const _p$204 = "#fab-stage[data-machine=\"CT-08\"][data-process-step=\"2\"][data-cover-lift=\"1.000\"]";
        const _bind$449 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$120, "locator", [_p$204]);
        let _tmp$445;
        if (_bind$449.$tag === 1) {
          const _ok = _bind$449;
          _tmp$445 = _ok._0;
        } else {
          return _bind$449;
        }
        const _bind$450 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$445, "waitFor", []);
        let _tmp$446;
        if (_bind$450.$tag === 1) {
          const _ok = _bind$450;
          _tmp$446 = _ok._0;
        } else {
          return _bind$450;
        }
        const _bind$451 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$446, (_cont_param$44) => {
          let _err;
          _L$2: {
            const _bind$452 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__123(_cont_param$44, bindings$83, v_assert$120, v_screenshot$121, v_page$121, v_view$120, v_stage$124, v_itinerary$7, v_before_route_inspection$5, v_before_lots$7, v_develop$4, v_previous$11, v_next$10, v_position$9, _cont$124, _err_cont$124));
            let _tmp$447;
            if (_bind$452.$tag === 1) {
              const _ok = _bind$452;
              _tmp$447 = _ok._0;
            } else {
              const _err$2 = _bind$452;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$448 = _tmp$447;
            if (_tmp$448.$tag === 1) {
              const _Some = _tmp$448;
              const _payload = _Some._0;
              _cont$124(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$124(_err);
        }, _err_cont$124);
        let _tmp$447;
        if (_bind$451.$tag === 1) {
          const _ok = _bind$451;
          _tmp$447 = _ok._0;
        } else {
          return _bind$451;
        }
        const _tmp$448 = _tmp$447;
        if (_tmp$448.$tag === 1) {
          const _Some = _tmp$448;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__123(_payload, bindings$83, v_assert$120, v_screenshot$121, v_page$121, v_view$120, v_stage$124, v_itinerary$7, v_before_route_inspection$5, v_before_lots$7, v_develop$4, v_previous$11, v_next$10, v_position$9, _cont$124, _err_cont$124);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 125: {
        const _State_125 = _state$2;
        const _arg$64 = _State_125._16;
        const _err_cont$125 = _State_125._15;
        const _cont$125 = _State_125._14;
        const v_position$10 = _State_125._13;
        const v_next$11 = _State_125._12;
        const v_previous$12 = _State_125._11;
        const v_develop$5 = _State_125._10;
        const v_before_lots$8 = _State_125._9;
        const v_before_route_inspection$6 = _State_125._8;
        const v_itinerary$8 = _State_125._7;
        const v_stage$125 = _State_125._6;
        const v_view$121 = _State_125._5;
        const v_page$122 = _State_125._4;
        const v_screenshot$122 = _State_125._3;
        const v_assert$121 = _State_125._2;
        const bindings$84 = _State_125._1;
        const _cont_param$44 = _State_125._0;
        const _bind$452 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$64, "ok", [_cont_param$44]);
        if (_bind$452.$tag === 1) {
          const _ok = _bind$452;
          _ok._0;
        } else {
          return _bind$452;
        }
        const _bind$453 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_develop$5, "click", []);
        let _tmp$449;
        if (_bind$453.$tag === 1) {
          const _ok = _bind$453;
          _tmp$449 = _ok._0;
        } else {
          return _bind$453;
        }
        const _bind$454 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$449, (_cont_param$45) => {
          let _err;
          _L$2: {
            const _bind$455 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__124(_cont_param$45, bindings$84, v_assert$121, v_screenshot$122, v_page$122, v_view$121, v_stage$125, v_itinerary$8, v_before_route_inspection$6, v_before_lots$8, v_develop$5, v_previous$12, v_next$11, v_position$10, _cont$125, _err_cont$125));
            let _tmp$450;
            if (_bind$455.$tag === 1) {
              const _ok = _bind$455;
              _tmp$450 = _ok._0;
            } else {
              const _err$2 = _bind$455;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$451 = _tmp$450;
            if (_tmp$451.$tag === 1) {
              const _Some = _tmp$451;
              const _payload = _Some._0;
              _cont$125(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$125(_err);
        }, _err_cont$125);
        let _tmp$450;
        if (_bind$454.$tag === 1) {
          const _ok = _bind$454;
          _tmp$450 = _ok._0;
        } else {
          return _bind$454;
        }
        const _tmp$451 = _tmp$450;
        if (_tmp$451.$tag === 1) {
          const _Some = _tmp$451;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__124(_payload, bindings$84, v_assert$121, v_screenshot$122, v_page$122, v_view$121, v_stage$125, v_itinerary$8, v_before_route_inspection$6, v_before_lots$8, v_develop$5, v_previous$12, v_next$11, v_position$10, _cont$125, _err_cont$125);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 126: {
        const _State_126 = _state$2;
        const _err_cont$126 = _State_126._16;
        const _cont$126 = _State_126._15;
        const v_position$11 = _State_126._14;
        const v_next$12 = _State_126._13;
        const v_previous$13 = _State_126._12;
        const v_develop$6 = _State_126._11;
        const v_coat = _State_126._10;
        const v_before_lots$9 = _State_126._9;
        const v_before_route_inspection$7 = _State_126._8;
        const v_itinerary$9 = _State_126._7;
        const v_stage$126 = _State_126._6;
        const v_view$122 = _State_126._5;
        const v_page$123 = _State_126._4;
        const v_screenshot$123 = _State_126._3;
        const v_assert$122 = _State_126._2;
        const bindings$85 = _State_126._1;
        const _arg$65 = v_assert$122.val;
        const _bind$455 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_coat, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$85, "probes"), "probe0")]);
        let _tmp$452;
        if (_bind$455.$tag === 1) {
          const _ok = _bind$455;
          _tmp$452 = _ok._0;
        } else {
          return _bind$455;
        }
        const _bind$456 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$452, (_cont_param$45) => {
          let _err;
          _L$2: {
            const _bind$457 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__125(_cont_param$45, bindings$85, v_assert$122, v_screenshot$123, v_page$123, v_view$122, v_stage$126, v_itinerary$9, v_before_route_inspection$7, v_before_lots$9, v_develop$6, v_previous$13, v_next$12, v_position$11, _cont$126, _err_cont$126, _arg$65));
            let _tmp$453;
            if (_bind$457.$tag === 1) {
              const _ok = _bind$457;
              _tmp$453 = _ok._0;
            } else {
              const _err$2 = _bind$457;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$454 = _tmp$453;
            if (_tmp$454.$tag === 1) {
              const _Some = _tmp$454;
              const _payload = _Some._0;
              _cont$126(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$126(_err);
        }, _err_cont$126);
        let _tmp$453;
        if (_bind$456.$tag === 1) {
          const _ok = _bind$456;
          _tmp$453 = _ok._0;
        } else {
          return _bind$456;
        }
        const _tmp$454 = _tmp$453;
        if (_tmp$454.$tag === 1) {
          const _Some = _tmp$454;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__125(_payload, bindings$85, v_assert$122, v_screenshot$123, v_page$123, v_view$122, v_stage$126, v_itinerary$9, v_before_route_inspection$7, v_before_lots$9, v_develop$6, v_previous$13, v_next$12, v_position$11, _cont$126, _err_cont$126, _arg$65);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 127: {
        const _State_127 = _state$2;
        const _arg$66 = _State_127._17;
        const _err_cont$127 = _State_127._16;
        const _cont$127 = _State_127._15;
        const v_position$12 = _State_127._14;
        const v_next$13 = _State_127._13;
        const v_previous$14 = _State_127._12;
        const v_develop$7 = _State_127._11;
        const v_coat$2 = _State_127._10;
        const v_before_lots$10 = _State_127._9;
        const v_before_route_inspection$8 = _State_127._8;
        const v_itinerary$10 = _State_127._7;
        const v_stage$127 = _State_127._6;
        const v_view$123 = _State_127._5;
        const v_page$124 = _State_127._4;
        const v_screenshot$124 = _State_127._3;
        const v_assert$123 = _State_127._2;
        const bindings$86 = _State_127._1;
        const _cont_param$45 = _State_127._0;
        const _p$205 = "11 / 20";
        const _bind$457 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$66, "equal", [_cont_param$45, _p$205]);
        if (_bind$457.$tag === 1) {
          const _ok = _bind$457;
          _ok._0;
        } else {
          return _bind$457;
        }
        const _p$206 = "button";
        const _p$207 = "返回洁净室";
        const _bind$458 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$123, "getByRole", [_p$206, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$207 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$455;
        if (_bind$458.$tag === 1) {
          const _ok = _bind$458;
          _tmp$455 = _ok._0;
        } else {
          return _bind$458;
        }
        const _bind$459 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$455, "click", []);
        let _tmp$456;
        if (_bind$459.$tag === 1) {
          const _ok = _bind$459;
          _tmp$456 = _ok._0;
        } else {
          return _bind$459;
        }
        const _bind$460 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$456, (_cont_param$46) => {
          let _err;
          _L$2: {
            const _bind$461 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__126(_cont_param$46, bindings$86, v_assert$123, v_screenshot$124, v_page$124, v_view$123, v_stage$127, v_itinerary$10, v_before_route_inspection$8, v_before_lots$10, v_coat$2, v_develop$7, v_previous$14, v_next$13, v_position$12, _cont$127, _err_cont$127));
            let _tmp$457;
            if (_bind$461.$tag === 1) {
              const _ok = _bind$461;
              _tmp$457 = _ok._0;
            } else {
              const _err$2 = _bind$461;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$458 = _tmp$457;
            if (_tmp$458.$tag === 1) {
              const _Some = _tmp$458;
              const _payload = _Some._0;
              _cont$127(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$127(_err);
        }, _err_cont$127);
        let _tmp$457;
        if (_bind$460.$tag === 1) {
          const _ok = _bind$460;
          _tmp$457 = _ok._0;
        } else {
          return _bind$460;
        }
        const _tmp$458 = _tmp$457;
        if (_tmp$458.$tag === 1) {
          const _Some = _tmp$458;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__126(_payload, bindings$86, v_assert$123, v_screenshot$124, v_page$124, v_view$123, v_stage$127, v_itinerary$10, v_before_route_inspection$8, v_before_lots$10, v_coat$2, v_develop$7, v_previous$14, v_next$13, v_position$12, _cont$127, _err_cont$127);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 128: {
        const _State_128 = _state$2;
        const _arg$67 = _State_128._17;
        const _err_cont$128 = _State_128._16;
        const _cont$128 = _State_128._15;
        const v_position$13 = _State_128._14;
        const v_next$14 = _State_128._13;
        const v_previous$15 = _State_128._12;
        const v_develop$8 = _State_128._11;
        const v_coat$3 = _State_128._10;
        const v_before_lots$11 = _State_128._9;
        const v_before_route_inspection$9 = _State_128._8;
        const v_itinerary$11 = _State_128._7;
        const v_stage$128 = _State_128._6;
        const v_view$124 = _State_128._5;
        const v_page$125 = _State_128._4;
        const v_screenshot$125 = _State_128._3;
        const v_assert$124 = _State_128._2;
        const bindings$87 = _State_128._1;
        const _cont_param$46 = _State_128._0;
        const _p$208 = "LI-03";
        const _bind$461 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$67, "equal", [_cont_param$46, _p$208]);
        if (_bind$461.$tag === 1) {
          const _ok = _bind$461;
          _ok._0;
        } else {
          return _bind$461;
        }
        const _arg$68 = v_assert$124.val;
        const _bind$462 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_position$13, "textContent", []);
        let _tmp$459;
        if (_bind$462.$tag === 1) {
          const _ok = _bind$462;
          _tmp$459 = _ok._0;
        } else {
          return _bind$462;
        }
        const _bind$463 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$459, (_cont_param$47) => {
          let _err;
          _L$2: {
            const _bind$464 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__127(_cont_param$47, bindings$87, v_assert$124, v_screenshot$125, v_page$125, v_view$124, v_stage$128, v_itinerary$11, v_before_route_inspection$9, v_before_lots$11, v_coat$3, v_develop$8, v_previous$15, v_next$14, v_position$13, _cont$128, _err_cont$128, _arg$68));
            let _tmp$460;
            if (_bind$464.$tag === 1) {
              const _ok = _bind$464;
              _tmp$460 = _ok._0;
            } else {
              const _err$2 = _bind$464;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$461 = _tmp$460;
            if (_tmp$461.$tag === 1) {
              const _Some = _tmp$461;
              const _payload = _Some._0;
              _cont$128(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$128(_err);
        }, _err_cont$128);
        let _tmp$460;
        if (_bind$463.$tag === 1) {
          const _ok = _bind$463;
          _tmp$460 = _ok._0;
        } else {
          return _bind$463;
        }
        const _tmp$461 = _tmp$460;
        if (_tmp$461.$tag === 1) {
          const _Some = _tmp$461;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__127(_payload, bindings$87, v_assert$124, v_screenshot$125, v_page$125, v_view$124, v_stage$128, v_itinerary$11, v_before_route_inspection$9, v_before_lots$11, v_coat$3, v_develop$8, v_previous$15, v_next$14, v_position$13, _cont$128, _err_cont$128, _arg$68);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 129: {
        const _State_129 = _state$2;
        const _err_cont$129 = _State_129._16;
        const _cont$129 = _State_129._15;
        const v_position$14 = _State_129._14;
        const v_next$15 = _State_129._13;
        const v_previous$16 = _State_129._12;
        const v_develop$9 = _State_129._11;
        const v_coat$4 = _State_129._10;
        const v_before_lots$12 = _State_129._9;
        const v_before_route_inspection$10 = _State_129._8;
        const v_itinerary$12 = _State_129._7;
        const v_stage$129 = _State_129._6;
        const v_view$125 = _State_129._5;
        const v_page$126 = _State_129._4;
        const v_screenshot$126 = _State_129._3;
        const v_assert$125 = _State_129._2;
        const bindings$88 = _State_129._1;
        const _arg$69 = v_assert$125.val;
        const _p$209 = "data-machine";
        const _bind$464 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$129, "getAttribute", [_p$209]);
        let _tmp$462;
        if (_bind$464.$tag === 1) {
          const _ok = _bind$464;
          _tmp$462 = _ok._0;
        } else {
          return _bind$464;
        }
        const _bind$465 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$462, (_cont_param$47) => {
          let _err;
          _L$2: {
            const _bind$466 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__128(_cont_param$47, bindings$88, v_assert$125, v_screenshot$126, v_page$126, v_view$125, v_stage$129, v_itinerary$12, v_before_route_inspection$10, v_before_lots$12, v_coat$4, v_develop$9, v_previous$16, v_next$15, v_position$14, _cont$129, _err_cont$129, _arg$69));
            let _tmp$463;
            if (_bind$466.$tag === 1) {
              const _ok = _bind$466;
              _tmp$463 = _ok._0;
            } else {
              const _err$2 = _bind$466;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$464 = _tmp$463;
            if (_tmp$464.$tag === 1) {
              const _Some = _tmp$464;
              const _payload = _Some._0;
              _cont$129(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$129(_err);
        }, _err_cont$129);
        let _tmp$463;
        if (_bind$465.$tag === 1) {
          const _ok = _bind$465;
          _tmp$463 = _ok._0;
        } else {
          return _bind$465;
        }
        const _tmp$464 = _tmp$463;
        if (_tmp$464.$tag === 1) {
          const _Some = _tmp$464;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__128(_payload, bindings$88, v_assert$125, v_screenshot$126, v_page$126, v_view$125, v_stage$129, v_itinerary$12, v_before_route_inspection$10, v_before_lots$12, v_coat$4, v_develop$9, v_previous$16, v_next$15, v_position$14, _cont$129, _err_cont$129, _arg$69);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 130: {
        const _State_130 = _state$2;
        const _arg$70 = _State_130._17;
        const _err_cont$130 = _State_130._16;
        const _cont$130 = _State_130._15;
        const v_position$15 = _State_130._14;
        const v_next$16 = _State_130._13;
        const v_previous$17 = _State_130._12;
        const v_develop$10 = _State_130._11;
        const v_coat$5 = _State_130._10;
        const v_before_lots$13 = _State_130._9;
        const v_before_route_inspection$11 = _State_130._8;
        const v_itinerary$13 = _State_130._7;
        const v_stage$130 = _State_130._6;
        const v_view$126 = _State_130._5;
        const v_page$127 = _State_130._4;
        const v_screenshot$127 = _State_130._3;
        const v_assert$126 = _State_130._2;
        const bindings$89 = _State_130._1;
        const _cont_param$47 = _State_130._0;
        const _p$210 = "12 / 20";
        const _bind$466 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$70, "equal", [_cont_param$47, _p$210]);
        if (_bind$466.$tag === 1) {
          const _ok = _bind$466;
          _ok._0;
        } else {
          return _bind$466;
        }
        const _bind$467 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_previous$17, "click", []);
        let _tmp$465;
        if (_bind$467.$tag === 1) {
          const _ok = _bind$467;
          _tmp$465 = _ok._0;
        } else {
          return _bind$467;
        }
        const _bind$468 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$465, (_cont_param$48) => {
          let _err;
          _L$2: {
            const _bind$469 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__129(_cont_param$48, bindings$89, v_assert$126, v_screenshot$127, v_page$127, v_view$126, v_stage$130, v_itinerary$13, v_before_route_inspection$11, v_before_lots$13, v_coat$5, v_develop$10, v_previous$17, v_next$16, v_position$15, _cont$130, _err_cont$130));
            let _tmp$466;
            if (_bind$469.$tag === 1) {
              const _ok = _bind$469;
              _tmp$466 = _ok._0;
            } else {
              const _err$2 = _bind$469;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$467 = _tmp$466;
            if (_tmp$467.$tag === 1) {
              const _Some = _tmp$467;
              const _payload = _Some._0;
              _cont$130(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$130(_err);
        }, _err_cont$130);
        let _tmp$466;
        if (_bind$468.$tag === 1) {
          const _ok = _bind$468;
          _tmp$466 = _ok._0;
        } else {
          return _bind$468;
        }
        const _tmp$467 = _tmp$466;
        if (_tmp$467.$tag === 1) {
          const _Some = _tmp$467;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__129(_payload, bindings$89, v_assert$126, v_screenshot$127, v_page$127, v_view$126, v_stage$130, v_itinerary$13, v_before_route_inspection$11, v_before_lots$13, v_coat$5, v_develop$10, v_previous$17, v_next$16, v_position$15, _cont$130, _err_cont$130);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 131: {
        const _State_131 = _state$2;
        const _err_cont$131 = _State_131._16;
        const _cont$131 = _State_131._15;
        const v_position$16 = _State_131._14;
        const v_next$17 = _State_131._13;
        const v_previous$18 = _State_131._12;
        const v_develop$11 = _State_131._11;
        const v_coat$6 = _State_131._10;
        const v_before_lots$14 = _State_131._9;
        const v_before_route_inspection$12 = _State_131._8;
        const v_itinerary$14 = _State_131._7;
        const v_stage$131 = _State_131._6;
        const v_view$127 = _State_131._5;
        const v_page$128 = _State_131._4;
        const v_screenshot$128 = _State_131._3;
        const v_assert$127 = _State_131._2;
        const bindings$90 = _State_131._1;
        const _arg$71 = v_assert$127.val;
        const _bind$469 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_position$16, "textContent", []);
        let _tmp$468;
        if (_bind$469.$tag === 1) {
          const _ok = _bind$469;
          _tmp$468 = _ok._0;
        } else {
          return _bind$469;
        }
        const _bind$470 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$468, (_cont_param$48) => {
          let _err;
          _L$2: {
            const _bind$471 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__130(_cont_param$48, bindings$90, v_assert$127, v_screenshot$128, v_page$128, v_view$127, v_stage$131, v_itinerary$14, v_before_route_inspection$12, v_before_lots$14, v_coat$6, v_develop$11, v_previous$18, v_next$17, v_position$16, _cont$131, _err_cont$131, _arg$71));
            let _tmp$469;
            if (_bind$471.$tag === 1) {
              const _ok = _bind$471;
              _tmp$469 = _ok._0;
            } else {
              const _err$2 = _bind$471;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$470 = _tmp$469;
            if (_tmp$470.$tag === 1) {
              const _Some = _tmp$470;
              const _payload = _Some._0;
              _cont$131(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$131(_err);
        }, _err_cont$131);
        let _tmp$469;
        if (_bind$470.$tag === 1) {
          const _ok = _bind$470;
          _tmp$469 = _ok._0;
        } else {
          return _bind$470;
        }
        const _tmp$470 = _tmp$469;
        if (_tmp$470.$tag === 1) {
          const _Some = _tmp$470;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__130(_payload, bindings$90, v_assert$127, v_screenshot$128, v_page$128, v_view$127, v_stage$131, v_itinerary$14, v_before_route_inspection$12, v_before_lots$14, v_coat$6, v_develop$11, v_previous$18, v_next$17, v_position$16, _cont$131, _err_cont$131, _arg$71);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 132: {
        const _State_132 = _state$2;
        const _err_cont$132 = _State_132._16;
        const _cont$132 = _State_132._15;
        const v_position$17 = _State_132._14;
        const v_next$18 = _State_132._13;
        const v_previous$19 = _State_132._12;
        const v_develop$12 = _State_132._11;
        const v_coat$7 = _State_132._10;
        const v_before_lots$15 = _State_132._9;
        const v_before_route_inspection$13 = _State_132._8;
        const v_itinerary$15 = _State_132._7;
        const v_stage$132 = _State_132._6;
        const v_view$128 = _State_132._5;
        const v_page$129 = _State_132._4;
        const v_screenshot$129 = _State_132._3;
        const v_assert$128 = _State_132._2;
        const bindings$91 = _State_132._1;
        const _p$211 = "#fab-stage[data-machine=\"CT-08\"][data-process-step=\"2\"]";
        const _bind$471 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$128, "locator", [_p$211]);
        let _tmp$471;
        if (_bind$471.$tag === 1) {
          const _ok = _bind$471;
          _tmp$471 = _ok._0;
        } else {
          return _bind$471;
        }
        const _bind$472 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$471, "waitFor", []);
        let _tmp$472;
        if (_bind$472.$tag === 1) {
          const _ok = _bind$472;
          _tmp$472 = _ok._0;
        } else {
          return _bind$472;
        }
        const _bind$473 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$472, (_cont_param$48) => {
          let _err;
          _L$2: {
            const _bind$474 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__131(_cont_param$48, bindings$91, v_assert$128, v_screenshot$129, v_page$129, v_view$128, v_stage$132, v_itinerary$15, v_before_route_inspection$13, v_before_lots$15, v_coat$7, v_develop$12, v_previous$19, v_next$18, v_position$17, _cont$132, _err_cont$132));
            let _tmp$473;
            if (_bind$474.$tag === 1) {
              const _ok = _bind$474;
              _tmp$473 = _ok._0;
            } else {
              const _err$2 = _bind$474;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$474 = _tmp$473;
            if (_tmp$474.$tag === 1) {
              const _Some = _tmp$474;
              const _payload = _Some._0;
              _cont$132(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$132(_err);
        }, _err_cont$132);
        let _tmp$473;
        if (_bind$473.$tag === 1) {
          const _ok = _bind$473;
          _tmp$473 = _ok._0;
        } else {
          return _bind$473;
        }
        const _tmp$474 = _tmp$473;
        if (_tmp$474.$tag === 1) {
          const _Some = _tmp$474;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__131(_payload, bindings$91, v_assert$128, v_screenshot$129, v_page$129, v_view$128, v_stage$132, v_itinerary$15, v_before_route_inspection$13, v_before_lots$15, v_coat$7, v_develop$12, v_previous$19, v_next$18, v_position$17, _cont$132, _err_cont$132);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 133: {
        const _State_133 = _state$2;
        const _err_cont$133 = _State_133._16;
        const _cont$133 = _State_133._15;
        const v_position$18 = _State_133._14;
        const v_next$19 = _State_133._13;
        const v_previous$20 = _State_133._12;
        const v_develop$13 = _State_133._11;
        const v_coat$8 = _State_133._10;
        const v_before_lots$16 = _State_133._9;
        const v_before_route_inspection$14 = _State_133._8;
        const v_itinerary$16 = _State_133._7;
        const v_stage$133 = _State_133._6;
        const v_view$129 = _State_133._5;
        const v_page$130 = _State_133._4;
        const v_screenshot$130 = _State_133._3;
        const v_assert$129 = _State_133._2;
        const bindings$92 = _State_133._1;
        const _bind$474 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_next$19, "click", []);
        let _tmp$475;
        if (_bind$474.$tag === 1) {
          const _ok = _bind$474;
          _tmp$475 = _ok._0;
        } else {
          return _bind$474;
        }
        const _bind$475 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$475, (_cont_param$48) => {
          let _err;
          _L$2: {
            const _bind$476 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__132(_cont_param$48, bindings$92, v_assert$129, v_screenshot$130, v_page$130, v_view$129, v_stage$133, v_itinerary$16, v_before_route_inspection$14, v_before_lots$16, v_coat$8, v_develop$13, v_previous$20, v_next$19, v_position$18, _cont$133, _err_cont$133));
            let _tmp$476;
            if (_bind$476.$tag === 1) {
              const _ok = _bind$476;
              _tmp$476 = _ok._0;
            } else {
              const _err$2 = _bind$476;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$477 = _tmp$476;
            if (_tmp$477.$tag === 1) {
              const _Some = _tmp$477;
              const _payload = _Some._0;
              _cont$133(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$133(_err);
        }, _err_cont$133);
        let _tmp$476;
        if (_bind$475.$tag === 1) {
          const _ok = _bind$475;
          _tmp$476 = _ok._0;
        } else {
          return _bind$475;
        }
        const _tmp$477 = _tmp$476;
        if (_tmp$477.$tag === 1) {
          const _Some = _tmp$477;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__132(_payload, bindings$92, v_assert$129, v_screenshot$130, v_page$130, v_view$129, v_stage$133, v_itinerary$16, v_before_route_inspection$14, v_before_lots$16, v_coat$8, v_develop$13, v_previous$20, v_next$19, v_position$18, _cont$133, _err_cont$133);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 134: {
        const _State_134 = _state$2;
        const _err_cont$134 = _State_134._16;
        const _cont$134 = _State_134._15;
        const v_position$19 = _State_134._14;
        const v_next$20 = _State_134._13;
        const v_previous$21 = _State_134._12;
        const v_develop$14 = _State_134._11;
        const v_coat$9 = _State_134._10;
        const v_before_lots$17 = _State_134._9;
        const v_before_route_inspection$15 = _State_134._8;
        const v_itinerary$17 = _State_134._7;
        const v_stage$134 = _State_134._6;
        const v_view$130 = _State_134._5;
        const v_page$131 = _State_134._4;
        const v_screenshot$131 = _State_134._3;
        const v_assert$130 = _State_134._2;
        const bindings$93 = _State_134._1;
        const _p$212 = "#fab-stage[data-machine=\"LI-03\"][data-process-step=\"2\"]";
        const _bind$476 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$130, "locator", [_p$212]);
        let _tmp$478;
        if (_bind$476.$tag === 1) {
          const _ok = _bind$476;
          _tmp$478 = _ok._0;
        } else {
          return _bind$476;
        }
        const _bind$477 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$478, "waitFor", []);
        let _tmp$479;
        if (_bind$477.$tag === 1) {
          const _ok = _bind$477;
          _tmp$479 = _ok._0;
        } else {
          return _bind$477;
        }
        const _bind$478 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$479, (_cont_param$48) => {
          let _err;
          _L$2: {
            const _bind$479 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__133(_cont_param$48, bindings$93, v_assert$130, v_screenshot$131, v_page$131, v_view$130, v_stage$134, v_itinerary$17, v_before_route_inspection$15, v_before_lots$17, v_coat$9, v_develop$14, v_previous$21, v_next$20, v_position$19, _cont$134, _err_cont$134));
            let _tmp$480;
            if (_bind$479.$tag === 1) {
              const _ok = _bind$479;
              _tmp$480 = _ok._0;
            } else {
              const _err$2 = _bind$479;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$481 = _tmp$480;
            if (_tmp$481.$tag === 1) {
              const _Some = _tmp$481;
              const _payload = _Some._0;
              _cont$134(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$134(_err);
        }, _err_cont$134);
        let _tmp$480;
        if (_bind$478.$tag === 1) {
          const _ok = _bind$478;
          _tmp$480 = _ok._0;
        } else {
          return _bind$478;
        }
        const _tmp$481 = _tmp$480;
        if (_tmp$481.$tag === 1) {
          const _Some = _tmp$481;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__133(_payload, bindings$93, v_assert$130, v_screenshot$131, v_page$131, v_view$130, v_stage$134, v_itinerary$17, v_before_route_inspection$15, v_before_lots$17, v_coat$9, v_develop$14, v_previous$21, v_next$20, v_position$19, _cont$134, _err_cont$134);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 135: {
        const _State_135 = _state$2;
        const _arg$72 = _State_135._17;
        const _err_cont$135 = _State_135._16;
        const _cont$135 = _State_135._15;
        const v_position$20 = _State_135._14;
        const v_next$21 = _State_135._13;
        const v_previous$22 = _State_135._12;
        const v_develop$15 = _State_135._11;
        const v_coat$10 = _State_135._10;
        const v_before_lots$18 = _State_135._9;
        const v_before_route_inspection$16 = _State_135._8;
        const v_itinerary$18 = _State_135._7;
        const v_stage$135 = _State_135._6;
        const v_view$131 = _State_135._5;
        const v_page$132 = _State_135._4;
        const v_screenshot$132 = _State_135._3;
        const v_assert$131 = _State_135._2;
        const bindings$94 = _State_135._1;
        const _cont_param$48 = _State_135._0;
        const _p$213 = "10 / 20";
        const _bind$479 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$72, "equal", [_cont_param$48, _p$213]);
        if (_bind$479.$tag === 1) {
          const _ok = _bind$479;
          _ok._0;
        } else {
          return _bind$479;
        }
        const _bind$480 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_next$21, "click", []);
        let _tmp$482;
        if (_bind$480.$tag === 1) {
          const _ok = _bind$480;
          _tmp$482 = _ok._0;
        } else {
          return _bind$480;
        }
        const _bind$481 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$482, (_cont_param$49) => {
          let _err;
          _L$2: {
            const _bind$482 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__134(_cont_param$49, bindings$94, v_assert$131, v_screenshot$132, v_page$132, v_view$131, v_stage$135, v_itinerary$18, v_before_route_inspection$16, v_before_lots$18, v_coat$10, v_develop$15, v_previous$22, v_next$21, v_position$20, _cont$135, _err_cont$135));
            let _tmp$483;
            if (_bind$482.$tag === 1) {
              const _ok = _bind$482;
              _tmp$483 = _ok._0;
            } else {
              const _err$2 = _bind$482;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$484 = _tmp$483;
            if (_tmp$484.$tag === 1) {
              const _Some = _tmp$484;
              const _payload = _Some._0;
              _cont$135(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$135(_err);
        }, _err_cont$135);
        let _tmp$483;
        if (_bind$481.$tag === 1) {
          const _ok = _bind$481;
          _tmp$483 = _ok._0;
        } else {
          return _bind$481;
        }
        const _tmp$484 = _tmp$483;
        if (_tmp$484.$tag === 1) {
          const _Some = _tmp$484;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__134(_payload, bindings$94, v_assert$131, v_screenshot$132, v_page$132, v_view$131, v_stage$135, v_itinerary$18, v_before_route_inspection$16, v_before_lots$18, v_coat$10, v_develop$15, v_previous$22, v_next$21, v_position$20, _cont$135, _err_cont$135);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 136: {
        const _State_136 = _state$2;
        const _arg$73 = _State_136._17;
        const _err_cont$136 = _State_136._16;
        const _cont$136 = _State_136._15;
        const v_position$21 = _State_136._14;
        const v_next$22 = _State_136._13;
        const v_previous$23 = _State_136._12;
        const v_develop$16 = _State_136._11;
        const v_coat$11 = _State_136._10;
        const v_before_lots$19 = _State_136._9;
        const v_before_route_inspection$17 = _State_136._8;
        const v_itinerary$19 = _State_136._7;
        const v_stage$136 = _State_136._6;
        const v_view$132 = _State_136._5;
        const v_page$133 = _State_136._4;
        const v_screenshot$133 = _State_136._3;
        const v_assert$132 = _State_136._2;
        const bindings$95 = _State_136._1;
        const _cont_param$49 = _State_136._0;
        const _tmp$485 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$214 = "注入掩模涂胶";
        const _p$215 = "";
        const _bind$482 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$73, "match", [_cont_param$49, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$485, [_p$214, _p$215])]);
        if (_bind$482.$tag === 1) {
          const _ok = _bind$482;
          _ok._0;
        } else {
          return _bind$482;
        }
        const _arg$74 = v_assert$132.val;
        const _bind$483 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_position$21, "textContent", []);
        let _tmp$486;
        if (_bind$483.$tag === 1) {
          const _ok = _bind$483;
          _tmp$486 = _ok._0;
        } else {
          return _bind$483;
        }
        const _bind$484 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$486, (_cont_param$50) => {
          let _err;
          _L$2: {
            const _bind$485 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__135(_cont_param$50, bindings$95, v_assert$132, v_screenshot$133, v_page$133, v_view$132, v_stage$136, v_itinerary$19, v_before_route_inspection$17, v_before_lots$19, v_coat$11, v_develop$16, v_previous$23, v_next$22, v_position$21, _cont$136, _err_cont$136, _arg$74));
            let _tmp$487;
            if (_bind$485.$tag === 1) {
              const _ok = _bind$485;
              _tmp$487 = _ok._0;
            } else {
              const _err$2 = _bind$485;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$488 = _tmp$487;
            if (_tmp$488.$tag === 1) {
              const _Some = _tmp$488;
              const _payload = _Some._0;
              _cont$136(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$136(_err);
        }, _err_cont$136);
        let _tmp$487;
        if (_bind$484.$tag === 1) {
          const _ok = _bind$484;
          _tmp$487 = _ok._0;
        } else {
          return _bind$484;
        }
        const _tmp$488 = _tmp$487;
        if (_tmp$488.$tag === 1) {
          const _Some = _tmp$488;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__135(_payload, bindings$95, v_assert$132, v_screenshot$133, v_page$133, v_view$132, v_stage$136, v_itinerary$19, v_before_route_inspection$17, v_before_lots$19, v_coat$11, v_develop$16, v_previous$23, v_next$22, v_position$21, _cont$136, _err_cont$136, _arg$74);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 137: {
        const _State_137 = _state$2;
        const _err_cont$137 = _State_137._16;
        const _cont$137 = _State_137._15;
        const v_position$22 = _State_137._14;
        const v_next$23 = _State_137._13;
        const v_previous$24 = _State_137._12;
        const v_develop$17 = _State_137._11;
        const v_coat$12 = _State_137._10;
        const v_before_lots$20 = _State_137._9;
        const v_before_route_inspection$18 = _State_137._8;
        const v_itinerary$20 = _State_137._7;
        const v_stage$137 = _State_137._6;
        const v_view$133 = _State_137._5;
        const v_page$134 = _State_137._4;
        const v_screenshot$134 = _State_137._3;
        const v_assert$133 = _State_137._2;
        const bindings$96 = _State_137._1;
        const _arg$75 = v_assert$133.val;
        const _p$216 = "#fab-tool-name";
        const _bind$485 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$133, "locator", [_p$216]);
        let _tmp$489;
        if (_bind$485.$tag === 1) {
          const _ok = _bind$485;
          _tmp$489 = _ok._0;
        } else {
          return _bind$485;
        }
        const _bind$486 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$489, "textContent", []);
        let _tmp$490;
        if (_bind$486.$tag === 1) {
          const _ok = _bind$486;
          _tmp$490 = _ok._0;
        } else {
          return _bind$486;
        }
        const _bind$487 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$490, (_cont_param$50) => {
          let _err;
          _L$2: {
            const _bind$488 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__136(_cont_param$50, bindings$96, v_assert$133, v_screenshot$134, v_page$134, v_view$133, v_stage$137, v_itinerary$20, v_before_route_inspection$18, v_before_lots$20, v_coat$12, v_develop$17, v_previous$24, v_next$23, v_position$22, _cont$137, _err_cont$137, _arg$75));
            let _tmp$491;
            if (_bind$488.$tag === 1) {
              const _ok = _bind$488;
              _tmp$491 = _ok._0;
            } else {
              const _err$2 = _bind$488;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$492 = _tmp$491;
            if (_tmp$492.$tag === 1) {
              const _Some = _tmp$492;
              const _payload = _Some._0;
              _cont$137(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$137(_err);
        }, _err_cont$137);
        let _tmp$491;
        if (_bind$487.$tag === 1) {
          const _ok = _bind$487;
          _tmp$491 = _ok._0;
        } else {
          return _bind$487;
        }
        const _tmp$492 = _tmp$491;
        if (_tmp$492.$tag === 1) {
          const _Some = _tmp$492;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__136(_payload, bindings$96, v_assert$133, v_screenshot$134, v_page$134, v_view$133, v_stage$137, v_itinerary$20, v_before_route_inspection$18, v_before_lots$20, v_coat$12, v_develop$17, v_previous$24, v_next$23, v_position$22, _cont$137, _err_cont$137, _arg$75);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 138: {
        const _State_138 = _state$2;
        const _err_cont$138 = _State_138._16;
        const _cont$138 = _State_138._15;
        const v_position$23 = _State_138._14;
        const v_next$24 = _State_138._13;
        const v_previous$25 = _State_138._12;
        const v_develop$18 = _State_138._11;
        const v_coat$13 = _State_138._10;
        const v_before_lots$21 = _State_138._9;
        const v_before_route_inspection$19 = _State_138._8;
        const v_itinerary$21 = _State_138._7;
        const v_stage$138 = _State_138._6;
        const v_view$134 = _State_138._5;
        const v_page$135 = _State_138._4;
        const v_screenshot$135 = _State_138._3;
        const v_assert$134 = _State_138._2;
        const bindings$97 = _State_138._1;
        const _p$217 = "#fab-stage[data-machine=\"CT-08\"][data-process-step=\"0\"][data-cover-lift=\"1.000\"]";
        const _bind$488 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$134, "locator", [_p$217]);
        let _tmp$493;
        if (_bind$488.$tag === 1) {
          const _ok = _bind$488;
          _tmp$493 = _ok._0;
        } else {
          return _bind$488;
        }
        const _bind$489 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$493, "waitFor", []);
        let _tmp$494;
        if (_bind$489.$tag === 1) {
          const _ok = _bind$489;
          _tmp$494 = _ok._0;
        } else {
          return _bind$489;
        }
        const _bind$490 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$494, (_cont_param$50) => {
          let _err;
          _L$2: {
            const _bind$491 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__137(_cont_param$50, bindings$97, v_assert$134, v_screenshot$135, v_page$135, v_view$134, v_stage$138, v_itinerary$21, v_before_route_inspection$19, v_before_lots$21, v_coat$13, v_develop$18, v_previous$25, v_next$24, v_position$23, _cont$138, _err_cont$138));
            let _tmp$495;
            if (_bind$491.$tag === 1) {
              const _ok = _bind$491;
              _tmp$495 = _ok._0;
            } else {
              const _err$2 = _bind$491;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$496 = _tmp$495;
            if (_tmp$496.$tag === 1) {
              const _Some = _tmp$496;
              const _payload = _Some._0;
              _cont$138(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$138(_err);
        }, _err_cont$138);
        let _tmp$495;
        if (_bind$490.$tag === 1) {
          const _ok = _bind$490;
          _tmp$495 = _ok._0;
        } else {
          return _bind$490;
        }
        const _tmp$496 = _tmp$495;
        if (_tmp$496.$tag === 1) {
          const _Some = _tmp$496;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__137(_payload, bindings$97, v_assert$134, v_screenshot$135, v_page$135, v_view$134, v_stage$138, v_itinerary$21, v_before_route_inspection$19, v_before_lots$21, v_coat$13, v_develop$18, v_previous$25, v_next$24, v_position$23, _cont$138, _err_cont$138);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 139: {
        const _State_139 = _state$2;
        const _err_cont$139 = _State_139._16;
        const _cont$139 = _State_139._15;
        const v_position$24 = _State_139._14;
        const v_next$25 = _State_139._13;
        const v_previous$26 = _State_139._12;
        const v_develop$19 = _State_139._11;
        const v_coat$14 = _State_139._10;
        const v_before_lots$22 = _State_139._9;
        const v_before_route_inspection$20 = _State_139._8;
        const v_itinerary$22 = _State_139._7;
        const v_stage$139 = _State_139._6;
        const v_view$135 = _State_139._5;
        const v_page$136 = _State_139._4;
        const v_screenshot$136 = _State_139._3;
        const v_assert$135 = _State_139._2;
        const bindings$98 = _State_139._1;
        const _bind$491 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_coat$14, "click", []);
        let _tmp$497;
        if (_bind$491.$tag === 1) {
          const _ok = _bind$491;
          _tmp$497 = _ok._0;
        } else {
          return _bind$491;
        }
        const _bind$492 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$497, (_cont_param$50) => {
          let _err;
          _L$2: {
            const _bind$493 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__138(_cont_param$50, bindings$98, v_assert$135, v_screenshot$136, v_page$136, v_view$135, v_stage$139, v_itinerary$22, v_before_route_inspection$20, v_before_lots$22, v_coat$14, v_develop$19, v_previous$26, v_next$25, v_position$24, _cont$139, _err_cont$139));
            let _tmp$498;
            if (_bind$493.$tag === 1) {
              const _ok = _bind$493;
              _tmp$498 = _ok._0;
            } else {
              const _err$2 = _bind$493;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$499 = _tmp$498;
            if (_tmp$499.$tag === 1) {
              const _Some = _tmp$499;
              const _payload = _Some._0;
              _cont$139(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$139(_err);
        }, _err_cont$139);
        let _tmp$498;
        if (_bind$492.$tag === 1) {
          const _ok = _bind$492;
          _tmp$498 = _ok._0;
        } else {
          return _bind$492;
        }
        const _tmp$499 = _tmp$498;
        if (_tmp$499.$tag === 1) {
          const _Some = _tmp$499;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__138(_payload, bindings$98, v_assert$135, v_screenshot$136, v_page$136, v_view$135, v_stage$139, v_itinerary$22, v_before_route_inspection$20, v_before_lots$22, v_coat$14, v_develop$19, v_previous$26, v_next$25, v_position$24, _cont$139, _err_cont$139);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 140: {
        const _State_140 = _state$2;
        const _arg$76 = _State_140._17;
        const _err_cont$140 = _State_140._16;
        const _cont$140 = _State_140._15;
        const v_position$25 = _State_140._14;
        const v_next$26 = _State_140._13;
        const v_previous$27 = _State_140._12;
        const v_develop$20 = _State_140._11;
        const v_coat$15 = _State_140._10;
        const v_before_lots$23 = _State_140._9;
        const v_before_route_inspection$21 = _State_140._8;
        const v_itinerary$23 = _State_140._7;
        const v_stage$140 = _State_140._6;
        const v_view$136 = _State_140._5;
        const v_page$137 = _State_140._4;
        const v_screenshot$137 = _State_140._3;
        const v_assert$136 = _State_140._2;
        const bindings$99 = _State_140._1;
        const _cont_param$50 = _State_140._0;
        const _p$218 = "1 / 20";
        const _bind$493 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$76, "equal", [_cont_param$50, _p$218]);
        if (_bind$493.$tag === 1) {
          const _ok = _bind$493;
          _ok._0;
        } else {
          return _bind$493;
        }
        const _p$219 = "#fab-close-tool";
        const _bind$494 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$136, "locator", [_p$219]);
        let _tmp$500;
        if (_bind$494.$tag === 1) {
          const _ok = _bind$494;
          _tmp$500 = _ok._0;
        } else {
          return _bind$494;
        }
        const _tmp$501 = _tmp$500;
        const _p$220 = "Escape";
        const _bind$495 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$501, "press", [_p$220]);
        let _tmp$502;
        if (_bind$495.$tag === 1) {
          const _ok = _bind$495;
          _tmp$502 = _ok._0;
        } else {
          return _bind$495;
        }
        const _bind$496 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$502, (_cont_param$51) => {
          let _err;
          _L$2: {
            const _bind$497 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__139(_cont_param$51, bindings$99, v_assert$136, v_screenshot$137, v_page$137, v_view$136, v_stage$140, v_itinerary$23, v_before_route_inspection$21, v_before_lots$23, v_coat$15, v_develop$20, v_previous$27, v_next$26, v_position$25, _cont$140, _err_cont$140));
            let _tmp$503;
            if (_bind$497.$tag === 1) {
              const _ok = _bind$497;
              _tmp$503 = _ok._0;
            } else {
              const _err$2 = _bind$497;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$504 = _tmp$503;
            if (_tmp$504.$tag === 1) {
              const _Some = _tmp$504;
              const _payload = _Some._0;
              _cont$140(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$140(_err);
        }, _err_cont$140);
        let _tmp$503;
        if (_bind$496.$tag === 1) {
          const _ok = _bind$496;
          _tmp$503 = _ok._0;
        } else {
          return _bind$496;
        }
        const _tmp$504 = _tmp$503;
        if (_tmp$504.$tag === 1) {
          const _Some = _tmp$504;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__139(_payload, bindings$99, v_assert$136, v_screenshot$137, v_page$137, v_view$136, v_stage$140, v_itinerary$23, v_before_route_inspection$21, v_before_lots$23, v_coat$15, v_develop$20, v_previous$27, v_next$26, v_position$25, _cont$140, _err_cont$140);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 141: {
        const _State_141 = _state$2;
        const _arg$77 = _State_141._17;
        const _err_cont$141 = _State_141._16;
        const _cont$141 = _State_141._15;
        const v_position$26 = _State_141._14;
        const v_next$27 = _State_141._13;
        const v_previous$28 = _State_141._12;
        const v_develop$21 = _State_141._11;
        const v_coat$16 = _State_141._10;
        const v_before_lots$24 = _State_141._9;
        const v_before_route_inspection$22 = _State_141._8;
        const v_itinerary$24 = _State_141._7;
        const v_stage$141 = _State_141._6;
        const v_view$137 = _State_141._5;
        const v_page$138 = _State_141._4;
        const v_screenshot$138 = _State_141._3;
        const v_assert$137 = _State_141._2;
        const bindings$100 = _State_141._1;
        const _cont_param$51 = _State_141._0;
        const _bind$497 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$77, "equal", [_cont_param$51, true]);
        if (_bind$497.$tag === 1) {
          const _ok = _bind$497;
          _ok._0;
        } else {
          return _bind$497;
        }
        const _arg$78 = v_assert$137.val;
        const _bind$498 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_position$26, "textContent", []);
        let _tmp$505;
        if (_bind$498.$tag === 1) {
          const _ok = _bind$498;
          _tmp$505 = _ok._0;
        } else {
          return _bind$498;
        }
        const _bind$499 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$505, (_cont_param$52) => {
          let _err;
          _L$2: {
            const _bind$500 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__140(_cont_param$52, bindings$100, v_assert$137, v_screenshot$138, v_page$138, v_view$137, v_stage$141, v_itinerary$24, v_before_route_inspection$22, v_before_lots$24, v_coat$16, v_develop$21, v_previous$28, v_next$27, v_position$26, _cont$141, _err_cont$141, _arg$78));
            let _tmp$506;
            if (_bind$500.$tag === 1) {
              const _ok = _bind$500;
              _tmp$506 = _ok._0;
            } else {
              const _err$2 = _bind$500;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$507 = _tmp$506;
            if (_tmp$507.$tag === 1) {
              const _Some = _tmp$507;
              const _payload = _Some._0;
              _cont$141(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$141(_err);
        }, _err_cont$141);
        let _tmp$506;
        if (_bind$499.$tag === 1) {
          const _ok = _bind$499;
          _tmp$506 = _ok._0;
        } else {
          return _bind$499;
        }
        const _tmp$507 = _tmp$506;
        if (_tmp$507.$tag === 1) {
          const _Some = _tmp$507;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__140(_payload, bindings$100, v_assert$137, v_screenshot$138, v_page$138, v_view$137, v_stage$141, v_itinerary$24, v_before_route_inspection$22, v_before_lots$24, v_coat$16, v_develop$21, v_previous$28, v_next$27, v_position$26, _cont$141, _err_cont$141, _arg$78);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 142: {
        const _State_142 = _state$2;
        const _err_cont$142 = _State_142._16;
        const _cont$142 = _State_142._15;
        const v_position$27 = _State_142._14;
        const v_next$28 = _State_142._13;
        const v_previous$29 = _State_142._12;
        const v_develop$22 = _State_142._11;
        const v_coat$17 = _State_142._10;
        const v_before_lots$25 = _State_142._9;
        const v_before_route_inspection$23 = _State_142._8;
        const v_itinerary$25 = _State_142._7;
        const v_stage$142 = _State_142._6;
        const v_view$138 = _State_142._5;
        const v_page$139 = _State_142._4;
        const v_screenshot$139 = _State_142._3;
        const v_assert$138 = _State_142._2;
        const bindings$101 = _State_142._1;
        const _arg$79 = v_assert$138.val;
        const _bind$500 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_previous$29, "isDisabled", []);
        let _tmp$508;
        if (_bind$500.$tag === 1) {
          const _ok = _bind$500;
          _tmp$508 = _ok._0;
        } else {
          return _bind$500;
        }
        const _bind$501 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$508, (_cont_param$52) => {
          let _err;
          _L$2: {
            const _bind$502 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__141(_cont_param$52, bindings$101, v_assert$138, v_screenshot$139, v_page$139, v_view$138, v_stage$142, v_itinerary$25, v_before_route_inspection$23, v_before_lots$25, v_coat$17, v_develop$22, v_previous$29, v_next$28, v_position$27, _cont$142, _err_cont$142, _arg$79));
            let _tmp$509;
            if (_bind$502.$tag === 1) {
              const _ok = _bind$502;
              _tmp$509 = _ok._0;
            } else {
              const _err$2 = _bind$502;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$510 = _tmp$509;
            if (_tmp$510.$tag === 1) {
              const _Some = _tmp$510;
              const _payload = _Some._0;
              _cont$142(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$142(_err);
        }, _err_cont$142);
        let _tmp$509;
        if (_bind$501.$tag === 1) {
          const _ok = _bind$501;
          _tmp$509 = _ok._0;
        } else {
          return _bind$501;
        }
        const _tmp$510 = _tmp$509;
        if (_tmp$510.$tag === 1) {
          const _Some = _tmp$510;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__141(_payload, bindings$101, v_assert$138, v_screenshot$139, v_page$139, v_view$138, v_stage$142, v_itinerary$25, v_before_route_inspection$23, v_before_lots$25, v_coat$17, v_develop$22, v_previous$29, v_next$28, v_position$27, _cont$142, _err_cont$142, _arg$79);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 143: {
        const _State_143 = _state$2;
        const _err_cont$143 = _State_143._10;
        const _cont$143 = _State_143._9;
        const v_before_route_inspection$24 = _State_143._8;
        const v_itinerary$26 = _State_143._7;
        const v_stage$143 = _State_143._6;
        const v_view$139 = _State_143._5;
        const v_page$140 = _State_143._4;
        const v_screenshot$140 = _State_143._3;
        const v_assert$139 = _State_143._2;
        const bindings$102 = _State_143._1;
        const _cont_param$52 = _State_143._0;
        const _p$221 = "button";
        const _p$222 = "注入掩模涂胶与预烘";
        const _bind$502 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_itinerary$26, "getByRole", [_p$221, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$222 }], 1))]);
        let v_coat$18;
        if (_bind$502.$tag === 1) {
          const _ok = _bind$502;
          v_coat$18 = _ok._0;
        } else {
          return _bind$502;
        }
        const _p$223 = "button";
        const _p$224 = "注入掩模烘烤与显影";
        const _bind$503 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_itinerary$26, "getByRole", [_p$223, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$224 }], 1))]);
        let v_develop$23;
        if (_bind$503.$tag === 1) {
          const _ok = _bind$503;
          v_develop$23 = _ok._0;
        } else {
          return _bind$503;
        }
        const _p$225 = "button";
        const _p$226 = "上一工序";
        const _bind$504 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$139, "getByRole", [_p$225, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$226 }], 1))]);
        let v_previous$30;
        if (_bind$504.$tag === 1) {
          const _ok = _bind$504;
          v_previous$30 = _ok._0;
        } else {
          return _bind$504;
        }
        const _p$227 = "button";
        const _p$228 = "下一工序";
        const _bind$505 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$139, "getByRole", [_p$227, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$228 }], 1))]);
        let v_next$29;
        if (_bind$505.$tag === 1) {
          const _ok = _bind$505;
          v_next$29 = _ok._0;
        } else {
          return _bind$505;
        }
        const _p$229 = "#fab-route-position";
        const _bind$506 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$139, "locator", [_p$229]);
        let v_position$28;
        if (_bind$506.$tag === 1) {
          const _ok = _bind$506;
          v_position$28 = _ok._0;
        } else {
          return _bind$506;
        }
        const _p$230 = "button";
        const _p$231 = "晶圆入库";
        const _bind$507 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_itinerary$26, "getByRole", [_p$230, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$231 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$511;
        if (_bind$507.$tag === 1) {
          const _ok = _bind$507;
          _tmp$511 = _ok._0;
        } else {
          return _bind$507;
        }
        const _bind$508 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$511, "click", []);
        let _tmp$512;
        if (_bind$508.$tag === 1) {
          const _ok = _bind$508;
          _tmp$512 = _ok._0;
        } else {
          return _bind$508;
        }
        const _bind$509 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$512, (_cont_param$53) => {
          let _err;
          _L$2: {
            const _bind$510 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__142(_cont_param$53, bindings$102, v_assert$139, v_screenshot$140, v_page$140, v_view$139, v_stage$143, v_itinerary$26, v_before_route_inspection$24, _cont_param$52, v_coat$18, v_develop$23, v_previous$30, v_next$29, v_position$28, _cont$143, _err_cont$143));
            let _tmp$513;
            if (_bind$510.$tag === 1) {
              const _ok = _bind$510;
              _tmp$513 = _ok._0;
            } else {
              const _err$2 = _bind$510;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$514 = _tmp$513;
            if (_tmp$514.$tag === 1) {
              const _Some = _tmp$514;
              const _payload = _Some._0;
              _cont$143(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$143(_err);
        }, _err_cont$143);
        let _tmp$513;
        if (_bind$509.$tag === 1) {
          const _ok = _bind$509;
          _tmp$513 = _ok._0;
        } else {
          return _bind$509;
        }
        const _tmp$514 = _tmp$513;
        if (_tmp$514.$tag === 1) {
          const _Some = _tmp$514;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__142(_payload, bindings$102, v_assert$139, v_screenshot$140, v_page$140, v_view$139, v_stage$143, v_itinerary$26, v_before_route_inspection$24, _cont_param$52, v_coat$18, v_develop$23, v_previous$30, v_next$29, v_position$28, _cont$143, _err_cont$143);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 144: {
        const _State_144 = _state$2;
        const _err_cont$144 = _State_144._9;
        const _cont$144 = _State_144._8;
        const v_itinerary$27 = _State_144._7;
        const v_stage$144 = _State_144._6;
        const v_view$140 = _State_144._5;
        const v_page$141 = _State_144._4;
        const v_screenshot$141 = _State_144._3;
        const v_assert$140 = _State_144._2;
        const bindings$103 = _State_144._1;
        const _cont_param$53 = _State_144._0;
        const _p$232 = "data-pods";
        const _bind$510 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$144, "getAttribute", [_p$232]);
        let _tmp$515;
        if (_bind$510.$tag === 1) {
          const _ok = _bind$510;
          _tmp$515 = _ok._0;
        } else {
          return _bind$510;
        }
        const _bind$511 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$515, (_cont_param$54) => {
          let _err;
          _L$2: {
            const _bind$512 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__143(_cont_param$54, bindings$103, v_assert$140, v_screenshot$141, v_page$141, v_view$140, v_stage$144, v_itinerary$27, _cont_param$53, _cont$144, _err_cont$144));
            let _tmp$516;
            if (_bind$512.$tag === 1) {
              const _ok = _bind$512;
              _tmp$516 = _ok._0;
            } else {
              const _err$2 = _bind$512;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$517 = _tmp$516;
            if (_tmp$517.$tag === 1) {
              const _Some = _tmp$517;
              const _payload = _Some._0;
              _cont$144(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$144(_err);
        }, _err_cont$144);
        let _tmp$516;
        if (_bind$511.$tag === 1) {
          const _ok = _bind$511;
          _tmp$516 = _ok._0;
        } else {
          return _bind$511;
        }
        const _tmp$517 = _tmp$516;
        if (_tmp$517.$tag === 1) {
          const _Some = _tmp$517;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__143(_payload, bindings$103, v_assert$140, v_screenshot$141, v_page$141, v_view$140, v_stage$144, v_itinerary$27, _cont_param$53, _cont$144, _err_cont$144);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 145: {
        const _State_145 = _state$2;
        const _err_cont$145 = _State_145._9;
        const _cont$145 = _State_145._8;
        const v_itinerary$28 = _State_145._7;
        const v_stage$145 = _State_145._6;
        const v_view$141 = _State_145._5;
        const v_page$142 = _State_145._4;
        const v_screenshot$142 = _State_145._3;
        const v_assert$141 = _State_145._2;
        const bindings$104 = _State_145._1;
        const _p$233 = "data-camera";
        const _bind$512 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$145, "getAttribute", [_p$233]);
        let _tmp$518;
        if (_bind$512.$tag === 1) {
          const _ok = _bind$512;
          _tmp$518 = _ok._0;
        } else {
          return _bind$512;
        }
        const _bind$513 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$518, (_cont_param$54) => {
          let _err;
          _L$2: {
            const _bind$514 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__144(_cont_param$54, bindings$104, v_assert$141, v_screenshot$142, v_page$142, v_view$141, v_stage$145, v_itinerary$28, _cont$145, _err_cont$145));
            let _tmp$519;
            if (_bind$514.$tag === 1) {
              const _ok = _bind$514;
              _tmp$519 = _ok._0;
            } else {
              const _err$2 = _bind$514;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$520 = _tmp$519;
            if (_tmp$520.$tag === 1) {
              const _Some = _tmp$520;
              const _payload = _Some._0;
              _cont$145(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$145(_err);
        }, _err_cont$145);
        let _tmp$519;
        if (_bind$513.$tag === 1) {
          const _ok = _bind$513;
          _tmp$519 = _ok._0;
        } else {
          return _bind$513;
        }
        const _tmp$520 = _tmp$519;
        if (_tmp$520.$tag === 1) {
          const _Some = _tmp$520;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__144(_payload, bindings$104, v_assert$141, v_screenshot$142, v_page$142, v_view$141, v_stage$145, v_itinerary$28, _cont$145, _err_cont$145);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 146: {
        const _State_146 = _state$2;
        const _arg$80 = _State_146._10;
        const _err_cont$146 = _State_146._9;
        const _cont$146 = _State_146._8;
        const v_itinerary$29 = _State_146._7;
        const v_stage$146 = _State_146._6;
        const v_view$142 = _State_146._5;
        const v_page$143 = _State_146._4;
        const v_screenshot$143 = _State_146._3;
        const v_assert$142 = _State_146._2;
        const bindings$105 = _State_146._1;
        const _cont_param$54 = _State_146._0;
        const _p$234 = "晶圆探针测试";
        const _bind$514 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$80, "equal", [_cont_param$54, _p$234]);
        if (_bind$514.$tag === 1) {
          const _ok = _bind$514;
          _ok._0;
        } else {
          return _bind$514;
        }
        const _p$235 = "#fab-lot";
        const _bind$515 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$142, "locator", [_p$235]);
        let _tmp$521;
        if (_bind$515.$tag === 1) {
          const _ok = _bind$515;
          _tmp$521 = _ok._0;
        } else {
          return _bind$515;
        }
        const _tmp$522 = _tmp$521;
        const _p$236 = "0";
        const _bind$516 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$522, "selectOption", [_p$236]);
        let _tmp$523;
        if (_bind$516.$tag === 1) {
          const _ok = _bind$516;
          _tmp$523 = _ok._0;
        } else {
          return _bind$516;
        }
        const _bind$517 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$523, (_cont_param$55) => {
          let _err;
          _L$2: {
            const _bind$518 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__145(_cont_param$55, bindings$105, v_assert$142, v_screenshot$143, v_page$143, v_view$142, v_stage$146, v_itinerary$29, _cont$146, _err_cont$146));
            let _tmp$524;
            if (_bind$518.$tag === 1) {
              const _ok = _bind$518;
              _tmp$524 = _ok._0;
            } else {
              const _err$2 = _bind$518;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$525 = _tmp$524;
            if (_tmp$525.$tag === 1) {
              const _Some = _tmp$525;
              const _payload = _Some._0;
              _cont$146(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$146(_err);
        }, _err_cont$146);
        let _tmp$524;
        if (_bind$517.$tag === 1) {
          const _ok = _bind$517;
          _tmp$524 = _ok._0;
        } else {
          return _bind$517;
        }
        const _tmp$525 = _tmp$524;
        if (_tmp$525.$tag === 1) {
          const _Some = _tmp$525;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__145(_payload, bindings$105, v_assert$142, v_screenshot$143, v_page$143, v_view$142, v_stage$146, v_itinerary$29, _cont$146, _err_cont$146);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 147: {
        const _State_147 = _state$2;
        const _err_cont$147 = _State_147._9;
        const _cont$147 = _State_147._8;
        const v_itinerary$30 = _State_147._7;
        const v_stage$147 = _State_147._6;
        const v_view$143 = _State_147._5;
        const v_page$144 = _State_147._4;
        const v_screenshot$144 = _State_147._3;
        const v_assert$143 = _State_147._2;
        const bindings$106 = _State_147._1;
        const _arg$81 = v_assert$143.val;
        const _p$237 = "[aria-current=step]";
        const _bind$518 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_itinerary$30, "locator", [_p$237]);
        let _tmp$526;
        if (_bind$518.$tag === 1) {
          const _ok = _bind$518;
          _tmp$526 = _ok._0;
        } else {
          return _bind$518;
        }
        const _bind$519 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$526, "textContent", []);
        let _tmp$527;
        if (_bind$519.$tag === 1) {
          const _ok = _bind$519;
          _tmp$527 = _ok._0;
        } else {
          return _bind$519;
        }
        const _bind$520 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$527, (_cont_param$55) => {
          let _err;
          _L$2: {
            const _bind$521 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__146(_cont_param$55, bindings$106, v_assert$143, v_screenshot$144, v_page$144, v_view$143, v_stage$147, v_itinerary$30, _cont$147, _err_cont$147, _arg$81));
            let _tmp$528;
            if (_bind$521.$tag === 1) {
              const _ok = _bind$521;
              _tmp$528 = _ok._0;
            } else {
              const _err$2 = _bind$521;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$529 = _tmp$528;
            if (_tmp$529.$tag === 1) {
              const _Some = _tmp$529;
              const _payload = _Some._0;
              _cont$147(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$147(_err);
        }, _err_cont$147);
        let _tmp$528;
        if (_bind$520.$tag === 1) {
          const _ok = _bind$520;
          _tmp$528 = _ok._0;
        } else {
          return _bind$520;
        }
        const _tmp$529 = _tmp$528;
        if (_tmp$529.$tag === 1) {
          const _Some = _tmp$529;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__146(_payload, bindings$106, v_assert$143, v_screenshot$144, v_page$144, v_view$143, v_stage$147, v_itinerary$30, _cont$147, _err_cont$147, _arg$81);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 148: {
        const _State_148 = _state$2;
        const _arg$82 = _State_148._10;
        const _err_cont$148 = _State_148._9;
        const _cont$148 = _State_148._8;
        const v_itinerary$31 = _State_148._7;
        const v_stage$148 = _State_148._6;
        const v_view$144 = _State_148._5;
        const v_page$145 = _State_148._4;
        const v_screenshot$145 = _State_148._3;
        const v_assert$144 = _State_148._2;
        const bindings$107 = _State_148._1;
        const _cont_param$55 = _State_148._0;
        const _bind$521 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$82, "equal", [_cont_param$55, 5]);
        if (_bind$521.$tag === 1) {
          const _ok = _bind$521;
          _ok._0;
        } else {
          return _bind$521;
        }
        const _p$238 = "#fab-lot";
        const _bind$522 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$144, "locator", [_p$238]);
        let _tmp$530;
        if (_bind$522.$tag === 1) {
          const _ok = _bind$522;
          _tmp$530 = _ok._0;
        } else {
          return _bind$522;
        }
        const _tmp$531 = _tmp$530;
        const _p$239 = "2";
        const _bind$523 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$531, "selectOption", [_p$239]);
        let _tmp$532;
        if (_bind$523.$tag === 1) {
          const _ok = _bind$523;
          _tmp$532 = _ok._0;
        } else {
          return _bind$523;
        }
        const _bind$524 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$532, (_cont_param$56) => {
          let _err;
          _L$2: {
            const _bind$525 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__147(_cont_param$56, bindings$107, v_assert$144, v_screenshot$145, v_page$145, v_view$144, v_stage$148, v_itinerary$31, _cont$148, _err_cont$148));
            let _tmp$533;
            if (_bind$525.$tag === 1) {
              const _ok = _bind$525;
              _tmp$533 = _ok._0;
            } else {
              const _err$2 = _bind$525;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$534 = _tmp$533;
            if (_tmp$534.$tag === 1) {
              const _Some = _tmp$534;
              const _payload = _Some._0;
              _cont$148(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$148(_err);
        }, _err_cont$148);
        let _tmp$533;
        if (_bind$524.$tag === 1) {
          const _ok = _bind$524;
          _tmp$533 = _ok._0;
        } else {
          return _bind$524;
        }
        const _tmp$534 = _tmp$533;
        if (_tmp$534.$tag === 1) {
          const _Some = _tmp$534;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__147(_payload, bindings$107, v_assert$144, v_screenshot$145, v_page$145, v_view$144, v_stage$148, v_itinerary$31, _cont$148, _err_cont$148);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 149: {
        const _State_149 = _state$2;
        const _err_cont$149 = _State_149._9;
        const _cont$149 = _State_149._8;
        const v_itinerary$32 = _State_149._7;
        const v_stage$149 = _State_149._6;
        const v_view$145 = _State_149._5;
        const v_page$146 = _State_149._4;
        const v_screenshot$146 = _State_149._3;
        const v_assert$145 = _State_149._2;
        const bindings$108 = _State_149._1;
        const _arg$83 = v_assert$145.val;
        const _p$240 = "h3";
        const _bind$525 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_itinerary$32, "locator", [_p$240]);
        let _tmp$535;
        if (_bind$525.$tag === 1) {
          const _ok = _bind$525;
          _tmp$535 = _ok._0;
        } else {
          return _bind$525;
        }
        const _bind$526 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$535, "count", []);
        let _tmp$536;
        if (_bind$526.$tag === 1) {
          const _ok = _bind$526;
          _tmp$536 = _ok._0;
        } else {
          return _bind$526;
        }
        const _bind$527 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$536, (_cont_param$56) => {
          let _err;
          _L$2: {
            const _bind$528 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__148(_cont_param$56, bindings$108, v_assert$145, v_screenshot$146, v_page$146, v_view$145, v_stage$149, v_itinerary$32, _cont$149, _err_cont$149, _arg$83));
            let _tmp$537;
            if (_bind$528.$tag === 1) {
              const _ok = _bind$528;
              _tmp$537 = _ok._0;
            } else {
              const _err$2 = _bind$528;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$538 = _tmp$537;
            if (_tmp$538.$tag === 1) {
              const _Some = _tmp$538;
              const _payload = _Some._0;
              _cont$149(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$149(_err);
        }, _err_cont$149);
        let _tmp$537;
        if (_bind$527.$tag === 1) {
          const _ok = _bind$527;
          _tmp$537 = _ok._0;
        } else {
          return _bind$527;
        }
        const _tmp$538 = _tmp$537;
        if (_tmp$538.$tag === 1) {
          const _Some = _tmp$538;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__148(_payload, bindings$108, v_assert$145, v_screenshot$146, v_page$146, v_view$145, v_stage$149, v_itinerary$32, _cont$149, _err_cont$149, _arg$83);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 150: {
        const _State_150 = _state$2;
        const _arg$84 = _State_150._10;
        const _err_cont$150 = _State_150._9;
        const _cont$150 = _State_150._8;
        const v_itinerary$33 = _State_150._7;
        const v_stage$150 = _State_150._6;
        const v_view$146 = _State_150._5;
        const v_page$147 = _State_150._4;
        const v_screenshot$147 = _State_150._3;
        const v_assert$146 = _State_150._2;
        const bindings$109 = _State_150._1;
        const _cont_param$56 = _State_150._0;
        const _bind$528 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$84, "equal", [_cont_param$56, false]);
        if (_bind$528.$tag === 1) {
          const _ok = _bind$528;
          _ok._0;
        } else {
          return _bind$528;
        }
        const _p$241 = "工艺路线";
        const _bind$529 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$146, "getByText", [_p$241, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$539;
        if (_bind$529.$tag === 1) {
          const _ok = _bind$529;
          _tmp$539 = _ok._0;
        } else {
          return _bind$529;
        }
        const _bind$530 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$539, "click", []);
        let _tmp$540;
        if (_bind$530.$tag === 1) {
          const _ok = _bind$530;
          _tmp$540 = _ok._0;
        } else {
          return _bind$530;
        }
        const _bind$531 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$540, (_cont_param$57) => {
          let _err;
          _L$2: {
            const _bind$532 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__149(_cont_param$57, bindings$109, v_assert$146, v_screenshot$147, v_page$147, v_view$146, v_stage$150, v_itinerary$33, _cont$150, _err_cont$150));
            let _tmp$541;
            if (_bind$532.$tag === 1) {
              const _ok = _bind$532;
              _tmp$541 = _ok._0;
            } else {
              const _err$2 = _bind$532;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$542 = _tmp$541;
            if (_tmp$542.$tag === 1) {
              const _Some = _tmp$542;
              const _payload = _Some._0;
              _cont$150(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$150(_err);
        }, _err_cont$150);
        let _tmp$541;
        if (_bind$531.$tag === 1) {
          const _ok = _bind$531;
          _tmp$541 = _ok._0;
        } else {
          return _bind$531;
        }
        const _tmp$542 = _tmp$541;
        if (_tmp$542.$tag === 1) {
          const _Some = _tmp$542;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__149(_payload, bindings$109, v_assert$146, v_screenshot$147, v_page$147, v_view$146, v_stage$150, v_itinerary$33, _cont$150, _err_cont$150);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 151: {
        const _State_151 = _state$2;
        const _err_cont$151 = _State_151._8;
        const _cont$151 = _State_151._7;
        const v_stage$151 = _State_151._6;
        const v_view$147 = _State_151._5;
        const v_page$148 = _State_151._4;
        const v_screenshot$148 = _State_151._3;
        const v_assert$147 = _State_151._2;
        const bindings$110 = _State_151._1;
        const _p$242 = "#fab-itinerary";
        const _bind$532 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$147, "locator", [_p$242]);
        let v_itinerary$34;
        if (_bind$532.$tag === 1) {
          const _ok = _bind$532;
          v_itinerary$34 = _ok._0;
        } else {
          return _bind$532;
        }
        const _arg$85 = v_assert$147.val;
        const _bind$533 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_itinerary$34, "isVisible", []);
        let _tmp$543;
        if (_bind$533.$tag === 1) {
          const _ok = _bind$533;
          _tmp$543 = _ok._0;
        } else {
          return _bind$533;
        }
        const _bind$534 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$543, (_cont_param$57) => {
          let _err;
          _L$2: {
            const _bind$535 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__150(_cont_param$57, bindings$110, v_assert$147, v_screenshot$148, v_page$148, v_view$147, v_stage$151, v_itinerary$34, _cont$151, _err_cont$151, _arg$85));
            let _tmp$544;
            if (_bind$535.$tag === 1) {
              const _ok = _bind$535;
              _tmp$544 = _ok._0;
            } else {
              const _err$2 = _bind$535;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$545 = _tmp$544;
            if (_tmp$545.$tag === 1) {
              const _Some = _tmp$545;
              const _payload = _Some._0;
              _cont$151(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$151(_err);
        }, _err_cont$151);
        let _tmp$544;
        if (_bind$534.$tag === 1) {
          const _ok = _bind$534;
          _tmp$544 = _ok._0;
        } else {
          return _bind$534;
        }
        const _tmp$545 = _tmp$544;
        if (_tmp$545.$tag === 1) {
          const _Some = _tmp$545;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__150(_payload, bindings$110, v_assert$147, v_screenshot$148, v_page$148, v_view$147, v_stage$151, v_itinerary$34, _cont$151, _err_cont$151, _arg$85);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 152: {
        const _State_152 = _state$2;
        const _err_cont$152 = _State_152._8;
        const _cont$152 = _State_152._7;
        const v_stage$152 = _State_152._6;
        const v_view$148 = _State_152._5;
        const v_page$149 = _State_152._4;
        const v_screenshot$149 = _State_152._3;
        const v_assert$148 = _State_152._2;
        const bindings$111 = _State_152._1;
        const _p$243 = "#fab-pause";
        const _bind$535 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$148, "locator", [_p$243]);
        let _tmp$546;
        if (_bind$535.$tag === 1) {
          const _ok = _bind$535;
          _tmp$546 = _ok._0;
        } else {
          return _bind$535;
        }
        const _bind$536 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$546, "click", []);
        let _tmp$547;
        if (_bind$536.$tag === 1) {
          const _ok = _bind$536;
          _tmp$547 = _ok._0;
        } else {
          return _bind$536;
        }
        const _bind$537 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$547, (_cont_param$57) => {
          let _err;
          _L$2: {
            const _bind$538 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__151(_cont_param$57, bindings$111, v_assert$148, v_screenshot$149, v_page$149, v_view$148, v_stage$152, _cont$152, _err_cont$152));
            let _tmp$548;
            if (_bind$538.$tag === 1) {
              const _ok = _bind$538;
              _tmp$548 = _ok._0;
            } else {
              const _err$2 = _bind$538;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$549 = _tmp$548;
            if (_tmp$549.$tag === 1) {
              const _Some = _tmp$549;
              const _payload = _Some._0;
              _cont$152(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$152(_err);
        }, _err_cont$152);
        let _tmp$548;
        if (_bind$537.$tag === 1) {
          const _ok = _bind$537;
          _tmp$548 = _ok._0;
        } else {
          return _bind$537;
        }
        const _tmp$549 = _tmp$548;
        if (_tmp$549.$tag === 1) {
          const _Some = _tmp$549;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__151(_payload, bindings$111, v_assert$148, v_screenshot$149, v_page$149, v_view$148, v_stage$152, _cont$152, _err_cont$152);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_153 = _state$2;
        const _err_cont$153 = _State_153._8;
        const _cont$153 = _State_153._7;
        const v_stage$153 = _State_153._6;
        const v_view$149 = _State_153._5;
        const v_page$150 = _State_153._4;
        const v_screenshot$150 = _State_153._3;
        const v_assert$149 = _State_153._2;
        const bindings$112 = _State_153._1;
        const _p$244 = "#fab-stage[data-camera]";
        const _bind$538 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$149, "locator", [_p$244]);
        let _tmp$550;
        if (_bind$538.$tag === 1) {
          const _ok = _bind$538;
          _tmp$550 = _ok._0;
        } else {
          return _bind$538;
        }
        const _bind$539 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$550, "waitFor", []);
        let _tmp$551;
        if (_bind$539.$tag === 1) {
          const _ok = _bind$539;
          _tmp$551 = _ok._0;
        } else {
          return _bind$539;
        }
        const _bind$540 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$551, (_cont_param$57) => {
          let _err;
          _L$2: {
            const _bind$541 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__152(_cont_param$57, bindings$112, v_assert$149, v_screenshot$150, v_page$150, v_view$149, v_stage$153, _cont$153, _err_cont$153));
            let _tmp$552;
            if (_bind$541.$tag === 1) {
              const _ok = _bind$541;
              _tmp$552 = _ok._0;
            } else {
              const _err$2 = _bind$541;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$553 = _tmp$552;
            if (_tmp$553.$tag === 1) {
              const _Some = _tmp$553;
              const _payload = _Some._0;
              _cont$153(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$153(_err);
        }, _err_cont$153);
        let _tmp$552;
        if (_bind$540.$tag === 1) {
          const _ok = _bind$540;
          _tmp$552 = _ok._0;
        } else {
          return _bind$540;
        }
        const _tmp$553 = _tmp$552;
        if (_tmp$553.$tag === 1) {
          const _Some = _tmp$553;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__152(_payload, bindings$112, v_assert$149, v_screenshot$150, v_page$150, v_view$149, v_stage$153, _cont$153, _err_cont$153);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_errors = _State_0._2;
        const v_assert = _State_0._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert.val, "deepEqual", [v_errors, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const v_before = _State_1._4;
        const v_errors$2 = _State_1._3;
        const v_page = _State_1._2;
        const v_assert$2 = _State_1._1;
        const _tmp$3 = v_assert$2.val;
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page, "url", []);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, v_before]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p = "Town entry, return, forward and Escape passed";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "log", [_p]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__0(undefined, v_assert$2, v_errors$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._7;
        const _cont = _State_2._6;
        const v_dialog = _State_2._5;
        const v_before$2 = _State_2._4;
        const v_errors$3 = _State_2._3;
        const v_page$2 = _State_2._2;
        const v_assert$3 = _State_2._1;
        const _p$2 = "detached";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dialog, "waitFor", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "state", _1: _p$2 }], 1))]);
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__1(_cont_param, v_assert$3, v_page$2, v_errors$3, v_before$2));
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
        let _tmp$7;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$7 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__1(_payload, v_assert$3, v_page$2, v_errors$3, v_before$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$2 = _State_3._8;
        const _cont$2 = _State_3._7;
        const v_view = _State_3._6;
        const v_dialog$2 = _State_3._5;
        const v_before$3 = _State_3._4;
        const v_errors$4 = _State_3._3;
        const v_page$3 = _State_3._2;
        const v_assert$4 = _State_3._1;
        const _p$3 = "button";
        const _p$4 = "返回小镇";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view, "getByRole", [_p$3, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$4 }], 1))]);
        let _tmp$9;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$9 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "click", []);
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
            const _bind$12 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__2(_cont_param, v_assert$4, v_page$3, v_errors$4, v_before$3, v_dialog$2, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__2(_payload, v_assert$4, v_page$3, v_errors$4, v_before$3, v_dialog$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$3 = _State_4._8;
        const _cont$3 = _State_4._7;
        const v_view$2 = _State_4._6;
        const v_dialog$3 = _State_4._5;
        const v_before$4 = _State_4._4;
        const v_errors$5 = _State_4._3;
        const v_page$4 = _State_4._2;
        const v_assert$5 = _State_4._1;
        const _p$5 = "#fab-stage[data-ready=true]";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$2, "locator", [_p$5]);
        let _tmp$13;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$13 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "waitFor", []);
        let _tmp$14;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$14 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__3(_cont_param, v_assert$5, v_page$4, v_errors$5, v_before$4, v_dialog$3, v_view$2, _cont$3, _err_cont$3));
            let _bind$16;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _bind$16 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$16 === undefined) {
              return;
            } else {
              const _Some = _bind$16;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$15;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$15 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__3(_payload, v_assert$5, v_page$4, v_errors$5, v_before$4, v_dialog$3, v_view$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$4 = _State_5._9;
        const _cont$4 = _State_5._8;
        const v_view$3 = _State_5._7;
        const v_dialog$4 = _State_5._6;
        const v_before$5 = _State_5._5;
        const v_errors$6 = _State_5._4;
        const v_page$5 = _State_5._3;
        const v_town = _State_5._2;
        const v_assert$6 = _State_5._1;
        const _tmp$17 = v_assert$6.val;
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$5, "url", []);
        let _tmp$18;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$18 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "equal", [_tmp$18, v_before$5]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_town]);
        let v_direct;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          v_direct = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_direct, "searchParams");
        const _p$6 = "study";
        const _p$7 = "fab";
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "set", [_p$6, _p$7]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$5, "goto", [_M0FP36vectie14moontown_2dweb6bridge3get(v_direct, "href")]);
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
            const _bind$21 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__4(_cont_param, v_assert$6, v_page$5, v_errors$6, v_before$5, v_dialog$4, v_view$3, _cont$4, _err_cont$4));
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
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__4(_payload, v_assert$6, v_page$5, v_errors$6, v_before$5, v_dialog$4, v_view$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$5 = _State_6._9;
        const _cont$5 = _State_6._8;
        const v_view$4 = _State_6._7;
        const v_dialog$5 = _State_6._6;
        const v_before$6 = _State_6._5;
        const v_errors$7 = _State_6._4;
        const v_page$6 = _State_6._3;
        const v_town$2 = _State_6._2;
        const v_assert$7 = _State_6._1;
        const _p$8 = "detached";
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dialog$5, "waitFor", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "state", _1: _p$8 }], 1))]);
        let _tmp$23;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$23 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__5(_cont_param, v_assert$7, v_town$2, v_page$6, v_errors$7, v_before$6, v_dialog$5, v_view$4, _cont$5, _err_cont$5));
            let _bind$24;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _bind$24 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$24 === undefined) {
              return;
            } else {
              const _Some = _bind$24;
              const _payload = _Some;
              _cont$5(_payload);
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$24;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$24 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__5(_payload, v_assert$7, v_town$2, v_page$6, v_errors$7, v_before$6, v_dialog$5, v_view$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$6 = _State_7._9;
        const _cont$6 = _State_7._8;
        const v_view$5 = _State_7._7;
        const v_dialog$6 = _State_7._6;
        const v_before$7 = _State_7._5;
        const v_errors$8 = _State_7._4;
        const v_page$7 = _State_7._3;
        const v_town$3 = _State_7._2;
        const v_assert$8 = _State_7._1;
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page$7, "keyboard");
        const _p$9 = "Escape";
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$26, "press", [_p$9]);
        let _tmp$27;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$27 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__6(_cont_param, v_assert$8, v_town$3, v_page$7, v_errors$8, v_before$7, v_dialog$6, v_view$5, _cont$6, _err_cont$6));
            let _bind$26;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _bind$26 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$26 === undefined) {
              return;
            } else {
              const _Some = _bind$26;
              const _payload = _Some;
              _cont$6(_payload);
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$28;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$28 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__6(_payload, v_assert$8, v_town$3, v_page$7, v_errors$8, v_before$7, v_dialog$6, v_view$5, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$7 = _State_8._9;
        const _cont$7 = _State_8._8;
        const v_view$6 = _State_8._7;
        const v_dialog$7 = _State_8._6;
        const v_before$8 = _State_8._5;
        const v_errors$9 = _State_8._4;
        const v_page$8 = _State_8._3;
        const v_town$4 = _State_8._2;
        const v_assert$9 = _State_8._1;
        const _p$10 = "#fab-canvas";
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$6, "locator", [_p$10]);
        let _tmp$30;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$30 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$30, "focus", []);
        let _tmp$31;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$31 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$31, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__7(_cont_param, v_assert$9, v_town$4, v_page$8, v_errors$9, v_before$8, v_dialog$7, v_view$6, _cont$7, _err_cont$7));
            let _bind$29;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _bind$29 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$29 === undefined) {
              return;
            } else {
              const _Some = _bind$29;
              const _payload = _Some;
              _cont$7(_payload);
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$32;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$32 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__7(_payload, v_assert$9, v_town$4, v_page$8, v_errors$9, v_before$8, v_dialog$7, v_view$6, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$8 = _State_9._9;
        const _cont$8 = _State_9._8;
        const v_view$7 = _State_9._7;
        const v_dialog$8 = _State_9._6;
        const v_before$9 = _State_9._5;
        const v_errors$10 = _State_9._4;
        const v_page$9 = _State_9._3;
        const v_town$5 = _State_9._2;
        const v_assert$10 = _State_9._1;
        const _p$11 = "#fab-stage[data-ready=true]";
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$7, "locator", [_p$11]);
        let _tmp$34;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$34 = _ok._0;
        } else {
          return _bind$28;
        }
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$34, "waitFor", []);
        let _tmp$35;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$35 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$35, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__8(_cont_param, v_assert$10, v_town$5, v_page$9, v_errors$10, v_before$9, v_dialog$8, v_view$7, _cont$8, _err_cont$8));
            let _bind$32;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _bind$32 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$32 === undefined) {
              return;
            } else {
              const _Some = _bind$32;
              const _payload = _Some;
              _cont$8(_payload);
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$36;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$36 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$37 = _tmp$36;
        if (_tmp$37.$tag === 1) {
          const _Some = _tmp$37;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__8(_payload, v_assert$10, v_town$5, v_page$9, v_errors$10, v_before$9, v_dialog$8, v_view$7, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _arg = _State_10._11;
        const _err_cont$9 = _State_10._10;
        const _cont$9 = _State_10._9;
        const v_view$8 = _State_10._8;
        const v_dialog$9 = _State_10._7;
        const v_before_camera = _State_10._6;
        const v_before$10 = _State_10._5;
        const v_errors$11 = _State_10._4;
        const v_page$10 = _State_10._3;
        const v_town$6 = _State_10._2;
        const v_assert$11 = _State_10._1;
        const _cont_param = _State_10._0;
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg, "deepEqual", [_cont_param, v_before_camera]);
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$10, "goForward", []);
        let _tmp$38;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$38 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$38, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$34 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__9(_cont_param$2, v_assert$11, v_town$6, v_page$10, v_errors$11, v_before$10, v_dialog$9, v_view$8, _cont$9, _err_cont$9));
            let _bind$35;
            if (_bind$34.$tag === 1) {
              const _ok = _bind$34;
              _bind$35 = _ok._0;
            } else {
              const _err$2 = _bind$34;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$35 === undefined) {
              return;
            } else {
              const _Some = _bind$35;
              const _payload = _Some;
              _cont$9(_payload);
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$39;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$39 = _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$40 = _tmp$39;
        if (_tmp$40.$tag === 1) {
          const _Some = _tmp$40;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__9(_payload, v_assert$11, v_town$6, v_page$10, v_errors$11, v_before$10, v_dialog$9, v_view$8, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$10 = _State_11._11;
        const _cont$10 = _State_11._10;
        const v_view$9 = _State_11._9;
        const v_dialog$10 = _State_11._8;
        const v_before_camera$2 = _State_11._7;
        const v_map_camera = _State_11._6;
        const v_before$11 = _State_11._5;
        const v_errors$12 = _State_11._4;
        const v_page$11 = _State_11._3;
        const v_town$7 = _State_11._2;
        const v_assert$12 = _State_11._1;
        const _tmp$41 = v_assert$12.val;
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$11, "url", []);
        let _tmp$42;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$42 = _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$41, "equal", [_tmp$42, v_before$11]);
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
        const _arg$2 = v_assert$12.val;
        const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_map_camera, []);
        let _tmp$43;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$43 = _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$43, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$38 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__10(_cont_param$2, v_assert$12, v_town$7, v_page$11, v_errors$12, v_before$11, v_before_camera$2, v_dialog$10, v_view$9, _cont$10, _err_cont$10, _arg$2));
            let _bind$39;
            if (_bind$38.$tag === 1) {
              const _ok = _bind$38;
              _bind$39 = _ok._0;
            } else {
              const _err$2 = _bind$38;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$39 === undefined) {
              return;
            } else {
              const _Some = _bind$39;
              const _payload = _Some;
              _cont$10(_payload);
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$44;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$44 = _ok._0;
        } else {
          return _bind$37;
        }
        const _tmp$45 = _tmp$44;
        if (_tmp$45.$tag === 1) {
          const _Some = _tmp$45;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__10(_payload, v_assert$12, v_town$7, v_page$11, v_errors$12, v_before$11, v_before_camera$2, v_dialog$10, v_view$9, _cont$10, _err_cont$10, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$11 = _State_12._11;
        const _cont$11 = _State_12._10;
        const v_view$10 = _State_12._9;
        const v_dialog$11 = _State_12._8;
        const v_before_camera$3 = _State_12._7;
        const v_map_camera$2 = _State_12._6;
        const v_before$12 = _State_12._5;
        const v_errors$13 = _State_12._4;
        const v_page$12 = _State_12._3;
        const v_town$8 = _State_12._2;
        const v_assert$13 = _State_12._1;
        const _p$12 = "detached";
        const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dialog$11, "waitFor", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "state", _1: _p$12 }], 1))]);
        let _tmp$46;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$46 = _ok._0;
        } else {
          return _bind$38;
        }
        const _bind$39 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$46, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$40 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__11(_cont_param$2, v_assert$13, v_town$8, v_page$12, v_errors$13, v_before$12, v_map_camera$2, v_before_camera$3, v_dialog$11, v_view$10, _cont$11, _err_cont$11));
            let _bind$41;
            if (_bind$40.$tag === 1) {
              const _ok = _bind$40;
              _bind$41 = _ok._0;
            } else {
              const _err$2 = _bind$40;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$41 === undefined) {
              return;
            } else {
              const _Some = _bind$41;
              const _payload = _Some;
              _cont$11(_payload);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__11(_payload, v_assert$13, v_town$8, v_page$12, v_errors$13, v_before$12, v_map_camera$2, v_before_camera$3, v_dialog$11, v_view$10, _cont$11, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$12 = _State_13._11;
        const _cont$12 = _State_13._10;
        const v_view$11 = _State_13._9;
        const v_dialog$12 = _State_13._8;
        const v_before_camera$4 = _State_13._7;
        const v_map_camera$3 = _State_13._6;
        const v_before$13 = _State_13._5;
        const v_errors$14 = _State_13._4;
        const v_page$13 = _State_13._3;
        const v_town$9 = _State_13._2;
        const v_assert$14 = _State_13._1;
        const _p$13 = "button";
        const _p$14 = "返回小镇";
        const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view$11, "getByRole", [_p$13, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$14 }], 1))]);
        let _tmp$49;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$49 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$49, "click", []);
        let _tmp$50;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$50 = _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$50, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$43 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__12(_cont_param$2, v_assert$14, v_town$9, v_page$13, v_errors$14, v_before$13, v_map_camera$3, v_before_camera$4, v_dialog$12, v_view$11, _cont$12, _err_cont$12));
            let _bind$44;
            if (_bind$43.$tag === 1) {
              const _ok = _bind$43;
              _bind$44 = _ok._0;
            } else {
              const _err$2 = _bind$43;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$44 === undefined) {
              return;
            } else {
              const _Some = _bind$44;
              const _payload = _Some;
              _cont$12(_payload);
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$51;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$51 = _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$52 = _tmp$51;
        if (_tmp$52.$tag === 1) {
          const _Some = _tmp$52;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__12(_payload, v_assert$14, v_town$9, v_page$13, v_errors$14, v_before$13, v_map_camera$3, v_before_camera$4, v_dialog$12, v_view$11, _cont$12, _err_cont$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$13 = _State_14._11;
        const _cont$13 = _State_14._10;
        const v_dialog$13 = _State_14._9;
        const v_before_camera$5 = _State_14._8;
        const v_map_camera$4 = _State_14._7;
        const v_before$14 = _State_14._6;
        const v_errors$15 = _State_14._5;
        const v_page$14 = _State_14._4;
        const v_town$10 = _State_14._3;
        const v_exercise = _State_14._2;
        const v_assert$15 = _State_14._1;
        const _p$15 = "iframe";
        const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dialog$13, "frameLocator", [_p$15]);
        let v_view$12;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          v_view$12 = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_exercise.val, [v_page$14, v_view$12]);
        let _tmp$53;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$53 = _ok._0;
        } else {
          return _bind$44;
        }
        const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$53, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$46 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__13(_cont_param$2, v_assert$15, v_town$10, v_page$14, v_errors$15, v_before$14, v_map_camera$4, v_before_camera$5, v_dialog$13, v_view$12, _cont$13, _err_cont$13));
            let _bind$47;
            if (_bind$46.$tag === 1) {
              const _ok = _bind$46;
              _bind$47 = _ok._0;
            } else {
              const _err$2 = _bind$46;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$47 === undefined) {
              return;
            } else {
              const _Some = _bind$47;
              const _payload = _Some;
              _cont$13(_payload);
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$54;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$54 = _ok._0;
        } else {
          return _bind$45;
        }
        const _tmp$55 = _tmp$54;
        if (_tmp$55.$tag === 1) {
          const _Some = _tmp$55;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__13(_payload, v_assert$15, v_town$10, v_page$14, v_errors$15, v_before$14, v_map_camera$4, v_before_camera$5, v_dialog$13, v_view$12, _cont$13, _err_cont$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$14 = _State_15._10;
        const _cont$14 = _State_15._9;
        const v_before_camera$6 = _State_15._8;
        const v_map_camera$5 = _State_15._7;
        const v_before$15 = _State_15._6;
        const v_errors$16 = _State_15._5;
        const v_page$15 = _State_15._4;
        const v_town$11 = _State_15._3;
        const v_exercise$2 = _State_15._2;
        const v_assert$16 = _State_15._1;
        const _p$16 = "dialog[data-study=fab]";
        const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$15, "locator", [_p$16]);
        let v_dialog$14;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          v_dialog$14 = _ok._0;
        } else {
          return _bind$46;
        }
        const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dialog$14, "waitFor", []);
        let _tmp$56;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$56 = _ok._0;
        } else {
          return _bind$47;
        }
        const _bind$48 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$56, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$49 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__14(_cont_param$2, v_assert$16, v_exercise$2, v_town$11, v_page$15, v_errors$16, v_before$15, v_map_camera$5, v_before_camera$6, v_dialog$14, _cont$14, _err_cont$14));
            let _bind$50;
            if (_bind$49.$tag === 1) {
              const _ok = _bind$49;
              _bind$50 = _ok._0;
            } else {
              const _err$2 = _bind$49;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$50 === undefined) {
              return;
            } else {
              const _Some = _bind$50;
              const _payload = _Some;
              _cont$14(_payload);
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$57;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$57 = _ok._0;
        } else {
          return _bind$48;
        }
        const _tmp$58 = _tmp$57;
        if (_tmp$58.$tag === 1) {
          const _Some = _tmp$58;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__14(_payload, v_assert$16, v_exercise$2, v_town$11, v_page$15, v_errors$16, v_before$15, v_map_camera$5, v_before_camera$6, v_dialog$14, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$15 = _State_16._10;
        const _cont$15 = _State_16._9;
        const v_map_camera$6 = _State_16._8;
        const v_before$16 = _State_16._7;
        const v_entrance = _State_16._6;
        const v_errors$17 = _State_16._5;
        const v_page$16 = _State_16._4;
        const v_town$12 = _State_16._3;
        const v_exercise$3 = _State_16._2;
        const v_assert$17 = _State_16._1;
        const _cont_param$2 = _State_16._0;
        const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_entrance, "first", []);
        let _tmp$59;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$59 = _ok._0;
        } else {
          return _bind$49;
        }
        const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$59, "click", []);
        let _tmp$60;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$60 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$60, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$52 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__15(_cont_param$3, v_assert$17, v_exercise$3, v_town$12, v_page$16, v_errors$17, v_before$16, v_map_camera$6, _cont_param$2, _cont$15, _err_cont$15));
            let _bind$53;
            if (_bind$52.$tag === 1) {
              const _ok = _bind$52;
              _bind$53 = _ok._0;
            } else {
              const _err$2 = _bind$52;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$53 === undefined) {
              return;
            } else {
              const _Some = _bind$53;
              const _payload = _Some;
              _cont$15(_payload);
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$61;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _tmp$61 = _ok._0;
        } else {
          return _bind$51;
        }
        const _tmp$62 = _tmp$61;
        if (_tmp$62.$tag === 1) {
          const _Some = _tmp$62;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__15(_payload, v_assert$17, v_exercise$3, v_town$12, v_page$16, v_errors$17, v_before$16, v_map_camera$6, _cont_param$2, _cont$15, _err_cont$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _err_cont$16 = _State_17._10;
        const _cont$16 = _State_17._9;
        const v_map_camera$7 = _State_17._8;
        const v_before$17 = _State_17._7;
        const v_entrance$2 = _State_17._6;
        const v_errors$18 = _State_17._5;
        const v_page$17 = _State_17._4;
        const v_town$13 = _State_17._3;
        const v_exercise$4 = _State_17._2;
        const v_assert$18 = _State_17._1;
        const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_map_camera$7, []);
        let _tmp$63;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$63 = _ok._0;
        } else {
          return _bind$52;
        }
        const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$63, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$54 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__16(_cont_param$3, v_assert$18, v_exercise$4, v_town$13, v_page$17, v_errors$18, v_entrance$2, v_before$17, v_map_camera$7, _cont$16, _err_cont$16));
            let _bind$55;
            if (_bind$54.$tag === 1) {
              const _ok = _bind$54;
              _bind$55 = _ok._0;
            } else {
              const _err$2 = _bind$54;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$55 === undefined) {
              return;
            } else {
              const _Some = _bind$55;
              const _payload = _Some;
              _cont$16(_payload);
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$64;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$64 = _ok._0;
        } else {
          return _bind$53;
        }
        const _tmp$65 = _tmp$64;
        if (_tmp$65.$tag === 1) {
          const _Some = _tmp$65;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__16(_payload, v_assert$18, v_exercise$4, v_town$13, v_page$17, v_errors$18, v_entrance$2, v_before$17, v_map_camera$7, _cont$16, _err_cont$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$17 = _State_18._10;
        const _cont$17 = _State_18._9;
        const v_entrance$3 = _State_18._8;
        const v_loaded = _State_18._7;
        const v_errors$19 = _State_18._6;
        const v_page$18 = _State_18._5;
        const v_town$14 = _State_18._4;
        const v_exercise$5 = _State_18._3;
        const v_assert$19 = _State_18._2;
        const bindings = _State_18._1;
        const _tmp$66 = v_assert$19.val;
        const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _p$17 = "Town loaded fab before entry";
        const _bind$54 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$66, "deepEqual", [v_loaded, _tmp$67, _p$17]);
        if (_bind$54.$tag === 1) {
          const _ok = _bind$54;
          _ok._0;
        } else {
          return _bind$54;
        }
        const _bind$55 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$18, "url", []);
        let v_before$18;
        if (_bind$55.$tag === 1) {
          const _ok = _bind$55;
          v_before$18 = _ok._0;
        } else {
          return _bind$55;
        }
        const _p$18 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_page$18, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "probes"), "probe3")]);
        const v_map_camera$8 = _p$18;
        const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$18, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "probes"), "probe4")]);
        let _tmp$68;
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _tmp$68 = _ok._0;
        } else {
          return _bind$56;
        }
        const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$68, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$58 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__17(_cont_param$3, v_assert$19, v_exercise$5, v_town$14, v_page$18, v_errors$19, v_entrance$3, v_before$18, v_map_camera$8, _cont$17, _err_cont$17));
            let _bind$59;
            if (_bind$58.$tag === 1) {
              const _ok = _bind$58;
              _bind$59 = _ok._0;
            } else {
              const _err$2 = _bind$58;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$59 === undefined) {
              return;
            } else {
              const _Some = _bind$59;
              const _payload = _Some;
              _cont$17(_payload);
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$69;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$69 = _ok._0;
        } else {
          return _bind$57;
        }
        const _tmp$70 = _tmp$69;
        if (_tmp$70.$tag === 1) {
          const _Some = _tmp$70;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__17(_payload, v_assert$19, v_exercise$5, v_town$14, v_page$18, v_errors$19, v_entrance$3, v_before$18, v_map_camera$8, _cont$17, _err_cont$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$18 = _State_19._9;
        const _cont$18 = _State_19._8;
        const v_loaded$2 = _State_19._7;
        const v_errors$20 = _State_19._6;
        const v_page$19 = _State_19._5;
        const v_town$15 = _State_19._4;
        const v_exercise$6 = _State_19._3;
        const v_assert$20 = _State_19._2;
        const bindings$2 = _State_19._1;
        const _p$19 = "button";
        const _p$20 = "晶圆厂";
        const _bind$58 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$19, "getByRole", [_p$19, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$20 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$71;
        if (_bind$58.$tag === 1) {
          const _ok = _bind$58;
          _tmp$71 = _ok._0;
        } else {
          return _bind$58;
        }
        const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$71, "filter", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "visible", _1: true }], 1))]);
        let v_entrance$4;
        if (_bind$59.$tag === 1) {
          const _ok = _bind$59;
          v_entrance$4 = _ok._0;
        } else {
          return _bind$59;
        }
        const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_entrance$4, "first", []);
        let _tmp$72;
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _tmp$72 = _ok._0;
        } else {
          return _bind$60;
        }
        const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$72, "waitFor", []);
        let _tmp$73;
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          _tmp$73 = _ok._0;
        } else {
          return _bind$61;
        }
        const _bind$62 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$73, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$63 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__18(_cont_param$3, bindings$2, v_assert$20, v_exercise$6, v_town$15, v_page$19, v_errors$20, v_loaded$2, v_entrance$4, _cont$18, _err_cont$18));
            let _bind$64;
            if (_bind$63.$tag === 1) {
              const _ok = _bind$63;
              _bind$64 = _ok._0;
            } else {
              const _err$2 = _bind$63;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$64 === undefined) {
              return;
            } else {
              const _Some = _bind$64;
              const _payload = _Some;
              _cont$18(_payload);
              return;
            }
          }
          _err_cont$18(_err);
        }, _err_cont$18);
        let _tmp$74;
        if (_bind$62.$tag === 1) {
          const _ok = _bind$62;
          _tmp$74 = _ok._0;
        } else {
          return _bind$62;
        }
        const _tmp$75 = _tmp$74;
        if (_tmp$75.$tag === 1) {
          const _Some = _tmp$75;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__18(_payload, bindings$2, v_assert$20, v_exercise$6, v_town$15, v_page$19, v_errors$20, v_loaded$2, v_entrance$4, _cont$18, _err_cont$18);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 20: {
        const _State_20 = _state$2;
        const v_errors$21 = _State_20._2;
        const v_assert$21 = _State_20._1;
        const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p$21 = "Standalone walking, stations, simulation, following and mobile budget passed";
        const _bind$63 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$76, "log", [_p$21]);
        if (_bind$63.$tag === 1) {
          const _ok = _bind$63;
          _ok._0;
        } else {
          return _bind$63;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33878State__0(undefined, v_assert$21, v_errors$21);
        continue _L;
      }
      case 21: {
        const _State_21 = _state$2;
        const _err_cont$19 = _State_21._5;
        const _cont$19 = _State_21._4;
        const v_mobile = _State_21._3;
        const v_errors$22 = _State_21._2;
        const v_assert$22 = _State_21._1;
        const _p$22 = "#fab-stage[data-process-step=\"0\"][data-process-motion^=\"0.5\"]";
        const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile, "locator", [_p$22]);
        let _tmp$77;
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _tmp$77 = _ok._0;
        } else {
          return _bind$64;
        }
        const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$77, "waitFor", []);
        let _tmp$78;
        if (_bind$65.$tag === 1) {
          const _ok = _bind$65;
          _tmp$78 = _ok._0;
        } else {
          return _bind$65;
        }
        const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$78, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$67 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__20(_cont_param$3, v_assert$22, v_errors$22));
            let _bind$68;
            if (_bind$67.$tag === 1) {
              const _ok = _bind$67;
              _bind$68 = _ok._0;
            } else {
              const _err$2 = _bind$67;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$68 === undefined) {
              return;
            } else {
              const _Some = _bind$68;
              const _payload = _Some;
              _cont$19(_payload);
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$79;
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          _tmp$79 = _ok._0;
        } else {
          return _bind$66;
        }
        const _tmp$80 = _tmp$79;
        if (_tmp$80.$tag === 1) {
          const _Some = _tmp$80;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__20(_payload, v_assert$22, v_errors$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 22: {
        const _State_22 = _state$2;
        const _err_cont$20 = _State_22._5;
        const _cont$20 = _State_22._4;
        const v_mobile$2 = _State_22._3;
        const v_errors$23 = _State_22._2;
        const v_assert$23 = _State_22._1;
        const _p$23 = "#fab-stage[data-playing=true][data-process-step=\"0\"]";
        const _bind$67 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$2, "locator", [_p$23]);
        let _tmp$81;
        if (_bind$67.$tag === 1) {
          const _ok = _bind$67;
          _tmp$81 = _ok._0;
        } else {
          return _bind$67;
        }
        const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$81, "waitFor", []);
        let _tmp$82;
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          _tmp$82 = _ok._0;
        } else {
          return _bind$68;
        }
        const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$82, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$70 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__21(_cont_param$3, v_assert$23, v_errors$23, v_mobile$2, _cont$20, _err_cont$20));
            let _bind$71;
            if (_bind$70.$tag === 1) {
              const _ok = _bind$70;
              _bind$71 = _ok._0;
            } else {
              const _err$2 = _bind$70;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$71 === undefined) {
              return;
            } else {
              const _Some = _bind$71;
              const _payload = _Some;
              _cont$20(_payload);
              return;
            }
          }
          _err_cont$20(_err);
        }, _err_cont$20);
        let _tmp$83;
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _tmp$83 = _ok._0;
        } else {
          return _bind$69;
        }
        const _tmp$84 = _tmp$83;
        if (_tmp$84.$tag === 1) {
          const _Some = _tmp$84;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__21(_payload, v_assert$23, v_errors$23, v_mobile$2, _cont$20, _err_cont$20);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 23: {
        const _State_23 = _state$2;
        const _err_cont$21 = _State_23._5;
        const _cont$21 = _State_23._4;
        const v_mobile$3 = _State_23._3;
        const v_errors$24 = _State_23._2;
        const v_assert$24 = _State_23._1;
        const _p$24 = "button";
        const _p$25 = "播放完整工艺";
        const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$3, "getByRole", [_p$24, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$25 }], 1))]);
        let _tmp$85;
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _tmp$85 = _ok._0;
        } else {
          return _bind$70;
        }
        const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$85, "tap", []);
        let _tmp$86;
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _tmp$86 = _ok._0;
        } else {
          return _bind$71;
        }
        const _bind$72 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$86, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$73 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__22(_cont_param$3, v_assert$24, v_errors$24, v_mobile$3, _cont$21, _err_cont$21));
            let _bind$74;
            if (_bind$73.$tag === 1) {
              const _ok = _bind$73;
              _bind$74 = _ok._0;
            } else {
              const _err$2 = _bind$73;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$74 === undefined) {
              return;
            } else {
              const _Some = _bind$74;
              const _payload = _Some;
              _cont$21(_payload);
              return;
            }
          }
          _err_cont$21(_err);
        }, _err_cont$21);
        let _tmp$87;
        if (_bind$72.$tag === 1) {
          const _ok = _bind$72;
          _tmp$87 = _ok._0;
        } else {
          return _bind$72;
        }
        const _tmp$88 = _tmp$87;
        if (_tmp$88.$tag === 1) {
          const _Some = _tmp$88;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__22(_payload, v_assert$24, v_errors$24, v_mobile$3, _cont$21, _err_cont$21);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _arg$3 = _State_24._7;
        const _err_cont$22 = _State_24._6;
        const _cont$22 = _State_24._5;
        const v_mobile$4 = _State_24._4;
        const v_errors$25 = _State_24._3;
        const v_screenshot = _State_24._2;
        const v_assert$25 = _State_24._1;
        const _cont_param$3 = _State_24._0;
        const _bind$73 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$3, 390]);
        if (_bind$73.$tag === 1) {
          const _ok = _bind$73;
          _ok._0;
        } else {
          return _bind$73;
        }
        const _tmp$89 = v_screenshot.val;
        const _p$26 = "mobile-cutaway";
        const _bind$74 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$89, [v_mobile$4, _p$26]);
        let _tmp$90;
        if (_bind$74.$tag === 1) {
          const _ok = _bind$74;
          _tmp$90 = _ok._0;
        } else {
          return _bind$74;
        }
        const _bind$75 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$90, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$76 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__23(_cont_param$4, v_assert$25, v_errors$25, v_mobile$4, _cont$22, _err_cont$22));
            let _bind$77;
            if (_bind$76.$tag === 1) {
              const _ok = _bind$76;
              _bind$77 = _ok._0;
            } else {
              const _err$2 = _bind$76;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$77 === undefined) {
              return;
            } else {
              const _Some = _bind$77;
              const _payload = _Some;
              _cont$22(_payload);
              return;
            }
          }
          _err_cont$22(_err);
        }, _err_cont$22);
        let _tmp$91;
        if (_bind$75.$tag === 1) {
          const _ok = _bind$75;
          _tmp$91 = _ok._0;
        } else {
          return _bind$75;
        }
        const _tmp$92 = _tmp$91;
        if (_tmp$92.$tag === 1) {
          const _Some = _tmp$92;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__23(_payload, v_assert$25, v_errors$25, v_mobile$4, _cont$22, _err_cont$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 25: {
        const _State_25 = _state$2;
        const _err_cont$23 = _State_25._7;
        const _cont$23 = _State_25._6;
        const v_mobile$5 = _State_25._5;
        const v_errors$26 = _State_25._4;
        const v_screenshot$2 = _State_25._3;
        const v_assert$26 = _State_25._2;
        const bindings$3 = _State_25._1;
        const _arg$4 = v_assert$26.val;
        const _bind$76 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$5, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "probes"), "probe8")]);
        let _tmp$93;
        if (_bind$76.$tag === 1) {
          const _ok = _bind$76;
          _tmp$93 = _ok._0;
        } else {
          return _bind$76;
        }
        const _bind$77 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$93, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$78 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__24(_cont_param$4, v_assert$26, v_screenshot$2, v_errors$26, v_mobile$5, _cont$23, _err_cont$23, _arg$4));
            let _bind$79;
            if (_bind$78.$tag === 1) {
              const _ok = _bind$78;
              _bind$79 = _ok._0;
            } else {
              const _err$2 = _bind$78;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$79 === undefined) {
              return;
            } else {
              const _Some = _bind$79;
              const _payload = _Some;
              _cont$23(_payload);
              return;
            }
          }
          _err_cont$23(_err);
        }, _err_cont$23);
        let _tmp$94;
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          _tmp$94 = _ok._0;
        } else {
          return _bind$77;
        }
        const _tmp$95 = _tmp$94;
        if (_tmp$95.$tag === 1) {
          const _Some = _tmp$95;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__24(_payload, v_assert$26, v_screenshot$2, v_errors$26, v_mobile$5, _cont$23, _err_cont$23, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 26: {
        const _State_26 = _state$2;
        const _err_cont$24 = _State_26._7;
        const _cont$24 = _State_26._6;
        const v_mobile$6 = _State_26._5;
        const v_errors$27 = _State_26._4;
        const v_screenshot$3 = _State_26._3;
        const v_assert$27 = _State_26._2;
        const bindings$4 = _State_26._1;
        const _p$27 = "#fab-stage[data-process-step=\"1\"][data-process-motion=\"1.000\"]";
        const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$6, "locator", [_p$27]);
        let _tmp$96;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _tmp$96 = _ok._0;
        } else {
          return _bind$78;
        }
        const _bind$79 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$96, "waitFor", []);
        let _tmp$97;
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _tmp$97 = _ok._0;
        } else {
          return _bind$79;
        }
        const _bind$80 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$97, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$81 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__25(_cont_param$4, bindings$4, v_assert$27, v_screenshot$3, v_errors$27, v_mobile$6, _cont$24, _err_cont$24));
            let _bind$82;
            if (_bind$81.$tag === 1) {
              const _ok = _bind$81;
              _bind$82 = _ok._0;
            } else {
              const _err$2 = _bind$81;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$82 === undefined) {
              return;
            } else {
              const _Some = _bind$82;
              const _payload = _Some;
              _cont$24(_payload);
              return;
            }
          }
          _err_cont$24(_err);
        }, _err_cont$24);
        let _tmp$98;
        if (_bind$80.$tag === 1) {
          const _ok = _bind$80;
          _tmp$98 = _ok._0;
        } else {
          return _bind$80;
        }
        const _tmp$99 = _tmp$98;
        if (_tmp$99.$tag === 1) {
          const _Some = _tmp$99;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__25(_payload, bindings$4, v_assert$27, v_screenshot$3, v_errors$27, v_mobile$6, _cont$24, _err_cont$24);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$25 = _State_27._7;
        const _cont$25 = _State_27._6;
        const v_mobile$7 = _State_27._5;
        const v_errors$28 = _State_27._4;
        const v_screenshot$4 = _State_27._3;
        const v_assert$28 = _State_27._2;
        const bindings$5 = _State_27._1;
        const _p$28 = "button";
        const _p$29 = "反射光路";
        const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$7, "getByRole", [_p$28, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$29 }], 1))]);
        let _tmp$100;
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          _tmp$100 = _ok._0;
        } else {
          return _bind$81;
        }
        const _bind$82 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$100, "tap", []);
        let _tmp$101;
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          _tmp$101 = _ok._0;
        } else {
          return _bind$82;
        }
        const _bind$83 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$101, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$84 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__26(_cont_param$4, bindings$5, v_assert$28, v_screenshot$4, v_errors$28, v_mobile$7, _cont$25, _err_cont$25));
            let _bind$85;
            if (_bind$84.$tag === 1) {
              const _ok = _bind$84;
              _bind$85 = _ok._0;
            } else {
              const _err$2 = _bind$84;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$85 === undefined) {
              return;
            } else {
              const _Some = _bind$85;
              const _payload = _Some;
              _cont$25(_payload);
              return;
            }
          }
          _err_cont$25(_err);
        }, _err_cont$25);
        let _tmp$102;
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          _tmp$102 = _ok._0;
        } else {
          return _bind$83;
        }
        const _tmp$103 = _tmp$102;
        if (_tmp$103.$tag === 1) {
          const _Some = _tmp$103;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__26(_payload, bindings$5, v_assert$28, v_screenshot$4, v_errors$28, v_mobile$7, _cont$25, _err_cont$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 28: {
        const _State_28 = _state$2;
        const _err_cont$26 = _State_28._7;
        const _cont$26 = _State_28._6;
        const v_mobile$8 = _State_28._5;
        const v_errors$29 = _State_28._4;
        const v_screenshot$5 = _State_28._3;
        const v_assert$29 = _State_28._2;
        const bindings$6 = _State_28._1;
        const _p$30 = "#fab-stage[data-machine=\"LI-03\"][data-cover-lift=\"1.000\"]";
        const _bind$84 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$8, "locator", [_p$30]);
        let _tmp$104;
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          _tmp$104 = _ok._0;
        } else {
          return _bind$84;
        }
        const _bind$85 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$104, "waitFor", []);
        let _tmp$105;
        if (_bind$85.$tag === 1) {
          const _ok = _bind$85;
          _tmp$105 = _ok._0;
        } else {
          return _bind$85;
        }
        const _bind$86 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$105, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$87 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__27(_cont_param$4, bindings$6, v_assert$29, v_screenshot$5, v_errors$29, v_mobile$8, _cont$26, _err_cont$26));
            let _bind$88;
            if (_bind$87.$tag === 1) {
              const _ok = _bind$87;
              _bind$88 = _ok._0;
            } else {
              const _err$2 = _bind$87;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$88 === undefined) {
              return;
            } else {
              const _Some = _bind$88;
              const _payload = _Some;
              _cont$26(_payload);
              return;
            }
          }
          _err_cont$26(_err);
        }, _err_cont$26);
        let _tmp$106;
        if (_bind$86.$tag === 1) {
          const _ok = _bind$86;
          _tmp$106 = _ok._0;
        } else {
          return _bind$86;
        }
        const _tmp$107 = _tmp$106;
        if (_tmp$107.$tag === 1) {
          const _Some = _tmp$107;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__27(_payload, bindings$6, v_assert$29, v_screenshot$5, v_errors$29, v_mobile$8, _cont$26, _err_cont$26);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 29: {
        const _State_29 = _state$2;
        const _err_cont$27 = _State_29._7;
        const _cont$27 = _State_29._6;
        const v_mobile$9 = _State_29._5;
        const v_errors$30 = _State_29._4;
        const v_screenshot$6 = _State_29._3;
        const v_assert$30 = _State_29._2;
        const bindings$7 = _State_29._1;
        const _p$31 = "button";
        const _p$32 = "打开设备";
        const _bind$87 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$9, "getByRole", [_p$31, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$32 }], 1))]);
        let _tmp$108;
        if (_bind$87.$tag === 1) {
          const _ok = _bind$87;
          _tmp$108 = _ok._0;
        } else {
          return _bind$87;
        }
        const _bind$88 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$108, "tap", []);
        let _tmp$109;
        if (_bind$88.$tag === 1) {
          const _ok = _bind$88;
          _tmp$109 = _ok._0;
        } else {
          return _bind$88;
        }
        const _bind$89 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$109, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$90 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__28(_cont_param$4, bindings$7, v_assert$30, v_screenshot$6, v_errors$30, v_mobile$9, _cont$27, _err_cont$27));
            let _bind$91;
            if (_bind$90.$tag === 1) {
              const _ok = _bind$90;
              _bind$91 = _ok._0;
            } else {
              const _err$2 = _bind$90;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$91 === undefined) {
              return;
            } else {
              const _Some = _bind$91;
              const _payload = _Some;
              _cont$27(_payload);
              return;
            }
          }
          _err_cont$27(_err);
        }, _err_cont$27);
        let _tmp$110;
        if (_bind$89.$tag === 1) {
          const _ok = _bind$89;
          _tmp$110 = _ok._0;
        } else {
          return _bind$89;
        }
        const _tmp$111 = _tmp$110;
        if (_tmp$111.$tag === 1) {
          const _Some = _tmp$111;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__28(_payload, bindings$7, v_assert$30, v_screenshot$6, v_errors$30, v_mobile$9, _cont$27, _err_cont$27);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _arg$5 = _State_30._9;
        const _err_cont$28 = _State_30._8;
        const _cont$28 = _State_30._7;
        const v_from = _State_30._6;
        const v_mobile$10 = _State_30._5;
        const v_errors$31 = _State_30._4;
        const v_screenshot$7 = _State_30._3;
        const v_assert$31 = _State_30._2;
        const bindings$8 = _State_30._1;
        const _cont_param$4 = _State_30._0;
        const _p$33 = "Touch controls must walk";
        const _bind$90 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$5, "notEqual", [_cont_param$4, v_from, _p$33]);
        if (_bind$90.$tag === 1) {
          const _ok = _bind$90;
          _ok._0;
        } else {
          return _bind$90;
        }
        const _p$34 = "#fab-stations";
        const _bind$91 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$10, "locator", [_p$34]);
        let _tmp$112;
        if (_bind$91.$tag === 1) {
          const _ok = _bind$91;
          _tmp$112 = _ok._0;
        } else {
          return _bind$91;
        }
        const _tmp$113 = _tmp$112;
        const _p$35 = "button";
        const _tmp$114 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$36 = "光刻";
        const _p$37 = "";
        const _bind$92 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$113, "getByRole", [_p$35, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$114, [_p$36, _p$37]) }], 1))]);
        let _tmp$115;
        if (_bind$92.$tag === 1) {
          const _ok = _bind$92;
          _tmp$115 = _ok._0;
        } else {
          return _bind$92;
        }
        const _bind$93 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$115, "tap", []);
        let _tmp$116;
        if (_bind$93.$tag === 1) {
          const _ok = _bind$93;
          _tmp$116 = _ok._0;
        } else {
          return _bind$93;
        }
        const _bind$94 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$116, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$95 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__29(_cont_param$5, bindings$8, v_assert$31, v_screenshot$7, v_errors$31, v_mobile$10, _cont$28, _err_cont$28));
            let _bind$96;
            if (_bind$95.$tag === 1) {
              const _ok = _bind$95;
              _bind$96 = _ok._0;
            } else {
              const _err$2 = _bind$95;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$96 === undefined) {
              return;
            } else {
              const _Some = _bind$96;
              const _payload = _Some;
              _cont$28(_payload);
              return;
            }
          }
          _err_cont$28(_err);
        }, _err_cont$28);
        let _tmp$117;
        if (_bind$94.$tag === 1) {
          const _ok = _bind$94;
          _tmp$117 = _ok._0;
        } else {
          return _bind$94;
        }
        const _tmp$118 = _tmp$117;
        if (_tmp$118.$tag === 1) {
          const _Some = _tmp$118;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__29(_payload, bindings$8, v_assert$31, v_screenshot$7, v_errors$31, v_mobile$10, _cont$28, _err_cont$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 31: {
        const _State_31 = _state$2;
        const _err_cont$29 = _State_31._9;
        const _cont$29 = _State_31._8;
        const v_from$2 = _State_31._7;
        const v_stage = _State_31._6;
        const v_mobile$11 = _State_31._5;
        const v_errors$32 = _State_31._4;
        const v_screenshot$8 = _State_31._3;
        const v_assert$32 = _State_31._2;
        const bindings$9 = _State_31._1;
        const _arg$6 = v_assert$32.val;
        const _p$38 = "data-camera";
        const _bind$95 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage, "getAttribute", [_p$38]);
        let _tmp$119;
        if (_bind$95.$tag === 1) {
          const _ok = _bind$95;
          _tmp$119 = _ok._0;
        } else {
          return _bind$95;
        }
        const _bind$96 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$119, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$97 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__30(_cont_param$5, bindings$9, v_assert$32, v_screenshot$8, v_errors$32, v_mobile$11, v_from$2, _cont$29, _err_cont$29, _arg$6));
            let _bind$98;
            if (_bind$97.$tag === 1) {
              const _ok = _bind$97;
              _bind$98 = _ok._0;
            } else {
              const _err$2 = _bind$97;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$98 === undefined) {
              return;
            } else {
              const _Some = _bind$98;
              const _payload = _Some;
              _cont$29(_payload);
              return;
            }
          }
          _err_cont$29(_err);
        }, _err_cont$29);
        let _tmp$120;
        if (_bind$96.$tag === 1) {
          const _ok = _bind$96;
          _tmp$120 = _ok._0;
        } else {
          return _bind$96;
        }
        const _tmp$121 = _tmp$120;
        if (_tmp$121.$tag === 1) {
          const _Some = _tmp$121;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__30(_payload, bindings$9, v_assert$32, v_screenshot$8, v_errors$32, v_mobile$11, v_from$2, _cont$29, _err_cont$29, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 32: {
        const _State_32 = _state$2;
        const _err_cont$30 = _State_32._10;
        const _cont$30 = _State_32._9;
        const v_from$3 = _State_32._8;
        const v_touch = _State_32._7;
        const v_stage$2 = _State_32._6;
        const v_mobile$12 = _State_32._5;
        const v_errors$33 = _State_32._4;
        const v_screenshot$9 = _State_32._3;
        const v_assert$33 = _State_32._2;
        const bindings$10 = _State_32._1;
        const _p$39 = "Input.dispatchTouchEvent";
        const _p$40 = "touchEnd";
        const _bind$97 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_touch, "send", [_p$39, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$40 }, { _0: "touchPoints", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 2))]);
        let _tmp$122;
        if (_bind$97.$tag === 1) {
          const _ok = _bind$97;
          _tmp$122 = _ok._0;
        } else {
          return _bind$97;
        }
        const _bind$98 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$122, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$99 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__31(_cont_param$5, bindings$10, v_assert$33, v_screenshot$9, v_errors$33, v_mobile$12, v_stage$2, v_from$3, _cont$30, _err_cont$30));
            let _bind$100;
            if (_bind$99.$tag === 1) {
              const _ok = _bind$99;
              _bind$100 = _ok._0;
            } else {
              const _err$2 = _bind$99;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$100 === undefined) {
              return;
            } else {
              const _Some = _bind$100;
              const _payload = _Some;
              _cont$30(_payload);
              return;
            }
          }
          _err_cont$30(_err);
        }, _err_cont$30);
        let _tmp$123;
        if (_bind$98.$tag === 1) {
          const _ok = _bind$98;
          _tmp$123 = _ok._0;
        } else {
          return _bind$98;
        }
        const _tmp$124 = _tmp$123;
        if (_tmp$124.$tag === 1) {
          const _Some = _tmp$124;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__31(_payload, bindings$10, v_assert$33, v_screenshot$9, v_errors$33, v_mobile$12, v_stage$2, v_from$3, _cont$30, _err_cont$30);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 33: {
        const _State_33 = _state$2;
        const _err_cont$31 = _State_33._10;
        const _cont$31 = _State_33._9;
        const v_from$4 = _State_33._8;
        const v_touch$2 = _State_33._7;
        const v_stage$3 = _State_33._6;
        const v_mobile$13 = _State_33._5;
        const v_errors$34 = _State_33._4;
        const v_screenshot$10 = _State_33._3;
        const v_assert$34 = _State_33._2;
        const bindings$11 = _State_33._1;
        const _bind$99 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$13, "waitForTimeout", [600]);
        let _tmp$125;
        if (_bind$99.$tag === 1) {
          const _ok = _bind$99;
          _tmp$125 = _ok._0;
        } else {
          return _bind$99;
        }
        const _bind$100 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$125, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$101 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__32(_cont_param$5, bindings$11, v_assert$34, v_screenshot$10, v_errors$34, v_mobile$13, v_stage$3, v_touch$2, v_from$4, _cont$31, _err_cont$31));
            let _bind$102;
            if (_bind$101.$tag === 1) {
              const _ok = _bind$101;
              _bind$102 = _ok._0;
            } else {
              const _err$2 = _bind$101;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$102 === undefined) {
              return;
            } else {
              const _Some = _bind$102;
              const _payload = _Some;
              _cont$31(_payload);
              return;
            }
          }
          _err_cont$31(_err);
        }, _err_cont$31);
        let _tmp$126;
        if (_bind$100.$tag === 1) {
          const _ok = _bind$100;
          _tmp$126 = _ok._0;
        } else {
          return _bind$100;
        }
        const _tmp$127 = _tmp$126;
        if (_tmp$127.$tag === 1) {
          const _Some = _tmp$127;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__32(_payload, bindings$11, v_assert$34, v_screenshot$10, v_errors$34, v_mobile$13, v_stage$3, v_touch$2, v_from$4, _cont$31, _err_cont$31);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 34: {
        const _State_34 = _state$2;
        const _err_cont$32 = _State_34._10;
        const _cont$32 = _State_34._9;
        const v_forward = _State_34._8;
        const v_touch$3 = _State_34._7;
        const v_stage$4 = _State_34._6;
        const v_mobile$14 = _State_34._5;
        const v_errors$35 = _State_34._4;
        const v_screenshot$11 = _State_34._3;
        const v_assert$35 = _State_34._2;
        const bindings$12 = _State_34._1;
        const _cont_param$5 = _State_34._0;
        const _p$41 = "Input.dispatchTouchEvent";
        const _p$42 = "touchStart";
        const _bind$101 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_touch$3, "send", [_p$41, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$42 }, { _0: "touchPoints", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_forward, "x"), 22) }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_forward, "y"), 22) }], 2))]) }], 2))]);
        let _tmp$128;
        if (_bind$101.$tag === 1) {
          const _ok = _bind$101;
          _tmp$128 = _ok._0;
        } else {
          return _bind$101;
        }
        const _bind$102 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$128, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$103 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__33(_cont_param$6, bindings$12, v_assert$35, v_screenshot$11, v_errors$35, v_mobile$14, v_stage$4, v_touch$3, _cont_param$5, _cont$32, _err_cont$32));
            let _bind$104;
            if (_bind$103.$tag === 1) {
              const _ok = _bind$103;
              _bind$104 = _ok._0;
            } else {
              const _err$2 = _bind$103;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$104 === undefined) {
              return;
            } else {
              const _Some = _bind$104;
              const _payload = _Some;
              _cont$32(_payload);
              return;
            }
          }
          _err_cont$32(_err);
        }, _err_cont$32);
        let _tmp$129;
        if (_bind$102.$tag === 1) {
          const _ok = _bind$102;
          _tmp$129 = _ok._0;
        } else {
          return _bind$102;
        }
        const _tmp$130 = _tmp$129;
        if (_tmp$130.$tag === 1) {
          const _Some = _tmp$130;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__33(_payload, bindings$12, v_assert$35, v_screenshot$11, v_errors$35, v_mobile$14, v_stage$4, v_touch$3, _cont_param$5, _cont$32, _err_cont$32);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 35: {
        const _State_35 = _state$2;
        const _err_cont$33 = _State_35._9;
        const _cont$33 = _State_35._8;
        const v_touch$4 = _State_35._7;
        const v_stage$5 = _State_35._6;
        const v_mobile$15 = _State_35._5;
        const v_errors$36 = _State_35._4;
        const v_screenshot$12 = _State_35._3;
        const v_assert$36 = _State_35._2;
        const bindings$13 = _State_35._1;
        const _cont_param$6 = _State_35._0;
        const _p$43 = "data-camera";
        const _bind$103 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$5, "getAttribute", [_p$43]);
        let _tmp$131;
        if (_bind$103.$tag === 1) {
          const _ok = _bind$103;
          _tmp$131 = _ok._0;
        } else {
          return _bind$103;
        }
        const _bind$104 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$131, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$105 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__34(_cont_param$7, bindings$13, v_assert$36, v_screenshot$12, v_errors$36, v_mobile$15, v_stage$5, v_touch$4, _cont_param$6, _cont$33, _err_cont$33));
            let _bind$106;
            if (_bind$105.$tag === 1) {
              const _ok = _bind$105;
              _bind$106 = _ok._0;
            } else {
              const _err$2 = _bind$105;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$106 === undefined) {
              return;
            } else {
              const _Some = _bind$106;
              const _payload = _Some;
              _cont$33(_payload);
              return;
            }
          }
          _err_cont$33(_err);
        }, _err_cont$33);
        let _tmp$132;
        if (_bind$104.$tag === 1) {
          const _ok = _bind$104;
          _tmp$132 = _ok._0;
        } else {
          return _bind$104;
        }
        const _tmp$133 = _tmp$132;
        if (_tmp$133.$tag === 1) {
          const _Some = _tmp$133;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__34(_payload, bindings$13, v_assert$36, v_screenshot$12, v_errors$36, v_mobile$15, v_stage$5, v_touch$4, _cont_param$6, _cont$33, _err_cont$33);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 36: {
        const _State_36 = _state$2;
        const _err_cont$34 = _State_36._8;
        const _cont$34 = _State_36._7;
        const v_stage$6 = _State_36._6;
        const v_mobile$16 = _State_36._5;
        const v_errors$37 = _State_36._4;
        const v_screenshot$13 = _State_36._3;
        const v_assert$37 = _State_36._2;
        const bindings$14 = _State_36._1;
        const _cont_param$7 = _State_36._0;
        const _p$44 = "button";
        const _p$45 = "向前";
        const _bind$105 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$16, "getByRole", [_p$44, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$45 }], 1))]);
        let _tmp$134;
        if (_bind$105.$tag === 1) {
          const _ok = _bind$105;
          _tmp$134 = _ok._0;
        } else {
          return _bind$105;
        }
        const _bind$106 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$134, "boundingBox", []);
        let _tmp$135;
        if (_bind$106.$tag === 1) {
          const _ok = _bind$106;
          _tmp$135 = _ok._0;
        } else {
          return _bind$106;
        }
        const _bind$107 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$135, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$108 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__35(_cont_param$8, bindings$14, v_assert$37, v_screenshot$13, v_errors$37, v_mobile$16, v_stage$6, _cont_param$7, _cont$34, _err_cont$34));
            let _bind$109;
            if (_bind$108.$tag === 1) {
              const _ok = _bind$108;
              _bind$109 = _ok._0;
            } else {
              const _err$2 = _bind$108;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$109 === undefined) {
              return;
            } else {
              const _Some = _bind$109;
              const _payload = _Some;
              _cont$34(_payload);
              return;
            }
          }
          _err_cont$34(_err);
        }, _err_cont$34);
        let _tmp$136;
        if (_bind$107.$tag === 1) {
          const _ok = _bind$107;
          _tmp$136 = _ok._0;
        } else {
          return _bind$107;
        }
        const _tmp$137 = _tmp$136;
        if (_tmp$137.$tag === 1) {
          const _Some = _tmp$137;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__35(_payload, bindings$14, v_assert$37, v_screenshot$13, v_errors$37, v_mobile$16, v_stage$6, _cont_param$7, _cont$34, _err_cont$34);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 37: {
        const _State_37 = _state$2;
        const _err_cont$35 = _State_37._8;
        const _cont$35 = _State_37._7;
        const v_stage$7 = _State_37._6;
        const v_mobile$17 = _State_37._5;
        const v_errors$38 = _State_37._4;
        const v_screenshot$14 = _State_37._3;
        const v_assert$38 = _State_37._2;
        const bindings$15 = _State_37._1;
        const _bind$108 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$17, "context", []);
        let _tmp$138;
        if (_bind$108.$tag === 1) {
          const _ok = _bind$108;
          _tmp$138 = _ok._0;
        } else {
          return _bind$108;
        }
        const _bind$109 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$138, "newCDPSession", [v_mobile$17]);
        let _tmp$139;
        if (_bind$109.$tag === 1) {
          const _ok = _bind$109;
          _tmp$139 = _ok._0;
        } else {
          return _bind$109;
        }
        const _bind$110 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$139, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$111 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__36(_cont_param$8, bindings$15, v_assert$38, v_screenshot$14, v_errors$38, v_mobile$17, v_stage$7, _cont$35, _err_cont$35));
            let _bind$112;
            if (_bind$111.$tag === 1) {
              const _ok = _bind$111;
              _bind$112 = _ok._0;
            } else {
              const _err$2 = _bind$111;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$112 === undefined) {
              return;
            } else {
              const _Some = _bind$112;
              const _payload = _Some;
              _cont$35(_payload);
              return;
            }
          }
          _err_cont$35(_err);
        }, _err_cont$35);
        let _tmp$140;
        if (_bind$110.$tag === 1) {
          const _ok = _bind$110;
          _tmp$140 = _ok._0;
        } else {
          return _bind$110;
        }
        const _tmp$141 = _tmp$140;
        if (_tmp$141.$tag === 1) {
          const _Some = _tmp$141;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__36(_payload, bindings$15, v_assert$38, v_screenshot$14, v_errors$38, v_mobile$17, v_stage$7, _cont$35, _err_cont$35);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 38: {
        const _State_38 = _state$2;
        const _err_cont$36 = _State_38._8;
        const _cont$36 = _State_38._7;
        const v_stage$8 = _State_38._6;
        const v_mobile$18 = _State_38._5;
        const v_errors$39 = _State_38._4;
        const v_screenshot$15 = _State_38._3;
        const v_assert$39 = _State_38._2;
        const bindings$16 = _State_38._1;
        const _tmp$142 = v_screenshot$15.val;
        const _p$46 = "mobile";
        const _bind$111 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$142, [v_mobile$18, _p$46]);
        let _tmp$143;
        if (_bind$111.$tag === 1) {
          const _ok = _bind$111;
          _tmp$143 = _ok._0;
        } else {
          return _bind$111;
        }
        const _bind$112 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$143, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$113 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__37(_cont_param$8, bindings$16, v_assert$39, v_screenshot$15, v_errors$39, v_mobile$18, v_stage$8, _cont$36, _err_cont$36));
            let _bind$114;
            if (_bind$113.$tag === 1) {
              const _ok = _bind$113;
              _bind$114 = _ok._0;
            } else {
              const _err$2 = _bind$113;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$114 === undefined) {
              return;
            } else {
              const _Some = _bind$114;
              const _payload = _Some;
              _cont$36(_payload);
              return;
            }
          }
          _err_cont$36(_err);
        }, _err_cont$36);
        let _tmp$144;
        if (_bind$112.$tag === 1) {
          const _ok = _bind$112;
          _tmp$144 = _ok._0;
        } else {
          return _bind$112;
        }
        const _tmp$145 = _tmp$144;
        if (_tmp$145.$tag === 1) {
          const _Some = _tmp$145;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__37(_payload, bindings$16, v_assert$39, v_screenshot$15, v_errors$39, v_mobile$18, v_stage$8, _cont$36, _err_cont$36);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 39: {
        const _State_39 = _state$2;
        const _err_cont$37 = _State_39._8;
        const _cont$37 = _State_39._7;
        const v_stage$9 = _State_39._6;
        const v_mobile$19 = _State_39._5;
        const v_errors$40 = _State_39._4;
        const v_screenshot$16 = _State_39._3;
        const v_assert$40 = _State_39._2;
        const bindings$17 = _State_39._1;
        const _p$47 = "工艺路线";
        const _bind$113 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$19, "getByText", [_p$47, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$146;
        if (_bind$113.$tag === 1) {
          const _ok = _bind$113;
          _tmp$146 = _ok._0;
        } else {
          return _bind$113;
        }
        const _bind$114 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$146, "tap", []);
        let _tmp$147;
        if (_bind$114.$tag === 1) {
          const _ok = _bind$114;
          _tmp$147 = _ok._0;
        } else {
          return _bind$114;
        }
        const _bind$115 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$147, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$116 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__38(_cont_param$8, bindings$17, v_assert$40, v_screenshot$16, v_errors$40, v_mobile$19, v_stage$9, _cont$37, _err_cont$37));
            let _bind$117;
            if (_bind$116.$tag === 1) {
              const _ok = _bind$116;
              _bind$117 = _ok._0;
            } else {
              const _err$2 = _bind$116;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$117 === undefined) {
              return;
            } else {
              const _Some = _bind$117;
              const _payload = _Some;
              _cont$37(_payload);
              return;
            }
          }
          _err_cont$37(_err);
        }, _err_cont$37);
        let _tmp$148;
        if (_bind$115.$tag === 1) {
          const _ok = _bind$115;
          _tmp$148 = _ok._0;
        } else {
          return _bind$115;
        }
        const _tmp$149 = _tmp$148;
        if (_tmp$149.$tag === 1) {
          const _Some = _tmp$149;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__38(_payload, bindings$17, v_assert$40, v_screenshot$16, v_errors$40, v_mobile$19, v_stage$9, _cont$37, _err_cont$37);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 40: {
        const _State_40 = _state$2;
        const _arg$7 = _State_40._9;
        const _err_cont$38 = _State_40._8;
        const _cont$38 = _State_40._7;
        const v_stage$10 = _State_40._6;
        const v_mobile$20 = _State_40._5;
        const v_errors$41 = _State_40._4;
        const v_screenshot$17 = _State_40._3;
        const v_assert$41 = _State_40._2;
        const bindings$18 = _State_40._1;
        const _cont_param$8 = _State_40._0;
        const _p$48 = "13 / 20";
        const _bind$116 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$7, "equal", [_cont_param$8, _p$48]);
        if (_bind$116.$tag === 1) {
          const _ok = _bind$116;
          _ok._0;
        } else {
          return _bind$116;
        }
        const _p$49 = "#fab-close-tool";
        const _bind$117 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$20, "locator", [_p$49]);
        let _tmp$150;
        if (_bind$117.$tag === 1) {
          const _ok = _bind$117;
          _tmp$150 = _ok._0;
        } else {
          return _bind$117;
        }
        const _bind$118 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$150, "tap", []);
        let _tmp$151;
        if (_bind$118.$tag === 1) {
          const _ok = _bind$118;
          _tmp$151 = _ok._0;
        } else {
          return _bind$118;
        }
        const _bind$119 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$151, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$120 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__39(_cont_param$9, bindings$18, v_assert$41, v_screenshot$17, v_errors$41, v_mobile$20, v_stage$10, _cont$38, _err_cont$38));
            let _bind$121;
            if (_bind$120.$tag === 1) {
              const _ok = _bind$120;
              _bind$121 = _ok._0;
            } else {
              const _err$2 = _bind$120;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$121 === undefined) {
              return;
            } else {
              const _Some = _bind$121;
              const _payload = _Some;
              _cont$38(_payload);
              return;
            }
          }
          _err_cont$38(_err);
        }, _err_cont$38);
        let _tmp$152;
        if (_bind$119.$tag === 1) {
          const _ok = _bind$119;
          _tmp$152 = _ok._0;
        } else {
          return _bind$119;
        }
        const _tmp$153 = _tmp$152;
        if (_tmp$153.$tag === 1) {
          const _Some = _tmp$153;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__39(_payload, bindings$18, v_assert$41, v_screenshot$17, v_errors$41, v_mobile$20, v_stage$10, _cont$38, _err_cont$38);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 41: {
        const _State_41 = _state$2;
        const _err_cont$39 = _State_41._8;
        const _cont$39 = _State_41._7;
        const v_stage$11 = _State_41._6;
        const v_mobile$21 = _State_41._5;
        const v_errors$42 = _State_41._4;
        const v_screenshot$18 = _State_41._3;
        const v_assert$42 = _State_41._2;
        const bindings$19 = _State_41._1;
        const _arg$8 = v_assert$42.val;
        const _p$50 = "#fab-route-position";
        const _bind$120 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$21, "locator", [_p$50]);
        let _tmp$154;
        if (_bind$120.$tag === 1) {
          const _ok = _bind$120;
          _tmp$154 = _ok._0;
        } else {
          return _bind$120;
        }
        const _bind$121 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$154, "textContent", []);
        let _tmp$155;
        if (_bind$121.$tag === 1) {
          const _ok = _bind$121;
          _tmp$155 = _ok._0;
        } else {
          return _bind$121;
        }
        const _bind$122 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$155, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$123 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__40(_cont_param$9, bindings$19, v_assert$42, v_screenshot$18, v_errors$42, v_mobile$21, v_stage$11, _cont$39, _err_cont$39, _arg$8));
            let _bind$124;
            if (_bind$123.$tag === 1) {
              const _ok = _bind$123;
              _bind$124 = _ok._0;
            } else {
              const _err$2 = _bind$123;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$124 === undefined) {
              return;
            } else {
              const _Some = _bind$124;
              const _payload = _Some;
              _cont$39(_payload);
              return;
            }
          }
          _err_cont$39(_err);
        }, _err_cont$39);
        let _tmp$156;
        if (_bind$122.$tag === 1) {
          const _ok = _bind$122;
          _tmp$156 = _ok._0;
        } else {
          return _bind$122;
        }
        const _tmp$157 = _tmp$156;
        if (_tmp$157.$tag === 1) {
          const _Some = _tmp$157;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__40(_payload, bindings$19, v_assert$42, v_screenshot$18, v_errors$42, v_mobile$21, v_stage$11, _cont$39, _err_cont$39, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 42: {
        const _State_42 = _state$2;
        const _err_cont$40 = _State_42._8;
        const _cont$40 = _State_42._7;
        const v_stage$12 = _State_42._6;
        const v_mobile$22 = _State_42._5;
        const v_errors$43 = _State_42._4;
        const v_screenshot$19 = _State_42._3;
        const v_assert$43 = _State_42._2;
        const bindings$20 = _State_42._1;
        const _p$51 = "#fab-stage[data-machine=\"IM-09\"][data-process-step=\"2\"]";
        const _bind$123 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$22, "locator", [_p$51]);
        let _tmp$158;
        if (_bind$123.$tag === 1) {
          const _ok = _bind$123;
          _tmp$158 = _ok._0;
        } else {
          return _bind$123;
        }
        const _bind$124 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$158, "waitFor", []);
        let _tmp$159;
        if (_bind$124.$tag === 1) {
          const _ok = _bind$124;
          _tmp$159 = _ok._0;
        } else {
          return _bind$124;
        }
        const _bind$125 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$159, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$126 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__41(_cont_param$9, bindings$20, v_assert$43, v_screenshot$19, v_errors$43, v_mobile$22, v_stage$12, _cont$40, _err_cont$40));
            let _bind$127;
            if (_bind$126.$tag === 1) {
              const _ok = _bind$126;
              _bind$127 = _ok._0;
            } else {
              const _err$2 = _bind$126;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$127 === undefined) {
              return;
            } else {
              const _Some = _bind$127;
              const _payload = _Some;
              _cont$40(_payload);
              return;
            }
          }
          _err_cont$40(_err);
        }, _err_cont$40);
        let _tmp$160;
        if (_bind$125.$tag === 1) {
          const _ok = _bind$125;
          _tmp$160 = _ok._0;
        } else {
          return _bind$125;
        }
        const _tmp$161 = _tmp$160;
        if (_tmp$161.$tag === 1) {
          const _Some = _tmp$161;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__41(_payload, bindings$20, v_assert$43, v_screenshot$19, v_errors$43, v_mobile$22, v_stage$12, _cont$40, _err_cont$40);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 43: {
        const _State_43 = _state$2;
        const _err_cont$41 = _State_43._8;
        const _cont$41 = _State_43._7;
        const v_stage$13 = _State_43._6;
        const v_mobile$23 = _State_43._5;
        const v_errors$44 = _State_43._4;
        const v_screenshot$20 = _State_43._3;
        const v_assert$44 = _State_43._2;
        const bindings$21 = _State_43._1;
        const _p$52 = "button";
        const _p$53 = "下一工序";
        const _bind$126 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$23, "getByRole", [_p$52, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$53 }], 1))]);
        let _tmp$162;
        if (_bind$126.$tag === 1) {
          const _ok = _bind$126;
          _tmp$162 = _ok._0;
        } else {
          return _bind$126;
        }
        const _bind$127 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$162, "tap", []);
        let _tmp$163;
        if (_bind$127.$tag === 1) {
          const _ok = _bind$127;
          _tmp$163 = _ok._0;
        } else {
          return _bind$127;
        }
        const _bind$128 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$163, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$129 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__42(_cont_param$9, bindings$21, v_assert$44, v_screenshot$20, v_errors$44, v_mobile$23, v_stage$13, _cont$41, _err_cont$41));
            let _bind$130;
            if (_bind$129.$tag === 1) {
              const _ok = _bind$129;
              _bind$130 = _ok._0;
            } else {
              const _err$2 = _bind$129;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$130 === undefined) {
              return;
            } else {
              const _Some = _bind$130;
              const _payload = _Some;
              _cont$41(_payload);
              return;
            }
          }
          _err_cont$41(_err);
        }, _err_cont$41);
        let _tmp$164;
        if (_bind$128.$tag === 1) {
          const _ok = _bind$128;
          _tmp$164 = _ok._0;
        } else {
          return _bind$128;
        }
        const _tmp$165 = _tmp$164;
        if (_tmp$165.$tag === 1) {
          const _Some = _tmp$165;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__42(_payload, bindings$21, v_assert$44, v_screenshot$20, v_errors$44, v_mobile$23, v_stage$13, _cont$41, _err_cont$41);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 44: {
        const _State_44 = _state$2;
        const _err_cont$42 = _State_44._8;
        const _cont$42 = _State_44._7;
        const v_stage$14 = _State_44._6;
        const v_mobile$24 = _State_44._5;
        const v_errors$45 = _State_44._4;
        const v_screenshot$21 = _State_44._3;
        const v_assert$45 = _State_44._2;
        const bindings$22 = _State_44._1;
        const _p$54 = "button";
        const _p$55 = "注入掩模烘烤与显影";
        const _bind$129 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$24, "getByRole", [_p$54, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$55 }], 1))]);
        let _tmp$166;
        if (_bind$129.$tag === 1) {
          const _ok = _bind$129;
          _tmp$166 = _ok._0;
        } else {
          return _bind$129;
        }
        const _bind$130 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$166, "tap", []);
        let _tmp$167;
        if (_bind$130.$tag === 1) {
          const _ok = _bind$130;
          _tmp$167 = _ok._0;
        } else {
          return _bind$130;
        }
        const _bind$131 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$167, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$132 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__43(_cont_param$9, bindings$22, v_assert$45, v_screenshot$21, v_errors$45, v_mobile$24, v_stage$14, _cont$42, _err_cont$42));
            let _bind$133;
            if (_bind$132.$tag === 1) {
              const _ok = _bind$132;
              _bind$133 = _ok._0;
            } else {
              const _err$2 = _bind$132;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$133 === undefined) {
              return;
            } else {
              const _Some = _bind$133;
              const _payload = _Some;
              _cont$42(_payload);
              return;
            }
          }
          _err_cont$42(_err);
        }, _err_cont$42);
        let _tmp$168;
        if (_bind$131.$tag === 1) {
          const _ok = _bind$131;
          _tmp$168 = _ok._0;
        } else {
          return _bind$131;
        }
        const _tmp$169 = _tmp$168;
        if (_tmp$169.$tag === 1) {
          const _Some = _tmp$169;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__43(_payload, bindings$22, v_assert$45, v_screenshot$21, v_errors$45, v_mobile$24, v_stage$14, _cont$42, _err_cont$42);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 45: {
        const _State_45 = _state$2;
        const _arg$9 = _State_45._9;
        const _err_cont$43 = _State_45._8;
        const _cont$43 = _State_45._7;
        const v_stage$15 = _State_45._6;
        const v_mobile$25 = _State_45._5;
        const v_errors$46 = _State_45._4;
        const v_screenshot$22 = _State_45._3;
        const v_assert$46 = _State_45._2;
        const bindings$23 = _State_45._1;
        const _cont_param$9 = _State_45._0;
        const _bind$132 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$9, "equal", [_cont_param$9, 390]);
        if (_bind$132.$tag === 1) {
          const _ok = _bind$132;
          _ok._0;
        } else {
          return _bind$132;
        }
        const _p$56 = "工艺路线";
        const _bind$133 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$25, "getByText", [_p$56, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$170;
        if (_bind$133.$tag === 1) {
          const _ok = _bind$133;
          _tmp$170 = _ok._0;
        } else {
          return _bind$133;
        }
        const _bind$134 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$170, "tap", []);
        let _tmp$171;
        if (_bind$134.$tag === 1) {
          const _ok = _bind$134;
          _tmp$171 = _ok._0;
        } else {
          return _bind$134;
        }
        const _bind$135 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$171, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$136 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__44(_cont_param$10, bindings$23, v_assert$46, v_screenshot$22, v_errors$46, v_mobile$25, v_stage$15, _cont$43, _err_cont$43));
            let _bind$137;
            if (_bind$136.$tag === 1) {
              const _ok = _bind$136;
              _bind$137 = _ok._0;
            } else {
              const _err$2 = _bind$136;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$137 === undefined) {
              return;
            } else {
              const _Some = _bind$137;
              const _payload = _Some;
              _cont$43(_payload);
              return;
            }
          }
          _err_cont$43(_err);
        }, _err_cont$43);
        let _tmp$172;
        if (_bind$135.$tag === 1) {
          const _ok = _bind$135;
          _tmp$172 = _ok._0;
        } else {
          return _bind$135;
        }
        const _tmp$173 = _tmp$172;
        if (_tmp$173.$tag === 1) {
          const _Some = _tmp$173;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__44(_payload, bindings$23, v_assert$46, v_screenshot$22, v_errors$46, v_mobile$25, v_stage$15, _cont$43, _err_cont$43);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 46: {
        const _State_46 = _state$2;
        const _err_cont$44 = _State_46._8;
        const _cont$44 = _State_46._7;
        const v_stage$16 = _State_46._6;
        const v_mobile$26 = _State_46._5;
        const v_errors$47 = _State_46._4;
        const v_screenshot$23 = _State_46._3;
        const v_assert$47 = _State_46._2;
        const bindings$24 = _State_46._1;
        const _cont_param$10 = _State_46._0;
        const _p$57 = "x";
        const _bind$136 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$10, "split", [_p$57]);
        let _tmp$174;
        if (_bind$136.$tag === 1) {
          const _ok = _bind$136;
          _tmp$174 = _ok._0;
        } else {
          return _bind$136;
        }
        const _bind$137 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$174, "map", [_M0FP36vectie14moontown_2dweb6bridge6global("Number")]);
        let group_14460;
        if (_bind$137.$tag === 1) {
          const _ok = _bind$137;
          group_14460 = _ok._0;
        } else {
          return _bind$137;
        }
        const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(group_14460, "0");
        const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(group_14460, "1");
        const _tmp$175 = v_assert$47.val;
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$58, 400000, "<=");
        const _bind$138 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$175, "ok", [_p$59]);
        if (_bind$138.$tag === 1) {
          const _ok = _bind$138;
          _ok._0;
        } else {
          return _bind$138;
        }
        const _arg$10 = v_assert$47.val;
        const _bind$139 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$26, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$24, "probes"), "probe8")]);
        let _tmp$176;
        if (_bind$139.$tag === 1) {
          const _ok = _bind$139;
          _tmp$176 = _ok._0;
        } else {
          return _bind$139;
        }
        const _bind$140 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$176, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$141 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__45(_cont_param$11, bindings$24, v_assert$47, v_screenshot$23, v_errors$47, v_mobile$26, v_stage$16, _cont$44, _err_cont$44, _arg$10));
            let _bind$142;
            if (_bind$141.$tag === 1) {
              const _ok = _bind$141;
              _bind$142 = _ok._0;
            } else {
              const _err$2 = _bind$141;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$142 === undefined) {
              return;
            } else {
              const _Some = _bind$142;
              const _payload = _Some;
              _cont$44(_payload);
              return;
            }
          }
          _err_cont$44(_err);
        }, _err_cont$44);
        let _tmp$177;
        if (_bind$140.$tag === 1) {
          const _ok = _bind$140;
          _tmp$177 = _ok._0;
        } else {
          return _bind$140;
        }
        const _tmp$178 = _tmp$177;
        if (_tmp$178.$tag === 1) {
          const _Some = _tmp$178;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__45(_payload, bindings$24, v_assert$47, v_screenshot$23, v_errors$47, v_mobile$26, v_stage$16, _cont$44, _err_cont$44, _arg$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 47: {
        const _State_47 = _state$2;
        const _arg$11 = _State_47._9;
        const _err_cont$45 = _State_47._8;
        const _cont$45 = _State_47._7;
        const v_stage$17 = _State_47._6;
        const v_mobile$27 = _State_47._5;
        const v_errors$48 = _State_47._4;
        const v_screenshot$24 = _State_47._3;
        const v_assert$48 = _State_47._2;
        const bindings$25 = _State_47._1;
        const _cont_param$11 = _State_47._0;
        const _p$60 = "false";
        const _bind$141 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$11, "equal", [_cont_param$11, _p$60]);
        if (_bind$141.$tag === 1) {
          const _ok = _bind$141;
          _ok._0;
        } else {
          return _bind$141;
        }
        const _p$61 = "data-buffer";
        const _bind$142 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$17, "getAttribute", [_p$61]);
        let _tmp$179;
        if (_bind$142.$tag === 1) {
          const _ok = _bind$142;
          _tmp$179 = _ok._0;
        } else {
          return _bind$142;
        }
        const _bind$143 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$179, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$144 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__46(_cont_param$12, bindings$25, v_assert$48, v_screenshot$24, v_errors$48, v_mobile$27, v_stage$17, _cont$45, _err_cont$45));
            let _bind$145;
            if (_bind$144.$tag === 1) {
              const _ok = _bind$144;
              _bind$145 = _ok._0;
            } else {
              const _err$2 = _bind$144;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$145 === undefined) {
              return;
            } else {
              const _Some = _bind$145;
              const _payload = _Some;
              _cont$45(_payload);
              return;
            }
          }
          _err_cont$45(_err);
        }, _err_cont$45);
        let _tmp$180;
        if (_bind$143.$tag === 1) {
          const _ok = _bind$143;
          _tmp$180 = _ok._0;
        } else {
          return _bind$143;
        }
        const _tmp$181 = _tmp$180;
        if (_tmp$181.$tag === 1) {
          const _Some = _tmp$181;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__46(_payload, bindings$25, v_assert$48, v_screenshot$24, v_errors$48, v_mobile$27, v_stage$17, _cont$45, _err_cont$45);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 48: {
        const _State_48 = _state$2;
        const _err_cont$46 = _State_48._8;
        const _cont$46 = _State_48._7;
        const v_stage$18 = _State_48._6;
        const v_mobile$28 = _State_48._5;
        const v_errors$49 = _State_48._4;
        const v_screenshot$25 = _State_48._3;
        const v_assert$49 = _State_48._2;
        const bindings$26 = _State_48._1;
        const _arg$12 = v_assert$49.val;
        const _p$62 = "data-playing";
        const _bind$144 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$18, "getAttribute", [_p$62]);
        let _tmp$182;
        if (_bind$144.$tag === 1) {
          const _ok = _bind$144;
          _tmp$182 = _ok._0;
        } else {
          return _bind$144;
        }
        const _bind$145 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$182, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$146 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__47(_cont_param$12, bindings$26, v_assert$49, v_screenshot$25, v_errors$49, v_mobile$28, v_stage$18, _cont$46, _err_cont$46, _arg$12));
            let _bind$147;
            if (_bind$146.$tag === 1) {
              const _ok = _bind$146;
              _bind$147 = _ok._0;
            } else {
              const _err$2 = _bind$146;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$147 === undefined) {
              return;
            } else {
              const _Some = _bind$147;
              const _payload = _Some;
              _cont$46(_payload);
              return;
            }
          }
          _err_cont$46(_err);
        }, _err_cont$46);
        let _tmp$183;
        if (_bind$145.$tag === 1) {
          const _ok = _bind$145;
          _tmp$183 = _ok._0;
        } else {
          return _bind$145;
        }
        const _tmp$184 = _tmp$183;
        if (_tmp$184.$tag === 1) {
          const _Some = _tmp$184;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__47(_payload, bindings$26, v_assert$49, v_screenshot$25, v_errors$49, v_mobile$28, v_stage$18, _cont$46, _err_cont$46, _arg$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 49: {
        const _State_49 = _state$2;
        const _err_cont$47 = _State_49._8;
        const _cont$47 = _State_49._7;
        const v_stage$19 = _State_49._6;
        const v_mobile$29 = _State_49._5;
        const v_errors$50 = _State_49._4;
        const v_screenshot$26 = _State_49._3;
        const v_assert$50 = _State_49._2;
        const bindings$27 = _State_49._1;
        const _p$63 = "#fab-stage[data-buffer]";
        const _bind$146 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$29, "locator", [_p$63]);
        let _tmp$185;
        if (_bind$146.$tag === 1) {
          const _ok = _bind$146;
          _tmp$185 = _ok._0;
        } else {
          return _bind$146;
        }
        const _bind$147 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$185, "waitFor", []);
        let _tmp$186;
        if (_bind$147.$tag === 1) {
          const _ok = _bind$147;
          _tmp$186 = _ok._0;
        } else {
          return _bind$147;
        }
        const _bind$148 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$186, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$149 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__48(_cont_param$12, bindings$27, v_assert$50, v_screenshot$26, v_errors$50, v_mobile$29, v_stage$19, _cont$47, _err_cont$47));
            let _bind$150;
            if (_bind$149.$tag === 1) {
              const _ok = _bind$149;
              _bind$150 = _ok._0;
            } else {
              const _err$2 = _bind$149;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$150 === undefined) {
              return;
            } else {
              const _Some = _bind$150;
              const _payload = _Some;
              _cont$47(_payload);
              return;
            }
          }
          _err_cont$47(_err);
        }, _err_cont$47);
        let _tmp$187;
        if (_bind$148.$tag === 1) {
          const _ok = _bind$148;
          _tmp$187 = _ok._0;
        } else {
          return _bind$148;
        }
        const _tmp$188 = _tmp$187;
        if (_tmp$188.$tag === 1) {
          const _Some = _tmp$188;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__48(_payload, bindings$27, v_assert$50, v_screenshot$26, v_errors$50, v_mobile$29, v_stage$19, _cont$47, _err_cont$47);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 50: {
        const _State_50 = _state$2;
        const _err_cont$48 = _State_50._7;
        const _cont$48 = _State_50._6;
        const v_mobile$30 = _State_50._5;
        const v_errors$51 = _State_50._4;
        const v_screenshot$27 = _State_50._3;
        const v_assert$51 = _State_50._2;
        const bindings$28 = _State_50._1;
        const _p$64 = "#fab-stage[data-ready=true]";
        const _bind$149 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$30, "locator", [_p$64]);
        let v_stage$20;
        if (_bind$149.$tag === 1) {
          const _ok = _bind$149;
          v_stage$20 = _ok._0;
        } else {
          return _bind$149;
        }
        const _bind$150 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage$20, "waitFor", []);
        let _tmp$189;
        if (_bind$150.$tag === 1) {
          const _ok = _bind$150;
          _tmp$189 = _ok._0;
        } else {
          return _bind$150;
        }
        const _bind$151 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$189, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$152 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__49(_cont_param$12, bindings$28, v_assert$51, v_screenshot$27, v_errors$51, v_mobile$30, v_stage$20, _cont$48, _err_cont$48));
            let _bind$153;
            if (_bind$152.$tag === 1) {
              const _ok = _bind$152;
              _bind$153 = _ok._0;
            } else {
              const _err$2 = _bind$152;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$153 === undefined) {
              return;
            } else {
              const _Some = _bind$153;
              const _payload = _Some;
              _cont$48(_payload);
              return;
            }
          }
          _err_cont$48(_err);
        }, _err_cont$48);
        let _tmp$190;
        if (_bind$151.$tag === 1) {
          const _ok = _bind$151;
          _tmp$190 = _ok._0;
        } else {
          return _bind$151;
        }
        const _tmp$191 = _tmp$190;
        if (_tmp$191.$tag === 1) {
          const _Some = _tmp$191;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__49(_payload, bindings$28, v_assert$51, v_screenshot$27, v_errors$51, v_mobile$30, v_stage$20, _cont$48, _err_cont$48);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 51: {
        const _State_51 = _state$2;
        const _err_cont$49 = _State_51._8;
        const _cont$49 = _State_51._7;
        const v_mobile$31 = _State_51._6;
        const v_errors$52 = _State_51._5;
        const v_standalone = _State_51._4;
        const v_screenshot$28 = _State_51._3;
        const v_assert$52 = _State_51._2;
        const bindings$29 = _State_51._1;
        const _bind$152 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mobile$31, "goto", [v_standalone]);
        let _tmp$192;
        if (_bind$152.$tag === 1) {
          const _ok = _bind$152;
          _tmp$192 = _ok._0;
        } else {
          return _bind$152;
        }
        const _bind$153 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$192, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$154 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__50(_cont_param$12, bindings$29, v_assert$52, v_screenshot$28, v_errors$52, v_mobile$31, _cont$49, _err_cont$49));
            let _bind$155;
            if (_bind$154.$tag === 1) {
              const _ok = _bind$154;
              _bind$155 = _ok._0;
            } else {
              const _err$2 = _bind$154;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$155 === undefined) {
              return;
            } else {
              const _Some = _bind$155;
              const _payload = _Some;
              _cont$49(_payload);
              return;
            }
          }
          _err_cont$49(_err);
        }, _err_cont$49);
        let _tmp$193;
        if (_bind$153.$tag === 1) {
          const _ok = _bind$153;
          _tmp$193 = _ok._0;
        } else {
          return _bind$153;
        }
        const _tmp$194 = _tmp$193;
        if (_tmp$194.$tag === 1) {
          const _Some = _tmp$194;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__50(_payload, bindings$29, v_assert$52, v_screenshot$28, v_errors$52, v_mobile$31, _cont$49, _err_cont$49);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 52: {
        const _State_52 = _state$2;
        const _err_cont$50 = _State_52._7;
        const _cont$50 = _State_52._6;
        const v_errors$53 = _State_52._5;
        const v_standalone$2 = _State_52._4;
        const v_screenshot$29 = _State_52._3;
        const v_assert$53 = _State_52._2;
        const bindings$30 = _State_52._1;
        const _cont_param$12 = _State_52._0;
        const _bind$154 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$12, "addInitScript", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$30, "probes"), "probe7")]);
        let _tmp$195;
        if (_bind$154.$tag === 1) {
          const _ok = _bind$154;
          _tmp$195 = _ok._0;
        } else {
          return _bind$154;
        }
        const _bind$155 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$195, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$156 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__51(_cont_param$13, bindings$30, v_assert$53, v_screenshot$29, v_standalone$2, v_errors$53, _cont_param$12, _cont$50, _err_cont$50));
            let _bind$157;
            if (_bind$156.$tag === 1) {
              const _ok = _bind$156;
              _bind$157 = _ok._0;
            } else {
              const _err$2 = _bind$156;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$157 === undefined) {
              return;
            } else {
              const _Some = _bind$157;
              const _payload = _Some;
              _cont$50(_payload);
              return;
            }
          }
          _err_cont$50(_err);
        }, _err_cont$50);
        let _tmp$196;
        if (_bind$155.$tag === 1) {
          const _ok = _bind$155;
          _tmp$196 = _ok._0;
        } else {
          return _bind$155;
        }
        const _tmp$197 = _tmp$196;
        if (_tmp$197.$tag === 1) {
          const _Some = _tmp$197;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__51(_payload, bindings$30, v_assert$53, v_screenshot$29, v_standalone$2, v_errors$53, _cont_param$12, _cont$50, _err_cont$50);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 53: {
        const _State_53 = _state$2;
        const _err_cont$51 = _State_53._8;
        const _cont$51 = _State_53._7;
        const v_errors$54 = _State_53._6;
        const v_browser = _State_53._5;
        const v_standalone$3 = _State_53._4;
        const v_screenshot$30 = _State_53._3;
        const v_assert$54 = _State_53._2;
        const bindings$31 = _State_53._1;
        const _tmp$198 = { _0: "viewport", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "width", _1: 390 }, { _0: "height", _1: 844 }], 2)) };
        const _tmp$199 = { _0: "isMobile", _1: true };
        const _tmp$200 = { _0: "hasTouch", _1: true };
        const _tmp$201 = { _0: "deviceScaleFactor", _1: 2 };
        const _p$65 = "reduce";
        const _bind$156 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_browser, "newPage", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$198, _tmp$199, _tmp$200, _tmp$201, { _0: "reducedMotion", _1: _p$65 }], 5))]);
        let _tmp$202;
        if (_bind$156.$tag === 1) {
          const _ok = _bind$156;
          _tmp$202 = _ok._0;
        } else {
          return _bind$156;
        }
        const _bind$157 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$202, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$158 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__52(_cont_param$13, bindings$31, v_assert$54, v_screenshot$30, v_standalone$3, v_errors$54, _cont$51, _err_cont$51));
            let _bind$159;
            if (_bind$158.$tag === 1) {
              const _ok = _bind$158;
              _bind$159 = _ok._0;
            } else {
              const _err$2 = _bind$158;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$159 === undefined) {
              return;
            } else {
              const _Some = _bind$159;
              const _payload = _Some;
              _cont$51(_payload);
              return;
            }
          }
          _err_cont$51(_err);
        }, _err_cont$51);
        let _tmp$203;
        if (_bind$157.$tag === 1) {
          const _ok = _bind$157;
          _tmp$203 = _ok._0;
        } else {
          return _bind$157;
        }
        const _tmp$204 = _tmp$203;
        if (_tmp$204.$tag === 1) {
          const _Some = _tmp$204;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__52(_payload, bindings$31, v_assert$54, v_screenshot$30, v_standalone$3, v_errors$54, _cont$51, _err_cont$51);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 54: {
        const _State_54 = _state$2;
        const _err_cont$52 = _State_54._10;
        const _cont$52 = _State_54._9;
        const v_errors$55 = _State_54._8;
        const v_page$20 = _State_54._7;
        const v_browser$2 = _State_54._6;
        const v_standalone$4 = _State_54._5;
        const v_exercise$7 = _State_54._4;
        const v_screenshot$31 = _State_54._3;
        const v_assert$55 = _State_54._2;
        const bindings$32 = _State_54._1;
        const _cont_param$13 = _State_54._0;
        const _tmp$205 = v_assert$55.val;
        const _p$66 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$13, "minimum"), 1.899, ">=");
        const _p$67 = "carrier clearance ";
        const _bind$158 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_cont_param$13]);
        let _tmp$206;
        if (_bind$158.$tag === 1) {
          const _ok = _bind$158;
          _tmp$206 = _ok._0;
        } else {
          return _bind$158;
        }
        const _bind$159 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$205, "ok", [_p$66, _M0FP36vectie14moontown_2dweb6bridge3add(_p$67, _tmp$206)]);
        if (_bind$159.$tag === 1) {
          const _ok = _bind$159;
          _ok._0;
        } else {
          return _bind$159;
        }
        const _tmp$207 = v_assert$55.val;
        const _tmp$208 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$13, "completed");
        const _p$68 = (v_value) => {
          const _p$69 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_value, 3, ">=");
          return _p$69;
        };
        const _bind$160 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$208, "every", [_p$68]);
        let _tmp$209;
        if (_bind$160.$tag === 1) {
          const _ok = _bind$160;
          _tmp$209 = _ok._0;
        } else {
          return _bind$160;
        }
        const _tmp$210 = _tmp$209;
        const _bind$161 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_cont_param$13]);
        let _tmp$211;
        if (_bind$161.$tag === 1) {
          const _ok = _bind$161;
          _tmp$211 = _ok._0;
        } else {
          return _bind$161;
        }
        const _bind$162 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$207, "ok", [_tmp$210, _tmp$211]);
        if (_bind$162.$tag === 1) {
          const _ok = _bind$162;
          _ok._0;
        } else {
          return _bind$162;
        }
        const _bind$163 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$55.val, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$13, "sawTrays"), true]);
        if (_bind$163.$tag === 1) {
          const _ok = _bind$163;
          _ok._0;
        } else {
          return _bind$163;
        }
        const _tmp$212 = v_assert$55.val;
        const _tmp$213 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$13, "trackVisits");
        const _p$69 = "coat";
        const _p$70 = "develop";
        const _p$71 = "coat";
        const _p$72 = "develop";
        const _bind$164 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$212, "deepEqual", [_tmp$213, _M0FP36vectie14moontown_2dweb6bridge4list([_p$69, _p$70, _p$71, _p$72])]);
        if (_bind$164.$tag === 1) {
          const _ok = _bind$164;
          _ok._0;
        } else {
          return _bind$164;
        }
        const _tmp$214 = v_assert$55.val;
        const _tmp$215 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$13, "implantPass");
        const _p$73 = "CT-08";
        const _p$74 = "LI-03";
        const _p$75 = "CT-08";
        const _p$76 = "IM-09";
        const _p$77 = "WC-07";
        const _bind$165 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$214, "deepEqual", [_tmp$215, _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, _p$74, _p$75, _p$76, _p$77])]);
        if (_bind$165.$tag === 1) {
          const _ok = _bind$165;
          _ok._0;
        } else {
          return _bind$165;
        }
        const _tmp$216 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p$78 = "Factory route";
        const _bind$166 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$216, "log", [_p$78, _cont_param$13]);
        if (_bind$166.$tag === 1) {
          const _ok = _bind$166;
          _ok._0;
        } else {
          return _bind$166;
        }
        const _bind$167 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_exercise$7.val, [v_page$20, v_page$20]);
        let _tmp$217;
        if (_bind$167.$tag === 1) {
          const _ok = _bind$167;
          _tmp$217 = _ok._0;
        } else {
          return _bind$167;
        }
        const _bind$168 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$217, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$169 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__53(_cont_param$14, bindings$32, v_assert$55, v_screenshot$31, v_standalone$4, v_browser$2, v_errors$55, _cont$52, _err_cont$52));
            let _bind$170;
            if (_bind$169.$tag === 1) {
              const _ok = _bind$169;
              _bind$170 = _ok._0;
            } else {
              const _err$2 = _bind$169;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$170 === undefined) {
              return;
            } else {
              const _Some = _bind$170;
              const _payload = _Some;
              _cont$52(_payload);
              return;
            }
          }
          _err_cont$52(_err);
        }, _err_cont$52);
        let _tmp$218;
        if (_bind$168.$tag === 1) {
          const _ok = _bind$168;
          _tmp$218 = _ok._0;
        } else {
          return _bind$168;
        }
        const _tmp$219 = _tmp$218;
        if (_tmp$219.$tag === 1) {
          const _Some = _tmp$219;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__53(_payload, bindings$32, v_assert$55, v_screenshot$31, v_standalone$4, v_browser$2, v_errors$55, _cont$52, _err_cont$52);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 55: {
        const _State_55 = _state$2;
        const _err_cont$53 = _State_55._10;
        const _cont$53 = _State_55._9;
        const v_errors$56 = _State_55._8;
        const v_page$21 = _State_55._7;
        const v_browser$3 = _State_55._6;
        const v_standalone$5 = _State_55._5;
        const v_exercise$8 = _State_55._4;
        const v_screenshot$32 = _State_55._3;
        const v_assert$56 = _State_55._2;
        const bindings$33 = _State_55._1;
        const _cont_param$14 = _State_55._0;
        const _bind$169 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$56.val, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$14, "length"), 36]);
        if (_bind$169.$tag === 1) {
          const _ok = _bind$169;
          _ok._0;
        } else {
          return _bind$169;
        }
        const _bind$170 = _M0FP36vectie14moontown_2dweb6bridge7entries(_cont_param$14);
        const _bind$171 = _bind$170.len;
        const _bind$172 = _bind$170.buf;
        let _tmp$220 = 0;
        while (true) {
          const _ = _tmp$220;
          if (_ < _bind$171) {
            const item_13246 = _bind$172[_];
            const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_13246, "0");
            const v_title = _M0FP36vectie14moontown_2dweb6bridge3get(item_13246, "1");
            const v_poses = _M0FP36vectie14moontown_2dweb6bridge3get(item_13246, "2");
            const _tmp$221 = v_assert$56.val;
            const _p$79 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_poses, 3, ">=");
            const _p$80 = " ";
            const _tmp$222 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_id, _p$80), v_title);
            const _p$81 = " must have distinct motion";
            const _bind$173 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$221, "ok", [_p$79, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$222, _p$81)]);
            if (_bind$173.$tag === 1) {
              const _ok = _bind$173;
              _ok._0;
            } else {
              return _bind$173;
            }
            _tmp$220 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$221 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p$79 = "Checked geometry motion and finite transforms in all";
        const _tmp$222 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$14, "length");
        const _p$80 = "chapters";
        const _bind$173 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$221, "log", [_p$79, _tmp$222, _p$80]);
        if (_bind$173.$tag === 1) {
          const _ok = _bind$173;
          _ok._0;
        } else {
          return _bind$173;
        }
        const _bind$174 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$21, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$33, "probes"), "probe6")]);
        let _tmp$223;
        if (_bind$174.$tag === 1) {
          const _ok = _bind$174;
          _tmp$223 = _ok._0;
        } else {
          return _bind$174;
        }
        const _bind$175 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$223, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$176 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__54(_cont_param$15, bindings$33, v_assert$56, v_screenshot$32, v_exercise$8, v_standalone$5, v_browser$3, v_page$21, v_errors$56, _cont$53, _err_cont$53));
            let _bind$177;
            if (_bind$176.$tag === 1) {
              const _ok = _bind$176;
              _bind$177 = _ok._0;
            } else {
              const _err$2 = _bind$176;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$177 === undefined) {
              return;
            } else {
              const _Some = _bind$177;
              const _payload = _Some;
              _cont$53(_payload);
              return;
            }
          }
          _err_cont$53(_err);
        }, _err_cont$53);
        let _tmp$224;
        if (_bind$175.$tag === 1) {
          const _ok = _bind$175;
          _tmp$224 = _ok._0;
        } else {
          return _bind$175;
        }
        const _tmp$225 = _tmp$224;
        if (_tmp$225.$tag === 1) {
          const _Some = _tmp$225;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__54(_payload, bindings$33, v_assert$56, v_screenshot$32, v_exercise$8, v_standalone$5, v_browser$3, v_page$21, v_errors$56, _cont$53, _err_cont$53);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 56: {
        const _State_56 = _state$2;
        const _err_cont$54 = _State_56._10;
        const _cont$54 = _State_56._9;
        const v_errors$57 = _State_56._8;
        const v_page$22 = _State_56._7;
        const v_browser$4 = _State_56._6;
        const v_standalone$6 = _State_56._5;
        const v_exercise$9 = _State_56._4;
        const v_screenshot$33 = _State_56._3;
        const v_assert$57 = _State_56._2;
        const bindings$34 = _State_56._1;
        const _bind$176 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$22, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$34, "probes"), "probe5")]);
        let _tmp$226;
        if (_bind$176.$tag === 1) {
          const _ok = _bind$176;
          _tmp$226 = _ok._0;
        } else {
          return _bind$176;
        }
        const _bind$177 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$226, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$178 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__55(_cont_param$15, bindings$34, v_assert$57, v_screenshot$33, v_exercise$9, v_standalone$6, v_browser$4, v_page$22, v_errors$57, _cont$54, _err_cont$54));
            let _bind$179;
            if (_bind$178.$tag === 1) {
              const _ok = _bind$178;
              _bind$179 = _ok._0;
            } else {
              const _err$2 = _bind$178;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$179 === undefined) {
              return;
            } else {
              const _Some = _bind$179;
              const _payload = _Some;
              _cont$54(_payload);
              return;
            }
          }
          _err_cont$54(_err);
        }, _err_cont$54);
        let _tmp$227;
        if (_bind$177.$tag === 1) {
          const _ok = _bind$177;
          _tmp$227 = _ok._0;
        } else {
          return _bind$177;
        }
        const _tmp$228 = _tmp$227;
        if (_tmp$228.$tag === 1) {
          const _Some = _tmp$228;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__55(_payload, bindings$34, v_assert$57, v_screenshot$33, v_exercise$9, v_standalone$6, v_browser$4, v_page$22, v_errors$57, _cont$54, _err_cont$54);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_57 = _state$2;
        const _err_cont$55 = _State_57._9;
        const _cont$55 = _State_57._8;
        const v_browser$5 = _State_57._7;
        const v_town$16 = _State_57._6;
        const v_standalone$7 = _State_57._5;
        const v_exercise$10 = _State_57._4;
        const v_screenshot$34 = _State_57._3;
        const v_assert$58 = _State_57._2;
        const bindings$35 = _State_57._1;
        const _cont_param$15 = _State_57._0;
        const v_errors$58 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _p$81 = "pageerror";
        const _p$82 = (v_e) => _M0FP36vectie14moontown_2dweb6bridge4call(v_errors$58, "push", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "stack"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "message"))]);
        const _bind$178 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$15, "on", [_p$81, _p$82]);
        if (_bind$178.$tag === 1) {
          const _ok = _bind$178;
          _ok._0;
        } else {
          return _bind$178;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_town$16)) {
          const v_loaded$3 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
          const _p$83 = "request";
          const _p$84 = (v_r) => {
            const _tmp$229 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
            const _p$85 = "\\/fab(?:-model)?\\.(html|js|css)$";
            const _p$86 = "";
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$229, [_p$85, _p$86]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge4call(v_r, "url", [])]), "pathname")]))) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_loaded$3, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(v_r, "url", [])]);
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          const _bind$179 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$15, "on", [_p$83, _p$84]);
          if (_bind$179.$tag === 1) {
            const _ok = _bind$179;
            _ok._0;
          } else {
            return _bind$179;
          }
          const _bind$180 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$15, "goto", [v_town$16]);
          let _tmp$229;
          if (_bind$180.$tag === 1) {
            const _ok = _bind$180;
            _tmp$229 = _ok._0;
          } else {
            return _bind$180;
          }
          const _bind$181 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$229, (_cont_param$16) => {
            let _err;
            _L$2: {
              const _bind$182 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__19(_cont_param$16, bindings$35, v_assert$58, v_exercise$10, v_town$16, _cont_param$15, v_errors$58, v_loaded$3, _cont$55, _err_cont$55));
              let _bind$183;
              if (_bind$182.$tag === 1) {
                const _ok = _bind$182;
                _bind$183 = _ok._0;
              } else {
                const _err$2 = _bind$182;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$183 === undefined) {
                return;
              } else {
                const _Some = _bind$183;
                const _payload = _Some;
                _cont$55(_payload);
                return;
              }
            }
            _err_cont$55(_err);
          }, _err_cont$55);
          let _tmp$230;
          if (_bind$181.$tag === 1) {
            const _ok = _bind$181;
            _tmp$230 = _ok._0;
          } else {
            return _bind$181;
          }
          const _tmp$231 = _tmp$230;
          if (_tmp$231.$tag === 1) {
            const _Some = _tmp$231;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__19(_payload, bindings$35, v_assert$58, v_exercise$10, v_town$16, _cont_param$15, v_errors$58, v_loaded$3, _cont$55, _err_cont$55);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          const _bind$179 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$15, "goto", [v_standalone$7]);
          let _tmp$229;
          if (_bind$179.$tag === 1) {
            const _ok = _bind$179;
            _tmp$229 = _ok._0;
          } else {
            return _bind$179;
          }
          const _bind$180 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$229, (_cont_param$16) => {
            let _err;
            _L$2: {
              const _bind$181 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__56(_cont_param$16, bindings$35, v_assert$58, v_screenshot$34, v_exercise$10, v_standalone$7, v_browser$5, _cont_param$15, v_errors$58, _cont$55, _err_cont$55));
              let _bind$182;
              if (_bind$181.$tag === 1) {
                const _ok = _bind$181;
                _bind$182 = _ok._0;
              } else {
                const _err$2 = _bind$181;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$182 === undefined) {
                return;
              } else {
                const _Some = _bind$182;
                const _payload = _Some;
                _cont$55(_payload);
                return;
              }
            }
            _err_cont$55(_err);
          }, _err_cont$55);
          let _tmp$230;
          if (_bind$180.$tag === 1) {
            const _ok = _bind$180;
            _tmp$230 = _ok._0;
          } else {
            return _bind$180;
          }
          const _tmp$231 = _tmp$230;
          if (_tmp$231.$tag === 1) {
            const _Some = _tmp$231;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__56(_payload, bindings$35, v_assert$58, v_screenshot$34, v_exercise$10, v_standalone$7, v_browser$5, _cont_param$15, v_errors$58, _cont$55, _err_cont$55);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS870(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const outcome = _State_0._1;
        if (outcome.$tag === 1) {
        } else {
          const _Err = outcome;
          const _cause = _Err._0;
          _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const v_browser = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_browser, "close", []);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__0(_cont_param$2, _cont_param));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__0(_payload, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_town = _State_2._6;
        const v_standalone = _State_2._5;
        const v_exercise = _State_2._4;
        const v_screenshot = _State_2._3;
        const v_assert = _State_2._2;
        const bindings = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$2, "newPage", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "viewport", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "width", _1: 1440 }, { _0: "height", _1: 900 }], 2)) }], 1))]);
          let _tmp$6;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$6 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__57(_cont_param$3, bindings, v_assert, v_screenshot, v_exercise, v_standalone, v_town, _cont_param$2, _cont$3, _err_cont$3));
              let _bind$9;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _bind$9 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$9 === undefined) {
                return;
              } else {
                const _Some = _bind$9;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$7;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$7 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33879State__57(_payload, bindings, v_assert, v_screenshot, v_exercise, v_standalone, v_town, _cont_param$2, _cont$3, _err_cont$3));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__1(_cont_param$3, _cont_param$2, _cont$2, _err_cont$2));
            let _tmp$6;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$7 = _tmp$6;
            if (_tmp$7.$tag === 1) {
              const _Some = _tmp$7;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__1(_payload, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initialize(bindings) {
  const v_assert = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mkdir = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_out = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_screenshot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_exercise = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_page, v_name) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_out.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_mkdir.val, [v_out.val, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1138State__1(_cont_param, v_out, v_page, v_name, _cont, _err_cont));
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
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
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
      return _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS1138State__1(_payload, v_out, v_page, v_name, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_screenshot.val = _p;
  const _p$2 = (v_page, v_view) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$3 = "#fab-stage[data-ready=true]";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_view, "locator", [_p$3]);
    let v_stage;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_stage = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stage, "waitFor", []);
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
        const _bind$6 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__153(_cont_param, bindings, v_assert, v_screenshot, v_page, v_view, v_stage, _cont, _err_cont));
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
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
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
      return _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS14110State__153(_payload, bindings, v_assert, v_screenshot, v_page, v_view, v_stage, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_exercise.val = _p$2;
  const v_require = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadRequires"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
  const _p$3 = "node:assert/strict";
  v_assert.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$3]);
  const group_208 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "PLAYWRIGHT_MODULE"), () => {
    const _p$4 = "playwright";
    return _p$4;
  })]);
  const v_chromium = _M0FP36vectie14moontown_2dweb6bridge3get(group_208, "chromium");
  const _p$4 = "node:fs/promises";
  const group_283 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$4]);
  v_mkdir.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_283, "mkdir");
  v_out.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "FAB_SCREENSHOTS");
  const v_standalone = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "FAB_URL"), () => {
    const _p$5 = "http://127.0.0.1:17880/landmark-studio/fab.html";
    return _p$5;
  });
  const v_town = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "FAB_TOWN_URL");
  const _p$5 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$6 = "chrome";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_chromium, "launch", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "channel", _1: _p$6 }], 1))]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__2(_cont_param, bindings, v_assert, v_screenshot, v_exercise, v_standalone, v_town, _cont, _err_cont));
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
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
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
      return _M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initializeN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb21check__fab__tour__mjs63_24vectie_2fmoontown_2dweb_2fcheck__fab__tour__mjs_2einitializeL5StateS33828State__2(_payload, bindings, v_assert, v_screenshot, v_exercise, v_standalone, v_town, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_p$5, []);
  const _p$6 = (v_error) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [v_error]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "exitCode", 1);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "catch", [_p$6]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb21check__fab__tour__mjs10initialize({meta: import.meta, "probes": townImport0, "loadRequires": townImport1["createRequire"]});
