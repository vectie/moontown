// Generated from src/ui/town-web/equipment_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./vendor/moonrend-v1.js"
import * as townImport2 from "./viewer-ui.js"
import * as townImport3 from "./equipment-campus.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi = (self) => self.cause;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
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
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS4898State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS4898State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS4898State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS4898State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5238State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5238State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS52319_2adefer__try_2f376(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS52319_2adefer__try_2f376.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5238State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5238State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5948State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5948State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS59419_2adefer__try_2f408(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS59419_2adefer__try_2f408.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5948State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5948State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__2.prototype.$tag = 2;
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5288State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5288State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS7378State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS7378State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS7338State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS7338State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(item) ? item : f();
}
function _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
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
function _M0FP36vectie14moontown_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(item, "call")) ? "function" : "object";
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS819(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS819(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS819(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS838(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS838(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS838(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(target, key, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge10method__if(target, key, args));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(p, key) {
  return _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(p, key));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes3has(p, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(p, key));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes4norm(a, b) {
  let sum = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "x") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "x") + _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "y") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "y");
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(a, "z")) {
    sum = sum + _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "z") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "z");
  }
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(a, "w")) {
    sum = sum + _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "w") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "w");
  }
  return sum;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes20dispatch__get__style(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(item, "getHex", []), "toString", [16]);
  const _p$2 = "0";
  const _p$3 = `#${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "padStart", [6, _p$2]))}`;
  return _p$3;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  let scale;
  if (key === "normalize") {
    const length = Math.sqrt(_M0FP36vectie14moontown_2dweb17equipment__shapes4norm(item, item));
    scale = length > 0 ? 1 / length : 1;
  } else {
    scale = _M0FP36vectie14moontown_2dweb6bridge6number(0 >>> 0 < args.length ? args[0] : $oob());
  }
  const _p$2 = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(item, "x") * scale;
  const _p$3 = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(item, "y") * scale;
  return _M0FP36vectie14moontown_2dweb6bridge4call(item, "set", [_p$2, _p$3]);
}
function _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS921(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_build_device_workshop = _State_0._4;
      const v_model = _State_0._3;
      const v_scene = _State_0._2;
      const v_entry = _State_0._1;
      const _cont_param = _State_0._0;
      v_model.val = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "0");
      const v_plan = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "1");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_build_device_workshop, [v_scene.val, v_entry, v_model.val, v_plan]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "model", _1: _tmp$3 }, { _0: "scene", _1: v_scene.val }], 2))));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_model = _State_1._5;
      const v_scene = _State_1._4;
      const v_entry = _State_1._3;
      const v_environment = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const v_build_workshop = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "buildWorkshop");
      const v_build_device_workshop = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "buildDeviceWorkshop");
      const v_load_manufacturing_plan = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "loadManufacturingPlan");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_environment.val, [14411234]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      v_scene.val = _tmp$3;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id");
      const _p$2 = "ST-01";
      const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_build_workshop, [v_scene.val]);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "model", _1: _tmp$5 }, { _0: "scene", _1: v_scene.val }], 2))));
      }
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-cutaway.js"), []);
      const _p$4 = (v_module) => _M0FP36vectie14moontown_2dweb6bridge4call(v_module, "loadCutaway", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "then", [_p$4]);
      let _tmp$7;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$7 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$8 = _tmp$7;
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_load_manufacturing_plan, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]);
      let _tmp$9;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$9 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "all", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _tmp$9])]);
      let _tmp$10;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$10 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS4898State__0(_cont_param$2, v_entry, v_scene, v_model, v_build_device_workshop));
          let _tmp$11;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$11 = _ok._0;
          } else {
            const _err$2 = _bind$8;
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
      let _tmp$11;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$11 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$12 = _tmp$11;
      if (_tmp$12.$tag === 1) {
        const _Some = _tmp$12;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS4898State__0(_payload, v_entry, v_scene, v_model, v_build_device_workshop);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS922(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_get = _State_0._1;
        const _p$2 = "loading";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$2]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", true);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$376 = _state$2;
        const _defer = _$42$defer_try$47$376._1;
        const _err = _$42$defer_try$47$376._0;
        const _bind$4 = _defer();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._4;
        const v_request = _State_2._3;
        const v_navigation = _State_2._2;
        const v_get$2 = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$5 = _defer$2();
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_request, v_navigation.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
            const _bind$5 = _defer$2();
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
          }
          let _err$2;
          _L$2: {
            _L$3: {
              const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [_failure]);
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _ok._0;
              } else {
                const _err$3 = _bind$5;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS52319_2adefer__try_2f376(_err$2, _defer$2);
            continue _L;
          }
          let _tmp$4;
          let _err$3;
          _L$3: {
            _L$4: {
              const _p$4 = "loading";
              const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get$2, [_p$4]);
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$4 = _ok._0;
              } else {
                const _err$4 = _bind$5;
                _err$3 = _err$4._0;
                break _L$4;
              }
              break _L$3;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS52319_2adefer__try_2f376(_err$3, _defer$2);
            continue _L;
          }
          const _tmp$5 = _tmp$4;
          const _p$4 = "车间载入失败，请再试一次。";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "textContent", _p$4);
          const _bind$5 = _defer$2();
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _bind$5 = _defer$2();
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5238State__0(_defer_result, v_get$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS923(_state) {
  const _State_0 = _state;
  const v_request = _State_0._23;
  const v_entry = _State_0._22;
  const v_write_history = _State_0._21;
  const v_update_production = _State_0._20;
  const v_set_playing = _State_0._19;
  const v_bind_workshop = _State_0._18;
  const v_workshop_hash = _State_0._17;
  const v_select_room = _State_0._16;
  const v_workshop_markers = _State_0._15;
  const v_applied_hash = _State_0._14;
  const v_navigation = _State_0._13;
  const v_workshop_id = _State_0._12;
  const v_current_step = _State_0._11;
  const v_following = _State_0._10;
  const v_time = _State_0._9;
  const v_view = _State_0._8;
  const v_world = _State_0._7;
  const v_equipment_record = _State_0._6;
  const v_workshop = _State_0._5;
  const v_workshop_scene = _State_0._4;
  const v_reduced_motion = _State_0._3;
  const v_markers = _State_0._2;
  const v_get = _State_0._1;
  const _cont_param = _State_0._0;
  const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "0");
  const group_8732 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "1");
  const v_open_equipment_record = _M0FP36vectie14moontown_2dweb6bridge3get(group_8732, "openEquipmentRecord");
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_request, v_navigation.val);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_write_history)) {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
    const _p$3 = "";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_workshop_hash.val, [v_entry]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "pushState", [_M0FP36vectie14moontown_2dweb6bridge11null__value, _p$3, _tmp$3]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  } else {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash");
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_workshop_hash.val, [v_entry]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _tmp$3);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
      const _p$4 = "loading";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$4]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", true);
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    }
  }
  v_workshop_id.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id");
  v_workshop_id.val;
  v_workshop.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "model");
  v_workshop.val;
  v_workshop_scene.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "scene");
  v_workshop_scene.val;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_open_equipment_record, [_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "serial")]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  v_equipment_record.val = _tmp$2;
  v_equipment_record.val;
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_select_room.val, [v_entry, false]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_bind_workshop.val, [v_entry]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  v_applied_hash.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash");
  v_applied_hash.val;
  const _p$3 = "workshop";
  v_world.val = _p$3;
  v_world.val;
  const _p$4 = "overview";
  v_view.val = _p$4;
  v_view.val;
  const _p$5 = "overview";
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$5]);
  let _tmp$3;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$3 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$4 = _tmp$3;
  const _p$6 = "aria-pressed";
  const _p$7 = "true";
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "setAttribute", [_p$6, _p$7]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _p$8 = "walk";
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$8]);
  let _tmp$5;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$5 = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$6 = _tmp$5;
  const _p$9 = "aria-pressed";
  const _p$10 = "false";
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "setAttribute", [_p$9, _p$10]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _p$11 = "hint";
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$11]);
  let _tmp$7;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$7 = _ok._0;
  } else {
    return _bind$10;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", true);
  const _p$12 = "move";
  const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$12]);
  let _tmp$8;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$8 = _ok._0;
  } else {
    return _bind$11;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "hidden", true);
  const _p$13 = "back";
  const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$13]);
  let _tmp$9;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _tmp$9 = _ok._0;
  } else {
    return _bind$12;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "hidden", false);
  const _p$14 = "play";
  const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$14]);
  let _tmp$10;
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _tmp$10 = _ok._0;
  } else {
    return _bind$13;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "hidden", false);
  const _p$15 = "plan";
  const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$15]);
  let _tmp$11;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _tmp$11 = _ok._0;
  } else {
    return _bind$14;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", true);
  const _p$16 = "record";
  const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$16]);
  let _tmp$12;
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _tmp$12 = _ok._0;
  } else {
    return _bind$15;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "hidden", false);
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
  const _tmp$14 = v_workshop_markers.val;
  const _p$17 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "button");
  const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "map", [_p$17]);
  let _tmp$15;
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _tmp$15 = _ok._0;
  } else {
    return _bind$16;
  }
  const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_markers, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "from", [_tmp$15])]));
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
  v_current_step.val = _p$18;
  v_current_step.val;
  v_time.val = 0;
  v_time.val;
  v_following.val = true;
  v_following.val;
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages");
  const _p$19 = (v_step) => {
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(v_equipment_record.val, "pending"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "fault"));
  };
  const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$16, "findIndex", [_p$19]);
  let v_held;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    v_held = _ok._0;
  } else {
    return _bind$18;
  }
  const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_held, 0, ">=");
  const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$20, () => _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_workshop.val, "injectFault", [v_held]));
  let _tmp$17;
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _tmp$17 = _ok._0;
  } else {
    return _bind$19;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$17)) {
    v_time.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), _M0FP36vectie14moontown_2dweb6bridge4text(v_held)), "checkAt");
    v_time.val;
  } else {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_equipment_record.val, "pending"))) {
      const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_equipment_record.val, "clear", []);
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _ok._0;
      } else {
        return _bind$20;
      }
    }
  }
  const _tmp$18 = v_set_playing.val;
  const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_reduced_motion);
  const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$18, [_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => {
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_time.val, 0);
    return _p$22;
  })]);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_update_production.val, []);
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _ok._0;
  } else {
    return _bind$21;
  }
  const _p$22 = "overview";
  const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$22]);
  let _tmp$19;
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _tmp$19 = _ok._0;
  } else {
    return _bind$22;
  }
  const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _ok._0;
  } else {
    return _bind$23;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS924(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$408 = _state$2;
        const _defer = _$42$defer_try$47$408._1;
        const _err = _$42$defer_try$47$408._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._4;
        const v_origin_navigation = _State_2._3;
        const v_navigation = _State_2._2;
        const v_get = _State_2._1;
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
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [_failure]);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS59419_2adefer__try_2f408(_err$2, _defer$2);
            continue _L;
          }
          const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_origin_navigation, v_navigation.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
            let _tmp$3;
            let _err$3;
            _L$3: {
              _L$4: {
                const _p$3 = "loading";
                const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$3]);
                if (_bind$3.$tag === 1) {
                  const _ok = _bind$3;
                  _tmp$3 = _ok._0;
                } else {
                  const _err$4 = _bind$3;
                  _err$3 = _err$4._0;
                  break _L$4;
                }
                break _L$3;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS59419_2adefer__try_2f408(_err$3, _defer$2);
              continue _L;
            }
            const _tmp$4 = _tmp$3;
            const _p$3 = "机械剖视载入失败，请再试一次。";
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$3);
          }
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5948State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS925(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_entry = _State_0._25;
        const v_origin_navigation = _State_0._24;
        const v_origin_world = _State_0._23;
        const v_opener = _State_0._22;
        const v_title = _State_0._21;
        const v_id = _State_0._20;
        const v_choose_operation = _State_0._19;
        const v_select_assembly = _State_0._18;
        const v_update_inspection = _State_0._17;
        const v_set_playing = _State_0._16;
        const v_controls = _State_0._15;
        const v_camera = _State_0._14;
        const v_keys = _State_0._13;
        const v_inspection = _State_0._12;
        const v_camera_goal = _State_0._11;
        const v_navigation = _State_0._10;
        const v_current_step = _State_0._9;
        const v_following = _State_0._8;
        const v_playing = _State_0._7;
        const v_time = _State_0._6;
        const v_world = _State_0._5;
        const v_room = _State_0._4;
        const v_workshop = _State_0._3;
        const v_visit_room = _State_0._2;
        const v_get = _State_0._1;
        const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_origin_navigation, v_navigation.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
          const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_origin_world, v_world.val);
          return _p$3;
        }), () => {
          const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _M0FP36vectie14moontown_2dweb6bridge3get(v_room.val, "id"));
          return _p$3;
        }))) {
          const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_origin_navigation, v_navigation.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
            const _p$4 = "loading";
            const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$4]);
            let _tmp$3;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp$3 = _ok._0;
            } else {
              return _bind$3;
            }
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", true);
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry.val, "model"), "assemblies");
        const _p$3 = (arg_0, v_index) => {
          const v_name = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "name");
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$4 = "button";
          const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$4]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", v_name);
          const _p$5 = "click";
          const _p$6 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_assembly.val, [v_index, true]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "addEventListener", [_p$5, _p$6]);
          return v_button;
        };
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "map", [_p$3]);
        let v_buttons;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_buttons = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "clone", []);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = { _0: "position", _1: _tmp$4 };
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "quaternion"), "clone", []);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = { _0: "rotation", _1: _tmp$6 };
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target"), "clone", []);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = { _0: "target", _1: _tmp$8 };
        const _tmp$10 = { _0: "minDistance", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "minDistance") };
        const _p$4 = "title";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$4]);
        let _tmp$11;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$11 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$12 = { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$11, "textContent") };
        const _tmp$13 = { _0: "playing", _1: v_playing.val };
        const _tmp$14 = { _0: "following", _1: v_following.val };
        const _tmp$15 = { _0: "cameraGoal", _1: v_camera_goal.val };
        const _p$5 = "hint";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$5]);
        let _tmp$16;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$16 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$17 = { _0: "hint", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$16, "hidden") };
        const _p$6 = "move";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$6]);
        let _tmp$18;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$18 = _ok._0;
        } else {
          return _bind$9;
        }
        const v_saved = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$7, _tmp$9, _tmp$10, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$17, { _0: "move", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$18, "hidden") }], 10));
        const object_21153 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_21153, v_entry.val]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21153, "id", v_id);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21153, "buttons", v_buttons);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21153, "saved", v_saved);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21153, "opener", v_opener);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21153, "playing", false);
        const _p$7 = "assemble";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21153, "operation", _p$7);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21153, "index", 0);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21153, "phase", 0);
        v_inspection.val = object_21153;
        v_inspection.val;
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_set_playing.val, [false]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_keys.val, "clear", []);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "minDistance", 1.4);
        const _p$8 = "plan";
        const _p$9 = "record";
        const _p$10 = "back";
        const _p$11 = "walk";
        const _p$12 = "overview";
        const _p$13 = "play";
        const _p$14 = "hint";
        const _p$15 = "move";
        const _p$16 = "markers";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _p$9, _p$10, _p$11, _p$12, _p$13, _p$14, _p$15, _p$16]));
        const _bind$13 = _bind$12.len;
        const _bind$14 = _bind$12.buf;
        let _tmp$19 = 0;
        while (true) {
          const _ = _tmp$19;
          if (_ < _bind$13) {
            const item_21335 = _bind$14[_];
            const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [item_21335]);
            let _tmp$20;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$20 = _ok._0;
            } else {
              return _bind$15;
            }
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "hidden", true);
            _tmp$19 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$17 = "title";
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$17]);
        let _tmp$20;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$20 = _ok._0;
        } else {
          return _bind$15;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "textContent", v_title);
        const _p$18 = "mechanics";
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$18]);
        let _tmp$21;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$21 = _ok._0;
        } else {
          return _bind$16;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "hidden", false);
        const _p$19 = "close-cutaway";
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$19]);
        let _tmp$22;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$22 = _ok._0;
        } else {
          return _bind$17;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "hidden", false);
        let v_return_label;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit_room.val)) {
          const _p$20 = "返回设备";
          v_return_label = _p$20;
        } else {
          const _p$20 = "workshop";
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_origin_world, _p$20);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
            const _p$22 = "返回车间";
            v_return_label = _p$22;
          } else {
            const _p$22 = "返回园区";
            v_return_label = _p$22;
          }
        }
        const _p$20 = "close-cutaway";
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$20]);
        let _tmp$23;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$23 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$24 = _tmp$23;
        const _p$21 = "aria-label";
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$24, "setAttribute", [_p$21, v_return_label]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        const _p$22 = "close-cutaway";
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$22]);
        let _tmp$25;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$25 = _ok._0;
        } else {
          return _bind$20;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "title", v_return_label);
        const _p$23 = "cutaway-id";
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$23]);
        let _tmp$26;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$26 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$27 = _tmp$26;
        let _tmp$28;
        const _p$24 = "workshop";
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_origin_world, _p$24);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
          _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "serial");
        } else {
          _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry.val, "model"), "serial"), () => v_id);
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "textContent", _tmp$28);
        const _p$26 = "assemblies";
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$26]);
        let _tmp$29;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$29 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$29, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_buttons])]));
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _p$27 = "mechanics-references";
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$27]);
        let _tmp$30;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$30 = _ok._0;
        } else {
          return _bind$24;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "open", false);
        const _p$28 = "reference-links";
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$28]);
        let _tmp$31;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$31 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$31, "replaceChildren", []);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _p$29 = "shell";
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$29]);
        let _tmp$32;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$32 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$33 = _tmp$32;
        const _p$30 = "aria-pressed";
        const _p$31 = "false";
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$33, "setAttribute", [_p$30, _p$31]);
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _ok._0;
        } else {
          return _bind$28;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry.val, "model"), "shell"), "visible", false);
        let v_active;
        const _p$32 = "workshop";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_origin_world, _p$32);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
          const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(v_workshop.val, "inspectionAt", [v_time.val, v_current_step.val]);
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            v_active = _ok._0;
          } else {
            return _bind$29;
          }
        } else {
          v_active = _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_choose_operation.val, [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_active, "mode"), () => {
          const _p$34 = "assemble";
          return _p$34;
        })]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_select_assembly.val, [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_active, "index"), () => 0), true]);
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _ok._0;
        } else {
          return _bind$30;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "phase", _M0FP36vectie14moontown_2dweb6bridge3get(v_active, "phase"));
          const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_update_inspection.val, []);
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _ok._0;
          } else {
            return _bind$31;
          }
        }
        const _p$34 = "loading";
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$34]);
        let _tmp$34;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$34 = _ok._0;
        } else {
          return _bind$31;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "hidden", true);
        const _p$35 = "close-cutaway";
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$35]);
        let _tmp$35;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$35 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$35, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const v_entry$2 = _State_1._27;
        const v_origin_navigation$2 = _State_1._26;
        const v_origin_world$2 = _State_1._25;
        const v_opener$2 = _State_1._24;
        const v_title$2 = _State_1._23;
        const v_id$2 = _State_1._22;
        const v_choose_operation$2 = _State_1._21;
        const v_select_assembly$2 = _State_1._20;
        const v_update_inspection$2 = _State_1._19;
        const v_set_playing$2 = _State_1._18;
        const v_controls$2 = _State_1._17;
        const v_camera$2 = _State_1._16;
        const v_keys$2 = _State_1._15;
        const v_inspected_models = _State_1._14;
        const v_inspection$2 = _State_1._13;
        const v_camera_goal$2 = _State_1._12;
        const v_navigation$2 = _State_1._11;
        const v_current_step$2 = _State_1._10;
        const v_following$2 = _State_1._9;
        const v_playing$2 = _State_1._8;
        const v_time$2 = _State_1._7;
        const v_world$2 = _State_1._6;
        const v_room$2 = _State_1._5;
        const v_workshop$2 = _State_1._4;
        const v_visit_room$2 = _State_1._3;
        const v_get$2 = _State_1._2;
        const v_environment = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_environment.val, [14478049]);
        let v_scene;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          v_scene = _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_scene, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "root")]);
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
        v_entry$2.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "model", _1: _cont_param }, { _0: "scene", _1: v_scene }], 2));
        v_entry$2.val;
        const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_inspected_models.val, "set", [v_id$2, v_entry$2.val]);
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _ok._0;
        } else {
          return _bind$36;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__0(undefined, v_get$2, v_visit_room$2, v_workshop$2, v_room$2, v_world$2, v_time$2, v_playing$2, v_following$2, v_current_step$2, v_navigation$2, v_camera_goal$2, v_inspection$2, v_keys$2, v_camera$2, v_controls$2, v_set_playing$2, v_update_inspection$2, v_select_assembly$2, v_choose_operation$2, v_id$2, v_title$2, v_opener$2, v_origin_world$2, v_origin_navigation$2, v_entry$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._29;
        const _cont = _State_2._28;
        const v_entry$3 = _State_2._27;
        const v_origin_navigation$3 = _State_2._26;
        const v_origin_world$3 = _State_2._25;
        const v_opener$3 = _State_2._24;
        const v_title$3 = _State_2._23;
        const v_id$3 = _State_2._22;
        const v_choose_operation$3 = _State_2._21;
        const v_select_assembly$3 = _State_2._20;
        const v_update_inspection$3 = _State_2._19;
        const v_set_playing$3 = _State_2._18;
        const v_controls$3 = _State_2._17;
        const v_camera$3 = _State_2._16;
        const v_keys$3 = _State_2._15;
        const v_inspected_models$2 = _State_2._14;
        const v_inspection$3 = _State_2._13;
        const v_camera_goal$3 = _State_2._12;
        const v_navigation$3 = _State_2._11;
        const v_current_step$3 = _State_2._10;
        const v_following$3 = _State_2._9;
        const v_playing$3 = _State_2._8;
        const v_time$3 = _State_2._7;
        const v_world$3 = _State_2._6;
        const v_room$3 = _State_2._5;
        const v_workshop$3 = _State_2._4;
        const v_visit_room$3 = _State_2._3;
        const v_get$3 = _State_2._2;
        const v_environment$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const v_load_cutaway = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$2, "loadCutaway");
        const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_load_cutaway, [v_id$3]);
        let _tmp$36;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$36 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$36, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$39 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__1(_cont_param$3, v_environment$2, v_get$3, v_visit_room$3, v_workshop$3, v_room$3, v_world$3, v_time$3, v_playing$3, v_following$3, v_current_step$3, v_navigation$3, v_camera_goal$3, v_inspection$3, v_inspected_models$2, v_keys$3, v_camera$3, v_controls$3, v_set_playing$3, v_update_inspection$3, v_select_assembly$3, v_choose_operation$3, v_id$3, v_title$3, v_opener$3, v_origin_world$3, v_origin_navigation$3, v_entry$3));
            let _bind$40;
            if (_bind$39.$tag === 1) {
              const _ok = _bind$39;
              _bind$40 = _ok._0;
            } else {
              const _err$2 = _bind$39;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$40 === undefined) {
              return;
            } else {
              const _Some = _bind$40;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$37;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$37 = _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$38 = _tmp$37;
        if (_tmp$38.$tag === 1) {
          const _Some = _tmp$38;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__1(_payload, v_environment$2, v_get$3, v_visit_room$3, v_workshop$3, v_room$3, v_world$3, v_time$3, v_playing$3, v_following$3, v_current_step$3, v_navigation$3, v_camera_goal$3, v_inspection$3, v_inspected_models$2, v_keys$3, v_camera$3, v_controls$3, v_set_playing$3, v_update_inspection$3, v_select_assembly$3, v_choose_operation$3, v_id$3, v_title$3, v_opener$3, v_origin_world$3, v_origin_navigation$3, v_entry$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS926(_state) {
  const _State_0 = _state;
  const v_links = _State_0._3;
  const v_current = _State_0._2;
  const v_inspection = _State_0._1;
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
    const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_inspection.val, v_current);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
      const _p$3 = "资料加载失败";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_links, "textContent", _p$3);
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS927(_state) {
  const _State_0 = _state;
  const v_links = _State_0._4;
  const v_current = _State_0._3;
  const v_reference_link = _State_0._2;
  const v_inspection = _State_0._1;
  const _cont_param = _State_0._0;
  const v_machine_references = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "machineReferences");
  const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_inspection.val, v_current);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine_references, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_current, "id"))), "map", [v_reference_link.val]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_links, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_tmp$3])]));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb13equipment__js10initialize(bindings) {
  const v_environment = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_background) => {
    const v_scene = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Scene"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_scene, "background", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Color"), [v_background]));
    const v_sun = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DirectionalLight"), [16773592, 2.25]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sun, "position");
    const _p$3 = -_M0FP36vectie14moontown_2dweb6bridge6number(25);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_p$3, 38, 20]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_scene, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "HemisphereLight"), [15661311, 10398609, 2]), v_sun]);
    return v_scene;
  };
  v_environment.val = _p$2;
  const _p$3 = (v_id) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$4 = "equipment-";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getElementById", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$4, v_id)]);
  };
  const v_get = _p$3;
  const _p$4 = "stage";
  const v_stage = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$4]);
  const _p$5 = "canvas";
  const v_canvas = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$5]);
  const _p$6 = "markers";
  const v_markers = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$6]);
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
  const _p$7 = "(prefers-reduced-motion: reduce)";
  const v_reduced_motion = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$7]), "matches");
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "initViewerUI"), []);
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
    const v_renderer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_visit_room = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_campus_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_campus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_workshop_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_workshop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_equipment_record = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_room = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_world = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_time = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_playing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_following = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_current_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_workshop_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_navigation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_applied_hash = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_camera_goal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_dirty = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_frame_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_last_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_inspection_pending = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_inspected_models = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_keys = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_angle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_projected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_point = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_camera = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_room_buttons = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_campus_markers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_workshop_markers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_step_buttons = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_marker = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_select_room = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_set_orbit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_set_wide = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_frame_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_begin_walk = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_set_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_load_workshop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_workshop_hash = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_bind_workshop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_workshop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_campus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_set_playing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_seek = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_update_production = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_equipment_record = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_update_equipment_record = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_coordinates = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_reference_link = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_replay = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_aim_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_aim_inspection_shell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_update_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_play_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_set_inspection_shell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_select_assembly = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_choose_operation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_close_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_move = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_walk = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_last_width = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_last_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_last_ratio = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_resize = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_place_markers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_invalidate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_visit_ready = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_draw = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$8 = (v_name, v_position, v_action) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$9 = "button";
      const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$9]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", v_name);
      const _p$10 = "click";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "addEventListener", [_p$10, v_action]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "button", _1: v_button }, { _0: "position", _1: v_position }], 2));
    };
    v_marker.val = _p$8;
    const _p$9 = (v_entry, v_focus) => {
      v_room.val = v_entry;
      v_room.val;
      const _tmp$3 = v_campus_markers.val;
      const _p$10 = (v_item, v_index) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "button");
        const _p$11 = "aria-pressed";
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_campus.val, "rooms"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), v_entry);
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$11, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$12])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$10]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_room_buttons.val);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$5) {
          const item_3835 = _bind$6[_];
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_3835, "0");
          const v_button = _M0FP36vectie14moontown_2dweb6bridge3get(item_3835, "1");
          const _p$11 = "aria-pressed";
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$11, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$12])]);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$11 = "room-name";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$11]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "name"));
      const _p$12 = "room-work";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$12]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "work"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focus)) {
        const _tmp$5 = v_view.val;
        const _p$13 = "walk";
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$13);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_begin_walk.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "position"), true]);
        } else {
          const v_aim = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "position"), "clone", []);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_aim, "y", 0.7);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_orbit.val, [v_aim, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [8, 11, 13]), true]);
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_select_room.val = _p$9;
    const _p$10 = (v_target, v_offset, v_smooth) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "enabled", true);
      const v_destination = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_target, "clone", []), "add", [v_offset]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_smooth, () => {
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_reduced_motion);
        return _p$11;
      }))) {
        v_camera_goal.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: v_target }, { _0: "destination", _1: v_destination }], 2));
        v_camera_goal.val;
      } else {
        v_camera_goal.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
        v_camera_goal.val;
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [v_destination]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target"), "copy", [v_target]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_controls.val, "update", []);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_set_orbit.val = _p$10;
    const _p$11 = (v_smooth) => {
      let v_offset;
      const _tmp$3 = v_world.val;
      const _p$12 = "campus";
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$12);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
        v_offset = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [43, 57, 68]);
      } else {
        v_offset = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [18, 24, 38]);
      }
      let v_aim;
      const _tmp$4 = v_world.val;
      const _p$14 = "campus";
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$14);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.4);
        v_aim = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [2.6, _p$16, 5.5]);
      } else {
        v_aim = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
      }
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect"), 1.2, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(1.2) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect"), 0.55]));
        _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(v_offset, "multiplyScalar", [_p$17]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_orbit.val, [v_aim, v_offset, v_smooth]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_set_wide.val = _p$11;
    const _p$12 = (v_index, v_smooth) => {
      const v_aim = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "position"), "clone", []);
      const _tmp$3 = v_view.val;
      const _p$13 = "walk";
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$13);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_begin_walk.val, [v_aim, false]);
      } else {
        const v_offset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        v_offset.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "offset"), "clone", []), () => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [4.5, 2.8, 10.5]));
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect"), 1.05, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
          const _tmp$4 = v_offset.val;
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(1.05) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect"), 0.55]));
          _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_tmp$4, "multiplyScalar", [_p$16]);
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_orbit.val, [v_aim, v_offset.val, v_smooth]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_frame_step.val = _p$12;
    const _p$13 = (v_aim, v_in_campus) => {
      v_camera_goal.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
      v_camera_goal.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "enabled", false);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_aim, "x"), 1.64, _M0FP36vectie14moontown_2dweb6bridge5truth(v_in_campus) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [24, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_aim, "z"), 7)]) : 6]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_camera.val, "lookAt", [_M0FP36vectie14moontown_2dweb6bridge3get(v_aim, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_aim, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_aim, "z")]);
      const _tmp$3 = v_angle.val;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "quaternion");
      const _p$14 = "YXZ";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "setFromQuaternion", [_tmp$4, _p$14]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_begin_walk.val = _p$13;
    const _p$14 = (v_next) => {
      v_view.val = v_next;
      v_view.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_keys.val, "clear", []);
      v_following.val = false;
      v_following.val;
      const _p$15 = "overview";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$15]);
      const _p$16 = "aria-pressed";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _tmp$5 = v_view.val;
      const _p$17 = "overview";
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$17);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$16, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$18])]);
      const _p$19 = "walk";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$19]);
      const _p$20 = "aria-pressed";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _tmp$8 = v_view.val;
      const _p$21 = "walk";
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$21);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "setAttribute", [_p$20, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$22])]);
      const _p$23 = "move";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$23]);
      const _tmp$10 = v_view.val;
      const _p$24 = "walk";
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$24);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "hidden", _p$25);
      const _p$26 = "hint";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$26]);
      const _tmp$12 = v_view.val;
      const _p$27 = "walk";
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$27);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", _p$28);
      const _tmp$13 = v_view.val;
      const _p$29 = "walk";
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$29);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
        let v_anchor;
        const _tmp$14 = v_world.val;
        const _p$31 = "campus";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$31);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
          v_anchor = _M0FP36vectie14moontown_2dweb6bridge3get(v_room.val, "position");
        } else {
          v_anchor = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), _M0FP36vectie14moontown_2dweb6bridge4text(v_current_step.val)), "position");
        }
        const _tmp$15 = v_begin_walk.val;
        const _tmp$16 = v_world.val;
        const _p$33 = "campus";
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _p$33);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_anchor, _p$34]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_wide.val, [false]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_set_view.val = _p$14;
    const _p$15 = (v_entry) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_model = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_workshop_id.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "model", _1: v_workshop.val }, { _0: "scene", _1: v_workshop_scene.val }], 2))));
      }
      let _tmp$3;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id");
      const _p$17 = "ST-01";
      if (_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$17)) {
        _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-manufacturing-trolley.js");
      } else {
        _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-workshop-core.js");
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, []), (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS4898State__1(_cont_param, bindings, v_environment, v_entry, v_scene, v_model, _cont, _err_cont));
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
        return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS4898State__1(_payload, bindings, v_environment, v_entry, v_scene, v_model, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_load_workshop.val = _p$15;
    const _p$16 = (v_entry) => {
      const _p$17 = "#";
      return _M0FP36vectie14moontown_2dweb6bridge3add(_p$17, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"), "toLowerCase", []));
    };
    v_workshop_hash.val = _p$16;
    const _p$17 = (v_entry) => {
      const _p$18 = "serial";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$18]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "serial"));
      const _p$19 = "record-title";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$19]);
      const _p$20 = "设备履历";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$20);
      const _p$21 = "workshop-references";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$21]), "open", false);
      const _p$22 = "workshop-advanced";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$22]), "open", false);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_equipment_record.val, []);
      const v_refs = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "references"), () => {
        const _p$23 = "Daifuku · 洁净室试验线";
        const _p$24 = "https://www.daifuku.com/company/news/2026/0403_01/";
        return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24])]);
      });
      const _p$23 = "workshop-links";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$23]), "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_refs, "map", [v_reference_link.val])])]));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_step_buttons.val, "length", _M0FP36vectie14moontown_2dweb6bridge3put(v_workshop_markers.val, "length", 0));
      const v_groups = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _p$24 = "装配";
      const _tmp$4 = { _0: "assembly", _1: _p$24 };
      const _p$25 = "校准";
      const _tmp$5 = { _0: "calibration", _1: _p$25 };
      const _p$26 = "测试";
      const _tmp$6 = { _0: "test", _1: _p$26 };
      const _p$27 = "运输";
      const _tmp$7 = { _0: "transport", _1: _p$27 };
      const _p$28 = "交付";
      const v_names = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "release", _1: _p$28 }], 5));
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages");
      const _p$29 = (v_operation, v_index) => {
        const v_position = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages");
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$9, _M0FP36vectie14moontown_2dweb6bridge4text(_p$30)), "kind"), _M0FP36vectie14moontown_2dweb6bridge3get(v_operation, "kind"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => {
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
          return _p$32;
        }))) {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$32 = "div";
          const v_group = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "createElement", [_p$32]);
          const _p$33 = "role";
          const _p$34 = "group";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "setAttribute", [_p$33, _p$34]);
          const _p$35 = "aria-label";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "setAttribute", [_p$35, _M0FP36vectie14moontown_2dweb6bridge3get(v_names, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_operation, "kind")))]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "push", [v_group]);
        }
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$32 = "button";
        const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "createElement", [_p$32]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_operation, "name"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "kind", _M0FP36vectie14moontown_2dweb6bridge3get(v_operation, "kind"));
        const _p$33 = "click";
        const _p$34 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_seek.val, [v_index]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "addEventListener", [_p$33, _p$34]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_step_buttons.val, "push", [v_button]);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "at", [_p$35]), "append", [v_button]);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_operation, "position"), "clone", []);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_operation, "markerX"), () => 0);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        v_position.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$12, [_tmp$13, 2.45, _p$36])]);
        const _tmp$14 = v_workshop_markers.val;
        const _tmp$15 = v_marker.val;
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_operation, "name");
        const _tmp$17 = v_position.val;
        const _p$37 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_seek.val, [v_index]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _tmp$17, _p$37])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "forEach", [_p$29]);
      const _p$30 = "steps";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$30]), "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_groups])]));
      const _p$31 = "title";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$31]);
      let _tmp$10;
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id");
      const _p$32 = "ST-01";
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$32);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        const _p$34 = "天车制造车间";
        _tmp$10 = _p$34;
      } else {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "name");
        const _p$34 = "制造车间";
        _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$12, _p$34);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _tmp$10);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_bind_workshop.val = _p$17;
    const _p$18 = (v_write_history, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => v_room.val);
      v_navigation.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_navigation.val, 1);
      const v_request = v_navigation.val;
      const _p$19 = "enter";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$19]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "disabled", true);
      const _p$20 = "loading";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$20]);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = _tmp$4;
      const _p$21 = "正在载入车间…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "textContent", _p$21);
      const _p$22 = "loading";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$22]);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "hidden", false);
      const _defer = () => {
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_request, v_navigation.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
          const _p$24 = "enter";
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$24]);
          let _tmp$7;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$7 = _ok._0;
          } else {
            return _bind$7;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "disabled", false);
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_load_workshop.val, [v_entry]);
          let _tmp$8;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$8 = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "all", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-workshop-record.js"), [])])]);
          let _tmp$9;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$9 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$11 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5288State__0(_cont_param, v_get, v_markers, v_reduced_motion, v_workshop_scene, v_workshop, v_equipment_record, v_world, v_view, v_time, v_following, v_current_step, v_workshop_id, v_navigation, v_applied_hash, v_workshop_markers, v_select_room, v_workshop_hash, v_bind_workshop, v_set_playing, v_update_production, v_write_history, v_entry, v_request));
              let _bind$12;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _bind$12 = _ok._0;
              } else {
                const _err$3 = _bind$11;
                _err$2 = _err$3._0;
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
            _err_cont$2(_err$2);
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
            return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5288State__0(_payload, v_get, v_markers, v_reduced_motion, v_workshop_scene, v_workshop, v_equipment_record, v_world, v_view, v_time, v_following, v_current_step, v_workshop_id, v_navigation, v_applied_hash, v_workshop_markers, v_select_room, v_workshop_hash, v_bind_workshop, v_set_playing, v_update_production, v_write_history, v_entry, v_request));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5238State__2(_cont_param, v_get, v_navigation, v_request, _defer));
            let _tmp$7;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$7 = _ok._0;
            } else {
              const _err$3 = _bind$8;
              _err$2 = _err$3._0;
              break _L$2;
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
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS52319_2adefer__try_2f376(_cont_param, _defer));
            let _tmp$7;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$7 = _ok._0;
            } else {
              const _err$3 = _bind$8;
              _err$2 = _err$3._0;
              break _L$2;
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
          _err_cont(_err$2);
        });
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
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5238State__2(_payload, v_get, v_navigation, v_request, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS52319_2adefer__try_2f376(_err, _defer));
    });
    v_show_workshop.val = _p$18;
    const _p$19 = (v_write_history) => {
      v_navigation.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_navigation.val, 1);
      v_navigation.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_write_history)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
        const _p$20 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "pushState", [_M0FP36vectie14moontown_2dweb6bridge11null__value, _p$20, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "pathname"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search"))]);
      }
      const _p$20 = "";
      v_applied_hash.val = _p$20;
      v_applied_hash.val;
      const _p$21 = "campus";
      v_world.val = _p$21;
      v_world.val;
      v_playing.val = false;
      v_playing.val;
      const _p$22 = "title";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$22]);
      const _p$23 = "设备制造园区";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$23);
      const _p$24 = "back";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$24]), "hidden", true);
      const _p$25 = "play";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$25]), "hidden", true);
      const _p$26 = "record";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$26]), "hidden", true);
      const _p$27 = "plan";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$27]), "hidden", false);
      const _p$28 = "loading";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$28]), "hidden", true);
      const _p$29 = "enter";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$29]), "disabled", false);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$5 = v_campus_markers.val;
      const _p$30 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "button");
      _M0FP36vectie14moontown_2dweb6bridge4call(v_markers, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$30])])]));
      const _tmp$6 = v_set_view.val;
      const _p$31 = "overview";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$31]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_write_history)) {
        const _p$32 = "enter";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$32]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show_campus.val = _p$19;
    const _p$20 = (v_next) => {
      v_playing.val = v_next;
      v_playing.val;
      let v_label;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val)) {
        const _p$21 = "暂停演示";
        v_label = _p$21;
      } else {
        const _p$21 = "播放演示";
        v_label = _p$21;
      }
      const _p$21 = "play";
      const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$21]);
      const _p$22 = "aria-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$22, v_label]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "title", v_label);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon");
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val)) {
        const _p$23 = "pause";
        _tmp$4 = _p$23;
      } else {
        const _p$23 = "play";
        _tmp$4 = _p$23;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4])]);
      v_last_frame.val = 0;
      v_last_frame.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_set_playing.val = _p$20;
    const _p$21 = (v_index) => {
      const v_operation = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      v_time.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_operation, "previewAt"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_operation, "start"));
      v_time.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_playing.val, [false]);
      const _tmp$3 = v_view.val;
      const _p$22 = "overview";
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$22);
      v_following.val = _p$23;
      v_following.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_production.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_frame_step.val, [v_current_step.val, false]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_seek.val = _p$21;
    const _p$22 = () => {
      const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_pose = _M0FP36vectie14moontown_2dweb6bridge4call(v_workshop.val, "animate", [v_time.val]);
      const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "stage");
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "completed"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), "length"));
      const v_complete = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$23, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "loaded"));
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_next, v_current_step.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
        v_current_step.val = v_next;
        v_current_step.val;
        const _tmp$3 = v_step_buttons.val;
        const _p$25 = (v_button, v_index) => {
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, v_next);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
            const _p$27 = "aria-current";
            const _p$28 = "step";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$27, _p$28]);
          } else {
            const _p$27 = "aria-current";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "removeAttribute", [_p$27]);
          }
          const _p$27 = "aria-pressed";
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, v_next);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$27, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$28])]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$25]);
        const _p$26 = "steps";
        const v_steps = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$26]);
        const v_row_bounds = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_step_buttons.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_next)), "getBoundingClientRect", []);
        const v_list_bounds = _M0FP36vectie14moontown_2dweb6bridge4call(v_steps, "getBoundingClientRect", []);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_row_bounds, "bottom"), _M0FP36vectie14moontown_2dweb6bridge3get(v_list_bounds, "bottom"), ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_steps, "scrollTop");
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_row_bounds, "bottom")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_list_bounds, "bottom"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_steps, "scrollTop", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$28));
        } else {
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_row_bounds, "top"), _M0FP36vectie14moontown_2dweb6bridge3get(v_list_bounds, "top"), "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_steps, "scrollTop"));
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_list_bounds, "top")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_row_bounds, "top"));
            const _p$30 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_steps, "scrollTop", _p$30);
          }
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_following.val)) {
          const _tmp$4 = v_frame_step.val;
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_time.val, 0, ">");
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_next, _p$28]);
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "blocked"))) {
        v_time.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "time");
        v_time.val;
      }
      const _p$25 = "progress";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$25]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_time.val) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "duration"));
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(1000);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "value", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "round", [_p$27]));
      v_status.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "status"), () => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_complete)) {
          const _p$28 = "接盒完成 · 已通过试验线验收";
          return _p$28;
        } else {
          return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), _M0FP36vectie14moontown_2dweb6bridge4text(v_next)), "detail");
        }
      });
      const _p$28 = "current";
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$28]), "textContent"), v_status.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
        const _p$30 = "current";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$30]), "textContent", v_status.val);
      }
      const _p$30 = "reading";
      const v_reading = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$30]);
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "reading"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_reading, "hidden", _p$31);
      let v_acceptance;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "reading"))) {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "reading"), "passed"))) {
          const _p$32 = "pass";
          v_acceptance = _p$32;
        } else {
          const _p$32 = "fail";
          v_acceptance = _p$32;
        }
      } else {
        const _p$32 = "pending";
        v_acceptance = _p$32;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "reading"))) {
        const group_13050 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "reading");
        const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(group_13050, "label");
        const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(group_13050, "value");
        const v_limit = _M0FP36vectie14moontown_2dweb6bridge3get(group_13050, "limit");
        const v_unit = _M0FP36vectie14moontown_2dweb6bridge3get(group_13050, "unit");
        const v_passed = _M0FP36vectie14moontown_2dweb6bridge3get(group_13050, "passed");
        let v_decimals;
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_limit, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
          v_decimals = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [v_value])) ? 0 : 3;
        } else {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "log10", [v_limit]));
          v_decimals = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "min", [6, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "ceil", [_p$33]), 1)])]);
        }
        let v_measured;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_value]))) {
          v_measured = _M0FP36vectie14moontown_2dweb6bridge4call(v_value, "toFixed", [v_decimals]);
        } else {
          const _p$33 = "超出量程";
          v_measured = _p$33;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4text(v_label);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4text(v_measured);
        let _tmp$7;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_unit)) {
          const _p$33 = " ";
          _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, v_unit);
        } else {
          const _p$33 = "";
          _tmp$7 = _p$33;
        }
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4text(_tmp$7);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4text(v_limit);
        let _tmp$10;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_passed)) {
          const _p$33 = "通过";
          _tmp$10 = _p$33;
        } else {
          const _p$33 = "未通过";
          _tmp$10 = _p$33;
        }
        const _p$33 = `${_tmp$5} ${_tmp$6}${_tmp$8} · ≤${_tmp$9} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$10)}`;
        const v_text = _p$33;
        const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_reading, "textContent"), v_text);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_reading, "textContent", v_text);
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_reading, "dataset"), "result", v_acceptance);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "stage", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_next]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "stageKind", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), _M0FP36vectie14moontown_2dweb6bridge4text(v_next)), "kind"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "acceptance", v_acceptance);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "time", _M0FP36vectie14moontown_2dweb6bridge4call(v_time.val, "toFixed", [2]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "complete", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_complete]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "loaded", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "loaded")]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "workshop", v_workshop_id.val);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset");
      let _tmp$6;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "pallet"))) {
        _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_coordinates.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "pallet")]);
      } else {
        const _p$32 = "";
        _tmp$6 = _p$32;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "pallet", _tmp$6);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_equipment_record.val, [v_pose, v_complete]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_complete, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "blocked")), () => v_playing.val))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_playing.val, [false]);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "trolley"))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "trolley", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_coordinates.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "trolley")]));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "foup"))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "foup", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_coordinates.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "foup")]));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "agents"))) {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "agents"), "map", [v_coordinates.val]);
        const _p$32 = ";";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "agents", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "join", [_p$32]));
      }
      return v_pose;
    };
    v_update_production.val = _p$22;
    const _p$23 = () => {
      const _p$24 = "未通过";
      const _tmp$3 = { _0: "failed", _1: _p$24 };
      const _p$25 = "工装复位";
      const _tmp$4 = { _0: "repair", _1: _p$25 };
      const _p$26 = "复测";
      const _tmp$5 = { _0: "retest", _1: _p$26 };
      const _p$27 = "交付";
      const v_labels = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "release", _1: _p$27 }], 4));
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_equipment_record.val, "entries"), "toReversed", []);
      const _p$28 = (v_entry) => {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$29 = "li";
        const v_row = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "createElement", [_p$29]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "dataset"), "entry", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "type"));
        const _p$30 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_labels, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "type"))))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "stage"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_row, "textContent", _p$30);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reading"))) {
          const group_14625 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reading");
          const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(group_14625, "value");
          const v_limit = _M0FP36vectie14moontown_2dweb6bridge3get(group_14625, "limit");
          const v_unit = _M0FP36vectie14moontown_2dweb6bridge3get(group_14625, "unit");
          const v_passed = _M0FP36vectie14moontown_2dweb6bridge3get(group_14625, "passed");
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$31 = "small";
          const v_output = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "createElement", [_p$31]);
          let _tmp$9;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_value]))) {
            _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge4call(v_value, "toPrecision", [4])]);
          } else {
            const _p$32 = "超出量程";
            _tmp$9 = _p$32;
          }
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4text(_tmp$9);
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge8or__else(v_unit, () => {
            const _p$32 = "";
            return _p$32;
          }));
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4text(v_limit);
          let _tmp$13;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_passed)) {
            const _p$32 = "通过";
            _tmp$13 = _p$32;
          } else {
            const _p$32 = "未通过";
            _tmp$13 = _p$32;
          }
          const _p$32 = `${_tmp$10} ${_tmp$11} / ≤${_tmp$12} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$13)}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_output, "textContent", _p$32);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [v_output]);
        }
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "at"));
        const _p$32 = "string";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$31, _p$32);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_row, "title", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "at")]), "toLocaleString", []));
        }
        return v_row;
      };
      const v_rows = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$28]);
      const _p$29 = "history";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$29]), "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_rows])]));
      const _p$30 = "history";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$30]);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_rows, "length"), 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", _p$31);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_equipment_record.val = _p$23;
    const _p$24 = (v_pose, v_complete) => {
      const v_pending = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_step = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "stage")));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "blocked"), () => {
        const _tmp$3 = v_equipment_record.val;
        const _p$25 = "failed";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "add", [_p$25, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "reading")]);
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_equipment_record.val, []);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_complete, () => {
        const _tmp$3 = v_equipment_record.val;
        const _p$25 = "release";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "add", [_p$25, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "name")]);
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_equipment_record.val, []);
      }
      v_pending.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_equipment_record.val, "pending");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset");
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending.val)) {
        const _p$25 = "held";
        _tmp$4 = _p$25;
      } else {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_equipment_record.val, "entries");
        const _p$25 = (v_entry) => {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "type");
          const _p$26 = "retest";
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$26);
          return _p$27;
        };
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "some", [_p$25]))) {
          const _p$26 = "retested";
          _tmp$4 = _p$26;
        } else {
          const _p$26 = "idle";
          _tmp$4 = _p$26;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "rework", _tmp$4);
      const _p$25 = "retest";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$25]);
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "hidden", _p$26);
      const _p$27 = "inject-fault";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$27]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_pending.val]), () => {
        const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "fault"));
        return _p$28;
      }), () => {
        const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "reading"), "passed"));
        return _p$28;
      }));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_update_equipment_record.val = _p$24;
    const _p$25 = (v_object) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_object, "getWorldPosition", [v_point.val]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "toArray", []);
      const _p$26 = (v_value) => _M0FP36vectie14moontown_2dweb6bridge4call(v_value, "toFixed", [3]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$26]);
      const _p$27 = ",";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "join", [_p$27]);
    };
    v_coordinates.val = _p$25;
    const _p$26 = (arg_0) => {
      const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_url = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$27 = "a";
      const v_link = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$27]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "textContent", v_label);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", v_url);
      const _p$28 = "_blank";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "target", _p$28);
      const _p$29 = "noreferrer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "rel", _p$29);
      return v_link;
    };
    v_reference_link.val = _p$26;
    const _p$27 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_seek.val, [0]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_playing.val, [true]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_replay.val = _p$27;
    const _p$28 = (v_target, arg_1, v_view$2) => {
      const v_wide = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
      let v_distance = _M0FP36vectie14moontown_2dweb6bridge5truth(v_wide) ? 1 : 0.74;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(1.15) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [1.15, _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect")]));
      const _p$30 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
      v_distance = _p$30;
      v_distance;
      const v_offset = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_view$2, "clone", []), () => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [_M0FP36vectie14moontown_2dweb6bridge5truth(v_wide) ? 5.4 : 3.6, _M0FP36vectie14moontown_2dweb6bridge5truth(v_wide) ? 3.5 : 2.15, _M0FP36vectie14moontown_2dweb6bridge5truth(v_wide) ? 9.8 : 7.8]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_orbit.val, [v_target, _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(v_offset, "multiplyScalar", [v_distance]), false]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_aim_inspection.val = _p$28;
    const _p$29 = () => {
      const group_16444 = _M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "model");
      const v_shell = _M0FP36vectie14moontown_2dweb6bridge3get(group_16444, "shell");
      const v_bounds = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Box3"), []), "setFromObject", [v_shell]);
      const v_center = _M0FP36vectie14moontown_2dweb6bridge4call(v_bounds, "getCenter", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [])]);
      const v_direction = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_shell, "userData"), "inspectionDirection"), () => {
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
        return _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.22, 1]);
      })])])), "normalize", []);
      const v_right = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1, 0]), "cross", [v_direction]), "normalize", []);
      const v_up = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_direction, "clone", []), "cross", [v_right]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "fov")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "tan", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "degToRad", [_p$30])])) / _M0FP36vectie14moontown_2dweb6bridge6number(1.14);
      const v_vertical = _p$31;
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_vertical) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect"));
      const v_horizontal = _p$32;
      const v_corner = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
      let v_distance = _M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "minDistance");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "min"), "x"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "max"), "x")]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$5) {
          const item_17024 = _bind$6[_];
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "min"), "y"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "max"), "y")]));
          const _bind$8 = _bind$7.len;
          const _bind$9 = _bind$7.buf;
          let _tmp$6 = 0;
          while (true) {
            const _$2 = _tmp$6;
            if (_$2 < _bind$8) {
              const item_17077 = _bind$9[_$2];
              const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "min"), "z"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "max"), "z")]));
              const _bind$11 = _bind$10.len;
              const _bind$12 = _bind$10.buf;
              let _tmp$7 = 0;
              while (true) {
                const _$3 = _tmp$7;
                if (_$3 < _bind$11) {
                  const item_17132 = _bind$12[_$3];
                  _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_corner, "set", [item_17024, item_17077, item_17132]), "sub", [v_center]);
                  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                  const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(v_corner, "dot", [v_right])])) / _M0FP36vectie14moontown_2dweb6bridge6number(v_horizontal);
                  const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(v_corner, "dot", [v_up])])) / _M0FP36vectie14moontown_2dweb6bridge6number(v_vertical);
                  const v_extent = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "max", [_p$33, _p$34]);
                  v_distance = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_distance, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(v_corner, "dot", [v_direction]), v_extent)]);
                  v_distance;
                  _tmp$7 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$6 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_orbit.val, [v_center, _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(v_direction, "multiplyScalar", [v_distance]), false]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_aim_inspection_shell.val = _p$29;
    const _p$30 = () => {
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const group_17562 = v_inspection.val;
      const v_model = _M0FP36vectie14moontown_2dweb6bridge3get(group_17562, "model");
      const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(group_17562, "index");
      const v_operation = _M0FP36vectie14moontown_2dweb6bridge3get(group_17562, "operation");
      const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(group_17562, "phase");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "shell"), "visible"))) {
        const _p$32 = "assemble";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_model, "animate", [v_index, _p$32, 1]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_model, "animate", [v_index, v_operation, v_phase]);
      }
      const _p$32 = "phase";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$32]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(100);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "round", [_p$33])]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "assembly", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_index]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "operation", v_operation);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_update_inspection.val = _p$30;
    const _p$31 = (v_active) => {
      const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "playing", v_active);
      const _p$33 = "cycle";
      const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$33]);
      let v_label;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _p$34 = "暂停动作";
        v_label = _p$34;
      } else {
        const _p$34 = "播放动作";
        v_label = _p$34;
      }
      const _p$34 = "aria-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$34, v_label]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "title", v_label);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon");
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _p$35 = "pause";
        _tmp$4 = _p$35;
      } else {
        const _p$35 = "play";
        _tmp$4 = _p$35;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4])]);
      v_last_frame.val = 0;
      v_last_frame.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_play_inspection.val = _p$31;
    const _p$32 = (v_visible) => {
      const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$33, () => {
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "model"), "shell"), "visible"), v_visible);
        return _p$34;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_visible)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "partView", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "target", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target"), "clone", []) }, { _0: "position", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "clone", []) }], 2)));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_play_inspection.val, [false]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "model"), "shell"), "visible", v_visible);
      const _p$34 = "shell";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$34]);
      const _p$35 = "aria-pressed";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$35, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_visible])]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_inspection.val, []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_visible)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_aim_inspection_shell.val, []);
      } else {
        const group_18692 = _M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "partView");
        const v_target = _M0FP36vectie14moontown_2dweb6bridge3get(group_18692, "target");
        const v_position = _M0FP36vectie14moontown_2dweb6bridge3get(group_18692, "position");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_orbit.val, [v_target, _M0FP36vectie14moontown_2dweb6bridge4call(v_position, "sub", [v_target]), false]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_set_inspection_shell.val = _p$32;
    const _p$33 = (v_index, v_focus_camera) => {
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_inspection_shell.val, [false]);
      const group_18913 = v_inspection.val;
      const v_model = _M0FP36vectie14moontown_2dweb6bridge3get(group_18913, "model");
      const v_buttons = _M0FP36vectie14moontown_2dweb6bridge3get(group_18913, "buttons");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "index", v_index);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "phase", 0);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_play_inspection.val, [false]);
      const _p$35 = (v_button, v_i) => {
        const _p$36 = "aria-pressed";
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, v_index);
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$36, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$37])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_buttons, "forEach", [_p$35]);
      const group_19133 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "assemblies"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      const v_detail = _M0FP36vectie14moontown_2dweb6bridge3get(group_19133, "detail");
      const v_target = _M0FP36vectie14moontown_2dweb6bridge3get(group_19133, "target");
      const v_view$2 = _M0FP36vectie14moontown_2dweb6bridge3get(group_19133, "view");
      const _p$36 = "part-detail";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$36]), "textContent", v_detail);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focus_camera)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_aim_inspection.val, [v_target, false, v_view$2]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_inspection.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_select_assembly.val = _p$33;
    const _p$34 = (v_operation) => {
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_inspection_shell.val, [false]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "operation", v_operation);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "phase", 0);
      const _p$36 = "assemble";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$36]);
      const _p$37 = "aria-pressed";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$38 = "assemble";
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_operation, _p$38);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$37, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$39])]);
      const _p$40 = "run";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$40]);
      const _p$41 = "aria-pressed";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$42 = "run";
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_operation, _p$42);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$41, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$43])]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_play_inspection.val, [false]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_inspection.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_choose_operation.val = _p$34;
    const _p$35 = (v_id, v_title, v_opener) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_inspection.val, () => v_inspection_pending.val))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      v_inspection_pending.val = true;
      v_inspection_pending.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_opener, "disabled", true);
      const v_origin_world = v_world.val;
      const v_origin_navigation = v_navigation.val;
      const _p$36 = "loading";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$36]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _tmp$3;
      const _p$37 = "正在载入机械剖视…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$37);
      const _p$38 = "loading";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$38]);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "hidden", false);
      const _defer = () => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_opener, "disabled", false);
        v_inspection_pending.val = false;
        v_inspection_pending.val;
      };
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_inspected_models.val, "get", [v_id]);
          let _tmp$6;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$6 = _ok._0;
          } else {
            return _bind$7;
          }
          const v_entry = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$6);
          const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
            const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-cutaway.js"), []), (_cont_param) => {
              let _err$2;
              _L$2: {
                const _bind$9 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__2(_cont_param, v_environment, v_get, v_visit_room, v_workshop, v_room, v_world, v_time, v_playing, v_following, v_current_step, v_navigation, v_camera_goal, v_inspection, v_inspected_models, v_keys, v_camera, v_controls, v_set_playing, v_update_inspection, v_select_assembly, v_choose_operation, v_id, v_title, v_opener, v_origin_world, v_origin_navigation, v_entry, _cont$2, _err_cont$2));
                let _bind$10;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _bind$10 = _ok._0;
                } else {
                  const _err$3 = _bind$9;
                  _err$2 = _err$3._0;
                  break _L$2;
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
              _err_cont$2(_err$2);
            }, _err_cont$2);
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
              return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__2(_payload, v_environment, v_get, v_visit_room, v_workshop, v_room, v_world, v_time, v_playing, v_following, v_current_step, v_navigation, v_camera_goal, v_inspection, v_inspected_models, v_keys, v_camera, v_controls, v_set_playing, v_update_inspection, v_select_assembly, v_choose_operation, v_id, v_title, v_opener, v_origin_world, v_origin_navigation, v_entry, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          } else {
            return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5998State__0(undefined, v_get, v_visit_room, v_workshop, v_room, v_world, v_time, v_playing, v_following, v_current_step, v_navigation, v_camera_goal, v_inspection, v_keys, v_camera, v_controls, v_set_playing, v_update_inspection, v_select_assembly, v_choose_operation, v_id, v_title, v_opener, v_origin_world, v_origin_navigation, v_entry));
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5948State__2(_cont_param, v_get, v_navigation, v_origin_navigation, _defer));
            let _tmp$6;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$6 = _ok._0;
            } else {
              const _err$3 = _bind$7;
              _err$2 = _err$3._0;
              break _L$2;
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
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS59419_2adefer__try_2f408(_cont_param, _defer));
            let _tmp$6;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$6 = _ok._0;
            } else {
              const _err$3 = _bind$7;
              _err$2 = _err$3._0;
              break _L$2;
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
          return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS5948State__2(_payload, v_get, v_navigation, v_origin_navigation, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS59419_2adefer__try_2f408(_err, _defer));
    });
    v_open_inspection.val = _p$35;
    const _p$36 = () => {
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit_room.val)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "parent");
        const _p$38 = "moontown:close-cutaway";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "postMessage", [_p$38, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "origin")]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const group_22956 = v_inspection.val;
      const v_saved = _M0FP36vectie14moontown_2dweb6bridge3get(group_22956, "saved");
      const v_opener = _M0FP36vectie14moontown_2dweb6bridge3get(group_22956, "opener");
      v_inspection.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_inspection.val;
      const _tmp$3 = v_controls.val;
      const _tmp$4 = v_view.val;
      const _p$38 = "walk";
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$38);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "enabled", _p$39);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "minDistance", _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "minDistance"));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "target")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "position")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "quaternion"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "rotation")]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "enabled"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_controls.val, "update", []);
      }
      v_camera_goal.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "cameraGoal");
      v_camera_goal.val;
      v_following.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "following");
      v_following.val;
      const _p$40 = "title";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$40]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "title"));
      const _p$41 = "mechanics";
      const _p$42 = "close-cutaway";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$5) {
          const item_23382 = _bind$6[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [item_23382]), "hidden", true);
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$43 = "markers";
      const _p$44 = "walk";
      const _p$45 = "overview";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, _p$44, _p$45]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$8) {
          const item_23461 = _bind$9[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [item_23461]), "hidden", false);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$46 = "hint";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$46]), "hidden", _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "hint"));
      const _p$47 = "move";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$47]), "hidden", _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "move"));
      const _p$48 = "plan";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$48]);
      const _tmp$8 = v_world.val;
      const _p$49 = "campus";
      const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$49);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", _p$50);
      const _p$51 = "record";
      const _p$52 = "back";
      const _p$53 = "play";
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$51, _p$52, _p$53]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$11) {
          const item_23660 = _bind$12[_];
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [item_23660]);
          const _tmp$11 = v_world.val;
          const _p$54 = "workshop";
          const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$54);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "hidden", _p$55);
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_playing.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "playing")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_opener, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_close_inspection.val = _p$36;
    const _p$37 = (v_dx, v_dz) => {
      const v_can_walk = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      let v_limits;
      const _tmp$3 = v_world.val;
      const _p$38 = "campus";
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$38);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(30);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(21);
        v_limits = _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 30, _p$41, 24]);
      } else {
        v_limits = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "walkBounds"), () => {
          const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(24);
          return _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 24, 2.4, 8.6]);
        });
      }
      let _tmp$4;
      const _tmp$5 = v_world.val;
      const _p$40 = "workshop";
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$40);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
        _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "canWalk");
      } else {
        _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_can_walk.val = _tmp$4;
      let v_steps;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_walk.val)) {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dx, v_dz])) / _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        v_steps = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "ceil", [_p$42])]);
      } else {
        v_steps = 1;
      }
      let v_i = 0;
      let first_30432 = true;
      while (true) {
        if (first_30432) {
          first_30432 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_steps, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
          break;
        }
        const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "x");
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) / _M0FP36vectie14moontown_2dweb6bridge6number(v_steps);
        v_x.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "clamp", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$43), _M0FP36vectie14moontown_2dweb6bridge3get(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "z");
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dz) / _M0FP36vectie14moontown_2dweb6bridge6number(v_steps);
        v_z.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "clamp", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$44), _M0FP36vectie14moontown_2dweb6bridge3get(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(2)), _M0FP36vectie14moontown_2dweb6bridge3get(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(3))]);
        const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_walk.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$45, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_walk.val, [v_x.val, v_z.val])))) {
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "x", v_x.val);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "z", v_z.val);
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_walk.val, [v_x.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "z")]))) {
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "x", v_x.val);
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_walk.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "x"), v_z.val]))) {
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "z", v_z.val);
          }
        }
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_move.val = _p$37;
    const _p$38 = (v_dt) => {
      const v_sin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_cos = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$4 = v_keys.val;
      const _p$39 = "KeyW";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "has", [_p$39]), () => {
        const _tmp$6 = v_keys.val;
        const _p$40 = "ArrowUp";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "has", [_p$40]);
      })]));
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$7 = v_keys.val;
      const _p$40 = "KeyS";
      const _p$41 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "has", [_p$40]), () => {
        const _tmp$8 = v_keys.val;
        const _p$42 = "ArrowDown";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "has", [_p$42]);
      })]));
      const v_forward = _p$41;
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$9 = v_keys.val;
      const _p$42 = "KeyD";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "has", [_p$42])]));
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$12 = v_keys.val;
      const _p$43 = "KeyA";
      const _p$44 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "has", [_p$43])]));
      const v_side = _p$44;
      const _tmp$13 = v_angle.val;
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_angle.val, "y");
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$16 = v_keys.val;
      const _p$45 = "ArrowLeft";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "has", [_p$45])]));
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$19 = v_keys.val;
      const _p$46 = "ArrowRight";
      const _p$47 = _tmp$17 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "has", [_p$46])]));
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dt);
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) * _M0FP36vectie14moontown_2dweb6bridge6number(1.9);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$14, _p$49));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "quaternion"), "setFromEuler", [v_angle.val]);
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dt) * _M0FP36vectie14moontown_2dweb6bridge6number(4.7);
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$50) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_forward, v_side])]));
      const v_distance = _p$51;
      v_sin.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [_M0FP36vectie14moontown_2dweb6bridge3get(v_angle.val, "y")]);
      v_cos.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [_M0FP36vectie14moontown_2dweb6bridge3get(v_angle.val, "y")]);
      const _tmp$20 = v_move.val;
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(v_cos.val);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_forward) * _M0FP36vectie14moontown_2dweb6bridge6number(v_sin.val);
      const _p$54 = _tmp$21 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$53);
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$54) * _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_side);
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$56) * _M0FP36vectie14moontown_2dweb6bridge6number(v_sin.val);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57);
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_forward) * _M0FP36vectie14moontown_2dweb6bridge6number(v_cos.val);
      const _p$59 = _tmp$22 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$58);
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$59) * _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$55, _p$60]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_walk.val = _p$38;
    const _p$39 = () => {
      const v_width = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "clientWidth");
      const v_height = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "clientHeight");
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_width, 2, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$40, () => {
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_height, 2, "<");
        return _p$41;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("devicePixelRatio");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(1600000);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
      const _p$42 = _tmp$6 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
      const v_ratio = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [_tmp$4, 1.5, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "sqrt", [_p$42])]);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_width, v_last_width.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_height, v_last_height.val);
        return _p$44;
      }), () => {
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_ratio, v_last_ratio.val);
        return _p$44;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_last_width.val = v_width;
      v_last_width.val;
      v_last_height.val = v_height;
      v_last_height.val;
      const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_ratio, v_last_ratio.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_renderer.val, "setPixelRatio", [v_ratio]);
      }
      v_last_ratio.val = v_ratio;
      v_last_ratio.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_renderer.val, "setSize", [v_width, v_height, false]);
      const _tmp$7 = v_camera.val;
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "aspect", _p$45);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_camera.val, "updateProjectionMatrix", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "model"), "shell"), "visible"))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_aim_inspection_shell.val, []);
      } else {
        const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit_room.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$46, () => {
          const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
          return _p$47;
        }), () => {
          const _tmp$8 = v_view.val;
          const _p$47 = "overview";
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$47);
          return _p$48;
        }), () => {
          const _tmp$8 = v_world.val;
          const _p$47 = "campus";
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$47);
          return _p$48;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_wide.val, [false]);
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_resize.val = _p$39;
    const _p$40 = () => {
      let v_entries;
      const _tmp$3 = v_world.val;
      const _p$41 = "campus";
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$41);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
        v_entries = v_campus_markers.val;
      } else {
        v_entries = v_workshop_markers.val;
      }
      const v_width = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "clientWidth");
      const v_height = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "clientHeight");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_entries, "entries", []));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$5) {
          const item_32431 = _bind$6[_];
          _L: {
            const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(item_32431, "0");
            const group_32449 = _M0FP36vectie14moontown_2dweb6bridge3get(item_32431, "1");
            const v_button = _M0FP36vectie14moontown_2dweb6bridge3get(group_32449, "button");
            const v_position = _M0FP36vectie14moontown_2dweb6bridge3get(group_32449, "position");
            const _tmp$5 = v_world.val;
            const _p$43 = "workshop";
            const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$43);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$44, () => {
              const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_index, v_current_step.val);
              return _p$45;
            }))) {
              _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "hidden", true);
              break _L;
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_projected.val, "copy", [v_position]), "project", [v_camera.val]);
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_projected.val, "z");
            const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$6, _p$45, ">");
            const v_visible = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$46, () => {
              const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_projected.val, "z"), 1, "<");
              return _p$47;
            }), () => {
              const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3get(v_projected.val, "x")]), 0.94, "<");
              return _p$47;
            }), () => {
              const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3get(v_projected.val, "y")]), 0.95, "<");
              return _p$47;
            });
            const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_visible);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "hidden", _p$47);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_visible)) {
              const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_button, "style");
              const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_projected.val, "x"), 1)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
              const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_p$49, "toFixed", [1]);
              const _p$50 = "px";
              _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "left", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$50));
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_button, "style");
              const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_projected.val, "y"));
              const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$51) * _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
              const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_p$53, "toFixed", [1]);
              const _p$54 = "px";
              _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "top", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$54));
            }
            break _L;
          }
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_place_markers.val = _p$40;
    const _p$41 = () => {
      v_dirty.val = true;
      v_dirty.val;
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_frame_id.val, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
        v_frame_id.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_draw.val]);
        v_frame_id.val;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_invalidate.val = _p$41;
    const _p$42 = (v_now) => {
      v_frame_id.val = 0;
      v_frame_id.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_visit_room.val, () => {
        const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
        return _p$43;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      const v_moving = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
        const _tmp$3 = v_view.val;
        const _p$44 = "walk";
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$44);
        return _p$45;
      }), () => {
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_keys.val, "size"), 0, ">");
        return _p$44;
      });
      const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      const v_living = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$44, () => {
        const _tmp$3 = v_world.val;
        const _p$45 = "campus";
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$45);
        return _p$46;
      }), () => {
        const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_reduced_motion);
        return _p$45;
      }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_campus.val, "animate")]));
      let v_dt;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_last_frame.val)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now) - _M0FP36vectie14moontown_2dweb6bridge6number(v_last_frame.val);
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$45) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
        v_dt = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [_p$46, 0.055]);
      } else {
        v_dt = 0;
      }
      v_last_frame.val = v_now;
      v_last_frame.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "playing"))) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "phase");
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dt) / _M0FP36vectie14moontown_2dweb6bridge6number(3.6);
        const v_next = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$45);
        const _tmp$4 = v_inspection.val;
        let _tmp$5;
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "operation");
        const _p$46 = "run";
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$46);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
          const _p$48 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_next), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          _tmp$5 = _p$48;
        } else {
          _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [1, v_next]);
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "phase", _tmp$5);
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "phase"), 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_play_inspection.val, [false]);
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_inspection.val, []);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_playing.val, () => {
        const _tmp$3 = v_world.val;
        const _p$45 = "workshop";
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$45);
        return _p$46;
      }))) {
        v_time.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "duration"), _M0FP36vectie14moontown_2dweb6bridge3add(v_time.val, v_dt)]);
        v_time.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_production.val, []);
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_time.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "duration"), ">=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$45, () => v_playing.val))) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_playing.val, [false]);
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_moving)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_walk.val, [v_dt]);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_camera_goal.val)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_dt);
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$45) * _M0FP36vectie14moontown_2dweb6bridge6number(8);
        const _p$47 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "exp", [_p$46]));
        const v_fraction = _p$47;
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(v_camera_goal.val, "destination"), v_fraction]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(v_camera_goal.val, "target"), v_fraction]);
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "distanceToSquared", [_M0FP36vectie14moontown_2dweb6bridge3get(v_camera_goal.val, "destination")]), 0.0005, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$48, () => {
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target"), "distanceToSquared", [_M0FP36vectie14moontown_2dweb6bridge3get(v_camera_goal.val, "target")]), 0.0005, "<");
          return _p$49;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_camera_goal.val, "destination")]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_camera_goal.val, "target")]);
          v_camera_goal.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
          v_camera_goal.val;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_controls.val, "update", []);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_living)) {
        const _tmp$3 = v_campus.val;
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "animate", [_p$45]);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_dirty.val, () => v_moving), () => v_playing.val), () => v_living), () => v_camera_goal.val), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "playing")))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_renderer.val, "render", [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "scene"), () => {
          const _tmp$3 = v_world.val;
          const _p$45 = "campus";
          const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$45);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
            return v_campus_scene.val;
          } else {
            return v_workshop_scene.val;
          }
        }), v_camera.val]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_visit_room.val, () => {
          const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit_ready.val);
          return _p$45;
        }))) {
          v_visit_ready.val = true;
          v_visit_ready.val;
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "parent");
          const _p$45 = "moontown:cutaway-ready";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "postMessage", [_p$45, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "origin")]);
        }
        const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place_markers.val, []);
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "mode", v_world.val);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset");
        let _tmp$4;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val)) {
          const _p$46 = "cutaway";
          _tmp$4 = _p$46;
        } else {
          _tmp$4 = v_view.val;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "view", _tmp$4);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "cutaway", _M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "id"));
        } else {
          _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset"), "cutaway");
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "dataset");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "quaternion"), "toArray", [])]));
        const _p$46 = (v_value) => _M0FP36vectie14moontown_2dweb6bridge4call(v_value, "toFixed", [3]);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$46]);
        const _p$47 = ",";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "camera", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "join", [_p$47]));
        v_dirty.val = false;
        v_dirty.val;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_moving, () => v_playing.val), () => v_living), () => v_camera_goal.val), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "playing")))) {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_frame_id.val, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
          v_frame_id.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_draw.val]);
          v_frame_id.val;
        }
      } else {
        v_last_frame.val = 0;
        v_last_frame.val;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_draw.val = _p$42;
    v_renderer.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "WebGLRenderer"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "canvas", _1: v_canvas }, { _0: "antialias", _1: true }], 2))]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_renderer.val, "outputColorSpace", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SRGBColorSpace"));
    const _p$43 = (v_event) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      const _p$44 = "loading";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$44]);
      const _p$45 = "三维场景已暂停，请刷新后重试。";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$45);
      const _p$46 = "loading";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$46]), "hidden", false);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_on_context_lost = _p$43;
    const _p$44 = "webglcontextlost";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "addEventListener", [_p$44, v_on_context_lost]);
    const _p$45 = "webglcontextrestored";
    const _p$46 = () => {
      const _p$47 = "loading";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$47]), "hidden", true);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "addEventListener", [_p$45, _p$46]);
    const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "parent"), _M0FP36vectie14moontown_2dweb6bridge6global("window"));
    v_visit_room.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$47, () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "inspectionRoom");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
      const _p$48 = "inspect";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "get", [_p$48])]);
    });
    v_campus_scene.val = _M0FP36vectie14moontown_2dweb6bridge5truth(v_visit_room.val) ? _M0FP36vectie14moontown_2dweb6bridge11null__value : _M0FP36vectie14moontown_2dweb6bridge6invoke(v_environment.val, [14478049]);
    v_campus.val = _M0FP36vectie14moontown_2dweb6bridge5truth(v_visit_room.val) ? _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "rooms", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 1)) : _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildCampus"), [v_campus_scene.val]);
    v_workshop_scene.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_workshop.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_equipment_record.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_room.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(v_visit_room.val, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_campus.val, "rooms"), _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    const _p$48 = "campus";
    v_world.val = _p$48;
    const _p$49 = "overview";
    v_view.val = _p$49;
    v_time.val = 0;
    v_playing.val = false;
    v_following.val = false;
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    v_current_step.val = _p$50;
    v_workshop_id.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_navigation.val = 0;
    v_applied_hash.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_camera_goal.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_dirty.val = true;
    v_frame_id.val = 0;
    v_last_frame.val = 0;
    v_inspection.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_inspection_pending.val = false;
    v_inspected_models.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    v_keys.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Euler");
    const _p$51 = "YXZ";
    v_angle.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [0, 0, 0, _p$51]);
    v_projected.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    const v_ground = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Plane"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1, 0]), 0]);
    const v_pointer_ndc = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector2"), []);
    v_point.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    const v_ray = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Raycaster"), []);
    v_camera.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PerspectiveCamera"), [39, 1, 0.08, 250]);
    v_controls.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "OrbitControls"), [v_camera.val, v_canvas]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "minDistance", 5);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "maxDistance", 185);
    const _tmp$4 = v_controls.val;
    const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) - _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "maxPolarAngle", _p$53);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "zoomSpeed", 0.9);
    const _tmp$5 = v_controls.val;
    const _p$54 = "change";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "addEventListener", [_p$54, v_invalidate.val]);
    const _tmp$6 = v_controls.val;
    const _p$55 = "start";
    const _p$56 = () => {
      v_following.val = false;
      v_following.val;
      v_camera_goal.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
      v_camera_goal.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "addEventListener", [_p$55, _p$56]);
    v_room_buttons.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    v_campus_markers.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    v_workshop_markers.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    v_step_buttons.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_campus.val, "rooms"));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$5) {
        const item_3034 = _bind$6[_];
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$57 = "button";
        const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "createElement", [_p$57]);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$58 = "span";
        const v_swatch = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "createElement", [_p$58]);
        const _p$59 = "room-dot";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_swatch, "className", _p$59);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_swatch, "style"), "backgroundColor", _M0FP36vectie14moontown_2dweb17equipment__shapes20dispatch__get__style(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Color"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_3034, "color")]), "getStyle", []));
        const _p$60 = "aria-hidden";
        const _p$61 = "true";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_swatch, "setAttribute", [_p$60, _p$61]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "append", [v_swatch, _M0FP36vectie14moontown_2dweb6bridge3get(item_3034, "name")]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "room", _M0FP36vectie14moontown_2dweb6bridge3get(item_3034, "id"));
        const _p$62 = "click";
        const _p$63 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_room.val, [item_3034, true]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "addEventListener", [_p$62, _p$63]);
        const _p$64 = "rooms";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$64]), "append", [v_button]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_room_buttons.val, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3034, "id"), v_button]);
        const _tmp$10 = v_campus_markers.val;
        const _tmp$11 = v_marker.val;
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3034, "name");
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3034, "position");
        const _p$65 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_room.val, [item_3034, true]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _tmp$13, _p$65])]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$57 = "back";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$57]);
    const _p$58 = "click";
    const _p$59 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_campus.val, [true]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "addEventListener", [_p$58, _p$59]);
    const _p$60 = "overview";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$60]);
    const _p$61 = "click";
    const _p$62 = () => {
      const _tmp$10 = v_set_view.val;
      const _p$63 = "overview";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$63]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "addEventListener", [_p$61, _p$62]);
    const _p$63 = "walk";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$63]);
    const _p$64 = "click";
    const _p$65 = () => {
      const _tmp$11 = v_set_view.val;
      const _p$66 = "walk";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$66]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "addEventListener", [_p$64, _p$65]);
    const _p$66 = "reset";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$66]);
    const _p$67 = "click";
    const _p$68 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "model"), "shell"), "visible"))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_aim_inspection_shell.val, []);
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_aim_inspection.val, [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1.55, 0]), true]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_view.val, [v_view.val]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "addEventListener", [_p$67, _p$68]);
    const _p$69 = "enter";
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$69]);
    const _p$70 = "click";
    const _p$71 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_workshop.val, [true]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "addEventListener", [_p$70, _p$71]);
    const _p$72 = "play";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$72]);
    const _p$73 = "click";
    const _p$74 = () => {
      const _p$75 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_time.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "duration"), ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$75)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_replay.val, []);
      } else {
        const _tmp$14 = v_set_playing.val;
        const _p$76 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$76]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "addEventListener", [_p$73, _p$74]);
    const _p$75 = "replay";
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$75]);
    const _p$76 = "click";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "addEventListener", [_p$76, v_replay.val]);
    const _p$77 = "inject-fault";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$77]);
    const _p$78 = "click";
    const _p$79 = () => {
      const v_step = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages"), _M0FP36vectie14moontown_2dweb6bridge4text(v_current_step.val));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_equipment_record.val, "pending"), () => {
        const _p$80 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_workshop.val, "injectFault", [v_current_step.val]));
        return _p$80;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_equipment_record.val, "arm", [_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "name")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_playing.val, [false]);
      v_time.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "checkAt");
      v_time.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_production.val, []);
      const _p$80 = "workshop-advanced";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$80]), "open", false);
      const _p$81 = "retest";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$81]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "addEventListener", [_p$78, _p$79]);
    const _p$80 = "retest";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$80]);
    const _p$81 = "click";
    const _p$82 = () => {
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "stages");
      const _p$83 = (v_item) => {
        const _p$84 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(v_equipment_record.val, "pending"));
        return _p$84;
      };
      const v_step = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "find", [_p$83]);
      const _p$84 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_step);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$84, () => {
        const _p$85 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_workshop.val, "repairFault", []));
        return _p$85;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$18 = v_equipment_record.val;
      const _p$85 = "repair";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "add", [_p$85, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "name")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_playing.val, [false]);
      v_time.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "checkAt");
      v_time.val;
      const v_pose = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_production.val, []);
      const _tmp$19 = v_equipment_record.val;
      const _p$86 = "retest";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "add", [_p$86, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "reading")]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "reading"), "passed"), () => {
        const _p$87 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "blocked"));
        return _p$87;
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_equipment_record.val, "clear", []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_equipment_record.val, [v_pose, false]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_equipment_record.val, []);
      const _p$87 = "progress";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$87]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "addEventListener", [_p$81, _p$82]);
    const _p$83 = "progress";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$83]);
    const _p$84 = "input";
    const _p$85 = (v_event) => {
      const _tmp$18 = v_world.val;
      const _p$86 = "workshop";
      const _p$87 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$86);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$87, () => v_inspection.val))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_playing.val, [false]);
      const _tmp$19 = v_view.val;
      const _p$88 = "overview";
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$19, _p$88);
      v_following.val = _p$89;
      v_following.val;
      const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget"), "valueAsNumber")) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$90) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_workshop.val, "duration"));
      v_time.val = _p$91;
      v_time.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_production.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "addEventListener", [_p$84, _p$85]);
    const _p$86 = "inspect";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$86]);
    const _p$87 = "click";
    const _p$88 = (v_event) => {
      const _tmp$19 = v_open_inspection.val;
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_room.val, "id");
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_room.val, "name");
      const _p$89 = " · 机械剖视";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$21, _p$89), _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget")]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "addEventListener", [_p$87, _p$88]);
    const _p$89 = "inspect-trolley";
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$89]);
    const _p$90 = "click";
    const _p$91 = (v_event) => {
      const _tmp$20 = v_open_inspection.val;
      const _tmp$21 = v_workshop_id.val;
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(v_room.val, "name");
      const _p$92 = " · 机械剖视";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_tmp$21, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$22, _p$92), _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget")]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "addEventListener", [_p$90, _p$91]);
    const _p$92 = "close-cutaway";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$92]);
    const _p$93 = "click";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "addEventListener", [_p$93, v_close_inspection.val]);
    const _p$94 = "mechanics-references";
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$94]);
    const _p$95 = "toggle";
    const _p$96 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_current = v_inspection.val;
      const _p$97 = "reference-links";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get, [_p$97]);
      let v_links;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        v_links = _ok._0;
      } else {
        return _bind$7;
      }
      const _p$98 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_current);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$98, () => {
        const _p$99 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget"), "open"));
        return _p$99;
      }), () => {
        const _p$99 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_links, "childElementCount"), 0, ">");
        return _p$99;
      }))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _p$99 = "正在加载资料…";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_links, "textContent", _p$99);
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-cutaway-references.js"), []), (_cont_param) => {
          let _err;
          _L: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS7378State__0(_cont_param, v_inspection, v_reference_link, v_current, v_links));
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
        let _tmp$22;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$22 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS7378State__0(_payload, v_inspection, v_reference_link, v_current, v_links));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS7338State__0(_cont_param, v_inspection, v_current, v_links));
          let _tmp$22;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$22 = _ok._0;
          } else {
            const _err$2 = _bind$9;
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
        return _M0FP36vectie14moontown_2dweb13equipment__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb13equipment__js55_24vectie_2fmoontown_2dweb_2fequipment__js_2einitializeL5StateS7338State__0(_payload, v_inspection, v_current, v_links));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "addEventListener", [_p$95, _p$96]);
    const _p$97 = "assemble";
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$97]);
    const _p$98 = "click";
    const _p$99 = () => {
      const _tmp$23 = v_choose_operation.val;
      const _p$100 = "assemble";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$100]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "addEventListener", [_p$98, _p$99]);
    const _p$100 = "run";
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$100]);
    const _p$101 = "click";
    const _p$102 = () => {
      const _tmp$24 = v_choose_operation.val;
      const _p$103 = "run";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$103]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "addEventListener", [_p$101, _p$102]);
    const _p$103 = "shell";
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$103]);
    const _p$104 = "click";
    const _p$105 = () => {
      const _tmp$25 = v_set_inspection_shell.val;
      const _p$106 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "model"), "shell"), "visible"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$106]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "addEventListener", [_p$104, _p$105]);
    const _p$106 = "phase";
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$106]);
    const _p$107 = "input";
    const _p$108 = (v_event) => {
      const _p$109 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget"), "value")])) / _M0FP36vectie14moontown_2dweb6bridge6number(100);
      const v_phase = _p$109;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_inspection_shell.val, [false]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "phase", v_phase);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_play_inspection.val, [false]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_inspection.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "addEventListener", [_p$107, _p$108]);
    const _p$109 = "cycle";
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$109]);
    const _p$110 = "click";
    const _p$111 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_inspection_shell.val, [false]);
      const _p$112 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "phase"), 1, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$112)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "phase", 0);
      }
      const _tmp$27 = v_play_inspection.val;
      const _p$113 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "playing"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$113]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "addEventListener", [_p$110, _p$111]);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$112 = "popstate";
    const _p$113 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit_room.val)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$114 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash"), v_applied_hash.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$114)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_close_inspection.val, []);
      }
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(v_campus.val, "rooms");
      const _p$115 = (v_room$2) => {
        const _p$116 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_workshop_hash.val, [v_room$2]), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash"));
        return _p$116;
      };
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "find", [_p$115]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_workshop.val, [false, v_entry]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_campus.val, [false]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "addEventListener", [_p$112, _p$113]);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _p$114 = "KeyW";
    const _p$115 = "KeyA";
    const _p$116 = "KeyS";
    const _p$117 = "KeyD";
    const _p$118 = "ArrowUp";
    const _p$119 = "ArrowDown";
    const _p$120 = "ArrowLeft";
    const _p$121 = "ArrowRight";
    const v_walk_keys = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$28, [_M0FP36vectie14moontown_2dweb6bridge4list([_p$114, _p$115, _p$116, _p$117, _p$118, _p$119, _p$120, _p$121])]);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$122 = "keydown";
    const _p$123 = (v_event) => {
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
      const _p$124 = "Escape";
      const _p$125 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$30, _p$124);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$125, () => v_inspection.val))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_close_inspection.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "addEventListener", [_p$122, _p$123, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "capture", _1: true }], 1))]);
    const _p$124 = "keydown";
    const _p$125 = (v_event) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_inspection.val, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "defaultPrevented")))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$30 = v_view.val;
      const _p$126 = "walk";
      const _p$127 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$30, _p$126);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$127, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_walk_keys, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "code")])))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_keys.val, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "code")]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      }
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "code");
      const _p$128 = "Escape";
      const _p$129 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$31, _p$128);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$129, () => {
        const _tmp$32 = v_view.val;
        const _p$130 = "walk";
        const _p$131 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$32, _p$130);
        return _p$131;
      }))) {
        const _tmp$32 = v_set_view.val;
        const _p$130 = "overview";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$130]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "addEventListener", [_p$124, _p$125]);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$126 = "keyup";
    const _p$127 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge4call(v_keys.val, "delete", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "code")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "addEventListener", [_p$126, _p$127]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$128 = "blur";
    const _p$129 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_keys.val, "clear", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "addEventListener", [_p$128, _p$129]);
    const _p$130 = "blur";
    const _p$131 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_keys.val, "clear", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "addEventListener", [_p$130, _p$131]);
    const _p$132 = "move";
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$132]);
    const _p$133 = "button";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "querySelectorAll", [_p$133]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$33 = 0;
    while (true) {
      const _ = _tmp$33;
      if (_ < _bind$8) {
        const item_28360 = _bind$9[_];
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_28360, "dataset"), "move");
        const _p$134 = "pointerdown";
        const _p$135 = (v_event) => {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(item_28360, "setPointerCapture", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId")]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_keys.val, "add", [v_key]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(item_28360, "addEventListener", [_p$134, _p$135]);
        const _p$136 = "lostpointercapture";
        const _p$137 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_keys.val, "delete", [v_key]);
        _M0FP36vectie14moontown_2dweb6bridge4call(item_28360, "addEventListener", [_p$136, _p$137]);
        _tmp$33 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_pointer = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$134 = "pointerdown";
    const _p$135 = (v_event) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_inspection.val, () => {
        const _tmp$34 = v_view.val;
        const _p$136 = "walk";
        const _p$137 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$34, _p$136);
        return _p$137;
      }), () => {
        const _p$136 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "button"), 0);
        return _p$136;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "setPointerCapture", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId")]);
      v_pointer.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId") }, { _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX") }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY") }, { _0: "distance", _1: 0 }], 4));
      v_pointer.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "addEventListener", [_p$134, _p$135]);
    const _p$136 = "pointermove";
    const _p$137 = (v_event) => {
      const _p$138 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$138)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$139 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "x"));
      const v_dx = _p$139;
      const _p$140 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "y"));
      const v_dy = _p$140;
      const object_29198 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_29198, v_pointer.val]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29198, "x", _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX"));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29198, "y", _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY"));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29198, "distance", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "distance"), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dx, v_dy])));
      v_pointer.val = object_29198;
      v_pointer.val;
      const _tmp$34 = v_angle.val;
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_angle.val, "y"));
      const _p$141 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) * _M0FP36vectie14moontown_2dweb6bridge6number(0.005);
      const _p$142 = _tmp$35 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$141);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "y", _p$142);
      const _tmp$36 = v_angle.val;
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_angle.val, "x"));
      const _p$143 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dy) * _M0FP36vectie14moontown_2dweb6bridge6number(0.005);
      const _p$144 = _tmp$38 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$143);
      const _p$145 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.25);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$36, "x", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "clamp", [_p$144, _p$145, 1.25]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "quaternion"), "setFromEuler", [v_angle.val]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "addEventListener", [_p$136, _p$137]);
    const _p$138 = "lostpointercapture";
    const _p$139 = () => {
      v_pointer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
      v_pointer.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "addEventListener", [_p$138, _p$139]);
    const _p$140 = "pointerup";
    const _p$141 = (v_event) => {
      const _p$142 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$142, () => {
        const _p$143 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "distance"), 5, ">");
        return _p$143;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_rect = _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "getBoundingClientRect", []);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$143 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "left"));
      const _p$144 = _tmp$34 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$143);
      const _p$145 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$144) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "width"));
      const _p$146 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$145) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$147 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top"));
      const _p$148 = _tmp$36 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$147);
      const _p$149 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$148) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "height"));
      const _p$150 = _tmp$35 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$149);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pointer_ndc, "set", [_p$146, _p$150]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ray, "setFromCamera", [v_pointer_ndc, v_camera.val]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_ray, "ray"), "intersectPlane", [v_ground, v_point.val]))) {
        const _p$151 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "x"));
        const v_dx = _p$151;
        const _p$152 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "z"));
        const v_dz = _p$152;
        const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$153 = _M0FP36vectie14moontown_2dweb6bridge6number(3) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0.1, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dx, v_dz])]));
        const v_amount = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "min", [1, _p$153]);
        const _tmp$38 = v_move.val;
        const _p$154 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) * _M0FP36vectie14moontown_2dweb6bridge6number(v_amount);
        const _p$155 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dz) * _M0FP36vectie14moontown_2dweb6bridge6number(v_amount);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$154, _p$155]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "addEventListener", [_p$140, _p$141]);
    v_last_width.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_last_height.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_last_ratio.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_visit_ready.val = false;
    const v_observer = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("ResizeObserver"), [v_resize.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_observer, "observe", [v_stage]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_resize.val, []);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit_room.val)) {
      const _p$142 = "plan";
      const _p$143 = "walk";
      const _p$144 = "overview";
      const _p$145 = "markers";
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$142, _p$143, _p$144, _p$145]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$34 = 0;
      while (true) {
        const _ = _tmp$34;
        if (_ < _bind$11) {
          const item_35541 = _bind$12[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [item_35541]), "hidden", true);
          _tmp$34 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$146 = "title";
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$146]);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_room.val, "name");
      const _p$147 = " · 机械剖视";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$36, _p$147));
      const _tmp$37 = v_open_inspection.val;
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(v_room.val, "id");
      const _p$148 = "title";
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$148]), "textContent");
      const _p$149 = "inspect";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_tmp$38, _tmp$39, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$149])]);
    } else {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_room.val, [v_room.val, false]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_campus.val, [false]);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(v_campus.val, "rooms");
      const _p$142 = (v_room$2) => {
        const _p$143 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_workshop_hash.val, [v_room$2]), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash"));
        return _p$143;
      };
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "find", [_p$142]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_workshop.val, [false, v_entry]);
      }
    }
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return _result;
    }
  } else {
    const _Err = _bind$3;
    const _failure = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [_failure]);
    const _p$8 = "loading";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get, [_p$8]);
    const _p$9 = "三维场景载入失败。请启用 WebGL 后刷新。";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$9);
  }
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb13equipment__js10initialize({"Rend": townImport0, "OrbitControls": townImport1["OrbitControls"], "initViewerUI": townImport2["initViewerUI"], "viewerIcon": townImport2["viewerIcon"], "buildCampus": townImport3["buildCampus"], "inspectionRoom": townImport3["inspectionRoom"], "load:./equipment-workshop-core.js": () => import("./equipment-workshop-core.js"), "load:./equipment-cutaway.js": () => import("./equipment-cutaway.js"), "load:./equipment-workshop-record.js": () => import("./equipment-workshop-record.js"), "load:./equipment-cutaway-references.js": () => import("./equipment-cutaway-references.js"), "load:./equipment-manufacturing-trolley.js": () => import("./equipment-manufacturing-trolley.js")});
