// Generated from src/ui/town-web/check_coffee_generation_quality_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./check-coffee-generation-quality-probes.mjs"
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
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS698State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS698State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS698State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS698State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019_2afor__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__9.prototype.$tag = 9;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__10.prototype.$tag = 10;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__11.prototype.$tag = 11;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__12.prototype.$tag = 12;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__13.prototype.$tag = 13;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__14.prototype.$tag = 14;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__15.prototype.$tag = 15;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__16.prototype.$tag = 16;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__17.prototype.$tag = 17;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__18.prototype.$tag = 18;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__19(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__19.prototype.$tag = 19;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__20(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__20.prototype.$tag = 20;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__21(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__21.prototype.$tag = 21;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__22(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__22.prototype.$tag = 22;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__23(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__23.prototype.$tag = 23;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__24(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__24.prototype.$tag = 24;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__25(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__25.prototype.$tag = 25;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS10112_2awhile__26(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS10112_2awhile__26.prototype.$tag = 26;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__27(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__27.prototype.$tag = 27;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__28(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__28.prototype.$tag = 28;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__29(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__29.prototype.$tag = 29;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__30.prototype.$tag = 30;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__31.prototype.$tag = 31;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__32(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__32.prototype.$tag = 32;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__33(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__33.prototype.$tag = 33;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__34.prototype.$tag = 34;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__35(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__35.prototype.$tag = 35;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__36(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__36.prototype.$tag = 36;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__37(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__37.prototype.$tag = 37;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__38(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__38.prototype.$tag = 38;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__39(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__39.prototype.$tag = 39;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__40(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__40.prototype.$tag = 40;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__41(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__41.prototype.$tag = 41;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__42(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__42.prototype.$tag = 42;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__43(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__43.prototype.$tag = 43;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__3.prototype.$tag = 3;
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
function _M0FP36vectie14moontown_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moontown_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoontown_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS783(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS783(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS783(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS802(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS802(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS802(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS832(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS832(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS832(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS832(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS832(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS867(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const v_context = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = "\n";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "split", [_p$2]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      const _p$3 = (v_l) => {
        const _p$4 = "#HttpOnly_";
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_l, "startsWith", [_p$4]), () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_l, () => {
          const _p$5 = "#";
          const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_l, "startsWith", [_p$5]));
          return _p$6;
        }));
      };
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "filter", [_p$3]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$6 = _tmp$5;
      const _p$4 = (v_l) => {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$5 = "^#HttpOnly_";
        const _p$6 = "";
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_p$5, _p$6]);
        const _p$7 = "";
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(v_l, "replace", [_tmp$8, _p$7]);
        const _p$8 = "\t";
        const v_p = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "split", [_p$8]);
        const _tmp$10 = { _0: "domain", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0)) };
        const _tmp$11 = { _0: "path", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(2)) };
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(3));
        const _p$9 = "TRUE";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$9);
        const _tmp$13 = { _0: "secure", _1: _p$10 };
        const _tmp$14 = { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(5)) };
        const _tmp$15 = { _0: "value", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(6)) };
        const _p$11 = "#HttpOnly_";
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$13, _tmp$14, _tmp$15, { _0: "httpOnly", _1: _M0FP36vectie14moontown_2dweb6bridge4call(v_l, "startsWith", [_p$11]) }], 6));
      };
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "map", [_p$4]);
      let v_rows;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_rows = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_context, "addCookies", [v_rows]);
      let _tmp$7;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$7 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS698State__0(_cont_param$2));
          let _tmp$8;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$8 = _ok._0;
          } else {
            const _err$2 = _bind$8;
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
      let _tmp$8;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$8 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$9 = _tmp$8;
      if (_tmp$9.$tag === 1) {
        const _Some = _tmp$9;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS698State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_results = _State_1._4;
        const v_out = _State_1._3;
        const v_path = _State_1._2;
        const v_fs = _State_1._1;
        const _tmp$3 = v_fs.val;
        const _tmp$4 = v_path.val;
        const _tmp$5 = v_out.val;
        const _p$2 = "generation-receipt";
        let _tmp$6;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "QUALITY_GUEST_ONLY"))) {
          const _p$3 = "-guest";
          _tmp$6 = _p$3;
        } else {
          const _p$3 = "";
          _tmp$6 = _p$3;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$2, _tmp$6);
        const _p$3 = ".json";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "join", [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$3)]);
        let _tmp$8;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$8 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$9 = _tmp$8;
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_results, _M0FP36vectie14moontown_2dweb6bridge11null__value, 2]);
        let _tmp$10;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$10 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "writeFile", [_tmp$9, _tmp$10]);
        let _tmp$11;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$11 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__0(_cont_param));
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
        let _tmp$12;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$12 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._15;
        const _cont$2 = _$42$for_2._14;
        const _bind$7 = _$42$for_2._13;
        const _bind$8 = _$42$for_2._12;
        const v_results$2 = _$42$for_2._11;
        const v_browser = _$42$for_2._10;
        const v_cookies = _$42$for_2._9;
        const v_out$2 = _$42$for_2._8;
        const v_api = _$42$for_2._7;
        const v_route = _$42$for_2._6;
        const v_origin = _$42$for_2._5;
        const v_assert = _$42$for_2._4;
        const v_path$2 = _$42$for_2._3;
        const v_fs$2 = _$42$for_2._2;
        const bindings = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$8) {
          const item_1281 = _bind$7[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_1281, "0");
          const v_width = _M0FP36vectie14moontown_2dweb6bridge3get(item_1281, "1");
          const v_prompt = _M0FP36vectie14moontown_2dweb6bridge3get(item_1281, "2");
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_browser, "newContext", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "viewport", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "width", _1: v_width }, { _0: "height", _1: 844 }], 2)) }, { _0: "deviceScaleFactor", _1: 1 }], 2))]);
          let _tmp$14;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$14 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$11 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__43(_cont_param, bindings, v_fs$2, v_path$2, v_assert, v_origin, v_route, v_api, v_out$2, v_cookies, v_browser, v_results$2, v_key, v_width, v_prompt, _, _bind$8, _bind$7, _cont$2, _err_cont$2));
              let _bind$12;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _bind$12 = _ok._0;
              } else {
                const _err$2 = _bind$11;
                _err = _err$2._0;
                break _L$2;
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
          let _tmp$15;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$15 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$16 = _tmp$15;
          if (_tmp$16.$tag === 1) {
            const _Some = _tmp$16;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__43(_payload, bindings, v_fs$2, v_path$2, v_assert, v_origin, v_route, v_api, v_out$2, v_cookies, v_browser, v_results$2, v_key, v_width, v_prompt, _, _bind$8, _bind$7, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__1(undefined, v_fs$2, v_path$2, v_out$2, v_results$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._18;
        const _cont$3 = _State_3._17;
        const _bind$9 = _State_3._16;
        const _bind$10 = _State_3._15;
        const _$2 = _State_3._14;
        const v_elapsed_ms = _State_3._13;
        const v_key = _State_3._12;
        const v_results$3 = _State_3._11;
        const v_browser$2 = _State_3._10;
        const v_cookies$2 = _State_3._9;
        const v_out$3 = _State_3._8;
        const v_api$2 = _State_3._7;
        const v_route$2 = _State_3._6;
        const v_origin$2 = _State_3._5;
        const v_assert$2 = _State_3._4;
        const v_path$3 = _State_3._3;
        const v_fs$3 = _State_3._2;
        const bindings$2 = _State_3._1;
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p$4 = ": generation completed in ";
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(v_key, _p$4);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_elapsed_ms) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$16, "round", [_p$5]);
        let _tmp$17;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$17 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _tmp$17);
        const _p$6 = "s; reload and offline draft passed";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "log", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$18, _p$6)]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019_2afor__2(_$2 + 1 | 0, bindings$2, v_fs$3, v_path$3, v_assert$2, v_origin$2, v_route$2, v_api$2, v_out$3, v_cookies$2, v_browser$2, v_results$3, _bind$10, _bind$9, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._19;
        const _cont$4 = _State_4._18;
        const _bind$13 = _State_4._17;
        const _bind$14 = _State_4._16;
        const _$3 = _State_4._15;
        const v_elapsed_ms$2 = _State_4._14;
        const v_context = _State_4._13;
        const v_key$2 = _State_4._12;
        const v_results$4 = _State_4._11;
        const v_browser$3 = _State_4._10;
        const v_cookies$3 = _State_4._9;
        const v_out$4 = _State_4._8;
        const v_api$3 = _State_4._7;
        const v_route$3 = _State_4._6;
        const v_origin$3 = _State_4._5;
        const v_assert$3 = _State_4._4;
        const v_path$4 = _State_4._3;
        const v_fs$4 = _State_4._2;
        const bindings$3 = _State_4._1;
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_context, "close", []);
        let _tmp$19;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$19 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__3(_cont_param, bindings$3, v_fs$4, v_path$4, v_assert$3, v_origin$3, v_route$3, v_api$3, v_out$4, v_cookies$3, v_browser$3, v_results$4, v_key$2, v_elapsed_ms$2, _$3, _bind$14, _bind$13, _cont$4, _err_cont$4));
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
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$20;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$20 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__3(_payload, bindings$3, v_fs$4, v_path$4, v_assert$3, v_origin$3, v_route$3, v_api$3, v_out$4, v_cookies$3, v_browser$3, v_results$4, v_key$2, v_elapsed_ms$2, _$3, _bind$14, _bind$13, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._24;
        const _cont$5 = _State_5._23;
        const _bind$17 = _State_5._22;
        const _bind$18 = _State_5._21;
        const _$4 = _State_5._20;
        const v_thumb_bytes = _State_5._19;
        const v_elapsed_ms$3 = _State_5._18;
        const v_job = _State_5._17;
        const v_errors = _State_5._16;
        const v_context$2 = _State_5._15;
        const v_prompt = _State_5._14;
        const v_width = _State_5._13;
        const v_key$3 = _State_5._12;
        const v_results$5 = _State_5._11;
        const v_browser$4 = _State_5._10;
        const v_cookies$4 = _State_5._9;
        const v_out$5 = _State_5._8;
        const v_api$4 = _State_5._7;
        const v_route$4 = _State_5._6;
        const v_origin$4 = _State_5._5;
        const v_assert$4 = _State_5._4;
        const v_path$5 = _State_5._3;
        const v_fs$5 = _State_5._2;
        const bindings$4 = _State_5._1;
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$4.val, "deepEqual", [v_errors, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$22 = { _0: "key", _1: v_key$3 };
        const _tmp$23 = { _0: "width", _1: v_width };
        const _tmp$24 = { _0: "generationId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id") };
        const _tmp$25 = { _0: "prompt", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "prompt") };
        const _tmp$26 = { _0: "elapsedMs", _1: v_elapsed_ms$3 };
        const _tmp$27 = { _0: "thumbBytes", _1: v_thumb_bytes };
        const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_prompt);
        const _tmp$28 = { _0: "blankUsesDefault", _1: _p$7 };
        const _tmp$29 = { _0: "jobSurvivedReload", _1: true };
        const _tmp$30 = { _0: "draftSurvivedOffline", _1: true };
        const _p$8 = "guest";
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key$3, _p$8);
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_results$5, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _tmp$30, { _0: "loginRequiredToSubmit", _1: _p$9 }, { _0: "errors", _1: v_errors }], 11))]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$31 = v_fs$5.val;
        const _tmp$32 = v_path$5.val;
        const _tmp$33 = v_out$5.val;
        const _p$10 = "generation-receipt";
        let _tmp$34;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "QUALITY_GUEST_ONLY"))) {
          const _p$11 = "-guest";
          _tmp$34 = _p$11;
        } else {
          const _p$11 = "";
          _tmp$34 = _p$11;
        }
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$10, _tmp$34);
        const _p$11 = ".json";
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$32, "join", [_tmp$33, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$35, _p$11)]);
        let _tmp$36;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$36 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$37 = _tmp$36;
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_results$5, _M0FP36vectie14moontown_2dweb6bridge11null__value, 2]);
        let _tmp$38;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$38 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$31, "writeFile", [_tmp$37, _tmp$38]);
        let _tmp$39;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$39 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$39, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__4(_cont_param, bindings$4, v_fs$5, v_path$5, v_assert$4, v_origin$4, v_route$4, v_api$4, v_out$5, v_cookies$4, v_browser$4, v_results$5, v_key$3, v_context$2, v_elapsed_ms$3, _$4, _bind$18, _bind$17, _cont$5, _err_cont$5));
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
              _cont$5(_payload);
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$40;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$40 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$41 = _tmp$40;
        if (_tmp$41.$tag === 1) {
          const _Some = _tmp$41;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__4(_payload, bindings$4, v_fs$5, v_path$5, v_assert$4, v_origin$4, v_route$4, v_api$4, v_out$5, v_cookies$4, v_browser$4, v_results$5, v_key$3, v_context$2, v_elapsed_ms$3, _$4, _bind$18, _bind$17, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._24;
        const _cont$6 = _State_6._23;
        const _bind$25 = _State_6._22;
        const _bind$26 = _State_6._21;
        const _$5 = _State_6._20;
        const v_thumb_bytes$2 = _State_6._19;
        const v_elapsed_ms$4 = _State_6._18;
        const v_job$2 = _State_6._17;
        const v_errors$2 = _State_6._16;
        const v_context$3 = _State_6._15;
        const v_prompt$2 = _State_6._14;
        const v_width$2 = _State_6._13;
        const v_key$4 = _State_6._12;
        const v_results$6 = _State_6._11;
        const v_browser$5 = _State_6._10;
        const v_cookies$5 = _State_6._9;
        const v_out$6 = _State_6._8;
        const v_api$5 = _State_6._7;
        const v_route$5 = _State_6._6;
        const v_origin$5 = _State_6._5;
        const v_assert$5 = _State_6._4;
        const v_path$6 = _State_6._3;
        const v_fs$6 = _State_6._2;
        const bindings$5 = _State_6._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__5(undefined, bindings$5, v_fs$6, v_path$6, v_assert$5, v_origin$5, v_route$5, v_api$5, v_out$6, v_cookies$5, v_browser$5, v_results$6, v_key$4, v_width$2, v_prompt$2, v_context$3, v_errors$2, v_job$2, v_elapsed_ms$4, v_thumb_bytes$2, _$5, _bind$26, _bind$25, _cont$6, _err_cont$6);
        continue _L;
      }
      case 7: {
        const _State_7 = _state$2;
        const _arg = _State_7._26;
        const _err_cont$7 = _State_7._25;
        const _cont$7 = _State_7._24;
        const _bind$27 = _State_7._23;
        const _bind$28 = _State_7._22;
        const _$6 = _State_7._21;
        const v_thumb_bytes$3 = _State_7._20;
        const v_elapsed_ms$5 = _State_7._19;
        const v_job$3 = _State_7._18;
        const v_errors$3 = _State_7._17;
        const v_page = _State_7._16;
        const v_context$4 = _State_7._15;
        const v_prompt$3 = _State_7._14;
        const v_width$3 = _State_7._13;
        const v_key$5 = _State_7._12;
        const v_results$7 = _State_7._11;
        const v_browser$6 = _State_7._10;
        const v_cookies$6 = _State_7._9;
        const v_out$7 = _State_7._8;
        const v_api$6 = _State_7._7;
        const v_route$6 = _State_7._6;
        const v_origin$6 = _State_7._5;
        const v_assert$6 = _State_7._4;
        const v_path$7 = _State_7._3;
        const v_fs$7 = _State_7._2;
        const bindings$6 = _State_7._1;
        const _cont_param = _State_7._0;
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$12 = "登录|注册";
        const _p$13 = "";
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg, "match", [_cont_param, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$42, [_p$12, _p$13])]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$43 = v_path$7.val;
        const _tmp$44 = v_out$7.val;
        const _p$14 = "guest-login-gate.png";
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$43, "join", [_tmp$44, _p$14]);
        let _tmp$45;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$45 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page, "screenshot", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _tmp$45 }], 1))]);
        let _tmp$46;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$46 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$46, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$33 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__6(_cont_param$2, bindings$6, v_fs$7, v_path$7, v_assert$6, v_origin$6, v_route$6, v_api$6, v_out$7, v_cookies$6, v_browser$6, v_results$7, v_key$5, v_width$3, v_prompt$3, v_context$4, v_errors$3, v_job$3, v_elapsed_ms$5, v_thumb_bytes$3, _$6, _bind$28, _bind$27, _cont$7, _err_cont$7));
            let _bind$34;
            if (_bind$33.$tag === 1) {
              const _ok = _bind$33;
              _bind$34 = _ok._0;
            } else {
              const _err$2 = _bind$33;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$34 === undefined) {
              return;
            } else {
              const _Some = _bind$34;
              const _payload = _Some;
              _cont$7(_payload);
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$47;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$47 = _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__6(_payload, bindings$6, v_fs$7, v_path$7, v_assert$6, v_origin$6, v_route$6, v_api$6, v_out$7, v_cookies$6, v_browser$6, v_results$7, v_key$5, v_width$3, v_prompt$3, v_context$4, v_errors$3, v_job$3, v_elapsed_ms$5, v_thumb_bytes$3, _$6, _bind$28, _bind$27, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._25;
        const _cont$8 = _State_8._24;
        const _bind$33 = _State_8._23;
        const _bind$34 = _State_8._22;
        const _$7 = _State_8._21;
        const v_thumb_bytes$4 = _State_8._20;
        const v_elapsed_ms$6 = _State_8._19;
        const v_job$4 = _State_8._18;
        const v_errors$4 = _State_8._17;
        const v_page$2 = _State_8._16;
        const v_context$5 = _State_8._15;
        const v_prompt$4 = _State_8._14;
        const v_width$4 = _State_8._13;
        const v_key$6 = _State_8._12;
        const v_results$8 = _State_8._11;
        const v_browser$7 = _State_8._10;
        const v_cookies$7 = _State_8._9;
        const v_out$8 = _State_8._8;
        const v_api$7 = _State_8._7;
        const v_route$7 = _State_8._6;
        const v_origin$7 = _State_8._5;
        const v_assert$7 = _State_8._4;
        const v_path$8 = _State_8._3;
        const v_fs$8 = _State_8._2;
        const bindings$7 = _State_8._1;
        const _arg$2 = v_assert$7.val;
        const _p$15 = "dialog[open]";
        const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$2, "locator", [_p$15]);
        let _tmp$49;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$49 = _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$49, "innerText", []);
        let _tmp$50;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$50 = _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$50, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$38 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__7(_cont_param$2, bindings$7, v_fs$8, v_path$8, v_assert$7, v_origin$7, v_route$7, v_api$7, v_out$8, v_cookies$7, v_browser$7, v_results$8, v_key$6, v_width$4, v_prompt$4, v_context$5, v_page$2, v_errors$4, v_job$4, v_elapsed_ms$6, v_thumb_bytes$4, _$7, _bind$34, _bind$33, _cont$8, _err_cont$8, _arg$2));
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
              _cont$8(_payload);
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$51;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$51 = _ok._0;
        } else {
          return _bind$37;
        }
        const _tmp$52 = _tmp$51;
        if (_tmp$52.$tag === 1) {
          const _Some = _tmp$52;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__7(_payload, bindings$7, v_fs$8, v_path$8, v_assert$7, v_origin$7, v_route$7, v_api$7, v_out$8, v_cookies$7, v_browser$7, v_results$8, v_key$6, v_width$4, v_prompt$4, v_context$5, v_page$2, v_errors$4, v_job$4, v_elapsed_ms$6, v_thumb_bytes$4, _$7, _bind$34, _bind$33, _cont$8, _err_cont$8, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._25;
        const _cont$9 = _State_9._24;
        const _bind$38 = _State_9._23;
        const _bind$39 = _State_9._22;
        const _$8 = _State_9._21;
        const v_thumb_bytes$5 = _State_9._20;
        const v_elapsed_ms$7 = _State_9._19;
        const v_job$5 = _State_9._18;
        const v_errors$5 = _State_9._17;
        const v_page$3 = _State_9._16;
        const v_context$6 = _State_9._15;
        const v_prompt$5 = _State_9._14;
        const v_width$5 = _State_9._13;
        const v_key$7 = _State_9._12;
        const v_results$9 = _State_9._11;
        const v_browser$8 = _State_9._10;
        const v_cookies$8 = _State_9._9;
        const v_out$9 = _State_9._8;
        const v_api$8 = _State_9._7;
        const v_route$8 = _State_9._6;
        const v_origin$8 = _State_9._5;
        const v_assert$8 = _State_9._4;
        const v_path$9 = _State_9._3;
        const v_fs$9 = _State_9._2;
        const bindings$8 = _State_9._1;
        const _p$16 = "dialog[open]";
        const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$3, "waitForSelector", [_p$16]);
        let _tmp$53;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$53 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$53, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$42 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__8(_cont_param$2, bindings$8, v_fs$9, v_path$9, v_assert$8, v_origin$8, v_route$8, v_api$8, v_out$9, v_cookies$8, v_browser$8, v_results$9, v_key$7, v_width$5, v_prompt$5, v_context$6, v_page$3, v_errors$5, v_job$5, v_elapsed_ms$7, v_thumb_bytes$5, _$8, _bind$39, _bind$38, _cont$9, _err_cont$9));
            let _bind$43;
            if (_bind$42.$tag === 1) {
              const _ok = _bind$42;
              _bind$43 = _ok._0;
            } else {
              const _err$2 = _bind$42;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$43 === undefined) {
              return;
            } else {
              const _Some = _bind$43;
              const _payload = _Some;
              _cont$9(_payload);
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$54;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$54 = _ok._0;
        } else {
          return _bind$41;
        }
        const _tmp$55 = _tmp$54;
        if (_tmp$55.$tag === 1) {
          const _Some = _tmp$55;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__8(_payload, bindings$8, v_fs$9, v_path$9, v_assert$8, v_origin$8, v_route$8, v_api$8, v_out$9, v_cookies$8, v_browser$8, v_results$9, v_key$7, v_width$5, v_prompt$5, v_context$6, v_page$3, v_errors$5, v_job$5, v_elapsed_ms$7, v_thumb_bytes$5, _$8, _bind$39, _bind$38, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _arg$3 = _State_10._26;
        const _err_cont$10 = _State_10._25;
        const _cont$10 = _State_10._24;
        const _bind$42 = _State_10._23;
        const _bind$43 = _State_10._22;
        const _$9 = _State_10._21;
        const v_thumb_bytes$6 = _State_10._20;
        const v_elapsed_ms$8 = _State_10._19;
        const v_job$6 = _State_10._18;
        const v_errors$6 = _State_10._17;
        const v_page$4 = _State_10._16;
        const v_context$7 = _State_10._15;
        const v_prompt$6 = _State_10._14;
        const v_width$6 = _State_10._13;
        const v_key$8 = _State_10._12;
        const v_results$10 = _State_10._11;
        const v_browser$9 = _State_10._10;
        const v_cookies$9 = _State_10._9;
        const v_out$10 = _State_10._8;
        const v_api$9 = _State_10._7;
        const v_route$9 = _State_10._6;
        const v_origin$9 = _State_10._5;
        const v_assert$9 = _State_10._4;
        const v_path$10 = _State_10._3;
        const v_fs$10 = _State_10._2;
        const bindings$9 = _State_10._1;
        const _cont_param$2 = _State_10._0;
        const _p$17 = "断网保留草稿 · ";
        const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$3, "equal", [_cont_param$2, _M0FP36vectie14moontown_2dweb6bridge3add(_p$17, v_key$8)]);
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _ok._0;
        } else {
          return _bind$44;
        }
        const _p$18 = "guest";
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key$8, _p$18);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
          const _p$20 = "#choose";
          const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$4, "locator", [_p$20]);
          let _tmp$56;
          if (_bind$45.$tag === 1) {
            const _ok = _bind$45;
            _tmp$56 = _ok._0;
          } else {
            return _bind$45;
          }
          const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$56, "click", []);
          let _tmp$57;
          if (_bind$46.$tag === 1) {
            const _ok = _bind$46;
            _tmp$57 = _ok._0;
          } else {
            return _bind$46;
          }
          const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$57, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$48 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__9(_cont_param$3, bindings$9, v_fs$10, v_path$10, v_assert$9, v_origin$9, v_route$9, v_api$9, v_out$10, v_cookies$9, v_browser$9, v_results$10, v_key$8, v_width$6, v_prompt$6, v_context$7, v_page$4, v_errors$6, v_job$6, v_elapsed_ms$8, v_thumb_bytes$6, _$9, _bind$43, _bind$42, _cont$10, _err_cont$10));
              let _bind$49;
              if (_bind$48.$tag === 1) {
                const _ok = _bind$48;
                _bind$49 = _ok._0;
              } else {
                const _err$2 = _bind$48;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$49 === undefined) {
                return;
              } else {
                const _Some = _bind$49;
                const _payload = _Some;
                _cont$10(_payload);
                return;
              }
            }
            _err_cont$10(_err);
          }, _err_cont$10);
          let _tmp$58;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _tmp$58 = _ok._0;
          } else {
            return _bind$47;
          }
          const _tmp$59 = _tmp$58;
          if (_tmp$59.$tag === 1) {
            const _Some = _tmp$59;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__9(_payload, bindings$9, v_fs$10, v_path$10, v_assert$9, v_origin$9, v_route$9, v_api$9, v_out$10, v_cookies$9, v_browser$9, v_results$10, v_key$8, v_width$6, v_prompt$6, v_context$7, v_page$4, v_errors$6, v_job$6, v_elapsed_ms$8, v_thumb_bytes$6, _$9, _bind$43, _bind$42, _cont$10, _err_cont$10);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1018State__5(undefined, bindings$9, v_fs$10, v_path$10, v_assert$9, v_origin$9, v_route$9, v_api$9, v_out$10, v_cookies$9, v_browser$9, v_results$10, v_key$8, v_width$6, v_prompt$6, v_context$7, v_errors$6, v_job$6, v_elapsed_ms$8, v_thumb_bytes$6, _$9, _bind$43, _bind$42, _cont$10, _err_cont$10);
          continue _L;
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._25;
        const _cont$11 = _State_11._24;
        const _bind$45 = _State_11._23;
        const _bind$46 = _State_11._22;
        const _$10 = _State_11._21;
        const v_thumb_bytes$7 = _State_11._20;
        const v_elapsed_ms$9 = _State_11._19;
        const v_job$7 = _State_11._18;
        const v_errors$7 = _State_11._17;
        const v_page$5 = _State_11._16;
        const v_context$8 = _State_11._15;
        const v_prompt$7 = _State_11._14;
        const v_width$7 = _State_11._13;
        const v_key$9 = _State_11._12;
        const v_results$11 = _State_11._11;
        const v_browser$10 = _State_11._10;
        const v_cookies$10 = _State_11._9;
        const v_out$11 = _State_11._8;
        const v_api$10 = _State_11._7;
        const v_route$10 = _State_11._6;
        const v_origin$10 = _State_11._5;
        const v_assert$10 = _State_11._4;
        const v_path$11 = _State_11._3;
        const v_fs$11 = _State_11._2;
        const bindings$10 = _State_11._1;
        const _arg$4 = v_assert$10.val;
        const _p$20 = "#prompt";
        const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$5, "locator", [_p$20]);
        let _tmp$56;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$56 = _ok._0;
        } else {
          return _bind$47;
        }
        const _bind$48 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$56, "inputValue", []);
        let _tmp$57;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$57 = _ok._0;
        } else {
          return _bind$48;
        }
        const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$57, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$50 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__10(_cont_param$3, bindings$10, v_fs$11, v_path$11, v_assert$10, v_origin$10, v_route$10, v_api$10, v_out$11, v_cookies$10, v_browser$10, v_results$11, v_key$9, v_width$7, v_prompt$7, v_context$8, v_page$5, v_errors$7, v_job$7, v_elapsed_ms$9, v_thumb_bytes$7, _$10, _bind$46, _bind$45, _cont$11, _err_cont$11, _arg$4));
            let _bind$51;
            if (_bind$50.$tag === 1) {
              const _ok = _bind$50;
              _bind$51 = _ok._0;
            } else {
              const _err$2 = _bind$50;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$51 === undefined) {
              return;
            } else {
              const _Some = _bind$51;
              const _payload = _Some;
              _cont$11(_payload);
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$58;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$58 = _ok._0;
        } else {
          return _bind$49;
        }
        const _tmp$59 = _tmp$58;
        if (_tmp$59.$tag === 1) {
          const _Some = _tmp$59;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__10(_payload, bindings$10, v_fs$11, v_path$11, v_assert$10, v_origin$10, v_route$10, v_api$10, v_out$11, v_cookies$10, v_browser$10, v_results$11, v_key$9, v_width$7, v_prompt$7, v_context$8, v_page$5, v_errors$7, v_job$7, v_elapsed_ms$9, v_thumb_bytes$7, _$10, _bind$46, _bind$45, _cont$11, _err_cont$11, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._25;
        const _cont$12 = _State_12._24;
        const _bind$50 = _State_12._23;
        const _bind$51 = _State_12._22;
        const _$11 = _State_12._21;
        const v_thumb_bytes$8 = _State_12._20;
        const v_elapsed_ms$10 = _State_12._19;
        const v_job$8 = _State_12._18;
        const v_errors$8 = _State_12._17;
        const v_page$6 = _State_12._16;
        const v_context$9 = _State_12._15;
        const v_prompt$8 = _State_12._14;
        const v_width$8 = _State_12._13;
        const v_key$10 = _State_12._12;
        const v_results$12 = _State_12._11;
        const v_browser$11 = _State_12._10;
        const v_cookies$11 = _State_12._9;
        const v_out$12 = _State_12._8;
        const v_api$11 = _State_12._7;
        const v_route$11 = _State_12._6;
        const v_origin$11 = _State_12._5;
        const v_assert$11 = _State_12._4;
        const v_path$12 = _State_12._3;
        const v_fs$12 = _State_12._2;
        const bindings$11 = _State_12._1;
        const _p$21 = "networkidle";
        const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$6, "reload", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "waitUntil", _1: _p$21 }], 1))]);
        let _tmp$60;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$60 = _ok._0;
        } else {
          return _bind$52;
        }
        const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$60, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$54 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__11(_cont_param$3, bindings$11, v_fs$12, v_path$12, v_assert$11, v_origin$11, v_route$11, v_api$11, v_out$12, v_cookies$11, v_browser$11, v_results$12, v_key$10, v_width$8, v_prompt$8, v_context$9, v_page$6, v_errors$8, v_job$8, v_elapsed_ms$10, v_thumb_bytes$8, _$11, _bind$51, _bind$50, _cont$12, _err_cont$12));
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
              _cont$12(_payload);
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$61;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$61 = _ok._0;
        } else {
          return _bind$53;
        }
        const _tmp$62 = _tmp$61;
        if (_tmp$62.$tag === 1) {
          const _Some = _tmp$62;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__11(_payload, bindings$11, v_fs$12, v_path$12, v_assert$11, v_origin$11, v_route$11, v_api$11, v_out$12, v_cookies$11, v_browser$11, v_results$12, v_key$10, v_width$8, v_prompt$8, v_context$9, v_page$6, v_errors$8, v_job$8, v_elapsed_ms$10, v_thumb_bytes$8, _$11, _bind$51, _bind$50, _cont$12, _err_cont$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._25;
        const _cont$13 = _State_13._24;
        const _bind$54 = _State_13._23;
        const _bind$55 = _State_13._22;
        const _$12 = _State_13._21;
        const v_thumb_bytes$9 = _State_13._20;
        const v_elapsed_ms$11 = _State_13._19;
        const v_job$9 = _State_13._18;
        const v_errors$9 = _State_13._17;
        const v_page$7 = _State_13._16;
        const v_context$10 = _State_13._15;
        const v_prompt$9 = _State_13._14;
        const v_width$9 = _State_13._13;
        const v_key$11 = _State_13._12;
        const v_results$13 = _State_13._11;
        const v_browser$12 = _State_13._10;
        const v_cookies$12 = _State_13._9;
        const v_out$13 = _State_13._8;
        const v_api$12 = _State_13._7;
        const v_route$12 = _State_13._6;
        const v_origin$12 = _State_13._5;
        const v_assert$12 = _State_13._4;
        const v_path$13 = _State_13._3;
        const v_fs$13 = _State_13._2;
        const bindings$12 = _State_13._1;
        const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_context$10, "setOffline", [false]);
        let _tmp$63;
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _tmp$63 = _ok._0;
        } else {
          return _bind$56;
        }
        const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$63, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$58 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__12(_cont_param$3, bindings$12, v_fs$13, v_path$13, v_assert$12, v_origin$12, v_route$12, v_api$12, v_out$13, v_cookies$12, v_browser$12, v_results$13, v_key$11, v_width$9, v_prompt$9, v_context$10, v_page$7, v_errors$9, v_job$9, v_elapsed_ms$11, v_thumb_bytes$9, _$12, _bind$55, _bind$54, _cont$13, _err_cont$13));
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
              _cont$13(_payload);
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$64;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$64 = _ok._0;
        } else {
          return _bind$57;
        }
        const _tmp$65 = _tmp$64;
        if (_tmp$65.$tag === 1) {
          const _Some = _tmp$65;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__12(_payload, bindings$12, v_fs$13, v_path$13, v_assert$12, v_origin$12, v_route$12, v_api$12, v_out$13, v_cookies$12, v_browser$12, v_results$13, v_key$11, v_width$9, v_prompt$9, v_context$10, v_page$7, v_errors$9, v_job$9, v_elapsed_ms$11, v_thumb_bytes$9, _$12, _bind$55, _bind$54, _cont$13, _err_cont$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$14 = _State_14._25;
        const _cont$14 = _State_14._24;
        const _bind$58 = _State_14._23;
        const _bind$59 = _State_14._22;
        const _$13 = _State_14._21;
        const v_thumb_bytes$10 = _State_14._20;
        const v_elapsed_ms$12 = _State_14._19;
        const v_job$10 = _State_14._18;
        const v_errors$10 = _State_14._17;
        const v_page$8 = _State_14._16;
        const v_context$11 = _State_14._15;
        const v_prompt$10 = _State_14._14;
        const v_width$10 = _State_14._13;
        const v_key$12 = _State_14._12;
        const v_results$14 = _State_14._11;
        const v_browser$13 = _State_14._10;
        const v_cookies$13 = _State_14._9;
        const v_out$14 = _State_14._8;
        const v_api$13 = _State_14._7;
        const v_route$13 = _State_14._6;
        const v_origin$13 = _State_14._5;
        const v_assert$13 = _State_14._4;
        const v_path$14 = _State_14._3;
        const v_fs$14 = _State_14._2;
        const bindings$13 = _State_14._1;
        const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$8, "waitForTimeout", [300]);
        let _tmp$66;
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _tmp$66 = _ok._0;
        } else {
          return _bind$60;
        }
        const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$66, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$62 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__13(_cont_param$3, bindings$13, v_fs$14, v_path$14, v_assert$13, v_origin$13, v_route$13, v_api$13, v_out$14, v_cookies$13, v_browser$13, v_results$14, v_key$12, v_width$10, v_prompt$10, v_context$11, v_page$8, v_errors$10, v_job$10, v_elapsed_ms$12, v_thumb_bytes$10, _$13, _bind$59, _bind$58, _cont$14, _err_cont$14));
            let _bind$63;
            if (_bind$62.$tag === 1) {
              const _ok = _bind$62;
              _bind$63 = _ok._0;
            } else {
              const _err$2 = _bind$62;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$63 === undefined) {
              return;
            } else {
              const _Some = _bind$63;
              const _payload = _Some;
              _cont$14(_payload);
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$67;
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          _tmp$67 = _ok._0;
        } else {
          return _bind$61;
        }
        const _tmp$68 = _tmp$67;
        if (_tmp$68.$tag === 1) {
          const _Some = _tmp$68;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__13(_payload, bindings$13, v_fs$14, v_path$14, v_assert$13, v_origin$13, v_route$13, v_api$13, v_out$14, v_cookies$13, v_browser$13, v_results$14, v_key$12, v_width$10, v_prompt$10, v_context$11, v_page$8, v_errors$10, v_job$10, v_elapsed_ms$12, v_thumb_bytes$10, _$13, _bind$59, _bind$58, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$15 = _State_15._25;
        const _cont$15 = _State_15._24;
        const _bind$62 = _State_15._23;
        const _bind$63 = _State_15._22;
        const _$14 = _State_15._21;
        const v_thumb_bytes$11 = _State_15._20;
        const v_elapsed_ms$13 = _State_15._19;
        const v_job$11 = _State_15._18;
        const v_errors$11 = _State_15._17;
        const v_page$9 = _State_15._16;
        const v_context$12 = _State_15._15;
        const v_prompt$11 = _State_15._14;
        const v_width$11 = _State_15._13;
        const v_key$13 = _State_15._12;
        const v_results$15 = _State_15._11;
        const v_browser$14 = _State_15._10;
        const v_cookies$14 = _State_15._9;
        const v_out$15 = _State_15._8;
        const v_api$14 = _State_15._7;
        const v_route$14 = _State_15._6;
        const v_origin$14 = _State_15._5;
        const v_assert$14 = _State_15._4;
        const v_path$15 = _State_15._3;
        const v_fs$15 = _State_15._2;
        const bindings$14 = _State_15._1;
        const _p$22 = "#prompt";
        const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$9, "locator", [_p$22]);
        let _tmp$69;
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _tmp$69 = _ok._0;
        } else {
          return _bind$64;
        }
        const _tmp$70 = _tmp$69;
        const _p$23 = "断网保留草稿 · ";
        const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$70, "fill", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$23, v_key$13)]);
        let _tmp$71;
        if (_bind$65.$tag === 1) {
          const _ok = _bind$65;
          _tmp$71 = _ok._0;
        } else {
          return _bind$65;
        }
        const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$71, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$67 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__14(_cont_param$3, bindings$14, v_fs$15, v_path$15, v_assert$14, v_origin$14, v_route$14, v_api$14, v_out$15, v_cookies$14, v_browser$14, v_results$15, v_key$13, v_width$11, v_prompt$11, v_context$12, v_page$9, v_errors$11, v_job$11, v_elapsed_ms$13, v_thumb_bytes$11, _$14, _bind$63, _bind$62, _cont$15, _err_cont$15));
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
              _cont$15(_payload);
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$72;
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          _tmp$72 = _ok._0;
        } else {
          return _bind$66;
        }
        const _tmp$73 = _tmp$72;
        if (_tmp$73.$tag === 1) {
          const _Some = _tmp$73;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__14(_payload, bindings$14, v_fs$15, v_path$15, v_assert$14, v_origin$14, v_route$14, v_api$14, v_out$15, v_cookies$14, v_browser$14, v_results$15, v_key$13, v_width$11, v_prompt$11, v_context$12, v_page$9, v_errors$11, v_job$11, v_elapsed_ms$13, v_thumb_bytes$11, _$14, _bind$63, _bind$62, _cont$15, _err_cont$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$16 = _State_16._25;
        const _cont$16 = _State_16._24;
        const _bind$67 = _State_16._23;
        const _bind$68 = _State_16._22;
        const _$15 = _State_16._21;
        const v_thumb_bytes$12 = _State_16._20;
        const v_elapsed_ms$14 = _State_16._19;
        const v_job$12 = _State_16._18;
        const v_errors$12 = _State_16._17;
        const v_page$10 = _State_16._16;
        const v_context$13 = _State_16._15;
        const v_prompt$12 = _State_16._14;
        const v_width$12 = _State_16._13;
        const v_key$14 = _State_16._12;
        const v_results$16 = _State_16._11;
        const v_browser$15 = _State_16._10;
        const v_cookies$15 = _State_16._9;
        const v_out$16 = _State_16._8;
        const v_api$15 = _State_16._7;
        const v_route$15 = _State_16._6;
        const v_origin$15 = _State_16._5;
        const v_assert$15 = _State_16._4;
        const v_path$16 = _State_16._3;
        const v_fs$16 = _State_16._2;
        const bindings$15 = _State_16._1;
        const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_context$13, "setOffline", [true]);
        let _tmp$74;
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _tmp$74 = _ok._0;
        } else {
          return _bind$69;
        }
        const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$74, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$71 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__15(_cont_param$3, bindings$15, v_fs$16, v_path$16, v_assert$15, v_origin$15, v_route$15, v_api$15, v_out$16, v_cookies$15, v_browser$15, v_results$16, v_key$14, v_width$12, v_prompt$12, v_context$13, v_page$10, v_errors$12, v_job$12, v_elapsed_ms$14, v_thumb_bytes$12, _$15, _bind$68, _bind$67, _cont$16, _err_cont$16));
            let _bind$72;
            if (_bind$71.$tag === 1) {
              const _ok = _bind$71;
              _bind$72 = _ok._0;
            } else {
              const _err$2 = _bind$71;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$72 === undefined) {
              return;
            } else {
              const _Some = _bind$72;
              const _payload = _Some;
              _cont$16(_payload);
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$75;
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _tmp$75 = _ok._0;
        } else {
          return _bind$70;
        }
        const _tmp$76 = _tmp$75;
        if (_tmp$76.$tag === 1) {
          const _Some = _tmp$76;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__15(_payload, bindings$15, v_fs$16, v_path$16, v_assert$15, v_origin$15, v_route$15, v_api$15, v_out$16, v_cookies$15, v_browser$15, v_results$16, v_key$14, v_width$12, v_prompt$12, v_context$13, v_page$10, v_errors$12, v_job$12, v_elapsed_ms$14, v_thumb_bytes$12, _$15, _bind$68, _bind$67, _cont$16, _err_cont$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _err_cont$17 = _State_17._25;
        const _cont$17 = _State_17._24;
        const _bind$71 = _State_17._23;
        const _bind$72 = _State_17._22;
        const _$16 = _State_17._21;
        const v_thumb_bytes$13 = _State_17._20;
        const v_elapsed_ms$15 = _State_17._19;
        const v_job$13 = _State_17._18;
        const v_errors$13 = _State_17._17;
        const v_page$11 = _State_17._16;
        const v_context$14 = _State_17._15;
        const v_prompt$13 = _State_17._14;
        const v_width$13 = _State_17._13;
        const v_key$15 = _State_17._12;
        const v_results$17 = _State_17._11;
        const v_browser$16 = _State_17._10;
        const v_cookies$16 = _State_17._9;
        const v_out$17 = _State_17._8;
        const v_api$16 = _State_17._7;
        const v_route$16 = _State_17._6;
        const v_origin$16 = _State_17._5;
        const v_assert$16 = _State_17._4;
        const v_path$17 = _State_17._3;
        const v_fs$17 = _State_17._2;
        const bindings$16 = _State_17._1;
        const _tmp$77 = v_path$17.val;
        const _tmp$78 = v_out$17.val;
        const _p$24 = "-result-phone.png";
        const _bind$73 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$77, "join", [_tmp$78, _M0FP36vectie14moontown_2dweb6bridge3add(v_key$15, _p$24)]);
        let _tmp$79;
        if (_bind$73.$tag === 1) {
          const _ok = _bind$73;
          _tmp$79 = _ok._0;
        } else {
          return _bind$73;
        }
        const _bind$74 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$11, "screenshot", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _tmp$79 }], 1))]);
        let _tmp$80;
        if (_bind$74.$tag === 1) {
          const _ok = _bind$74;
          _tmp$80 = _ok._0;
        } else {
          return _bind$74;
        }
        const _bind$75 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$80, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$76 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__16(_cont_param$3, bindings$16, v_fs$17, v_path$17, v_assert$16, v_origin$16, v_route$16, v_api$16, v_out$17, v_cookies$16, v_browser$16, v_results$17, v_key$15, v_width$13, v_prompt$13, v_context$14, v_page$11, v_errors$13, v_job$13, v_elapsed_ms$15, v_thumb_bytes$13, _$16, _bind$72, _bind$71, _cont$17, _err_cont$17));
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
              _cont$17(_payload);
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$81;
        if (_bind$75.$tag === 1) {
          const _ok = _bind$75;
          _tmp$81 = _ok._0;
        } else {
          return _bind$75;
        }
        const _tmp$82 = _tmp$81;
        if (_tmp$82.$tag === 1) {
          const _Some = _tmp$82;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__16(_payload, bindings$16, v_fs$17, v_path$17, v_assert$16, v_origin$16, v_route$16, v_api$16, v_out$17, v_cookies$16, v_browser$16, v_results$17, v_key$15, v_width$13, v_prompt$13, v_context$14, v_page$11, v_errors$13, v_job$13, v_elapsed_ms$15, v_thumb_bytes$13, _$16, _bind$72, _bind$71, _cont$17, _err_cont$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$18 = _State_18._24;
        const _cont$18 = _State_18._23;
        const _bind$76 = _State_18._22;
        const _bind$77 = _State_18._21;
        const _$17 = _State_18._20;
        const v_elapsed_ms$16 = _State_18._19;
        const v_job$14 = _State_18._18;
        const v_errors$14 = _State_18._17;
        const v_page$12 = _State_18._16;
        const v_context$15 = _State_18._15;
        const v_prompt$14 = _State_18._14;
        const v_width$14 = _State_18._13;
        const v_key$16 = _State_18._12;
        const v_results$18 = _State_18._11;
        const v_browser$17 = _State_18._10;
        const v_cookies$17 = _State_18._9;
        const v_out$18 = _State_18._8;
        const v_api$17 = _State_18._7;
        const v_route$17 = _State_18._6;
        const v_origin$17 = _State_18._5;
        const v_assert$17 = _State_18._4;
        const v_path$18 = _State_18._3;
        const v_fs$18 = _State_18._2;
        const bindings$17 = _State_18._1;
        const _cont_param$3 = _State_18._0;
        const v_thumb_bytes$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$3, "length");
        const _tmp$83 = v_assert$17.val;
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(100) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_thumb_bytes$14, _p$25, "<");
        const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$83, "ok", [_p$26]);
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _ok._0;
        } else {
          return _bind$78;
        }
        const _p$27 = "#result";
        const _bind$79 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$12, "locator", [_p$27]);
        let _tmp$84;
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _tmp$84 = _ok._0;
        } else {
          return _bind$79;
        }
        const _bind$80 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$84, "scrollIntoViewIfNeeded", []);
        let _tmp$85;
        if (_bind$80.$tag === 1) {
          const _ok = _bind$80;
          _tmp$85 = _ok._0;
        } else {
          return _bind$80;
        }
        const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$85, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$82 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__17(_cont_param$4, bindings$17, v_fs$18, v_path$18, v_assert$17, v_origin$17, v_route$17, v_api$17, v_out$18, v_cookies$17, v_browser$17, v_results$18, v_key$16, v_width$14, v_prompt$14, v_context$15, v_page$12, v_errors$14, v_job$14, v_elapsed_ms$16, v_thumb_bytes$14, _$17, _bind$77, _bind$76, _cont$18, _err_cont$18));
            let _bind$83;
            if (_bind$82.$tag === 1) {
              const _ok = _bind$82;
              _bind$83 = _ok._0;
            } else {
              const _err$2 = _bind$82;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$83 === undefined) {
              return;
            } else {
              const _Some = _bind$83;
              const _payload = _Some;
              _cont$18(_payload);
              return;
            }
          }
          _err_cont$18(_err);
        }, _err_cont$18);
        let _tmp$86;
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          _tmp$86 = _ok._0;
        } else {
          return _bind$81;
        }
        const _tmp$87 = _tmp$86;
        if (_tmp$87.$tag === 1) {
          const _Some = _tmp$87;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__17(_payload, bindings$17, v_fs$18, v_path$18, v_assert$17, v_origin$17, v_route$17, v_api$17, v_out$18, v_cookies$17, v_browser$17, v_results$18, v_key$16, v_width$14, v_prompt$14, v_context$15, v_page$12, v_errors$14, v_job$14, v_elapsed_ms$16, v_thumb_bytes$14, _$17, _bind$77, _bind$76, _cont$18, _err_cont$18);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$19 = _State_19._25;
        const _cont$19 = _State_19._24;
        const _bind$82 = _State_19._23;
        const _bind$83 = _State_19._22;
        const _$18 = _State_19._21;
        const v_preview = _State_19._20;
        const v_elapsed_ms$17 = _State_19._19;
        const v_job$15 = _State_19._18;
        const v_errors$15 = _State_19._17;
        const v_page$13 = _State_19._16;
        const v_context$16 = _State_19._15;
        const v_prompt$15 = _State_19._14;
        const v_width$15 = _State_19._13;
        const v_key$17 = _State_19._12;
        const v_results$19 = _State_19._11;
        const v_browser$18 = _State_19._10;
        const v_cookies$18 = _State_19._9;
        const v_out$19 = _State_19._8;
        const v_api$18 = _State_19._7;
        const v_route$18 = _State_19._6;
        const v_origin$18 = _State_19._5;
        const v_assert$18 = _State_19._4;
        const v_path$19 = _State_19._3;
        const v_fs$19 = _State_19._2;
        const bindings$18 = _State_19._1;
        const _cont_param$4 = _State_19._0;
        const _tmp$88 = v_assert$18.val;
        const _bind$84 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_preview, "status", []);
        let _tmp$89;
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          _tmp$89 = _ok._0;
        } else {
          return _bind$84;
        }
        const _bind$85 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$88, "equal", [_tmp$89, 200]);
        if (_bind$85.$tag === 1) {
          const _ok = _bind$85;
          _ok._0;
        } else {
          return _bind$85;
        }
        const _tmp$90 = v_assert$18.val;
        const _bind$86 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$4, "status", []);
        let _tmp$91;
        if (_bind$86.$tag === 1) {
          const _ok = _bind$86;
          _tmp$91 = _ok._0;
        } else {
          return _bind$86;
        }
        const _bind$87 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$90, "equal", [_tmp$91, 200]);
        if (_bind$87.$tag === 1) {
          const _ok = _bind$87;
          _ok._0;
        } else {
          return _bind$87;
        }
        const _bind$88 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$4, "body", []);
        let _tmp$92;
        if (_bind$88.$tag === 1) {
          const _ok = _bind$88;
          _tmp$92 = _ok._0;
        } else {
          return _bind$88;
        }
        const _bind$89 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$92, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$90 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__18(_cont_param$5, bindings$18, v_fs$19, v_path$19, v_assert$18, v_origin$18, v_route$18, v_api$18, v_out$19, v_cookies$18, v_browser$18, v_results$19, v_key$17, v_width$15, v_prompt$15, v_context$16, v_page$13, v_errors$15, v_job$15, v_elapsed_ms$17, _$18, _bind$83, _bind$82, _cont$19, _err_cont$19));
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
              _cont$19(_payload);
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$93;
        if (_bind$89.$tag === 1) {
          const _ok = _bind$89;
          _tmp$93 = _ok._0;
        } else {
          return _bind$89;
        }
        const _tmp$94 = _tmp$93;
        if (_tmp$94.$tag === 1) {
          const _Some = _tmp$94;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__18(_payload, bindings$18, v_fs$19, v_path$19, v_assert$18, v_origin$18, v_route$18, v_api$18, v_out$19, v_cookies$18, v_browser$18, v_results$19, v_key$17, v_width$15, v_prompt$15, v_context$16, v_page$13, v_errors$15, v_job$15, v_elapsed_ms$17, _$18, _bind$83, _bind$82, _cont$19, _err_cont$19);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 20: {
        const _State_20 = _state$2;
        const _err_cont$20 = _State_20._24;
        const _cont$20 = _State_20._23;
        const _bind$90 = _State_20._22;
        const _bind$91 = _State_20._21;
        const _$19 = _State_20._20;
        const v_elapsed_ms$18 = _State_20._19;
        const v_job$16 = _State_20._18;
        const v_errors$16 = _State_20._17;
        const v_page$14 = _State_20._16;
        const v_context$17 = _State_20._15;
        const v_prompt$16 = _State_20._14;
        const v_width$16 = _State_20._13;
        const v_key$18 = _State_20._12;
        const v_results$20 = _State_20._11;
        const v_browser$19 = _State_20._10;
        const v_cookies$19 = _State_20._9;
        const v_out$20 = _State_20._8;
        const v_api$19 = _State_20._7;
        const v_route$19 = _State_20._6;
        const v_origin$19 = _State_20._5;
        const v_assert$19 = _State_20._4;
        const v_path$20 = _State_20._3;
        const v_fs$20 = _State_20._2;
        const bindings$19 = _State_20._1;
        const _cont_param$5 = _State_20._0;
        const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context$17, "request");
        const _tmp$96 = v_api$19.val;
        const _p$28 = "images/";
        const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$96, _p$28), _M0FP36vectie14moontown_2dweb6bridge3get(v_job$16, "id"));
        const _p$29 = "/thumb";
        const _bind$92 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$95, "get", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$97, _p$29)]);
        let _tmp$98;
        if (_bind$92.$tag === 1) {
          const _ok = _bind$92;
          _tmp$98 = _ok._0;
        } else {
          return _bind$92;
        }
        const _bind$93 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$98, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$94 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__19(_cont_param$6, bindings$19, v_fs$20, v_path$20, v_assert$19, v_origin$19, v_route$19, v_api$19, v_out$20, v_cookies$19, v_browser$19, v_results$20, v_key$18, v_width$16, v_prompt$16, v_context$17, v_page$14, v_errors$16, v_job$16, v_elapsed_ms$18, _cont_param$5, _$19, _bind$91, _bind$90, _cont$20, _err_cont$20));
            let _bind$95;
            if (_bind$94.$tag === 1) {
              const _ok = _bind$94;
              _bind$95 = _ok._0;
            } else {
              const _err$2 = _bind$94;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$95 === undefined) {
              return;
            } else {
              const _Some = _bind$95;
              const _payload = _Some;
              _cont$20(_payload);
              return;
            }
          }
          _err_cont$20(_err);
        }, _err_cont$20);
        let _tmp$99;
        if (_bind$93.$tag === 1) {
          const _ok = _bind$93;
          _tmp$99 = _ok._0;
        } else {
          return _bind$93;
        }
        const _tmp$100 = _tmp$99;
        if (_tmp$100.$tag === 1) {
          const _Some = _tmp$100;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__19(_payload, bindings$19, v_fs$20, v_path$20, v_assert$19, v_origin$19, v_route$19, v_api$19, v_out$20, v_cookies$19, v_browser$19, v_results$20, v_key$18, v_width$16, v_prompt$16, v_context$17, v_page$14, v_errors$16, v_job$16, v_elapsed_ms$18, _cont_param$5, _$19, _bind$91, _bind$90, _cont$20, _err_cont$20);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 21: {
        const _State_21 = _state$2;
        const _err_cont$21 = _State_21._24;
        const _cont$21 = _State_21._23;
        const _bind$94 = _State_21._22;
        const _bind$95 = _State_21._21;
        const _$20 = _State_21._20;
        const v_elapsed_ms$19 = _State_21._19;
        const v_job$17 = _State_21._18;
        const v_errors$17 = _State_21._17;
        const v_page$15 = _State_21._16;
        const v_context$18 = _State_21._15;
        const v_prompt$17 = _State_21._14;
        const v_width$17 = _State_21._13;
        const v_key$19 = _State_21._12;
        const v_results$21 = _State_21._11;
        const v_browser$20 = _State_21._10;
        const v_cookies$20 = _State_21._9;
        const v_out$21 = _State_21._8;
        const v_api$20 = _State_21._7;
        const v_route$20 = _State_21._6;
        const v_origin$20 = _State_21._5;
        const v_assert$20 = _State_21._4;
        const v_path$21 = _State_21._3;
        const v_fs$21 = _State_21._2;
        const bindings$20 = _State_21._1;
        const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context$18, "request");
        const _tmp$102 = v_api$20.val;
        const _p$30 = "images/";
        const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$102, _p$30), _M0FP36vectie14moontown_2dweb6bridge3get(v_job$17, "id"));
        const _p$31 = "/preview";
        const _bind$96 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$101, "get", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$103, _p$31)]);
        let _tmp$104;
        if (_bind$96.$tag === 1) {
          const _ok = _bind$96;
          _tmp$104 = _ok._0;
        } else {
          return _bind$96;
        }
        const _bind$97 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$104, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$98 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__20(_cont_param$6, bindings$20, v_fs$21, v_path$21, v_assert$20, v_origin$20, v_route$20, v_api$20, v_out$21, v_cookies$20, v_browser$20, v_results$21, v_key$19, v_width$17, v_prompt$17, v_context$18, v_page$15, v_errors$17, v_job$17, v_elapsed_ms$19, _$20, _bind$95, _bind$94, _cont$21, _err_cont$21));
            let _bind$99;
            if (_bind$98.$tag === 1) {
              const _ok = _bind$98;
              _bind$99 = _ok._0;
            } else {
              const _err$2 = _bind$98;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$99 === undefined) {
              return;
            } else {
              const _Some = _bind$99;
              const _payload = _Some;
              _cont$21(_payload);
              return;
            }
          }
          _err_cont$21(_err);
        }, _err_cont$21);
        let _tmp$105;
        if (_bind$97.$tag === 1) {
          const _ok = _bind$97;
          _tmp$105 = _ok._0;
        } else {
          return _bind$97;
        }
        const _tmp$106 = _tmp$105;
        if (_tmp$106.$tag === 1) {
          const _Some = _tmp$106;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__20(_payload, bindings$20, v_fs$21, v_path$21, v_assert$20, v_origin$20, v_route$20, v_api$20, v_out$21, v_cookies$20, v_browser$20, v_results$21, v_key$19, v_width$17, v_prompt$17, v_context$18, v_page$15, v_errors$17, v_job$17, v_elapsed_ms$19, _$20, _bind$95, _bind$94, _cont$21, _err_cont$21);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 22: {
        const _State_22 = _state$2;
        const _arg$5 = _State_22._26;
        const _arg$6 = _State_22._25;
        const _err_cont$22 = _State_22._24;
        const _cont$22 = _State_22._23;
        const _bind$98 = _State_22._22;
        const _bind$99 = _State_22._21;
        const _$21 = _State_22._20;
        const v_elapsed_ms$20 = _State_22._19;
        const v_job$18 = _State_22._18;
        const v_errors$18 = _State_22._17;
        const v_page$16 = _State_22._16;
        const v_context$19 = _State_22._15;
        const v_prompt$18 = _State_22._14;
        const v_width$18 = _State_22._13;
        const v_key$20 = _State_22._12;
        const v_results$22 = _State_22._11;
        const v_browser$21 = _State_22._10;
        const v_cookies$21 = _State_22._9;
        const v_out$22 = _State_22._8;
        const v_api$21 = _State_22._7;
        const v_route$21 = _State_22._6;
        const v_origin$21 = _State_22._5;
        const v_assert$21 = _State_22._4;
        const v_path$22 = _State_22._3;
        const v_fs$22 = _State_22._2;
        const bindings$21 = _State_22._1;
        const _cont_param$6 = _State_22._0;
        const _bind$100 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$6, "writeFile", [_arg$5, _cont_param$6]);
        let _tmp$107;
        if (_bind$100.$tag === 1) {
          const _ok = _bind$100;
          _tmp$107 = _ok._0;
        } else {
          return _bind$100;
        }
        const _bind$101 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$107, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$102 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__21(_cont_param$7, bindings$21, v_fs$22, v_path$22, v_assert$21, v_origin$21, v_route$21, v_api$21, v_out$22, v_cookies$21, v_browser$21, v_results$22, v_key$20, v_width$18, v_prompt$18, v_context$19, v_page$16, v_errors$18, v_job$18, v_elapsed_ms$20, _$21, _bind$99, _bind$98, _cont$22, _err_cont$22));
            let _bind$103;
            if (_bind$102.$tag === 1) {
              const _ok = _bind$102;
              _bind$103 = _ok._0;
            } else {
              const _err$2 = _bind$102;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$103 === undefined) {
              return;
            } else {
              const _Some = _bind$103;
              const _payload = _Some;
              _cont$22(_payload);
              return;
            }
          }
          _err_cont$22(_err);
        }, _err_cont$22);
        let _tmp$108;
        if (_bind$101.$tag === 1) {
          const _ok = _bind$101;
          _tmp$108 = _ok._0;
        } else {
          return _bind$101;
        }
        const _tmp$109 = _tmp$108;
        if (_tmp$109.$tag === 1) {
          const _Some = _tmp$109;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__21(_payload, bindings$21, v_fs$22, v_path$22, v_assert$21, v_origin$21, v_route$21, v_api$21, v_out$22, v_cookies$21, v_browser$21, v_results$22, v_key$20, v_width$18, v_prompt$18, v_context$19, v_page$16, v_errors$18, v_job$18, v_elapsed_ms$20, _$21, _bind$99, _bind$98, _cont$22, _err_cont$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 23: {
        const _State_23 = _state$2;
        const _err_cont$23 = _State_23._24;
        const _cont$23 = _State_23._23;
        const _bind$102 = _State_23._22;
        const _bind$103 = _State_23._21;
        const _$22 = _State_23._20;
        const v_elapsed_ms$21 = _State_23._19;
        const v_job$19 = _State_23._18;
        const v_errors$19 = _State_23._17;
        const v_page$17 = _State_23._16;
        const v_context$20 = _State_23._15;
        const v_prompt$19 = _State_23._14;
        const v_width$19 = _State_23._13;
        const v_key$21 = _State_23._12;
        const v_results$23 = _State_23._11;
        const v_browser$22 = _State_23._10;
        const v_cookies$22 = _State_23._9;
        const v_out$23 = _State_23._8;
        const v_api$22 = _State_23._7;
        const v_route$22 = _State_23._6;
        const v_origin$22 = _State_23._5;
        const v_assert$22 = _State_23._4;
        const v_path$23 = _State_23._3;
        const v_fs$23 = _State_23._2;
        const bindings$22 = _State_23._1;
        const _cont_param$7 = _State_23._0;
        const _tmp$110 = v_assert$22.val;
        const _bind$104 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$7, "status", []);
        let _tmp$111;
        if (_bind$104.$tag === 1) {
          const _ok = _bind$104;
          _tmp$111 = _ok._0;
        } else {
          return _bind$104;
        }
        const _bind$105 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$110, "equal", [_tmp$111, 200]);
        if (_bind$105.$tag === 1) {
          const _ok = _bind$105;
          _ok._0;
        } else {
          return _bind$105;
        }
        const _arg$7 = v_fs$23.val;
        const _tmp$112 = v_path$23.val;
        const _tmp$113 = v_out$23.val;
        const _p$32 = "-generated.png";
        const _bind$106 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$112, "join", [_tmp$113, _M0FP36vectie14moontown_2dweb6bridge3add(v_key$21, _p$32)]);
        let _arg$8;
        if (_bind$106.$tag === 1) {
          const _ok = _bind$106;
          _arg$8 = _ok._0;
        } else {
          return _bind$106;
        }
        const _bind$107 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$7, "body", []);
        let _tmp$114;
        if (_bind$107.$tag === 1) {
          const _ok = _bind$107;
          _tmp$114 = _ok._0;
        } else {
          return _bind$107;
        }
        const _bind$108 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$114, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$109 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__22(_cont_param$8, bindings$22, v_fs$23, v_path$23, v_assert$22, v_origin$22, v_route$22, v_api$22, v_out$23, v_cookies$22, v_browser$22, v_results$23, v_key$21, v_width$19, v_prompt$19, v_context$20, v_page$17, v_errors$19, v_job$19, v_elapsed_ms$21, _$22, _bind$103, _bind$102, _cont$23, _err_cont$23, _arg$7, _arg$8));
            let _bind$110;
            if (_bind$109.$tag === 1) {
              const _ok = _bind$109;
              _bind$110 = _ok._0;
            } else {
              const _err$2 = _bind$109;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$110 === undefined) {
              return;
            } else {
              const _Some = _bind$110;
              const _payload = _Some;
              _cont$23(_payload);
              return;
            }
          }
          _err_cont$23(_err);
        }, _err_cont$23);
        let _tmp$115;
        if (_bind$108.$tag === 1) {
          const _ok = _bind$108;
          _tmp$115 = _ok._0;
        } else {
          return _bind$108;
        }
        const _tmp$116 = _tmp$115;
        if (_tmp$116.$tag === 1) {
          const _Some = _tmp$116;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__22(_payload, bindings$22, v_fs$23, v_path$23, v_assert$22, v_origin$22, v_route$22, v_api$22, v_out$23, v_cookies$22, v_browser$22, v_results$23, v_key$21, v_width$19, v_prompt$19, v_context$20, v_page$17, v_errors$19, v_job$19, v_elapsed_ms$21, _$22, _bind$103, _bind$102, _cont$23, _err_cont$23, _arg$7, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _err_cont$24 = _State_24._24;
        const _cont$24 = _State_24._23;
        const _bind$109 = _State_24._22;
        const _bind$110 = _State_24._21;
        const _$23 = _State_24._20;
        const v_elapsed_ms$22 = _State_24._19;
        const v_job$20 = _State_24._18;
        const v_errors$20 = _State_24._17;
        const v_page$18 = _State_24._16;
        const v_context$21 = _State_24._15;
        const v_prompt$20 = _State_24._14;
        const v_width$20 = _State_24._13;
        const v_key$22 = _State_24._12;
        const v_results$24 = _State_24._11;
        const v_browser$23 = _State_24._10;
        const v_cookies$23 = _State_24._9;
        const v_out$24 = _State_24._8;
        const v_api$23 = _State_24._7;
        const v_route$23 = _State_24._6;
        const v_origin$23 = _State_24._5;
        const v_assert$23 = _State_24._4;
        const v_path$24 = _State_24._3;
        const v_fs$24 = _State_24._2;
        const bindings$23 = _State_24._1;
        const _tmp$117 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context$21, "request");
        const _tmp$118 = v_api$23.val;
        const _p$33 = "images/";
        const _bind$111 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$117, "get", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$118, _p$33), _M0FP36vectie14moontown_2dweb6bridge3get(v_job$20, "id"))]);
        let _tmp$119;
        if (_bind$111.$tag === 1) {
          const _ok = _bind$111;
          _tmp$119 = _ok._0;
        } else {
          return _bind$111;
        }
        const _bind$112 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$119, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$113 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__23(_cont_param$8, bindings$23, v_fs$24, v_path$24, v_assert$23, v_origin$23, v_route$23, v_api$23, v_out$24, v_cookies$23, v_browser$23, v_results$24, v_key$22, v_width$20, v_prompt$20, v_context$21, v_page$18, v_errors$20, v_job$20, v_elapsed_ms$22, _$23, _bind$110, _bind$109, _cont$24, _err_cont$24));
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
              _cont$24(_payload);
              return;
            }
          }
          _err_cont$24(_err);
        }, _err_cont$24);
        let _tmp$120;
        if (_bind$112.$tag === 1) {
          const _ok = _bind$112;
          _tmp$120 = _ok._0;
        } else {
          return _bind$112;
        }
        const _tmp$121 = _tmp$120;
        if (_tmp$121.$tag === 1) {
          const _Some = _tmp$121;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__23(_payload, bindings$23, v_fs$24, v_path$24, v_assert$23, v_origin$23, v_route$23, v_api$23, v_out$24, v_cookies$23, v_browser$23, v_results$24, v_key$22, v_width$20, v_prompt$20, v_context$21, v_page$18, v_errors$20, v_job$20, v_elapsed_ms$22, _$23, _bind$110, _bind$109, _cont$24, _err_cont$24);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 25: {
        const _State_25 = _state$2;
        const _err_cont$25 = _State_25._25;
        const _cont$25 = _State_25._24;
        const _bind$113 = _State_25._23;
        const _bind$114 = _State_25._22;
        const _$24 = _State_25._21;
        const v_completed = _State_25._20;
        const v_job$21 = _State_25._19;
        const v_started = _State_25._18;
        const v_errors$21 = _State_25._17;
        const v_page$19 = _State_25._16;
        const v_context$22 = _State_25._15;
        const v_prompt$21 = _State_25._14;
        const v_width$21 = _State_25._13;
        const v_key$23 = _State_25._12;
        const v_results$25 = _State_25._11;
        const v_browser$24 = _State_25._10;
        const v_cookies$24 = _State_25._9;
        const v_out$25 = _State_25._8;
        const v_api$24 = _State_25._7;
        const v_route$24 = _State_25._6;
        const v_origin$24 = _State_25._5;
        const v_assert$24 = _State_25._4;
        const v_path$25 = _State_25._3;
        const v_fs$25 = _State_25._2;
        const bindings$24 = _State_25._1;
        const _tmp$122 = v_assert$24.val;
        const _tmp$123 = _M0FP36vectie14moontown_2dweb6bridge3get(v_completed.val, "state");
        const _p$34 = "completed";
        const _bind$115 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$122, "equal", [_tmp$123, _p$34]);
        if (_bind$115.$tag === 1) {
          const _ok = _bind$115;
          _ok._0;
        } else {
          return _bind$115;
        }
        const _bind$116 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []);
        let _tmp$124;
        if (_bind$116.$tag === 1) {
          const _ok = _bind$116;
          _tmp$124 = _ok._0;
        } else {
          return _bind$116;
        }
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$124) - _M0FP36vectie14moontown_2dweb6bridge6number(v_started);
        const v_elapsed_ms$23 = _p$35;
        const _bind$117 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$19, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$24, "probes"), "probe2"), _M0FP36vectie14moontown_2dweb6bridge3get(v_job$21, "id"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "timeout", _1: 30000 }], 1))]);
        let _tmp$125;
        if (_bind$117.$tag === 1) {
          const _ok = _bind$117;
          _tmp$125 = _ok._0;
        } else {
          return _bind$117;
        }
        const _bind$118 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$125, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$119 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__24(_cont_param$8, bindings$24, v_fs$25, v_path$25, v_assert$24, v_origin$24, v_route$24, v_api$24, v_out$25, v_cookies$24, v_browser$24, v_results$25, v_key$23, v_width$21, v_prompt$21, v_context$22, v_page$19, v_errors$21, v_job$21, v_elapsed_ms$23, _$24, _bind$114, _bind$113, _cont$25, _err_cont$25));
            let _bind$120;
            if (_bind$119.$tag === 1) {
              const _ok = _bind$119;
              _bind$120 = _ok._0;
            } else {
              const _err$2 = _bind$119;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$120 === undefined) {
              return;
            } else {
              const _Some = _bind$120;
              const _payload = _Some;
              _cont$25(_payload);
              return;
            }
          }
          _err_cont$25(_err);
        }, _err_cont$25);
        let _tmp$126;
        if (_bind$118.$tag === 1) {
          const _ok = _bind$118;
          _tmp$126 = _ok._0;
        } else {
          return _bind$118;
        }
        const _tmp$127 = _tmp$126;
        if (_tmp$127.$tag === 1) {
          const _Some = _tmp$127;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__24(_payload, bindings$24, v_fs$25, v_path$25, v_assert$24, v_origin$24, v_route$24, v_api$24, v_out$25, v_cookies$24, v_browser$24, v_results$25, v_key$23, v_width$21, v_prompt$21, v_context$22, v_page$19, v_errors$21, v_job$21, v_elapsed_ms$23, _$24, _bind$114, _bind$113, _cont$25, _err_cont$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 26: {
        const _$42$while_26 = _state$2;
        const _err_cont$26 = _$42$while_26._25;
        const _cont$26 = _$42$while_26._24;
        const _bind$119 = _$42$while_26._23;
        const _bind$120 = _$42$while_26._22;
        const _$25 = _$42$while_26._21;
        const v_completed$2 = _$42$while_26._20;
        const v_mine = _$42$while_26._19;
        const v_job$22 = _$42$while_26._18;
        const v_started$2 = _$42$while_26._17;
        const v_errors$22 = _$42$while_26._16;
        const v_page$20 = _$42$while_26._15;
        const v_context$23 = _$42$while_26._14;
        const v_prompt$22 = _$42$while_26._13;
        const v_width$22 = _$42$while_26._12;
        const v_key$24 = _$42$while_26._11;
        const v_results$26 = _$42$while_26._10;
        const v_browser$25 = _$42$while_26._9;
        const v_cookies$25 = _$42$while_26._8;
        const v_out$26 = _$42$while_26._7;
        const v_api$25 = _$42$while_26._6;
        const v_route$25 = _$42$while_26._5;
        const v_origin$25 = _$42$while_26._4;
        const v_assert$25 = _$42$while_26._3;
        const v_path$26 = _$42$while_26._2;
        const v_fs$26 = _$42$while_26._1;
        const bindings$25 = _$42$while_26._0;
        const _bind$121 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []);
        let _tmp$128;
        if (_bind$121.$tag === 1) {
          const _ok = _bind$121;
          _tmp$128 = _ok._0;
        } else {
          return _bind$121;
        }
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$128) - _M0FP36vectie14moontown_2dweb6bridge6number(v_started$2);
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$36, 240000, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
          const _tmp$129 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context$23, "request");
          const _tmp$130 = v_api$25.val;
          let _tmp$131;
          const _p$38 = "guest";
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key$24, _p$38);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
            const _p$40 = "guest";
            _tmp$131 = _p$40;
          } else {
            const _p$40 = "mine";
            _tmp$131 = _p$40;
          }
          const _bind$122 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$129, "get", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$130, _tmp$131)]);
          let _tmp$132;
          if (_bind$122.$tag === 1) {
            const _ok = _bind$122;
            _tmp$132 = _ok._0;
          } else {
            return _bind$122;
          }
          const _bind$123 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$132, (_cont_param$8) => {
            let _err;
            _L$2: {
              const _bind$124 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__29(_cont_param$8, bindings$25, v_fs$26, v_path$26, v_assert$25, v_origin$25, v_route$25, v_api$25, v_out$26, v_cookies$25, v_browser$25, v_results$26, v_key$24, v_width$22, v_prompt$22, v_context$23, v_page$20, v_errors$22, v_started$2, v_job$22, v_mine, v_completed$2, _$25, _bind$120, _bind$119, _cont$26, _err_cont$26));
              let _bind$125;
              if (_bind$124.$tag === 1) {
                const _ok = _bind$124;
                _bind$125 = _ok._0;
              } else {
                const _err$2 = _bind$124;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$125 === undefined) {
                return;
              } else {
                const _Some = _bind$125;
                const _payload = _Some;
                _cont$26(_payload);
                return;
              }
            }
            _err_cont$26(_err);
          }, _err_cont$26);
          let _tmp$133;
          if (_bind$123.$tag === 1) {
            const _ok = _bind$123;
            _tmp$133 = _ok._0;
          } else {
            return _bind$123;
          }
          const _tmp$134 = _tmp$133;
          if (_tmp$134.$tag === 1) {
            const _Some = _tmp$134;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__29(_payload, bindings$25, v_fs$26, v_path$26, v_assert$25, v_origin$25, v_route$25, v_api$25, v_out$26, v_cookies$25, v_browser$25, v_results$26, v_key$24, v_width$22, v_prompt$22, v_context$23, v_page$20, v_errors$22, v_started$2, v_job$22, v_mine, v_completed$2, _$25, _bind$120, _bind$119, _cont$26, _err_cont$26);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__25(undefined, bindings$25, v_fs$26, v_path$26, v_assert$25, v_origin$25, v_route$25, v_api$25, v_out$26, v_cookies$25, v_browser$25, v_results$26, v_key$24, v_width$22, v_prompt$22, v_context$23, v_page$20, v_errors$22, v_started$2, v_job$22, v_completed$2, _$25, _bind$120, _bind$119, _cont$26, _err_cont$26);
          continue _L;
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$27 = _State_27._26;
        const _cont$27 = _State_27._25;
        const _bind$122 = _State_27._24;
        const _bind$123 = _State_27._23;
        const _$26 = _State_27._22;
        const v_completed$3 = _State_27._21;
        const v_mine$2 = _State_27._20;
        const v_job$23 = _State_27._19;
        const v_started$3 = _State_27._18;
        const v_errors$23 = _State_27._17;
        const v_page$21 = _State_27._16;
        const v_context$24 = _State_27._15;
        const v_prompt$23 = _State_27._14;
        const v_width$23 = _State_27._13;
        const v_key$25 = _State_27._12;
        const v_results$27 = _State_27._11;
        const v_browser$26 = _State_27._10;
        const v_cookies$26 = _State_27._9;
        const v_out$27 = _State_27._8;
        const v_api$26 = _State_27._7;
        const v_route$26 = _State_27._6;
        const v_origin$26 = _State_27._5;
        const v_assert$26 = _State_27._4;
        const v_path$27 = _State_27._3;
        const v_fs$27 = _State_27._2;
        const bindings$26 = _State_27._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS10112_2awhile__26(bindings$26, v_fs$27, v_path$27, v_assert$26, v_origin$26, v_route$26, v_api$26, v_out$27, v_cookies$26, v_browser$26, v_results$27, v_key$25, v_width$23, v_prompt$23, v_context$24, v_page$21, v_errors$23, v_started$3, v_job$23, v_mine$2, v_completed$3, _$26, _bind$123, _bind$122, _cont$27, _err_cont$27);
        continue _L;
      }
      case 28: {
        const _State_28 = _state$2;
        const _err_cont$28 = _State_28._26;
        const _cont$28 = _State_28._25;
        const _bind$124 = _State_28._24;
        const _bind$125 = _State_28._23;
        const _$27 = _State_28._22;
        const v_completed$4 = _State_28._21;
        const v_mine$3 = _State_28._20;
        const v_job$24 = _State_28._19;
        const v_started$4 = _State_28._18;
        const v_errors$24 = _State_28._17;
        const v_page$22 = _State_28._16;
        const v_context$25 = _State_28._15;
        const v_prompt$24 = _State_28._14;
        const v_width$24 = _State_28._13;
        const v_key$26 = _State_28._12;
        const v_results$28 = _State_28._11;
        const v_browser$27 = _State_28._10;
        const v_cookies$27 = _State_28._9;
        const v_out$28 = _State_28._8;
        const v_api$27 = _State_28._7;
        const v_route$27 = _State_28._6;
        const v_origin$27 = _State_28._5;
        const v_assert$27 = _State_28._4;
        const v_path$28 = _State_28._3;
        const v_fs$28 = _State_28._2;
        const bindings$27 = _State_28._1;
        const _cont_param$8 = _State_28._0;
        v_mine$3.val = _cont_param$8;
        const _tmp$129 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mine$3.val, "generations");
        const _p$38 = (v_j) => {
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_j, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_job$24, "id"));
          return _p$39;
        };
        const _bind$126 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$129, "find", [_p$38]);
        let _tmp$130;
        if (_bind$126.$tag === 1) {
          const _ok = _bind$126;
          _tmp$130 = _ok._0;
        } else {
          return _bind$126;
        }
        v_completed$4.val = _tmp$130;
        v_completed$4.val;
        const _tmp$131 = _M0FP36vectie14moontown_2dweb6bridge3get(v_completed$4.val, "state");
        const _p$39 = "completed";
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$131, _p$39);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__25(undefined, bindings$27, v_fs$28, v_path$28, v_assert$27, v_origin$27, v_route$27, v_api$27, v_out$28, v_cookies$27, v_browser$27, v_results$28, v_key$26, v_width$24, v_prompt$24, v_context$25, v_page$22, v_errors$24, v_started$4, v_job$24, v_completed$4, _$27, _bind$125, _bind$124, _cont$28, _err_cont$28);
          continue _L;
        }
        const _tmp$132 = _M0FP36vectie14moontown_2dweb6bridge3get(v_completed$4.val, "state");
        const _p$41 = "failed";
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$132, _p$41);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$42, () => {
          const _tmp$133 = _M0FP36vectie14moontown_2dweb6bridge3get(v_completed$4.val, "state");
          const _p$43 = "needs_reconcile";
          const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$133, _p$43);
          return _p$44;
        }))) {
          const _tmp$133 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$43 = " generation ";
          const _bind$127 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$133, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_key$26, _p$43), _M0FP36vectie14moontown_2dweb6bridge3get(v_completed$4.val, "state"))]);
          let _tmp$134;
          if (_bind$127.$tag === 1) {
            const _ok = _bind$127;
            _tmp$134 = _ok._0;
          } else {
            return _bind$127;
          }
          const _bind$128 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$134);
          let _tmp$135;
          if (_bind$128.$tag === 1) {
            const _ok = _bind$128;
            _tmp$135 = _ok._0;
          } else {
            return _bind$128;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$135));
        }
        const _bind$127 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$22, "waitForTimeout", [1500]);
        let _tmp$133;
        if (_bind$127.$tag === 1) {
          const _ok = _bind$127;
          _tmp$133 = _ok._0;
        } else {
          return _bind$127;
        }
        const _bind$128 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$133, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$129 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__27(_cont_param$9, bindings$27, v_fs$28, v_path$28, v_assert$27, v_origin$27, v_route$27, v_api$27, v_out$28, v_cookies$27, v_browser$27, v_results$28, v_key$26, v_width$24, v_prompt$24, v_context$25, v_page$22, v_errors$24, v_started$4, v_job$24, v_mine$3, v_completed$4, _$27, _bind$125, _bind$124, _cont$28, _err_cont$28));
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
              _cont$28(_payload);
              return;
            }
          }
          _err_cont$28(_err);
        }, _err_cont$28);
        let _tmp$134;
        if (_bind$128.$tag === 1) {
          const _ok = _bind$128;
          _tmp$134 = _ok._0;
        } else {
          return _bind$128;
        }
        const _tmp$135 = _tmp$134;
        if (_tmp$135.$tag === 1) {
          const _Some = _tmp$135;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__27(_payload, bindings$27, v_fs$28, v_path$28, v_assert$27, v_origin$27, v_route$27, v_api$27, v_out$28, v_cookies$27, v_browser$27, v_results$28, v_key$26, v_width$24, v_prompt$24, v_context$25, v_page$22, v_errors$24, v_started$4, v_job$24, v_mine$3, v_completed$4, _$27, _bind$125, _bind$124, _cont$28, _err_cont$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 29: {
        const _State_29 = _state$2;
        const _err_cont$29 = _State_29._26;
        const _cont$29 = _State_29._25;
        const _bind$129 = _State_29._24;
        const _bind$130 = _State_29._23;
        const _$28 = _State_29._22;
        const v_completed$5 = _State_29._21;
        const v_mine$4 = _State_29._20;
        const v_job$25 = _State_29._19;
        const v_started$5 = _State_29._18;
        const v_errors$25 = _State_29._17;
        const v_page$23 = _State_29._16;
        const v_context$26 = _State_29._15;
        const v_prompt$25 = _State_29._14;
        const v_width$25 = _State_29._13;
        const v_key$27 = _State_29._12;
        const v_results$29 = _State_29._11;
        const v_browser$28 = _State_29._10;
        const v_cookies$28 = _State_29._9;
        const v_out$29 = _State_29._8;
        const v_api$28 = _State_29._7;
        const v_route$28 = _State_29._6;
        const v_origin$28 = _State_29._5;
        const v_assert$28 = _State_29._4;
        const v_path$29 = _State_29._3;
        const v_fs$29 = _State_29._2;
        const bindings$28 = _State_29._1;
        const _cont_param$9 = _State_29._0;
        const _tmp$136 = v_assert$28.val;
        const _bind$131 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$9, "status", []);
        let _tmp$137;
        if (_bind$131.$tag === 1) {
          const _ok = _bind$131;
          _tmp$137 = _ok._0;
        } else {
          return _bind$131;
        }
        const _bind$132 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$136, "equal", [_tmp$137, 200]);
        if (_bind$132.$tag === 1) {
          const _ok = _bind$132;
          _ok._0;
        } else {
          return _bind$132;
        }
        const _bind$133 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$9, "json", []);
        let _tmp$138;
        if (_bind$133.$tag === 1) {
          const _ok = _bind$133;
          _tmp$138 = _ok._0;
        } else {
          return _bind$133;
        }
        const _bind$134 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$138, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$135 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__28(_cont_param$10, bindings$28, v_fs$29, v_path$29, v_assert$28, v_origin$28, v_route$28, v_api$28, v_out$29, v_cookies$28, v_browser$28, v_results$29, v_key$27, v_width$25, v_prompt$25, v_context$26, v_page$23, v_errors$25, v_started$5, v_job$25, v_mine$4, v_completed$5, _$28, _bind$130, _bind$129, _cont$29, _err_cont$29));
            let _bind$136;
            if (_bind$135.$tag === 1) {
              const _ok = _bind$135;
              _bind$136 = _ok._0;
            } else {
              const _err$2 = _bind$135;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$136 === undefined) {
              return;
            } else {
              const _Some = _bind$136;
              const _payload = _Some;
              _cont$29(_payload);
              return;
            }
          }
          _err_cont$29(_err);
        }, _err_cont$29);
        let _tmp$139;
        if (_bind$134.$tag === 1) {
          const _ok = _bind$134;
          _tmp$139 = _ok._0;
        } else {
          return _bind$134;
        }
        const _tmp$140 = _tmp$139;
        if (_tmp$140.$tag === 1) {
          const _Some = _tmp$140;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__28(_payload, bindings$28, v_fs$29, v_path$29, v_assert$28, v_origin$28, v_route$28, v_api$28, v_out$29, v_cookies$28, v_browser$28, v_results$29, v_key$27, v_width$25, v_prompt$25, v_context$26, v_page$23, v_errors$25, v_started$5, v_job$25, v_mine$4, v_completed$5, _$28, _bind$130, _bind$129, _cont$29, _err_cont$29);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _arg$9 = _State_30._25;
        const _err_cont$30 = _State_30._24;
        const _cont$30 = _State_30._23;
        const _bind$135 = _State_30._22;
        const _bind$136 = _State_30._21;
        const _$29 = _State_30._20;
        const v_job$26 = _State_30._19;
        const v_started$6 = _State_30._18;
        const v_errors$26 = _State_30._17;
        const v_page$24 = _State_30._16;
        const v_context$27 = _State_30._15;
        const v_prompt$26 = _State_30._14;
        const v_width$26 = _State_30._13;
        const v_key$28 = _State_30._12;
        const v_results$30 = _State_30._11;
        const v_browser$29 = _State_30._10;
        const v_cookies$29 = _State_30._9;
        const v_out$30 = _State_30._8;
        const v_api$29 = _State_30._7;
        const v_route$29 = _State_30._6;
        const v_origin$29 = _State_30._5;
        const v_assert$29 = _State_30._4;
        const v_path$30 = _State_30._3;
        const v_fs$30 = _State_30._2;
        const bindings$29 = _State_30._1;
        const _cont_param$10 = _State_30._0;
        const _bind$137 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$9, "equal", [_cont_param$10, _M0FP36vectie14moontown_2dweb6bridge3get(v_job$26, "prompt")]);
        if (_bind$137.$tag === 1) {
          const _ok = _bind$137;
          _ok._0;
        } else {
          return _bind$137;
        }
        const v_mine$5 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_completed$6 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS10112_2awhile__26(bindings$29, v_fs$30, v_path$30, v_assert$29, v_origin$29, v_route$29, v_api$29, v_out$30, v_cookies$29, v_browser$29, v_results$30, v_key$28, v_width$26, v_prompt$26, v_context$27, v_page$24, v_errors$26, v_started$6, v_job$26, v_mine$5, v_completed$6, _$29, _bind$136, _bind$135, _cont$30, _err_cont$30);
        continue _L;
      }
      case 31: {
        const _State_31 = _state$2;
        const _err_cont$31 = _State_31._24;
        const _cont$31 = _State_31._23;
        const _bind$138 = _State_31._22;
        const _bind$139 = _State_31._21;
        const _$30 = _State_31._20;
        const v_job$27 = _State_31._19;
        const v_started$7 = _State_31._18;
        const v_errors$27 = _State_31._17;
        const v_page$25 = _State_31._16;
        const v_context$28 = _State_31._15;
        const v_prompt$27 = _State_31._14;
        const v_width$27 = _State_31._13;
        const v_key$29 = _State_31._12;
        const v_results$31 = _State_31._11;
        const v_browser$30 = _State_31._10;
        const v_cookies$30 = _State_31._9;
        const v_out$31 = _State_31._8;
        const v_api$30 = _State_31._7;
        const v_route$30 = _State_31._6;
        const v_origin$30 = _State_31._5;
        const v_assert$30 = _State_31._4;
        const v_path$31 = _State_31._3;
        const v_fs$31 = _State_31._2;
        const bindings$30 = _State_31._1;
        const _arg$10 = v_assert$30.val;
        const _p$43 = "#prompt";
        const _bind$140 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$25, "locator", [_p$43]);
        let _tmp$141;
        if (_bind$140.$tag === 1) {
          const _ok = _bind$140;
          _tmp$141 = _ok._0;
        } else {
          return _bind$140;
        }
        const _bind$141 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$141, "inputValue", []);
        let _tmp$142;
        if (_bind$141.$tag === 1) {
          const _ok = _bind$141;
          _tmp$142 = _ok._0;
        } else {
          return _bind$141;
        }
        const _bind$142 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$142, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$143 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__30(_cont_param$11, bindings$30, v_fs$31, v_path$31, v_assert$30, v_origin$30, v_route$30, v_api$30, v_out$31, v_cookies$30, v_browser$30, v_results$31, v_key$29, v_width$27, v_prompt$27, v_context$28, v_page$25, v_errors$27, v_started$7, v_job$27, _$30, _bind$139, _bind$138, _cont$31, _err_cont$31, _arg$10));
            let _bind$144;
            if (_bind$143.$tag === 1) {
              const _ok = _bind$143;
              _bind$144 = _ok._0;
            } else {
              const _err$2 = _bind$143;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$144 === undefined) {
              return;
            } else {
              const _Some = _bind$144;
              const _payload = _Some;
              _cont$31(_payload);
              return;
            }
          }
          _err_cont$31(_err);
        }, _err_cont$31);
        let _tmp$143;
        if (_bind$142.$tag === 1) {
          const _ok = _bind$142;
          _tmp$143 = _ok._0;
        } else {
          return _bind$142;
        }
        const _tmp$144 = _tmp$143;
        if (_tmp$144.$tag === 1) {
          const _Some = _tmp$144;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__30(_payload, bindings$30, v_fs$31, v_path$31, v_assert$30, v_origin$30, v_route$30, v_api$30, v_out$31, v_cookies$30, v_browser$30, v_results$31, v_key$29, v_width$27, v_prompt$27, v_context$28, v_page$25, v_errors$27, v_started$7, v_job$27, _$30, _bind$139, _bind$138, _cont$31, _err_cont$31, _arg$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 32: {
        const _State_32 = _state$2;
        const _err_cont$32 = _State_32._24;
        const _cont$32 = _State_32._23;
        const _bind$143 = _State_32._22;
        const _bind$144 = _State_32._21;
        const _$31 = _State_32._20;
        const v_job$28 = _State_32._19;
        const v_started$8 = _State_32._18;
        const v_errors$28 = _State_32._17;
        const v_page$26 = _State_32._16;
        const v_context$29 = _State_32._15;
        const v_prompt$28 = _State_32._14;
        const v_width$28 = _State_32._13;
        const v_key$30 = _State_32._12;
        const v_results$32 = _State_32._11;
        const v_browser$31 = _State_32._10;
        const v_cookies$31 = _State_32._9;
        const v_out$32 = _State_32._8;
        const v_api$31 = _State_32._7;
        const v_route$31 = _State_32._6;
        const v_origin$31 = _State_32._5;
        const v_assert$31 = _State_32._4;
        const v_path$32 = _State_32._3;
        const v_fs$32 = _State_32._2;
        const bindings$31 = _State_32._1;
        const _p$44 = "networkidle";
        const _bind$145 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$26, "reload", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "waitUntil", _1: _p$44 }], 1))]);
        let _tmp$145;
        if (_bind$145.$tag === 1) {
          const _ok = _bind$145;
          _tmp$145 = _ok._0;
        } else {
          return _bind$145;
        }
        const _bind$146 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$145, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$147 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__31(_cont_param$11, bindings$31, v_fs$32, v_path$32, v_assert$31, v_origin$31, v_route$31, v_api$31, v_out$32, v_cookies$31, v_browser$31, v_results$32, v_key$30, v_width$28, v_prompt$28, v_context$29, v_page$26, v_errors$28, v_started$8, v_job$28, _$31, _bind$144, _bind$143, _cont$32, _err_cont$32));
            let _bind$148;
            if (_bind$147.$tag === 1) {
              const _ok = _bind$147;
              _bind$148 = _ok._0;
            } else {
              const _err$2 = _bind$147;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$148 === undefined) {
              return;
            } else {
              const _Some = _bind$148;
              const _payload = _Some;
              _cont$32(_payload);
              return;
            }
          }
          _err_cont$32(_err);
        }, _err_cont$32);
        let _tmp$146;
        if (_bind$146.$tag === 1) {
          const _ok = _bind$146;
          _tmp$146 = _ok._0;
        } else {
          return _bind$146;
        }
        const _tmp$147 = _tmp$146;
        if (_tmp$147.$tag === 1) {
          const _Some = _tmp$147;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__31(_payload, bindings$31, v_fs$32, v_path$32, v_assert$31, v_origin$31, v_route$31, v_api$31, v_out$32, v_cookies$31, v_browser$31, v_results$32, v_key$30, v_width$28, v_prompt$28, v_context$29, v_page$26, v_errors$28, v_started$8, v_job$28, _$31, _bind$144, _bind$143, _cont$32, _err_cont$32);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 33: {
        const _State_33 = _state$2;
        const _err_cont$33 = _State_33._23;
        const _cont$33 = _State_33._22;
        const _bind$147 = _State_33._21;
        const _bind$148 = _State_33._20;
        const _$32 = _State_33._19;
        const v_started$9 = _State_33._18;
        const v_errors$29 = _State_33._17;
        const v_page$27 = _State_33._16;
        const v_context$30 = _State_33._15;
        const v_prompt$29 = _State_33._14;
        const v_width$29 = _State_33._13;
        const v_key$31 = _State_33._12;
        const v_results$33 = _State_33._11;
        const v_browser$32 = _State_33._10;
        const v_cookies$32 = _State_33._9;
        const v_out$33 = _State_33._8;
        const v_api$32 = _State_33._7;
        const v_route$32 = _State_33._6;
        const v_origin$32 = _State_33._5;
        const v_assert$32 = _State_33._4;
        const v_path$33 = _State_33._3;
        const v_fs$33 = _State_33._2;
        const bindings$32 = _State_33._1;
        const _cont_param$11 = _State_33._0;
        const _tmp$148 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$11, "generations");
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$149 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$148, "at", [_p$45]);
        let v_job$29;
        if (_bind$149.$tag === 1) {
          const _ok = _bind$149;
          v_job$29 = _ok._0;
        } else {
          return _bind$149;
        }
        const _bind$150 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$32.val, "ok", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job$29, "id")]);
        if (_bind$150.$tag === 1) {
          const _ok = _bind$150;
          _ok._0;
        } else {
          return _bind$150;
        }
        const _tmp$149 = v_assert$32.val;
        const _bind$151 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_job$29, "prompt"), "trim", []);
        let _tmp$150;
        if (_bind$151.$tag === 1) {
          const _ok = _bind$151;
          _tmp$150 = _ok._0;
        } else {
          return _bind$151;
        }
        const _bind$152 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$149, "ok", [_tmp$150]);
        if (_bind$152.$tag === 1) {
          const _ok = _bind$152;
          _ok._0;
        } else {
          return _bind$152;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_prompt$29)) {
          const _bind$153 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$32.val, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job$29, "prompt"), v_prompt$29]);
          if (_bind$153.$tag === 1) {
            const _ok = _bind$153;
            _ok._0;
          } else {
            return _bind$153;
          }
        } else {
          const _tmp$151 = v_assert$32.val;
          const _tmp$152 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job$29, "prompt");
          const _tmp$153 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$46 = "未来中心";
          const _p$47 = "";
          const _bind$153 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$151, "match", [_tmp$152, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$153, [_p$46, _p$47])]);
          if (_bind$153.$tag === 1) {
            const _ok = _bind$153;
            _ok._0;
          } else {
            return _bind$153;
          }
        }
        const _tmp$151 = v_path$33.val;
        const _tmp$152 = v_out$33.val;
        const _p$46 = "-queued.png";
        const _bind$153 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$151, "join", [_tmp$152, _M0FP36vectie14moontown_2dweb6bridge3add(v_key$31, _p$46)]);
        let _tmp$153;
        if (_bind$153.$tag === 1) {
          const _ok = _bind$153;
          _tmp$153 = _ok._0;
        } else {
          return _bind$153;
        }
        const _bind$154 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$27, "screenshot", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _tmp$153 }, { _0: "fullPage", _1: true }], 2))]);
        let _tmp$154;
        if (_bind$154.$tag === 1) {
          const _ok = _bind$154;
          _tmp$154 = _ok._0;
        } else {
          return _bind$154;
        }
        const _bind$155 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$154, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$156 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__32(_cont_param$12, bindings$32, v_fs$33, v_path$33, v_assert$32, v_origin$32, v_route$32, v_api$32, v_out$33, v_cookies$32, v_browser$32, v_results$33, v_key$31, v_width$29, v_prompt$29, v_context$30, v_page$27, v_errors$29, v_started$9, v_job$29, _$32, _bind$148, _bind$147, _cont$33, _err_cont$33));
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
              _cont$33(_payload);
              return;
            }
          }
          _err_cont$33(_err);
        }, _err_cont$33);
        let _tmp$155;
        if (_bind$155.$tag === 1) {
          const _ok = _bind$155;
          _tmp$155 = _ok._0;
        } else {
          return _bind$155;
        }
        const _tmp$156 = _tmp$155;
        if (_tmp$156.$tag === 1) {
          const _Some = _tmp$156;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__32(_payload, bindings$32, v_fs$33, v_path$33, v_assert$32, v_origin$32, v_route$32, v_api$32, v_out$33, v_cookies$32, v_browser$32, v_results$33, v_key$31, v_width$29, v_prompt$29, v_context$30, v_page$27, v_errors$29, v_started$9, v_job$29, _$32, _bind$148, _bind$147, _cont$33, _err_cont$33);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 34: {
        const _State_34 = _state$2;
        const _err_cont$34 = _State_34._23;
        const _cont$34 = _State_34._22;
        const _bind$156 = _State_34._21;
        const _bind$157 = _State_34._20;
        const _$33 = _State_34._19;
        const v_started$10 = _State_34._18;
        const v_errors$30 = _State_34._17;
        const v_page$28 = _State_34._16;
        const v_context$31 = _State_34._15;
        const v_prompt$30 = _State_34._14;
        const v_width$30 = _State_34._13;
        const v_key$32 = _State_34._12;
        const v_results$34 = _State_34._11;
        const v_browser$33 = _State_34._10;
        const v_cookies$33 = _State_34._9;
        const v_out$34 = _State_34._8;
        const v_api$33 = _State_34._7;
        const v_route$33 = _State_34._6;
        const v_origin$33 = _State_34._5;
        const v_assert$33 = _State_34._4;
        const v_path$34 = _State_34._3;
        const v_fs$34 = _State_34._2;
        const bindings$33 = _State_34._1;
        const _cont_param$12 = _State_34._0;
        const _tmp$157 = v_assert$33.val;
        const _bind$158 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$12, "status", []);
        let _tmp$158;
        if (_bind$158.$tag === 1) {
          const _ok = _bind$158;
          _tmp$158 = _ok._0;
        } else {
          return _bind$158;
        }
        const _bind$159 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$157, "equal", [_tmp$158, 200]);
        if (_bind$159.$tag === 1) {
          const _ok = _bind$159;
          _ok._0;
        } else {
          return _bind$159;
        }
        const _bind$160 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$12, "json", []);
        let _tmp$159;
        if (_bind$160.$tag === 1) {
          const _ok = _bind$160;
          _tmp$159 = _ok._0;
        } else {
          return _bind$160;
        }
        const _bind$161 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$159, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$162 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__33(_cont_param$13, bindings$33, v_fs$34, v_path$34, v_assert$33, v_origin$33, v_route$33, v_api$33, v_out$34, v_cookies$33, v_browser$33, v_results$34, v_key$32, v_width$30, v_prompt$30, v_context$31, v_page$28, v_errors$30, v_started$10, _$33, _bind$157, _bind$156, _cont$34, _err_cont$34));
            let _bind$163;
            if (_bind$162.$tag === 1) {
              const _ok = _bind$162;
              _bind$163 = _ok._0;
            } else {
              const _err$2 = _bind$162;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$163 === undefined) {
              return;
            } else {
              const _Some = _bind$163;
              const _payload = _Some;
              _cont$34(_payload);
              return;
            }
          }
          _err_cont$34(_err);
        }, _err_cont$34);
        let _tmp$160;
        if (_bind$161.$tag === 1) {
          const _ok = _bind$161;
          _tmp$160 = _ok._0;
        } else {
          return _bind$161;
        }
        const _tmp$161 = _tmp$160;
        if (_tmp$161.$tag === 1) {
          const _Some = _tmp$161;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__33(_payload, bindings$33, v_fs$34, v_path$34, v_assert$33, v_origin$33, v_route$33, v_api$33, v_out$34, v_cookies$33, v_browser$33, v_results$34, v_key$32, v_width$30, v_prompt$30, v_context$31, v_page$28, v_errors$30, v_started$10, _$33, _bind$157, _bind$156, _cont$34, _err_cont$34);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 35: {
        const _State_35 = _state$2;
        const _err_cont$35 = _State_35._24;
        const _cont$35 = _State_35._23;
        const _bind$162 = _State_35._22;
        const _bind$163 = _State_35._21;
        const _$34 = _State_35._20;
        const v_response = _State_35._19;
        const v_started$11 = _State_35._18;
        const v_errors$31 = _State_35._17;
        const v_page$29 = _State_35._16;
        const v_context$32 = _State_35._15;
        const v_prompt$31 = _State_35._14;
        const v_width$31 = _State_35._13;
        const v_key$33 = _State_35._12;
        const v_results$35 = _State_35._11;
        const v_browser$34 = _State_35._10;
        const v_cookies$34 = _State_35._9;
        const v_out$35 = _State_35._8;
        const v_api$34 = _State_35._7;
        const v_route$34 = _State_35._6;
        const v_origin$34 = _State_35._5;
        const v_assert$34 = _State_35._4;
        const v_path$35 = _State_35._3;
        const v_fs$35 = _State_35._2;
        const bindings$34 = _State_35._1;
        const _bind$164 = _M0FP36vectie14moontown_2dweb6bridge7resolve(v_response, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$165 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__34(_cont_param$13, bindings$34, v_fs$35, v_path$35, v_assert$34, v_origin$34, v_route$34, v_api$34, v_out$35, v_cookies$34, v_browser$34, v_results$35, v_key$33, v_width$31, v_prompt$31, v_context$32, v_page$29, v_errors$31, v_started$11, _$34, _bind$163, _bind$162, _cont$35, _err_cont$35));
            let _bind$166;
            if (_bind$165.$tag === 1) {
              const _ok = _bind$165;
              _bind$166 = _ok._0;
            } else {
              const _err$2 = _bind$165;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$166 === undefined) {
              return;
            } else {
              const _Some = _bind$166;
              const _payload = _Some;
              _cont$35(_payload);
              return;
            }
          }
          _err_cont$35(_err);
        }, _err_cont$35);
        let _tmp$162;
        if (_bind$164.$tag === 1) {
          const _ok = _bind$164;
          _tmp$162 = _ok._0;
        } else {
          return _bind$164;
        }
        const _tmp$163 = _tmp$162;
        if (_tmp$163.$tag === 1) {
          const _Some = _tmp$163;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__34(_payload, bindings$34, v_fs$35, v_path$35, v_assert$34, v_origin$34, v_route$34, v_api$34, v_out$35, v_cookies$34, v_browser$34, v_results$35, v_key$33, v_width$31, v_prompt$31, v_context$32, v_page$29, v_errors$31, v_started$11, _$34, _bind$163, _bind$162, _cont$35, _err_cont$35);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 36: {
        const _State_36 = _state$2;
        const _err_cont$36 = _State_36._22;
        const _cont$36 = _State_36._21;
        const _bind$165 = _State_36._20;
        const _bind$166 = _State_36._19;
        const _$35 = _State_36._18;
        const v_errors$32 = _State_36._17;
        const v_page$30 = _State_36._16;
        const v_context$33 = _State_36._15;
        const v_prompt$32 = _State_36._14;
        const v_width$32 = _State_36._13;
        const v_key$34 = _State_36._12;
        const v_results$36 = _State_36._11;
        const v_browser$35 = _State_36._10;
        const v_cookies$35 = _State_36._9;
        const v_out$36 = _State_36._8;
        const v_api$35 = _State_36._7;
        const v_route$35 = _State_36._6;
        const v_origin$35 = _State_36._5;
        const v_assert$35 = _State_36._4;
        const v_path$36 = _State_36._3;
        const v_fs$36 = _State_36._2;
        const bindings$35 = _State_36._1;
        const _bind$167 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []);
        let v_started$12;
        if (_bind$167.$tag === 1) {
          const _ok = _bind$167;
          v_started$12 = _ok._0;
        } else {
          return _bind$167;
        }
        const _p$47 = (v_r) => {
          const _tmp$164 = _M0FP36vectie14moontown_2dweb6bridge4call(v_r, "url", []);
          const _tmp$165 = v_api$35.val;
          const _p$48 = "actions";
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$164, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$165, _p$48));
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$49, () => {
            const _tmp$166 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_r, "request", []), "method", []);
            const _p$50 = "POST";
            const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$166, _p$50);
            return _p$51;
          });
        };
        const _bind$168 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$30, "waitForResponse", [_p$47]);
        let v_response$2;
        if (_bind$168.$tag === 1) {
          const _ok = _bind$168;
          v_response$2 = _ok._0;
        } else {
          return _bind$168;
        }
        const _p$48 = "#generate";
        const _bind$169 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$30, "locator", [_p$48]);
        let _tmp$164;
        if (_bind$169.$tag === 1) {
          const _ok = _bind$169;
          _tmp$164 = _ok._0;
        } else {
          return _bind$169;
        }
        const _bind$170 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$164, "click", []);
        let _tmp$165;
        if (_bind$170.$tag === 1) {
          const _ok = _bind$170;
          _tmp$165 = _ok._0;
        } else {
          return _bind$170;
        }
        const _bind$171 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$165, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$172 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__35(_cont_param$13, bindings$35, v_fs$36, v_path$36, v_assert$35, v_origin$35, v_route$35, v_api$35, v_out$36, v_cookies$35, v_browser$35, v_results$36, v_key$34, v_width$32, v_prompt$32, v_context$33, v_page$30, v_errors$32, v_started$12, v_response$2, _$35, _bind$166, _bind$165, _cont$36, _err_cont$36));
            let _bind$173;
            if (_bind$172.$tag === 1) {
              const _ok = _bind$172;
              _bind$173 = _ok._0;
            } else {
              const _err$2 = _bind$172;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$173 === undefined) {
              return;
            } else {
              const _Some = _bind$173;
              const _payload = _Some;
              _cont$36(_payload);
              return;
            }
          }
          _err_cont$36(_err);
        }, _err_cont$36);
        let _tmp$166;
        if (_bind$171.$tag === 1) {
          const _ok = _bind$171;
          _tmp$166 = _ok._0;
        } else {
          return _bind$171;
        }
        const _tmp$167 = _tmp$166;
        if (_tmp$167.$tag === 1) {
          const _Some = _tmp$167;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__35(_payload, bindings$35, v_fs$36, v_path$36, v_assert$35, v_origin$35, v_route$35, v_api$35, v_out$36, v_cookies$35, v_browser$35, v_results$36, v_key$34, v_width$32, v_prompt$32, v_context$33, v_page$30, v_errors$32, v_started$12, v_response$2, _$35, _bind$166, _bind$165, _cont$36, _err_cont$36);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 37: {
        const _State_37 = _state$2;
        const _arg$11 = _State_37._23;
        const _err_cont$37 = _State_37._22;
        const _cont$37 = _State_37._21;
        const _bind$172 = _State_37._20;
        const _bind$173 = _State_37._19;
        const _$36 = _State_37._18;
        const v_errors$33 = _State_37._17;
        const v_page$31 = _State_37._16;
        const v_context$34 = _State_37._15;
        const v_prompt$33 = _State_37._14;
        const v_width$33 = _State_37._13;
        const v_key$35 = _State_37._12;
        const v_results$37 = _State_37._11;
        const v_browser$36 = _State_37._10;
        const v_cookies$36 = _State_37._9;
        const v_out$37 = _State_37._8;
        const v_api$36 = _State_37._7;
        const v_route$36 = _State_37._6;
        const v_origin$36 = _State_37._5;
        const v_assert$36 = _State_37._4;
        const v_path$37 = _State_37._3;
        const v_fs$37 = _State_37._2;
        const bindings$36 = _State_37._1;
        const _cont_param$13 = _State_37._0;
        const _bind$174 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$11, "equal", [_cont_param$13, true]);
        if (_bind$174.$tag === 1) {
          const _ok = _bind$174;
          _ok._0;
        } else {
          return _bind$174;
        }
        const _p$49 = "#prompt";
        const _bind$175 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$31, "locator", [_p$49]);
        let _tmp$168;
        if (_bind$175.$tag === 1) {
          const _ok = _bind$175;
          _tmp$168 = _ok._0;
        } else {
          return _bind$175;
        }
        const _bind$176 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$168, "fill", [v_prompt$33]);
        let _tmp$169;
        if (_bind$176.$tag === 1) {
          const _ok = _bind$176;
          _tmp$169 = _ok._0;
        } else {
          return _bind$176;
        }
        const _bind$177 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$169, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$178 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__36(_cont_param$14, bindings$36, v_fs$37, v_path$37, v_assert$36, v_origin$36, v_route$36, v_api$36, v_out$37, v_cookies$36, v_browser$36, v_results$37, v_key$35, v_width$33, v_prompt$33, v_context$34, v_page$31, v_errors$33, _$36, _bind$173, _bind$172, _cont$37, _err_cont$37));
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
              _cont$37(_payload);
              return;
            }
          }
          _err_cont$37(_err);
        }, _err_cont$37);
        let _tmp$170;
        if (_bind$177.$tag === 1) {
          const _ok = _bind$177;
          _tmp$170 = _ok._0;
        } else {
          return _bind$177;
        }
        const _tmp$171 = _tmp$170;
        if (_tmp$171.$tag === 1) {
          const _Some = _tmp$171;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__36(_payload, bindings$36, v_fs$37, v_path$37, v_assert$36, v_origin$36, v_route$36, v_api$36, v_out$37, v_cookies$36, v_browser$36, v_results$37, v_key$35, v_width$33, v_prompt$33, v_context$34, v_page$31, v_errors$33, _$36, _bind$173, _bind$172, _cont$37, _err_cont$37);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 38: {
        const _State_38 = _state$2;
        const _err_cont$38 = _State_38._22;
        const _cont$38 = _State_38._21;
        const _bind$178 = _State_38._20;
        const _bind$179 = _State_38._19;
        const _$37 = _State_38._18;
        const v_errors$34 = _State_38._17;
        const v_page$32 = _State_38._16;
        const v_context$35 = _State_38._15;
        const v_prompt$34 = _State_38._14;
        const v_width$34 = _State_38._13;
        const v_key$36 = _State_38._12;
        const v_results$38 = _State_38._11;
        const v_browser$37 = _State_38._10;
        const v_cookies$37 = _State_38._9;
        const v_out$38 = _State_38._8;
        const v_api$37 = _State_38._7;
        const v_route$37 = _State_38._6;
        const v_origin$37 = _State_38._5;
        const v_assert$37 = _State_38._4;
        const v_path$38 = _State_38._3;
        const v_fs$38 = _State_38._2;
        const bindings$37 = _State_38._1;
        const _arg$12 = v_assert$37.val;
        const _bind$180 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$32, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "probes"), "probe1")]);
        let _tmp$172;
        if (_bind$180.$tag === 1) {
          const _ok = _bind$180;
          _tmp$172 = _ok._0;
        } else {
          return _bind$180;
        }
        const _bind$181 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$172, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$182 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__37(_cont_param$14, bindings$37, v_fs$38, v_path$38, v_assert$37, v_origin$37, v_route$37, v_api$37, v_out$38, v_cookies$37, v_browser$37, v_results$38, v_key$36, v_width$34, v_prompt$34, v_context$35, v_page$32, v_errors$34, _$37, _bind$179, _bind$178, _cont$38, _err_cont$38, _arg$12));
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
              _cont$38(_payload);
              return;
            }
          }
          _err_cont$38(_err);
        }, _err_cont$38);
        let _tmp$173;
        if (_bind$181.$tag === 1) {
          const _ok = _bind$181;
          _tmp$173 = _ok._0;
        } else {
          return _bind$181;
        }
        const _tmp$174 = _tmp$173;
        if (_tmp$174.$tag === 1) {
          const _Some = _tmp$174;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__37(_payload, bindings$37, v_fs$38, v_path$38, v_assert$37, v_origin$37, v_route$37, v_api$37, v_out$38, v_cookies$37, v_browser$37, v_results$38, v_key$36, v_width$34, v_prompt$34, v_context$35, v_page$32, v_errors$34, _$37, _bind$179, _bind$178, _cont$38, _err_cont$38, _arg$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 39: {
        const _State_39 = _state$2;
        const _err_cont$39 = _State_39._22;
        const _cont$39 = _State_39._21;
        const _bind$182 = _State_39._20;
        const _bind$183 = _State_39._19;
        const _$38 = _State_39._18;
        const v_errors$35 = _State_39._17;
        const v_page$33 = _State_39._16;
        const v_context$36 = _State_39._15;
        const v_prompt$35 = _State_39._14;
        const v_width$35 = _State_39._13;
        const v_key$37 = _State_39._12;
        const v_results$39 = _State_39._11;
        const v_browser$38 = _State_39._10;
        const v_cookies$38 = _State_39._9;
        const v_out$39 = _State_39._8;
        const v_api$38 = _State_39._7;
        const v_route$38 = _State_39._6;
        const v_origin$38 = _State_39._5;
        const v_assert$38 = _State_39._4;
        const v_path$39 = _State_39._3;
        const v_fs$39 = _State_39._2;
        const bindings$38 = _State_39._1;
        const _bind$184 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$33, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$38, "probes"), "probe0")]);
        let _tmp$175;
        if (_bind$184.$tag === 1) {
          const _ok = _bind$184;
          _tmp$175 = _ok._0;
        } else {
          return _bind$184;
        }
        const _bind$185 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$175, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$186 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__38(_cont_param$14, bindings$38, v_fs$39, v_path$39, v_assert$38, v_origin$38, v_route$38, v_api$38, v_out$39, v_cookies$38, v_browser$38, v_results$39, v_key$37, v_width$35, v_prompt$35, v_context$36, v_page$33, v_errors$35, _$38, _bind$183, _bind$182, _cont$39, _err_cont$39));
            let _bind$187;
            if (_bind$186.$tag === 1) {
              const _ok = _bind$186;
              _bind$187 = _ok._0;
            } else {
              const _err$2 = _bind$186;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$187 === undefined) {
              return;
            } else {
              const _Some = _bind$187;
              const _payload = _Some;
              _cont$39(_payload);
              return;
            }
          }
          _err_cont$39(_err);
        }, _err_cont$39);
        let _tmp$176;
        if (_bind$185.$tag === 1) {
          const _ok = _bind$185;
          _tmp$176 = _ok._0;
        } else {
          return _bind$185;
        }
        const _tmp$177 = _tmp$176;
        if (_tmp$177.$tag === 1) {
          const _Some = _tmp$177;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__38(_payload, bindings$38, v_fs$39, v_path$39, v_assert$38, v_origin$38, v_route$38, v_api$38, v_out$39, v_cookies$38, v_browser$38, v_results$39, v_key$37, v_width$35, v_prompt$35, v_context$36, v_page$33, v_errors$35, _$38, _bind$183, _bind$182, _cont$39, _err_cont$39);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 40: {
        const _State_40 = _state$2;
        const _err_cont$40 = _State_40._20;
        const _cont$40 = _State_40._19;
        const _bind$186 = _State_40._18;
        const _bind$187 = _State_40._17;
        const _$39 = _State_40._16;
        const v_context$37 = _State_40._15;
        const v_prompt$36 = _State_40._14;
        const v_width$36 = _State_40._13;
        const v_key$38 = _State_40._12;
        const v_results$40 = _State_40._11;
        const v_browser$39 = _State_40._10;
        const v_cookies$39 = _State_40._9;
        const v_out$40 = _State_40._8;
        const v_api$39 = _State_40._7;
        const v_route$39 = _State_40._6;
        const v_origin$39 = _State_40._5;
        const v_assert$39 = _State_40._4;
        const v_path$40 = _State_40._3;
        const v_fs$40 = _State_40._2;
        const bindings$39 = _State_40._1;
        const _cont_param$14 = _State_40._0;
        const v_errors$36 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _p$50 = "pageerror";
        const _p$51 = (v_e) => _M0FP36vectie14moontown_2dweb6bridge4call(v_errors$36, "push", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "message")]);
        const _bind$188 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$14, "on", [_p$50, _p$51]);
        if (_bind$188.$tag === 1) {
          const _ok = _bind$188;
          _ok._0;
        } else {
          return _bind$188;
        }
        const _tmp$178 = _M0FP36vectie14moontown_2dweb6bridge3add(v_origin$39.val, v_route$39.val);
        const _p$52 = "coffee-contest.html";
        const _tmp$179 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$178, _p$52);
        const _p$53 = "networkidle";
        const _bind$189 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$14, "goto", [_tmp$179, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "waitUntil", _1: _p$53 }], 1))]);
        let _tmp$180;
        if (_bind$189.$tag === 1) {
          const _ok = _bind$189;
          _tmp$180 = _ok._0;
        } else {
          return _bind$189;
        }
        const _bind$190 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$180, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$191 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__39(_cont_param$15, bindings$39, v_fs$40, v_path$40, v_assert$39, v_origin$39, v_route$39, v_api$39, v_out$40, v_cookies$39, v_browser$39, v_results$40, v_key$38, v_width$36, v_prompt$36, v_context$37, _cont_param$14, v_errors$36, _$39, _bind$187, _bind$186, _cont$40, _err_cont$40));
            let _bind$192;
            if (_bind$191.$tag === 1) {
              const _ok = _bind$191;
              _bind$192 = _ok._0;
            } else {
              const _err$2 = _bind$191;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$192 === undefined) {
              return;
            } else {
              const _Some = _bind$192;
              const _payload = _Some;
              _cont$40(_payload);
              return;
            }
          }
          _err_cont$40(_err);
        }, _err_cont$40);
        let _tmp$181;
        if (_bind$190.$tag === 1) {
          const _ok = _bind$190;
          _tmp$181 = _ok._0;
        } else {
          return _bind$190;
        }
        const _tmp$182 = _tmp$181;
        if (_tmp$182.$tag === 1) {
          const _Some = _tmp$182;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__39(_payload, bindings$39, v_fs$40, v_path$40, v_assert$39, v_origin$39, v_route$39, v_api$39, v_out$40, v_cookies$39, v_browser$39, v_results$40, v_key$38, v_width$36, v_prompt$36, v_context$37, _cont_param$14, v_errors$36, _$39, _bind$187, _bind$186, _cont$40, _err_cont$40);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 41: {
        const _State_41 = _state$2;
        const _err_cont$41 = _State_41._20;
        const _cont$41 = _State_41._19;
        const _bind$191 = _State_41._18;
        const _bind$192 = _State_41._17;
        const _$40 = _State_41._16;
        const v_context$38 = _State_41._15;
        const v_prompt$37 = _State_41._14;
        const v_width$37 = _State_41._13;
        const v_key$39 = _State_41._12;
        const v_results$41 = _State_41._11;
        const v_browser$40 = _State_41._10;
        const v_cookies$40 = _State_41._9;
        const v_out$41 = _State_41._8;
        const v_api$40 = _State_41._7;
        const v_route$40 = _State_41._6;
        const v_origin$40 = _State_41._5;
        const v_assert$40 = _State_41._4;
        const v_path$41 = _State_41._3;
        const v_fs$41 = _State_41._2;
        const bindings$40 = _State_41._1;
        const _bind$193 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_context$38, "newPage", []);
        let _tmp$183;
        if (_bind$193.$tag === 1) {
          const _ok = _bind$193;
          _tmp$183 = _ok._0;
        } else {
          return _bind$193;
        }
        const _bind$194 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$183, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$195 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__40(_cont_param$15, bindings$40, v_fs$41, v_path$41, v_assert$40, v_origin$40, v_route$40, v_api$40, v_out$41, v_cookies$40, v_browser$40, v_results$41, v_key$39, v_width$37, v_prompt$37, v_context$38, _$40, _bind$192, _bind$191, _cont$41, _err_cont$41));
            let _bind$196;
            if (_bind$195.$tag === 1) {
              const _ok = _bind$195;
              _bind$196 = _ok._0;
            } else {
              const _err$2 = _bind$195;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$196 === undefined) {
              return;
            } else {
              const _Some = _bind$196;
              const _payload = _Some;
              _cont$41(_payload);
              return;
            }
          }
          _err_cont$41(_err);
        }, _err_cont$41);
        let _tmp$184;
        if (_bind$194.$tag === 1) {
          const _ok = _bind$194;
          _tmp$184 = _ok._0;
        } else {
          return _bind$194;
        }
        const _tmp$185 = _tmp$184;
        if (_tmp$185.$tag === 1) {
          const _Some = _tmp$185;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__40(_payload, bindings$40, v_fs$41, v_path$41, v_assert$40, v_origin$40, v_route$40, v_api$40, v_out$41, v_cookies$40, v_browser$40, v_results$41, v_key$39, v_width$37, v_prompt$37, v_context$38, _$40, _bind$192, _bind$191, _cont$41, _err_cont$41);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 42: {
        const _State_42 = _state$2;
        const _err_cont$42 = _State_42._20;
        const _cont$42 = _State_42._19;
        const _bind$195 = _State_42._18;
        const _bind$196 = _State_42._17;
        const _$41 = _State_42._16;
        const v_context$39 = _State_42._15;
        const v_prompt$38 = _State_42._14;
        const v_width$38 = _State_42._13;
        const v_key$40 = _State_42._12;
        const v_results$42 = _State_42._11;
        const v_browser$41 = _State_42._10;
        const v_cookies$41 = _State_42._9;
        const v_out$42 = _State_42._8;
        const v_api$41 = _State_42._7;
        const v_route$41 = _State_42._6;
        const v_origin$41 = _State_42._5;
        const v_assert$41 = _State_42._4;
        const v_path$42 = _State_42._3;
        const v_fs$42 = _State_42._2;
        const bindings$41 = _State_42._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__41(undefined, bindings$41, v_fs$42, v_path$42, v_assert$41, v_origin$41, v_route$41, v_api$41, v_out$42, v_cookies$41, v_browser$41, v_results$42, v_key$40, v_width$38, v_prompt$38, v_context$39, _$41, _bind$196, _bind$195, _cont$42, _err_cont$42);
        continue _L;
      }
      default: {
        const _State_43 = _state$2;
        const _err_cont$43 = _State_43._19;
        const _cont$43 = _State_43._18;
        const _bind$197 = _State_43._17;
        const _bind$198 = _State_43._16;
        const _$42 = _State_43._15;
        const v_prompt$39 = _State_43._14;
        const v_width$39 = _State_43._13;
        const v_key$41 = _State_43._12;
        const v_results$43 = _State_43._11;
        const v_browser$42 = _State_43._10;
        const v_cookies$42 = _State_43._9;
        const v_out$43 = _State_43._8;
        const v_api$42 = _State_43._7;
        const v_route$42 = _State_43._6;
        const v_origin$42 = _State_43._5;
        const v_assert$42 = _State_43._4;
        const v_path$43 = _State_43._3;
        const v_fs$43 = _State_43._2;
        const bindings$42 = _State_43._1;
        const _cont_param$15 = _State_43._0;
        const _p$54 = "guest";
        const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_key$41, _p$54);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
          const _bind$199 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_cookies$42.val, [_cont_param$15, v_key$41]);
          let _tmp$186;
          if (_bind$199.$tag === 1) {
            const _ok = _bind$199;
            _tmp$186 = _ok._0;
          } else {
            return _bind$199;
          }
          const _bind$200 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$186, (_cont_param$16) => {
            let _err;
            _L$2: {
              const _bind$201 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__42(_cont_param$16, bindings$42, v_fs$43, v_path$43, v_assert$42, v_origin$42, v_route$42, v_api$42, v_out$43, v_cookies$42, v_browser$42, v_results$43, v_key$41, v_width$39, v_prompt$39, _cont_param$15, _$42, _bind$198, _bind$197, _cont$43, _err_cont$43));
              let _bind$202;
              if (_bind$201.$tag === 1) {
                const _ok = _bind$201;
                _bind$202 = _ok._0;
              } else {
                const _err$2 = _bind$201;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$202 === undefined) {
                return;
              } else {
                const _Some = _bind$202;
                const _payload = _Some;
                _cont$43(_payload);
                return;
              }
            }
            _err_cont$43(_err);
          }, _err_cont$43);
          let _tmp$187;
          if (_bind$200.$tag === 1) {
            const _ok = _bind$200;
            _tmp$187 = _ok._0;
          } else {
            return _bind$200;
          }
          const _tmp$188 = _tmp$187;
          if (_tmp$188.$tag === 1) {
            const _Some = _tmp$188;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__42(_payload, bindings$42, v_fs$43, v_path$43, v_assert$42, v_origin$42, v_route$42, v_api$42, v_out$43, v_cookies$42, v_browser$42, v_results$43, v_key$41, v_width$39, v_prompt$39, _cont_param$15, _$42, _bind$198, _bind$197, _cont$43, _err_cont$43);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019State__41(undefined, bindings$42, v_fs$43, v_path$43, v_assert$42, v_origin$42, v_route$42, v_api$42, v_out$43, v_cookies$42, v_browser$42, v_results$43, v_key$41, v_width$39, v_prompt$39, _cont_param$15, _$42, _bind$198, _bind$197, _cont$43, _err_cont$43);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS869(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const outcome = _State_0._1;
        if (outcome.$tag === 1) {
          const _Ok = outcome;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = outcome;
          const _failure = _Err._0;
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
          let _tmp$3;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$3 = _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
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
            const _bind$5 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__0(_cont_param$2, _cont_param));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__0(_payload, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._12;
        const _cont$2 = _State_2._11;
        const v_cookies = _State_2._10;
        const v_custom = _State_2._9;
        const v_out = _State_2._8;
        const v_api = _State_2._7;
        const v_route = _State_2._6;
        const v_origin = _State_2._5;
        const v_assert = _State_2._4;
        const v_path = _State_2._3;
        const v_fs = _State_2._2;
        const bindings = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const v_results = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _p$2 = "01";
          const _p$3 = "";
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$2, 390, _p$3]);
          const _p$4 = "02";
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$4, 320, v_custom.val]);
          const _p$5 = "guest";
          const _p$6 = "";
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$5, 390, _p$6])]);
          const _p$7 = (v_row) => {
            const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "QUALITY_GUEST_ONLY"));
            return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_row, _M0FP36vectie14moontown_2dweb6bridge4text(0));
              const _p$9 = "guest";
              const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$9);
              return _p$10;
            });
          };
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "filter", [_p$7]);
          let _tmp$9;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$9 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$9);
          const _bind$8 = _bind$7.len;
          const _bind$9 = _bind$7.buf;
          return _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS1019_2afor__2(0, bindings, v_fs, v_path, v_assert, v_origin, v_route, v_api, v_out, v_cookies, _cont_param$2, v_results, _bind$8, _bind$9, _cont$3, _err_cont$3));
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__1(_cont_param$3, _cont_param$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__1(_payload, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._13;
        const _cont$3 = _State_3._12;
        const v_cookies$2 = _State_3._11;
        const v_custom$2 = _State_3._10;
        const v_out$2 = _State_3._9;
        const v_api$2 = _State_3._8;
        const v_route$2 = _State_3._7;
        const v_origin$2 = _State_3._6;
        const v_assert$2 = _State_3._5;
        const v_path$2 = _State_3._4;
        const v_fs$2 = _State_3._3;
        const v_chromium = _State_3._2;
        const bindings$2 = _State_3._1;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_chromium.val, "launch", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "headless", _1: true }], 1))]);
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__2(_cont_param$3, bindings$2, v_fs$2, v_path$2, v_assert$2, v_origin$2, v_route$2, v_api$2, v_out$2, v_custom$2, v_cookies$2, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__2(_payload, bindings$2, v_fs$2, v_path$2, v_assert$2, v_origin$2, v_route$2, v_api$2, v_out$2, v_custom$2, v_cookies$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initialize(bindings) {
  const v_chromium = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_assert = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_origin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_api = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_out = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_private_root = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_custom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cookies = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_main = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_context, v_key) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = v_fs.val;
    const _tmp$3 = v_path.val;
    const _tmp$4 = v_private_root.val;
    const _p$3 = "-cookies.txt";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "join", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(v_key, _p$3)]);
    let _tmp$5;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$5 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$6 = _tmp$5;
    const _p$4 = "utf8";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "readFile", [_tmp$6, _p$4]);
    let _tmp$7;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$7 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS698State__1(_cont_param, v_context, _cont, _err_cont));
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
    let _tmp$8;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$8 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$9 = _tmp$8;
    if (_tmp$9.$tag === 1) {
      const _Some = _tmp$9;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS698State__1(_payload, v_context, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_cookies.val = _p$2;
  const _p$3 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_fs.val, "mkdir", [v_out.val, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__3(_cont_param, bindings, v_chromium, v_fs, v_path, v_assert, v_origin, v_route, v_api, v_out, v_custom, v_cookies, _cont, _err_cont));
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
      return _M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs81_24vectie_2fmoontown_2dweb_2fcheck__coffee__generation__quality__mjs_2einitializeL5StateS958State__3(_payload, bindings, v_chromium, v_fs, v_path, v_assert, v_origin, v_route, v_api, v_out, v_custom, v_cookies, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_main.val = _p$3;
  const v_require = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadRequires"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
  const _p$4 = "/Users/kq/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright";
  const group_179 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$4]);
  v_chromium.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_179, "chromium");
  const _p$5 = "node:fs/promises";
  v_fs.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$5]);
  const _p$6 = "node:path";
  v_path.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$6]);
  const _p$7 = "node:assert/strict";
  v_assert.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$7]);
  const _p$8 = "https://suanli.kechuangfuwu.com:8443";
  v_origin.val = _p$8;
  const _p$9 = "/coffee-week05-quality-qa/";
  v_route.val = _p$9;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_origin.val, v_route.val);
  const _p$10 = "api/creative/";
  v_api.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$10);
  const _tmp$3 = v_path.val;
  const _p$11 = "output/coffee-quality-20261207";
  v_out.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "resolve", [_p$11]);
  const _p$12 = "/Users/kq/.codex/coffee-week05-20261207";
  v_private_root.val = _p$12;
  const _p$13 = "成熟的丝网版画，平面色块、粗粝纸张和清晰刻线，绝不是摄影或三维渲染。就让这大雪落下，俯视一张深蓝色咖啡桌，一杯琥珀咖啡，白雪绕着杯子形成自由的旋涡，蒸汽是细细铜金色弧线，蓝、白、铜金三色套印，简洁有力，大面积留白，不要文字和商标。";
  v_custom.val = _p$13;
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_main.val, []);
  const _p$14 = (v_e) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [v_e]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "exitCode", 1);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "catch", [_p$14]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb39check__coffee__generation__quality__mjs10initialize({meta: import.meta, "probes": townImport0, "loadRequires": townImport1["createRequire"]});
