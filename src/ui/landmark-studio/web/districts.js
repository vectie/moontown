// Generated from src/ui/town-web/districts_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./scene-resolution.js"
import * as townImport1 from "./scene-life.js"
import * as townImport2 from "./district-facades.js"
import * as townImport3 from "./street-motion.js"
import * as townImport4 from "./viewer-ui.js"
import * as townImport5 from "./vendor/moonrend-v1.js"
import * as townImport6 from "./vendor/moonrend-v1.js"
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
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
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
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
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
function _M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4158State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4158State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4118State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4118State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4078State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4078State__0.prototype.$tag = 0;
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
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS432 = 1;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS432;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS438(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS438(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS438(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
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
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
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
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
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
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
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
function _M0FP36vectie14moontown_2dweb6bridge7attempt(action) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
        const _p$2 = action();
        return _p$2;
      }, undefined);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        result = _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Error_ = _try_err;
    const _cause = _Error_._0;
    return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause);
  }
  return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(result);
}
function _M0FP36vectie14moontown_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moontown_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoontown_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS816(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS816(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS816(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS835(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS835(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS835(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS865(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb13districts__js10initializeN16_2aasync__driverS900(_state) {
  const _State_0 = _state;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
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
    const _tmp$2 = v__dollar.val;
    const _p$2 = "state";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$2]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$4 = _tmp$3;
    const _p$3 = "项目资料载入失败，请刷新重试。";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$3);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [_failure]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
}
function _M0FP36vectie14moontown_2dweb13districts__js10initializeN16_2aasync__driverS901(_state) {
  const _State_0 = _state;
  const v_show = _State_0._5;
  const v_db = _State_0._4;
  const v_streets = _State_0._3;
  const v_options = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  v_db.val = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "0");
  v_db.val;
  v_streets.val = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "1");
  v_streets.val;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_db.val, "encoding");
  const _p$2 = "xy-i16le-decimetre-v1";
  const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$2);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
    const _p$4 = "Unsupported district geometry";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$4]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$4);
    let _tmp$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$5 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
  }
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_db.val, "blocks"));
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$4) {
      const item_16617 = _bind$5[_];
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "decodeStudyRing"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_16617, "ring")]);
      let _tmp$4;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$4 = _ok._0;
      } else {
        return _bind$6;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(item_16617, "ring", _tmp$4);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_16617, "units"));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$5 = 0;
      while (true) {
        const _$2 = _tmp$5;
        if (_$2 < _bind$8) {
          const item_16674 = _bind$9[_$2];
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4text(2);
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "decodeStudyRing"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_16674, _M0FP36vectie14moontown_2dweb6bridge4text(2))]);
          let _tmp$7;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$7 = _ok._0;
          } else {
            return _bind$10;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(item_16674, _tmp$6, _tmp$7);
          _tmp$5 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = "住宅";
  const _p$5 = "产业园";
  const _p$6 = "产业空间";
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _p$5, _p$6]));
  const _bind$7 = _bind$6.len;
  const _bind$8 = _bind$6.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$7) {
      const item_16726 = _bind$8[_];
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$7 = "optgroup";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "createElement", [_p$7]);
      let v_g;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        v_g = _ok._0;
      } else {
        return _bind$9;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_g, "label", item_16726);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_db.val, "catalog"), "projects");
      const _p$8 = (v_p) => {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "type"), item_16726);
        return _p$9;
      };
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "filter", [_p$8]);
      let _tmp$7;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$7 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$8 = _tmp$7;
      const _p$9 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "append", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id")])]);
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "forEach", [_p$9]);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_options.val, "append", [v_g]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_show.val, []);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
  const _p$7 = "hashchange";
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$7, v_show.val]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb13districts__js10initializeN16_2aasync__driverS902(_state) {
  const _State_0 = _state;
  const v_f = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ok"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Error"), [v_f]);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$2);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
  }
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "json", []);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
}
function _M0FP36vectie14moontown_2dweb13districts__js10initialize(bindings) {
  return _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v__dollar = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_options = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_canvas = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_streets = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_life = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clock = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sky = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sun = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_night = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_paused = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_db = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_site = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_renderer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cam = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ctrl = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_world = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_extent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_source_names = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_mat = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_schedule = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_boot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_resize = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_reset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_mesh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_shrink = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_skin_materials = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_facade_batch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_model = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lighting = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_action = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_jump = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_scene_actions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$2 = () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_frame.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$3, () => v_world.val), () => {
        const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "hidden"));
        return _p$4;
      }))) {
        v_frame.val = true;
        v_frame.val;
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame");
        const _p$4 = () => {
          v_frame.val = false;
          v_frame.val;
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "hidden"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_renderer.val, "render", [v_scene.val, v_cam.val]);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$4]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_schedule.val = _p$2;
    const _p$3 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_renderer.val)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "WebGLRenderer");
      const _tmp$3 = { _0: "canvas", _1: v_canvas.val };
      const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "compactGraphics"));
      v_renderer.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "antialias", _1: _p$4 }, { _0: "alpha", _1: false }], 3))]);
      v_renderer.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_renderer.val, "toneMapping", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "ACESFilmicToneMapping"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_renderer.val, "toneMappingExposure", 0.98);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "shadowMap"), "enabled", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "shadowMap"), "type", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "PCFSoftShadowMap"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "shadowMap"), "autoUpdate", false);
      v_scene.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Scene"), []);
      v_scene.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_scene.val, "background", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Color"), [15133928]));
      v_cam.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "PerspectiveCamera"), [35, 1, 0.4, 6000]);
      v_cam.val;
      v_ctrl.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "OrbitControls"), [v_cam.val, v_canvas.val]);
      v_ctrl.val;
      const _tmp$4 = v_ctrl.val;
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.485);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "maxPolarAngle", _p$5);
      const _tmp$5 = v_ctrl.val;
      const _p$6 = "change";
      const _p$7 = () => {
        const _tmp$6 = v__dollar.val;
        const _p$8 = "viewport";
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$8]), "dataset");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_cam.val, "position"), "toArray", []);
        const _p$9 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge4call(v_v, "toFixed", [2]);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$9]);
        const _p$10 = ",";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "camera", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "join", [_p$10]));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_schedule.val, []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "addEventListener", [_p$6, _p$7]);
      v_sky.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "HemisphereLight"), [16186367, 10135707, 1.55]);
      v_sky.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [v_sky.val]);
      v_sun.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "DirectionalLight"), [16774107, 2]);
      v_sun.val;
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "position");
      const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(350);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "set", [_p$8, 650, 220]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sun.val, "castShadow", true);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow"), "mapSize"), "set", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shadowSize"), [2048]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shadowSize"), [2048])]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow"), "camera");
      const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(650);
      const _tmp$9 = { _0: "left", _1: _p$9 };
      const _tmp$10 = { _0: "right", _1: 650 };
      const _tmp$11 = { _0: "top", _1: 650 };
      const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(650);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "assign", [_tmp$8, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, { _0: "bottom", _1: _p$10 }, { _0: "near", _1: 1 }, { _0: "far", _1: 2000 }], 6))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow"), "camera"), "updateProjectionMatrix", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow"), "normalBias", 0.15);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow");
      const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.00022);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "bias", _p$11);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [v_sun.val]);
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("ResizeObserver"), [v_resize.val]);
      const _tmp$14 = v__dollar.val;
      const _p$12 = "viewport";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "observe", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$12])]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_resize.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_boot.val = _p$3;
    const _p$4 = () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_renderer.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = v__dollar.val;
      const _p$6 = "viewport";
      const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$6]), "getBoundingClientRect", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "resizeScene"), [v_renderer.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height"), 2]);
      const _tmp$3 = v_cam.val;
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [1, _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "aspect", _p$7);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_cam.val, "updateProjectionMatrix", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_schedule.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_resize.val = _p$4;
    const _p$5 = (arg_0) => {
      const v_top = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => false);
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_ctrl.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
        const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_world.val);
        return _p$7;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_ctrl.val, "target"), "set", [0, 0, 0]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v_extent.val);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(1) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0.25, _M0FP36vectie14moontown_2dweb6bridge3get(v_cam.val, "aspect")]));
      const _p$8 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", [1, _p$7]));
      const v_r = _p$8;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_cam.val, "position");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      let _tmp$6;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_top)) {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(2.1);
        _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$9, 0.01]);
      } else {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.94);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(1.02);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(1.2);
        _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$9, _p$10, _p$11]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "from", [_tmp$6])]));
      const _tmp$7 = v_cam.val;
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(8);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "far", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "max", [1800, _p$9]));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_cam.val, "updateProjectionMatrix", []);
      const _tmp$9 = v_ctrl.val;
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(6);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "maxDistance", _p$10);
      const _tmp$10 = v_ctrl.val;
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "minDistance", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "max", [5, _p$11]));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ctrl.val, "update", []);
      const _tmp$12 = v__dollar.val;
      const _p$12 = "plan";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$12]);
      const _p$13 = "aria-pressed";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "setAttribute", [_p$13, v_top]);
      const _tmp$14 = v__dollar.val;
      const _p$14 = "orbit";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$14]);
      const _p$15 = "aria-pressed";
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_top);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "setAttribute", [_p$15, _p$16]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_schedule.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_reset.val = _p$5;
    const _p$6 = (v_ring, v_h, v_bottom, v_color, v_roof, arg_5) => {
      const v_court = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const v_sh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Shape"), []);
      const _p$7 = (arg_0, v_i) => {
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
        const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
          const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          return _M0FP36vectie14moontown_2dweb6bridge4call(v_sh, "lineTo", [v_x, _p$8]);
        } else {
          const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          return _M0FP36vectie14moontown_2dweb6bridge4call(v_sh, "moveTo", [v_x, _p$8]);
        }
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ring, "forEach", [_p$7]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sh, "closePath", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_court, "length"))) {
        const v_hole = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Path"), []);
        const _p$8 = (arg_0, v_i) => {
          const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
          const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
            const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
            return _M0FP36vectie14moontown_2dweb6bridge4call(v_hole, "lineTo", [v_x, _p$9]);
          } else {
            const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
            return _M0FP36vectie14moontown_2dweb6bridge4call(v_hole, "moveTo", [v_x, _p$9]);
          }
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_court, "forEach", [_p$8]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_hole, "closePath", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_sh, "holes"), "push", [v_hole]);
      }
      const v_g = _M0FP36vectie14moontown_2dweb6bridge5truth(v_h) ? _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "ExtrudeGeometry"), [v_sh, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: v_h }, { _0: "bevelEnabled", _1: false }], 2))]) : _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "ShapeGeometry"), [v_sh]);
      const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "rotateX", [_p$9]);
      const v_m = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Mesh"), [v_g, _M0FP36vectie14moontown_2dweb6bridge5truth(v_roof) ? _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat.val, [v_roof]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat.val, [v_color])]) : _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat.val, [v_color])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_m, "position"), "y", v_bottom);
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_h);
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_m, "castShadow", _p$11);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_m, "receiveShadow", true);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_world.val, "add", [v_m]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_mesh.val = _p$6;
    const _p$7 = () => {
      const v_batches = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_helper = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_face = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_finish = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$8 = (v_plan, v_edge) => {
        const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "tz"), _M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "tx")]));
        const v_yaw = _p$9;
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "elevation");
        const _p$10 = (v_u, v_y, v_w, v_h, v_role, v_depth) => {
          let v_group;
          const _p$11 = "lamp";
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_role, _p$11);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
            const _p$13 = "lit";
            v_group = _p$13;
          } else {
            const _p$13 = "glass";
            const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_role, _p$13);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$14, () => {
              const _p$15 = "sky";
              const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_role, _p$15);
              return _p$16;
            }), () => {
              const _p$15 = "reveal";
              const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_role, _p$15);
              return _p$16;
            }))) {
              const _p$15 = "glass";
              v_group = _p$15;
            } else {
              const _p$15 = "relief";
              v_group = _p$15;
            }
          }
          let v_distance;
          const _p$13 = "relief";
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_group, _p$13);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            v_distance = _p$15;
          } else {
            v_distance = v_depth;
          }
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_helper.val, "position");
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "x");
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "tx"));
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$16 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_u, _p$15));
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$16);
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "nx")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$17);
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$18);
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "z");
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "tz"));
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$20 = _tmp$10 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_u, _p$19));
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$20);
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_edge, "nz")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "set", [_tmp$7, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$21)]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_helper.val, "rotation"), "set", [0, v_yaw, 0]);
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_helper.val, "scale");
          let _tmp$13;
          const _p$22 = "relief";
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_group, _p$22);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
            _tmp$13 = v_depth;
          } else {
            _tmp$13 = 1;
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "set", [v_w, v_h, _tmp$13]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_helper.val, "updateMatrix", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_batches.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_group)), "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_helper.val, "matrix"), "clone", []), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "colors"), _M0FP36vectie14moontown_2dweb6bridge4text(v_role))])]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_plan, v_edge, _p$10]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_face.val = _p$8;
      const _p$9 = () => {
        const v_color = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Color"), []);
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_batches.val]));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$4) {
            const item_5624 = _bind$5[_];
            _L: {
              const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_5624, "0");
              const v_instances = _M0FP36vectie14moontown_2dweb6bridge3get(item_5624, "1");
              const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_instances, "length"));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
                break _L;
              }
              let v_geometry;
              const _p$11 = "relief";
              const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$11);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
                v_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "BoxGeometry"), [1, 1, 1]);
              } else {
                v_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "PlaneGeometry"), [1, 1]);
              }
              const v_mesh$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "InstancedMesh"), [v_geometry, _M0FP36vectie14moontown_2dweb6bridge3get(v_skin_materials.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), _M0FP36vectie14moontown_2dweb6bridge3get(v_instances, "length")]);
              const _p$13 = (arg_0, v_i) => {
                const v_matrix = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
                const v_tint = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
                _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh$2, "setMatrixAt", [v_i, v_matrix]);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh$2, "setColorAt", [v_i, _M0FP36vectie14moontown_2dweb6bridge4call(v_color, "set", [v_tint])]);
                return _M0FP36vectie14moontown_2dweb6bridge7missing;
              };
              _M0FP36vectie14moontown_2dweb6bridge4call(v_instances, "forEach", [_p$13]);
              const _p$14 = "relief";
              const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$14);
              _M0FP36vectie14moontown_2dweb6bridge3put(v_mesh$2, "castShadow", _p$15);
              _M0FP36vectie14moontown_2dweb6bridge3put(v_mesh$2, "receiveShadow", true);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_world.val, "add", [v_mesh$2]);
              break _L;
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_finish.val = _p$9;
      v_batches.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "relief", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "glass", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "lit", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 3));
      v_helper.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Object3D"), []);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "face", _1: v_face.val }, { _0: "finish", _1: v_finish.val }], 2));
    };
    v_facade_batch.val = _p$7;
    const _p$8 = (v_blocks) => {
      const v_fixtures = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_helper = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$9 = (v_x, v_y, v_z, v_w, v_h, v_d, v_angle, v_color) => {
        const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_fixtures.val, "has", [v_color]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_fixtures.val, "set", [v_color, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_helper.val, "position"), "set", [v_x, v_y, v_z]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_helper.val, "scale"), "set", [v_w, v_h, v_d]);
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_helper.val, "rotation");
        const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_angle);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [0, _p$11, 0]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_helper.val, "updateMatrix", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_fixtures.val, "get", [v_color]), "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_helper.val, "matrix"), "clone", [])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_box.val = _p$9;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_boot.val, []);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_clock.val, "dispose", []);
      v_clock.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_clock.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_world.val)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "remove", [v_world.val]);
        const _tmp$2 = v_world.val;
        const _p$10 = (v_o) => {
          _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "geometry"), "dispose", []);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "isInstancedMesh"))) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_o, "dispose", []);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "traverse", [_p$10]);
      }
      v_world.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Group"), []);
      v_world.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [v_world.val]);
      const v_first = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_blocks, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "base");
      const _p$10 = (v_b, v_p) => {
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0))) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_first, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) * _M0FP36vectie14moontown_2dweb6bridge6number(85130);
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$11, _p$13);
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(3)));
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_first, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) * _M0FP36vectie14moontown_2dweb6bridge6number(111045);
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _M0FP36vectie14moontown_2dweb6bridge3add(_p$14, _p$16)]);
      };
      const v_to = _p$10;
      const _p$11 = (v_b) => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "ring");
        const _p$12 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_to, [_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "base"), v_p]);
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$12]);
      };
      const v_all = _M0FP36vectie14moontown_2dweb6bridge4call(v_blocks, "flatMap", [_p$11]);
      const _p$12 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const v_xs = _M0FP36vectie14moontown_2dweb6bridge4call(v_all, "map", [_p$12]);
      const _p$13 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1));
      const v_zs = _M0FP36vectie14moontown_2dweb6bridge4call(v_all, "map", [_p$13]);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs])])), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs])])))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_cx = _p$14;
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_zs])])), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_zs])])))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_cz = _p$15;
      const _p$16 = (v_b, v_p) => {
        const v_v = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_to, [v_b, v_p]);
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cx);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cz);
        return _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18]);
      };
      const v_pos = _p$16;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs])]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs])])));
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_zs])]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_zs])])));
      v_extent.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [80, _p$17, _p$18]);
      v_extent.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Mesh");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "CircleGeometry");
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_extent.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_floor = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$19, 80]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat.val, [13490637])]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_floor, "rotation");
      const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "x", _p$21);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_floor, "position");
      const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "y", _p$22);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_floor, "receiveShadow", true);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_world.val, "add", [v_floor]);
      v_fixtures.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
      v_helper.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Object3D"), []);
      const v_facades = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_facade_batch.val, []);
      const _p$23 = (v_p, v_r) => {
        let v_yes = false;
        let v_i = 0;
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        let v_j = _p$24;
        let first_7368 = true;
        while (true) {
          if (first_7368) {
            first_7368 = false;
          } else {
            const prior = v_i;
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
            v_j = prior;
            v_j;
          }
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length"), "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
            break;
          }
          const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
          const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(v_j));
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1)), ">");
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1)), ">");
          const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$26, _p$27);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => {
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0));
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
            const _p$31 = _tmp$8 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
            const _p$33 = _tmp$9 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$32);
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$7, _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0))), "<");
            return _p$34;
          }))) {
            const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_yes);
            v_yes = _p$29;
            v_yes;
          }
          continue;
        }
        return v_yes;
      };
      const v_inside = _p$23;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_blocks);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$4) {
          const item_7530 = _bind$5[_];
          const v_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(item_7530, "ring");
          const _p$24 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pos, [_M0FP36vectie14moontown_2dweb6bridge3get(item_7530, "base"), v_p]);
          v_ring.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$24]);
          const v_roofs = _M0FP36vectie14moontown_2dweb6bridge4list([]);
          const _tmp$9 = v_mesh.val;
          const _tmp$10 = v_ring.val;
          const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, 0.42, _p$25, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_7530, "units"), "length")) ? 12241577 : 12897193]);
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_7530, "units"));
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$11 = 0;
          while (true) {
            const _$2 = _tmp$11;
            if (_$2 < _bind$7) {
              const item_7656 = _bind$8[_$2];
              const v_form = _M0FP36vectie14moontown_2dweb6bridge3get(item_7656, "0");
              const v_height = _M0FP36vectie14moontown_2dweb6bridge3get(item_7656, "1");
              const v_points = _M0FP36vectie14moontown_2dweb6bridge3get(item_7656, "2");
              const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_7656, "3");
              const _p$26 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pos, [_M0FP36vectie14moontown_2dweb6bridge3get(item_7530, "base"), v_p]);
              const v_whole = _M0FP36vectie14moontown_2dweb6bridge4call(v_points, "map", [_p$26]);
              const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildingBands"), [v_id, v_whole, v_height]));
              const _bind$10 = _bind$9.len;
              const _bind$11 = _bind$9.buf;
              let _tmp$12 = 0;
              while (true) {
                const _$3 = _tmp$12;
                if (_$3 < _bind$10) {
                  const item_7751 = _bind$11[_$3];
                  _L: {
                    const v_d = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
                    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(item_7751, "shape", [v_whole]);
                    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(item_7751, "height");
                    const v_plan = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "facadePlan"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id"), v_form, v_h, v_r, v_id]);
                    _M0FP36vectie14moontown_2dweb6bridge4call(v_roofs, "push", [v_r]);
                    let v_court;
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_7530, "courts"), _M0FP36vectie14moontown_2dweb6bridge4text(v_id)))) {
                      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "decodeStudyRing"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_7530, "courts"), _M0FP36vectie14moontown_2dweb6bridge4text(v_id))]);
                      const _p$27 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pos, [_M0FP36vectie14moontown_2dweb6bridge3get(item_7530, "base"), v_p]);
                      v_court = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "map", [_p$27]);
                    } else {
                      v_court = _M0FP36vectie14moontown_2dweb6bridge4list([]);
                    }
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mesh.val, [v_r, v_h, 0, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "colors"), "wall"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "colors"), "roof"), v_court]);
                    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "edges"));
                    const _bind$13 = _bind$12.len;
                    const _bind$14 = _bind$12.buf;
                    let _tmp$13 = 0;
                    while (true) {
                      const _$4 = _tmp$13;
                      if (_$4 < _bind$13) {
                        const item_8046 = _bind$14[_$4];
                        _M0FP36vectie14moontown_2dweb6bridge4call(v_facades, "face", [v_plan, item_8046]);
                        _tmp$13 = _$4 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "family");
                    const _p$27 = "xingke";
                    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$27);
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
                      const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "solarRows"), [v_plan, v_r]));
                      const _bind$16 = _bind$15.len;
                      const _bind$17 = _bind$15.buf;
                      let _tmp$15 = 0;
                      while (true) {
                        const _$4 = _tmp$15;
                        if (_$4 < _bind$16) {
                          const item_8136 = _bind$17[_$4];
                          const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(item_8136, "0");
                          const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(item_8136, "1");
                          const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(item_8136, "2");
                          const v_d$2 = _M0FP36vectie14moontown_2dweb6bridge3get(item_8136, "3");
                          const _tmp$16 = v_box.val;
                          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, _M0FP36vectie14moontown_2dweb6bridge4text(0)))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(v_h, 0.16);
                          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, _M0FP36vectie14moontown_2dweb6bridge4text(1)))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
                          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
                          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "hypot", [_p$31, _p$32]);
                          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_d$2, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
                          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_d$2, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
                          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "hypot", [_p$33, _p$34]);
                          const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
                          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
                          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$29, _tmp$17, _p$30, _tmp$19, 0.28, _tmp$21, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "atan2", [_p$35, _p$36]), 4677222]);
                          _tmp$15 = _$4 + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      break _L;
                    }
                    const _p$29 = (v_a, v_p) => {
                      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0));
                      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0))) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length"));
                      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$30);
                      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1));
                      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length"));
                      return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$16, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$31)]);
                    };
                    const v_center = _M0FP36vectie14moontown_2dweb6bridge4call(v_r, "reduce", [_p$29, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0])]);
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_court, "length"), () => {
                      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_inside, [v_center, v_r]));
                      return _p$30;
                    }))) {
                      break _L;
                    }
                    const _p$30 = (v_x, v_z) => {
                      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
                      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "edges");
                      const _p$31 = (v_e) => {
                        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "len");
                        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "x"));
                        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "tx"));
                        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "z"));
                        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "tz"));
                        const v_u = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "min", [_tmp$20, _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, _p$35)])]);
                        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "x"));
                        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36);
                        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_u) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "tx"));
                        const _p$38 = _tmp$22 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$37);
                        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "z"));
                        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39);
                        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_u) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "tz"));
                        const _p$41 = _tmp$23 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$40);
                        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "hypot", [_p$38, _p$41]);
                      };
                      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "map", [_p$31])])]));
                    };
                    const v_clearance_at = _p$30;
                    const v_clearance = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clearance_at, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_center])]));
                    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_clearance, 2.7, "<");
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
                      break _L;
                    }
                    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "edges");
                    const _p$32 = (v_a, v_b) => {
                      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "len"), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "len"), ">");
                      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
                        return v_a;
                      } else {
                        return v_b;
                      }
                    };
                    const v_axis = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "reduce", [_p$32]);
                    const v_yaw = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_axis, "tz"), _M0FP36vectie14moontown_2dweb6bridge3get(v_axis, "tx")]);
                    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "family");
                    const _p$33 = "robotics";
                    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _p$33);
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
                      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_axis, "len")) / _M0FP36vectie14moontown_2dweb6bridge6number(13);
                      const v_spacing = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "min", [4, _p$35]);
                      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
                      let v_i = _p$36;
                      let first_9092 = true;
                      while (true) {
                        if (first_9092) {
                          first_9092 = false;
                        } else {
                          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                          v_i;
                        }
                        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 2, "<=");
                        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
                          break;
                        }
                        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_center, _M0FP36vectie14moontown_2dweb6bridge4text(0));
                        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spacing);
                        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_axis, "tx"));
                        const v_x = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$18, _p$39);
                        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_center, _M0FP36vectie14moontown_2dweb6bridge4text(1));
                        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spacing);
                        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_axis, "tz"));
                        const v_z = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$19, _p$41);
                        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_clearance_at, [v_x, v_z]), 2.12, ">");
                        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$42, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inside, [_M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_z]), v_r])))) {
                          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_h, 0.17), v_z, 2.1, 0.32, 3.65, v_yaw, 4415341]);
                        }
                        continue;
                      }
                      break _L;
                    }
                    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_clearance) * _M0FP36vectie14moontown_2dweb6bridge6number(1.4);
                    let _tmp$18;
                    const _p$36 = "homes";
                    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_form, _p$36);
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
                      _tmp$18 = 7;
                    } else {
                      _tmp$18 = 11;
                    }
                    const v_w = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "min", [_p$35, _tmp$18]);
                    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_clearance) * _M0FP36vectie14moontown_2dweb6bridge6number(0.85);
                    v_d.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "min", [_p$38, 5]);
                    let v_tall;
                    const _p$39 = "homes";
                    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_form, _p$39);
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
                      v_tall = 1.65;
                    } else {
                      v_tall = 1.18;
                    }
                    const _tmp$20 = v_box.val;
                    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_center, _M0FP36vectie14moontown_2dweb6bridge4text(0));
                    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tall) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_tmp$21, _M0FP36vectie14moontown_2dweb6bridge3add(v_h, _p$41), _M0FP36vectie14moontown_2dweb6bridge3get(v_center, _M0FP36vectie14moontown_2dweb6bridge4text(1)), v_w, v_tall, v_d.val, v_yaw, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "colors"), "base")]);
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_center, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_h, 0.09), v_tall), _M0FP36vectie14moontown_2dweb6bridge3get(v_center, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3add(v_w, 0.18), 0.18, _M0FP36vectie14moontown_2dweb6bridge3add(v_d.val, 0.18), v_yaw, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "colors"), "trim")]);
                    break _L;
                  }
                  _tmp$12 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$11 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_7530, "units"), "length"))) {
            const v_p = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_shrink.val, [v_ring.val, 0.89]);
            let v_j = 0;
            let first_9707 = true;
            while (true) {
              if (first_9707) {
                first_9707 = false;
              } else {
                v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
                v_j;
              }
              const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "length"), "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
                break;
              }
              const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_j));
              const _p$27 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "length")));
              const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(_p$27));
              const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
              const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "hypot", [_p$28, _p$29])) / _M0FP36vectie14moontown_2dweb6bridge6number(18);
              const v_n = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "floor", [_p$30]);
              let v_k = 0;
              let first_9817 = true;
              while (true) {
                if (first_9817) {
                  first_9817 = false;
                } else {
                  v_k = _M0FP36vectie14moontown_2dweb6bridge3add(v_k, 1);
                  v_k;
                }
                const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_k, v_n, "<");
                if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
                  break;
                }
                const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_k, 0.5)) / _M0FP36vectie14moontown_2dweb6bridge6number(v_n);
                const v_t = _p$32;
                const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0));
                const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
                const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
                const v_x = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$14, _p$34);
                const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1));
                const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
                const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
                const v_z = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$36);
                const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_inside, [_M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_z]), v_ring.val]));
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$37, () => {
                  const _p$38 = (v_r) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inside, [_M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_z]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_shrink.val, [v_r, 1.22])]);
                  return _M0FP36vectie14moontown_2dweb6bridge4call(v_roofs, "some", [_p$38]);
                }))) {
                  continue;
                }
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_x, 1.05, v_z, 0.43, 1.8, 0.43, 0, 8680538]);
                const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "IcosahedronGeometry");
                const _p$38 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_k), _M0FP36vectie14moontown_2dweb6bridge6number(3));
                const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
                const v_g = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [_M0FP36vectie14moontown_2dweb6bridge3add(2, _p$39), 0]);
                const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Mesh");
                const _tmp$18 = v_mat.val;
                const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([7442538, 8560241, 6850408]);
                const _p$40 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_k), _M0FP36vectie14moontown_2dweb6bridge6number(3));
                const v_tree = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$17, [v_g, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$19, _M0FP36vectie14moontown_2dweb6bridge4text(_p$40))])]);
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_tree, "position"), "set", [v_x, 3.05, v_z]);
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_tree, "scale"), "set", [1, 1.18, 1]);
                _M0FP36vectie14moontown_2dweb6bridge3put(v_tree, "castShadow", true);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_world.val, "add", [v_tree]);
                continue;
              }
              continue;
            }
          }
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_fixtures.val);
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$7) {
          const item_10223 = _bind$8[_];
          const v_color = _M0FP36vectie14moontown_2dweb6bridge3get(item_10223, "0");
          const v_instances = _M0FP36vectie14moontown_2dweb6bridge3get(item_10223, "1");
          const v_m = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "BoxGeometry"), [1, 1, 1]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat.val, [v_color]), _M0FP36vectie14moontown_2dweb6bridge3get(v_instances, "length")]);
          const _p$24 = (v_x, v_i) => _M0FP36vectie14moontown_2dweb6bridge4call(v_m, "setMatrixAt", [v_i, v_x]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_instances, "forEach", [_p$24]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_m, "receiveShadow", true);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_world.val, "add", [v_m]);
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_facades, "finish", []);
      const _tmp$9 = v_streets.val;
      const _p$24 = (v_v) => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "k"), _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id"));
        return _p$25;
      };
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "filter", [_p$24]);
      const _p$25 = (v_v) => {
        const object_10500 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_10500, v_v]);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "p");
        const _p$26 = (arg_0) => {
          const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
          const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cx);
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cz);
          return _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28]);
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(object_10500, "p", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$26]));
        return object_10500;
      };
      const v_mapped = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$25]);
      let v_roads;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_mapped, "length"))) {
        v_roads = v_mapped;
      } else {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "frontage");
        const _p$26 = (v_b) => {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "ring");
          const _p$27 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pos, [_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "base"), v_p]);
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "map", [_p$27]);
        };
        v_roads = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moontown_2dweb6bridge4call(v_blocks, "map", [_p$26])]);
      }
      const _p$26 = (v_r) => {
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "p"), "length"), 2, ">=");
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$27, () => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "closed"), () => {
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "p");
          const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "at", [_p$28]), _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "p"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(0)));
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "p");
          const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "at", [_p$30]), _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "p"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "hypot", [_p$29, _p$31]), 60, ">");
          return _p$32;
        }));
      };
      const v_crossing = _M0FP36vectie14moontown_2dweb6bridge4call(v_roads, "find", [_p$26]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_crossing)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_crossing, "signal", true);
      }
      v_life.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "streetLife"), [v_roads, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "surface", _1: true }], 1))]);
      v_life.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_world.val, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_life.val, "root")]);
      v_clock.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "runStreet"), [v_life.val, v_canvas.val, v_schedule.val]);
      v_clock.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_clock.val, "pause", [v_paused.val]);
      const _tmp$11 = v__dollar.val;
      const _p$27 = "viewport";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$27]), "dataset"), "traffic", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_life.val, "count")]));
      const _tmp$12 = v__dollar.val;
      const _p$28 = "viewport";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$28]), "dataset");
      let _tmp$14;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_mapped, "length"))) {
        const _p$29 = "osm";
        _tmp$14 = _p$29;
      } else {
        const _p$29 = "study";
        _tmp$14 = _p$29;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "streets", _tmp$14);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lighting.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_resize.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset.val, []);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
      const _p$29 = "unit";
      const v_requested = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "get", [_p$29]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_requested)) {
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_blocks);
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$16 = 0;
        while (true) {
          const _ = _tmp$16;
          if (_ < _bind$10) {
            const item_11130 = _bind$11[_];
            _L: {
              const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(item_11130, "units");
              const _p$30 = (v_row) => {
                const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, _M0FP36vectie14moontown_2dweb6bridge4text(3)), v_requested);
                return _p$31;
              };
              const v_u = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "find", [_p$30]);
              const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_u);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
                break _L;
              }
              const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_u, _M0FP36vectie14moontown_2dweb6bridge4text(2));
              const _p$32 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pos, [_M0FP36vectie14moontown_2dweb6bridge3get(item_11130, "base"), v_p]);
              const v_ps = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "map", [_p$32]);
              const _p$33 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0));
              const v_xs$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_ps, "map", [_p$33]);
              const _p$34 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1));
              const v_zs$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_ps, "map", [_p$34]);
              const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs$2])])), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs$2])])))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const v_x = _p$35;
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_zs$2])])), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_zs$2])])))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const v_z = _p$36;
              const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_u, _M0FP36vectie14moontown_2dweb6bridge4text(1));
              const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs$2])]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs$2])])));
              const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_zs$2])]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_zs$2])])));
              const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "max", [45, _tmp$20, _p$37, _p$38])) * _M0FP36vectie14moontown_2dweb6bridge6number(1.75);
              const v_d = _p$39;
              const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_ctrl.val, "target");
              const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, _M0FP36vectie14moontown_2dweb6bridge4text(1))) * _M0FP36vectie14moontown_2dweb6bridge6number(0.33);
              _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "set", [v_x, _p$40, v_z]);
              const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(v_cam.val, "position");
              const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_d);
              const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, _M0FP36vectie14moontown_2dweb6bridge4text(1))) * _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
              _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "set", [_tmp$23, _M0FP36vectie14moontown_2dweb6bridge3add(_p$41, v_d), _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_d)]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_ctrl.val, "update", []);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_schedule.val, []);
              break;
            }
            _tmp$16 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_model.val = _p$8;
    const _p$9 = () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_world.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "background"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_night.val) ? 4216679 : 15133928]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_sky.val, "color"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_night.val) ? 11718367 : 16186367]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sky.val, "intensity", _M0FP36vectie14moontown_2dweb6bridge5truth(v_night.val) ? 0.68 : 1.55);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "color"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_night.val) ? 11978974 : 16774107]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sun.val, "intensity", _M0FP36vectie14moontown_2dweb6bridge5truth(v_night.val) ? 0.69 : 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_skin_materials.val, "lit"), "emissiveIntensity", _M0FP36vectie14moontown_2dweb6bridge5truth(v_night.val) ? 0.86 : 0);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_life.val, "night", [v_night.val]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "shadowMap"), "needsUpdate", true);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_schedule.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_lighting.val = _p$9;
    const _p$10 = (v_id, v_icon, v_label, v_pressed) => {
      const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_id]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon"), [v_icon])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "title", v_label);
      const _p$11 = "aria-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$11, v_label]);
      const _p$12 = "aria-pressed";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$12, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_pressed])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_action.val = _p$10;
    const _p$11 = (v_id) => {
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6global("parent"), _M0FP36vectie14moontown_2dweb6bridge6global("window"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [v_id]));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state");
      const _p$13 = "";
      const _p$14 = "#";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "replaceState", [_tmp$3, _p$13, _M0FP36vectie14moontown_2dweb6bridge3add(_p$14, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [v_id]))]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_jump.val = _p$11;
    const _p$12 = () => {
      const v_blocks = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_clock.val, "dispose", []);
      v_clock.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_clock.val;
      v_life.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_life.val;
      const v_id = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("decodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash"), "slice", [1])]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_db.val, "catalog"), "projects");
      const _p$13 = (v_p) => {
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id"), v_id);
        return _p$14;
      };
      v_site.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$13]), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_db.val, "catalog"), "projects"), _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      v_site.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_options.val, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id"));
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_db.val, "blocks");
      const _p$14 = (v_b) => {
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "key"), _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id"));
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "units"), "length"));
      };
      v_blocks.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$14]);
      const _tmp$4 = v__dollar.val;
      const _p$15 = "title";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$15]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "name"));
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "name");
      const _p$16 = " · MoonTown";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "title", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$16));
      const _tmp$7 = v__dollar.val;
      const _p$17 = "note";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$17]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "note"));
      const _tmp$8 = v__dollar.val;
      const _p$18 = "gap";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$18]), "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "gap"), () => {
        const _p$19 = "";
        return _p$19;
      }));
      const _tmp$9 = v__dollar.val;
      const _p$19 = "gap";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$19]);
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "gap"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "hidden", _p$20);
      const _tmp$11 = v__dollar.val;
      const _p$21 = "sources";
      const v_sources = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$21]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sources, "replaceChildren", []);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "refs"), "entries", []));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$4) {
          const item_12756 = _bind$5[_];
          const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_12756, "0");
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_12756, "1");
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$22 = "a";
          const v_a = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "createElement", [_p$22]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "href", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_db.val, "catalog"), "sources"), _M0FP36vectie14moontown_2dweb6bridge4text(v_key)));
          const _p$23 = "_blank";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "target", _p$23);
          const _p$24 = "noopener noreferrer";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "rel", _p$24);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_source_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), () => {
            const _p$25 = "p";
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(v_key, "startsWith", [_p$25]), () => {
              const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
              const _p$26 = "^p\\d+$";
              const _p$27 = "";
              return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_p$26, _p$27]), "test", [v_key]);
            }))) {
              const _p$26 = "科创平台 · 项目资料";
              return _p$26;
            } else {
              const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
                const _p$27 = "集团官网 · 项目资料";
                return _p$27;
              } else {
                const _p$27 = "项目依据 ";
                return _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1));
              }
            }
          }));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_sources, "append", [v_a]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$13 = v__dollar.val;
      const _p$22 = "credit";
      const v_credit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$22]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_credit, "replaceChildren", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_blocks.val, "length"))) {
        const _p$23 = "楼高、立面、灯光与车流为示意；方案项目的临街道路按地块外缘示意。";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_credit, "append", [_p$23]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_blocks.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "base"), _M0FP36vectie14moontown_2dweb6bridge4text(0)))) {
          const _p$24 = "© OpenStreetMap contributors";
          const _p$25 = "https://www.openstreetmap.org/copyright";
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25])]);
          const _p$26 = "Esri · World Imagery";
          const _p$27 = "https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9";
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27])]);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          let _tmp$17;
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id");
          const _p$28 = "tugou";
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$28);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
            const _p$30 = "Overture · Qian Shi 等（CC BY 4.0）";
            const _p$31 = "https://docs.overturemaps.org/attribution/";
            _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31])]);
          } else {
            _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$14, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "from", [_tmp$17])])));
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$19 = 0;
          while (true) {
            const _ = _tmp$19;
            if (_ < _bind$7) {
              const item_13193 = _bind$8[_];
              const v_t = _M0FP36vectie14moontown_2dweb6bridge3get(item_13193, "0");
              const v_url = _M0FP36vectie14moontown_2dweb6bridge3get(item_13193, "1");
              const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
              const _p$30 = "a";
              const v_a = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "createElement", [_p$30]);
              _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "textContent", v_t);
              _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "href", v_url);
              const _p$31 = "_blank";
              _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "target", _p$31);
              const _p$32 = "noopener noreferrer";
              _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "rel", _p$32);
              const _p$33 = " · ";
              _M0FP36vectie14moontown_2dweb6bridge4call(v_credit, "append", [_p$33, v_a]);
              _tmp$19 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
      }
      const _tmp$14 = v__dollar.val;
      const _p$23 = "host";
      const v_host = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$23]);
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "reuse"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "host")));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_host, "hidden", _p$24);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_host, "href", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "reuse"), () => {
        const _p$25 = "#";
        return _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "host"), () => {
          const _p$26 = "";
          return _p$26;
        }));
      }));
      let _tmp$15;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "reuse"))) {
        const _p$25 = "打开完整 3D";
        _tmp$15 = _p$25;
      } else {
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id");
        const _p$25 = "bio";
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _p$25);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
          const _p$27 = "查看未来公元";
          _tmp$15 = _p$27;
        } else {
          const _p$27 = "查看所在园区";
          _tmp$15 = _p$27;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_host, "textContent", _tmp$15);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$25 = "[data-extra-host]";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "querySelectorAll", [_p$25]);
      const _p$26 = (v_el) => _M0FP36vectie14moontown_2dweb6bridge4call(v_el, "remove", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "forEach", [_p$26]);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "hosts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$27 = (v_k) => {
        const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_k, _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "host"));
        return _p$28;
      };
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "filter", [_p$27]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$19 = 0;
      while (true) {
        const _ = _tmp$19;
        if (_ < _bind$7) {
          const item_13885 = _bind$8[_];
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$28 = "a";
          const v_link = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "createElement", [_p$28]);
          const _p$29 = "viewer-link";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "className", _p$29);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_link, "dataset"), "extraHost", item_13885);
          const _p$30 = "#";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, item_13885));
          const _p$31 = "查看";
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_db.val, "catalog"), "projects");
          const _p$32 = (v_p) => {
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id"), item_13885);
            return _p$33;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_p$31, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "find", [_p$32]), "name")));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_host, "after", [v_link]);
          _tmp$19 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let v_town;
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6global("parent"), _M0FP36vectie14moontown_2dweb6bridge6global("window"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        v_town = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("parent"), "__townLandmarkPainter");
      } else {
        v_town = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      }
      const _tmp$20 = v__dollar.val;
      const _p$29 = "locate";
      const v_locate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$29]);
      const _tmp$21 = v__dollar.val;
      const _p$30 = "xingke-tour";
      let v_tour = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$30]);
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_tour);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$32 = "a";
        v_tour = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "createElement", [_p$32]);
        v_tour;
        const _tmp$23 = v_tour;
        const _p$33 = "xingke-tour";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "id", _p$33);
        const _tmp$24 = v_tour;
        const _p$34 = "viewer-link";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "className", _p$34);
        const _tmp$25 = v_tour;
        const _p$35 = "能源谷漫游";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "textContent", _p$35);
        const _tmp$26 = v_tour;
        const _p$36 = "wlxk.html";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "href", _p$36);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_locate, "before", [v_tour]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_town, "openXingkeTour"))) {
          const _tmp$27 = v_tour;
          const _p$37 = (v_e) => {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_town, "openXingkeTour", []);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "onclick", _p$37);
        }
      }
      const _tmp$22 = v_tour;
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id");
      const _p$32 = "xingke";
      const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$23, _p$32);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "hidden", _p$33);
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_town);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_locate, "hidden", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$34, () => {
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "pathname");
        const _p$35 = "/landmark-studio/";
        const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "includes", [_p$35]));
        return _p$36;
      }));
      const _p$35 = "../?view=overview&district=";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_locate, "href", _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id")])));
      let _tmp$24;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_town)) {
        const _p$36 = (v_e) => {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_town, "visitDistrict", [_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id")]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _tmp$24 = _p$36;
      } else {
        _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_locate, "onclick", _tmp$24);
      const _tmp$25 = v__dollar.val;
      const _p$36 = "street-walk";
      let v_walk = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$36]);
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_walk);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$38 = "button";
        v_walk = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "createElement", [_p$38]);
        v_walk;
        const _tmp$27 = v_walk;
        const _p$39 = "street-walk";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "id", _p$39);
        const _tmp$28 = v_walk;
        const _p$40 = "从未来中心走到街边";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "textContent", _p$40);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_locate, "after", [v_walk]);
      }
      const _tmp$26 = v_walk;
      const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_town, "canWalkDistrict", [_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id")]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "hidden", _p$38);
      const _tmp$27 = v_walk;
      const _p$39 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(v_town, "walkDistrict", [_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "id")]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "onclick", _p$39);
      const _tmp$28 = v__dollar.val;
      const _p$40 = "state";
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$40]);
      let _tmp$30;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "reuse"))) {
        const _p$41 = "已有建筑模型";
        _tmp$30 = _p$41;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "host"))) {
          const _p$41 = "入驻空间";
          _tmp$30 = _p$41;
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_blocks.val, "length"))) {
            let _tmp$31;
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_blocks.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "base"), _M0FP36vectie14moontown_2dweb6bridge4text(0)))) {
              const _p$41 = "影像研究";
              _tmp$31 = _p$41;
            } else {
              const _p$41 = "方案研究";
              _tmp$31 = _p$41;
            }
            const _tmp$32 = _tmp$31;
            const _p$41 = " · ";
            const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$32, _p$41);
            const _tmp$34 = v_blocks.val;
            const _p$42 = (v_n, v_b) => _M0FP36vectie14moontown_2dweb6bridge3add(v_n, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "units"), "length"));
            const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$33, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "reduce", [_p$42, 0]));
            const _p$43 = " 座";
            _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$35, _p$43);
          } else {
            const _p$41 = "待核验";
            _tmp$30 = _p$41;
          }
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "textContent", _tmp$30);
      const _tmp$31 = v__dollar.val;
      const _p$41 = "tools";
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$41]);
      const _tmp$33 = v_canvas.val;
      const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_blocks.val, "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "hidden", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "hidden", _p$42));
      const _tmp$34 = v__dollar.val;
      const _p$43 = "empty";
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$43]);
      const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_blocks.val, "length"));
      const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "hidden", _p$45);
      const _tmp$36 = v__dollar.val;
      const _p$46 = "empty";
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_p$46]);
      let _tmp$38;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "reuse"))) {
        const _p$47 = "使用已有建筑模型";
        _tmp$38 = _p$47;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "host"))) {
          const _p$47 = "沿用所在建筑";
          _tmp$38 = _p$47;
        } else {
          _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site.val, "gap"), () => {
            const _p$47 = "尚无可核验楼位";
            return _p$47;
          });
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "textContent", _tmp$38);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_blocks.val, "length"))) {
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_model.val, [v_blocks.val]);
          return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
        });
        if (_bind$9.$tag === 1) {
          const _Ok = _bind$9;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return _result;
          }
        } else {
          const _Err = _bind$9;
          const _failure = _Err._0;
          const _tmp$39 = v__dollar.val;
          const _p$47 = "empty";
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$47]), "hidden", false);
          const _tmp$40 = v__dollar.val;
          const _p$48 = "empty";
          const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$48]);
          const _p$49 = "此设备无法显示 3D，可在资料中查看项目。";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "textContent", _p$49);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [_failure]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show.val = _p$12;
    const _p$13 = () => {
      const _tmp$2 = v_action.val;
      const _p$14 = "dusk";
      const _p$15 = "moon";
      const _p$16 = "夜景";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$14, _p$15, _p$16, v_night.val]);
      const _tmp$3 = v_action.val;
      const _p$17 = "motion";
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val)) {
        const _p$18 = "play";
        _tmp$4 = _p$18;
      } else {
        const _p$18 = "pause";
        _tmp$4 = _p$18;
      }
      const _tmp$5 = _tmp$4;
      let _tmp$6;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val)) {
        const _p$18 = "继续车流";
        _tmp$6 = _p$18;
      } else {
        const _p$18 = "暂停车流";
        _tmp$6 = _p$18;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$17, _tmp$5, _tmp$6, v_paused.val]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_scene_actions.val = _p$13;
    const _p$14 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
    v__dollar.val = _p$14;
    const _tmp$2 = v__dollar.val;
    const _p$15 = "place";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$15]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    v_options.val = _tmp$3;
    const _tmp$4 = v__dollar.val;
    const _p$16 = "scene";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$16]);
    let _tmp$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$5 = _ok._0;
    } else {
      return _bind$4;
    }
    v_canvas.val = _tmp$5;
    v_streets.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    v_life.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_clock.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_sky.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_sun.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_night.val = false;
    v_paused.val = false;
    v_db.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_site.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_renderer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_scene.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_cam.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_ctrl.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_world.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_extent.val = 150;
    v_frame.val = false;
    const _p$17 = "二期 1 号厂房 · 交付实景";
    const _tmp$6 = { _0: "xingkeHandover", _1: _p$17 };
    const _p$18 = "园区投运 · 楼栋规模";
    const _tmp$7 = { _0: "xingkeOpening", _1: _p$18 };
    const _p$19 = "一期 · 用地四至";
    const _tmp$8 = { _0: "xingkePhase1", _1: _p$19 };
    const _p$20 = "二期 · 用地四至";
    const _tmp$9 = { _0: "xingkePhase2", _1: _p$20 };
    const _p$21 = "A21 · 验收总平";
    const _tmp$10 = { _0: "visionPlan", _1: _p$21 };
    const _p$22 = "Esri · 参考影像";
    const _tmp$11 = { _0: "siteImagery", _1: _p$22 };
    const _p$23 = "0029 · 总平图";
    const _tmp$12 = { _0: "z29Layout", _1: _p$23 };
    const _p$24 = "0055 · 总平图";
    const _tmp$13 = { _0: "z55Layout", _1: _p$24 };
    const _p$25 = "0002、0003 · 联合总平图";
    const _tmp$14 = { _0: "southLayout", _1: _p$25 };
    const _p$26 = "集团 · 星寰项目进展";
    const _tmp$15 = { _0: "stars", _1: _p$26 };
    const _p$27 = "寰宇未来 · 总平图";
    const _tmp$16 = { _0: "hyPlan", _1: _p$27 };
    const _p$28 = "0077 宗 · 总平图";
    const _tmp$17 = { _0: "gy77", _1: _p$28 };
    const _p$29 = "0078 宗 · 总平图";
    const _tmp$18 = { _0: "gy78", _1: _p$29 };
    const _p$30 = "星耀未来 · 总平图";
    const _tmp$19 = { _0: "xyPlan", _1: _p$30 };
    const _p$31 = "北京市 · 交通影响意见";
    const _tmp$20 = { _0: "hyDecision", _1: _p$31 };
    const _p$32 = "北京市 · 规划许可";
    const _tmp$21 = { _0: "gyDecision", _1: _p$32 };
    const _p$33 = "北京市 · 规划文件";
    const _tmp$22 = { _0: "xyDecision", _1: _p$33 };
    const _p$34 = "北京市 · 供地审核附图（第 10 页）";
    const _tmp$23 = { _0: "southPlan", _1: _p$34 };
    const _p$35 = "北京市 · 工程公告";
    const _tmp$24 = { _0: "southDecision", _1: _p$35 };
    const _p$36 = "北京市 · 项目与配套";
    const _tmp$25 = { _0: "west2", _1: _p$36 };
    const _p$37 = "北京市 · 方案设计";
    const _tmp$26 = { _0: "west55", _1: _p$37 };
    const _p$38 = "集团 · 产城空间";
    const _tmp$27 = { _0: "property", _1: _p$38 };
    const _p$39 = "北京市 · 未来科学城";
    const _tmp$28 = { _0: "municipal", _1: _p$39 };
    const _p$40 = "集团合作住宅";
    const _tmp$29 = { _0: "housing", _1: _p$40 };
    const _p$41 = "集团产业项目";
    const _tmp$30 = { _0: "group", _1: _p$41 };
    const _p$42 = "星科 · 公开总平图";
    const _tmp$31 = { _0: "starplan", _1: _p$42 };
    const _p$43 = "机器人园 · 公开鸟瞰图";
    const _tmp$32 = { _0: "robotref", _1: _p$43 };
    const _p$44 = "北京市 · 入驻楼号";
    const _tmp$33 = { _0: "biosites", _1: _p$44 };
    const _p$45 = "安置房项目资料";
    const _tmp$34 = { _0: "relocation", _1: _p$45 };
    const _p$46 = "北四村规划许可";
    const _tmp$35 = { _0: "beisi", _1: _p$46 };
    const _p$47 = "安置房核准批复";
    const _tmp$36 = { _0: "innovation", _1: _p$47 };
    const _p$48 = "规划设计公告";
    const _tmp$37 = { _0: "newbuild", _1: _p$48 };
    const _p$49 = "云谷楼宇资料";
    const _tmp$38 = { _0: "cloud", _1: _p$49 };
    const _p$50 = "慧园交付资料";
    v_source_names.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, { _0: "delivery", _1: _p$50 }], 34));
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    let v_material;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_material = _ok._0;
    } else {
      return _bind$5;
    }
    const _p$51 = (v_c) => {
      const _p$52 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_material, "has", [v_c]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_material, "set", [v_c, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_c }, { _0: "roughness", _1: 0.83 }, { _0: "metalness", _1: 0.04 }], 3))])]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_material, "get", [v_c]);
    };
    v_mat.val = _p$51;
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$40 = v_source_names.val;
    const _p$52 = "开发商 · 楼号位置与层数";
    const _tmp$41 = { _0: "yiDrawings", _1: _p$52 };
    const _p$53 = "设计方 · 逸园立面实景";
    const _tmp$42 = { _0: "yiArchitect", _1: _p$53 };
    const _p$54 = "二期 1 号厂房 · 竣工实景";
    const _tmp$43 = { _0: "xingkeHandover", _1: _p$54 };
    const _p$55 = "慧园 · 住宅层数";
    const _tmp$44 = { _0: "huiSale", _1: _p$55 };
    const _p$56 = "砚园 · 配售公告";
    const _tmp$45 = { _0: "yanSale", _1: _p$56 };
    const _p$57 = "设计方 · 1 号楼四向立面";
    const _tmp$46 = { _0: "blueArchitect", _1: _p$57 };
    const _p$58 = "设计方 · 楼群与幕墙";
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$39, "assign", [_tmp$40, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, { _0: "crArchitect", _1: _p$58 }], 7))]);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _p$59 = (v_ring, v_k) => {
      const _p$60 = (v_a, v_p) => {
        const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0))) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ring, "length"));
        const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$47, _p$61);
        const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ring, "length"));
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$48, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$49, _p$62)]);
      };
      const v_c = _M0FP36vectie14moontown_2dweb6bridge4call(v_ring, "reduce", [_p$60, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0])]);
      const _p$61 = (v_p) => {
        const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge3get(v_c, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$62) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
        const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$47, _p$63);
        const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge3get(v_c, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$64) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$48, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$49, _p$65)]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_ring, "map", [_p$61]);
    };
    v_shrink.val = _p$59;
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16777215 }, { _0: "roughness", _1: 0.81 }], 2))]);
    let _tmp$47;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$47 = _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$48 = { _0: "relief", _1: _tmp$47 };
    const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16777215 }, { _0: "roughness", _1: 0.31 }, { _0: "metalness", _1: 0.16 }, { _0: "side", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "DoubleSide") }], 4))]);
    let _tmp$49;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$49 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$50 = { _0: "glass", _1: _tmp$49 };
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16777215 }, { _0: "roughness", _1: 0.34 }, { _0: "metalness", _1: 0.12 }, { _0: "side", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "DoubleSide") }, { _0: "emissive", _1: 16760182 }, { _0: "emissiveIntensity", _1: 0 }], 6))]);
    let _tmp$51;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$51 = _ok._0;
    } else {
      return _bind$9;
    }
    v_skin_materials.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$48, _tmp$50, { _0: "lit", _1: _tmp$51 }], 3));
    const _tmp$52 = v__dollar.val;
    const _p$60 = "dusk";
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$52, [_p$60]);
    let _tmp$53;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$53 = _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$54 = _tmp$53;
    const _p$61 = () => {
      const _p$62 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_night.val);
      v_night.val = _p$62;
      v_night.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lighting.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_scene_actions.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$54, "onclick", _p$61);
    const _tmp$55 = v__dollar.val;
    const _p$62 = "motion";
    const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$55, [_p$62]);
    let _tmp$56;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$56 = _ok._0;
    } else {
      return _bind$11;
    }
    const _tmp$57 = _tmp$56;
    const _p$63 = () => {
      const _p$64 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val);
      v_paused.val = _p$64;
      v_paused.val;
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_clock.val, "pause", [v_paused.val]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_scene_actions.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "onclick", _p$63);
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_scene_actions.val, []);
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
    const _tmp$58 = v_options.val;
    const _p$64 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_jump.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_options.val, "value")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "onchange", _p$64);
    const _tmp$59 = v__dollar.val;
    const _p$65 = "orbit";
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$59, [_p$65]);
    let _tmp$60;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _tmp$60 = _ok._0;
    } else {
      return _bind$13;
    }
    const _tmp$61 = _tmp$60;
    const _p$66 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$61, "onclick", _p$66);
    const _tmp$62 = v__dollar.val;
    const _p$67 = "plan";
    const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$62, [_p$67]);
    let _tmp$63;
    if (_bind$14.$tag === 1) {
      const _ok = _bind$14;
      _tmp$63 = _ok._0;
    } else {
      return _bind$14;
    }
    const _tmp$64 = _tmp$63;
    const _p$68 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset.val, [true]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$64, "onclick", _p$68);
    const _tmp$65 = v_canvas.val;
    const _p$69 = (v_e) => {
      const _p$70 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_ctrl.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$70)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
      const _p$71 = "Home";
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$66, _p$71);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$72)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset.val, []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
      const _p$73 = "Arrow";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$67, "startsWith", [_p$73]))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
        const v_off = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_cam.val, "position"), "clone", []), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(v_ctrl.val, "target")]);
        const v_s = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Spherical"), []), "setFromVector3", [v_off]);
        const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "theta");
        let _tmp$69;
        const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
        const _p$74 = "ArrowLeft";
        const _p$75 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$70, _p$74);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$75)) {
          const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
          _tmp$69 = _p$76;
        } else {
          const _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
          const _p$76 = "ArrowRight";
          const _p$77 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$71, _p$76);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$77)) {
            _tmp$69 = 0.12;
          } else {
            _tmp$69 = 0;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_s, "theta", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$68, _tmp$69));
        const _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
        const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "phi");
        let _tmp$74;
        const _tmp$75 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
        const _p$77 = "ArrowUp";
        const _p$78 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$75, _p$77);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$78)) {
          const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
          _tmp$74 = _p$79;
        } else {
          const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
          const _p$79 = "ArrowDown";
          const _p$80 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$76, _p$79);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$80)) {
            _tmp$74 = 0.1;
          } else {
            _tmp$74 = 0;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_s, "phi", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$71, "max", [0.003, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$72, "min", [_p$76, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$73, _tmp$74)])]));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_cam.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_ctrl.val, "target")]), "add", [_M0FP36vectie14moontown_2dweb6bridge4call(v_off, "setFromSpherical", [v_s])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctrl.val, "update", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$65, "onkeydown", _p$69);
    const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
      const _p$70 = "district-studies.json";
      const _p$71 = "district-streets.json";
      const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$70, _p$71]);
      const _p$72 = (v_f) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
        const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_f, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
        let _tmp$69;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$69 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$68, [_tmp$69]);
        let _tmp$70;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$70 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$70, (_cont_param) => {
          let _err;
          _L: {
            const _bind$19 = _M0FP36vectie14moontown_2dweb13districts__js10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4158State__0(_cont_param, v_f));
            let _tmp$71;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$71 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$72 = _tmp$71;
            if (_tmp$72.$tag === 1) {
              const _Some = _tmp$72;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$71;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$71 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$72 = _tmp$71;
        if (_tmp$72.$tag === 1) {
          const _Some = _tmp$72;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb13districts__js10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4158State__0(_payload, v_f));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$67, "map", [_p$72]);
      let _tmp$68;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _tmp$68 = _ok._0;
      } else {
        return _bind$16;
      }
      const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$66, "all", [_tmp$68]);
      let _tmp$69;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _tmp$69 = _ok._0;
      } else {
        return _bind$17;
      }
      const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$69, (_cont_param) => {
        let _err;
        _L: {
          const _bind$19 = _M0FP36vectie14moontown_2dweb13districts__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4118State__0(_cont_param, bindings, v_options, v_streets, v_db, v_show));
          let _bind$20;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _bind$20 = _ok._0;
          } else {
            const _err$2 = _bind$19;
            _err = _err$2._0;
            break _L;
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
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$70;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _tmp$70 = _ok._0;
      } else {
        return _bind$18;
      }
      const _tmp$71 = _tmp$70;
      if (_tmp$71.$tag === 1) {
        const _Some = _tmp$71;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb13districts__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4118State__0(_payload, bindings, v_options, v_streets, v_db, v_show));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$16 = _M0FP36vectie14moontown_2dweb13districts__js10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4078State__0(_cont_param, v__dollar));
        let _tmp$66;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$66 = _ok._0;
        } else {
          const _err$2 = _bind$16;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$67 = _tmp$66;
        if (_tmp$67.$tag === 1) {
          const _Some = _tmp$67;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$16;
    if (_bind$15.$tag === 1) {
      const _ok = _bind$15;
      _bind$16 = _ok._0;
    } else {
      return _bind$15;
    }
    if (_bind$16 === undefined) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _Some = _bind$16;
      const _payload = _Some;
      return _M0FP36vectie14moontown_2dweb13districts__js10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moontown_2dweb13districts__js55_24vectie_2fmoontown_2dweb_2fdistricts__js_2einitializeL5StateS4078State__0(_payload, v__dollar));
    }
  });
}

await _M0FP36vectie14moontown_2dweb13districts__js10initialize({meta: import.meta, "compactGraphics": townImport0["compactGraphics"], "resizeScene": townImport0["resizeScene"], "shadowSize": townImport0["shadowSize"], "streetLife": townImport1["streetLife"], "runStreet": townImport1["runStreet"], "decodeStudyRing": townImport2["decodeStudyRing"], "facadePlan": townImport2["facadePlan"], "elevation": townImport2["elevation"], "buildingBands": townImport2["buildingBands"], "solarRows": townImport2["solarRows"], "frontage": townImport3["frontage"], "viewerIcon": townImport4["viewerIcon"], "T": townImport5, "OrbitControls": townImport6["OrbitControls"]});
