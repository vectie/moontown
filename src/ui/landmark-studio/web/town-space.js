// Generated from src/ui/town-web/town_space_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./scene-resolution.js"
import * as townImport1 from "./vendor/moonrend-v1.js"
import * as townImport2 from "./vendor/moonrend-v1.js"
import * as townImport3 from "./scene-life.js"
import * as townImport4 from "./scene-adapter.js"
import * as townImport5 from "./datacenter-flows.js"
import * as townImport6 from "./viewer-ui.js"
import * as townImport7 from "./town-space-report.js"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb15town__space__js57_24vectie_2fmoontown_2dweb_2ftown__space__js_2einitializeL5StateS3438State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb15town__space__js57_24vectie_2fmoontown_2dweb_2ftown__space__js_2einitializeL5StateS3438State__0.prototype.$tag = 0;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS818(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS818(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS818(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS837(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS837(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS837(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge4omit(input, keys) {
  const result = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), input]);
  const _bind$3 = keys.len;
  const _bind$4 = keys.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const key = _bind$4[_];
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Reflect"), "deleteProperty", [result, key]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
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
function _M0FP36vectie14moontown_2dweb15town__space__js10initializeN16_2aasync__driverS895(_state) {
  const _State_0 = _state;
  const instance_1422 = _State_0._2;
  const bindings = _State_0._1;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "disposed"))) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "WebGLRenderer");
  const _tmp$3 = { _0: "canvas", _1: _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas") };
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "compactGraphics"));
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "antialias", _1: _p$2 }], 2))]);
  let _tmp$4;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$4 = _ok._0;
  } else {
    return _bind$3;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "renderer", _tmp$4);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "shadowMap"), "enabled", true);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "shadowMap"), "type", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PCFSoftShadowMap"));
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "shadowMap");
  const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "compactGraphics"));
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "autoUpdate", _p$3);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "toneMapping", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "ACESFilmicToneMapping"));
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "toneMappingExposure", 1.02);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "outputColorSpace", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SRGBColorSpace"));
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Scene"), []);
  let _tmp$6;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$6 = _ok._0;
  } else {
    return _bind$4;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "scene", _tmp$6);
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene");
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Color");
  const _p$4 = "#e2e8dd";
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$8, [_p$4]);
  let _tmp$9;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$9 = _ok._0;
  } else {
    return _bind$5;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "background", _tmp$9);
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createMaterials"), []);
  let _tmp$10;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$10 = _ok._0;
  } else {
    return _bind$6;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "materials", _tmp$10);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "studioLighting", true);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "environmentIntensity", 0.38);
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene");
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "HemisphereLight");
  const _p$5 = "#e7f2fc";
  const _p$6 = "#adac8e";
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$12, [_p$5, _p$6, 2]);
  let _tmp$13;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$13 = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "add", [_tmp$13]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DirectionalLight");
  const _p$7 = "#fff0d5";
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$14, [_p$7, 3]);
  let _tmp$15;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$15 = _ok._0;
  } else {
    return _bind$9;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "sun", _tmp$15);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "castShadow", true);
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "shadow"), "mapSize");
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shadowSize"), [1024]);
  let _tmp$17;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$17 = _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$18 = _tmp$17;
  const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shadowSize"), [1024]);
  let _tmp$19;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$19 = _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$16, "set", [_tmp$18, _tmp$19]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "target")]);
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _ok._0;
  } else {
    return _bind$13;
  }
  const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DirectionalLight");
  const _p$8 = "#d9eaf4";
  const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$20, [_p$8, 1.1]);
  let v_fill;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    v_fill = _ok._0;
  } else {
    return _bind$14;
  }
  const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fill, "position");
  const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
  const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "set", [1, 1, _p$9]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "add", [v_fill]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "OrthographicCamera");
  const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
  const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
  const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$22, [_p$10, 20, 20, _p$11, 0.001, 10000]);
  let _tmp$23;
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _tmp$23 = _ok._0;
  } else {
    return _bind$17;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "camera", _tmp$23);
  const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "OrbitControls"), [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas")]);
  let _tmp$24;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _tmp$24 = _ok._0;
  } else {
    return _bind$18;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "controls", _tmp$24);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "enableDamping", false);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "minZoom", 0.4);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "maxZoom", 12);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "minPolarAngle", 0.01);
  const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls");
  const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.01);
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "maxPolarAngle", _p$12);
  const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls");
  const _p$13 = "change";
  const _p$14 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
  const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$26, "addEventListener", [_p$13, _p$14]);
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _ok._0;
  } else {
    return _bind$19;
  }
  const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(instance_1422, "syncOrbit", []);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(instance_1422, "bindPicking", []);
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _ok._0;
  } else {
    return _bind$21;
  }
  const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("ResizeObserver");
  const _p$15 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "resize", []);
  const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$27, [_p$15]);
  let _tmp$28;
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _tmp$28 = _ok._0;
  } else {
    return _bind$22;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "resizeObserver", _tmp$28);
  const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "resizeObserver"), "observe", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "viewport")]);
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _ok._0;
  } else {
    return _bind$23;
  }
  const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$16 = "visibilitychange";
  const _p$17 = () => {
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "frameTime", 0);
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$29, "addEventListener", [_p$16, _p$17, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "signal", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "events"), "signal") }], 1))]);
  if (_bind$24.$tag === 1) {
    const _ok = _bind$24;
    _ok._0;
  } else {
    return _bind$24;
  }
  const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "reduced");
  const _p$18 = "change";
  const _p$19 = () => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "reduced"), "matches"))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "playing", false);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
      const _p$20 = "aria-pressed";
      const _p$21 = "false";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "setAttribute", [_p$20, _p$21]);
    }
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "family");
    const _p$20 = "none";
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$32, _p$20);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "reduced"), "matches")));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$30, "addEventListener", [_p$18, _p$19, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "signal", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "events"), "signal") }], 1))]);
  if (_bind$25.$tag === 1) {
    const _ok = _bind$25;
    _ok._0;
  } else {
    return _bind$25;
  }
  const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas");
  const _p$20 = "webglcontextlost";
  const _p$21 = (v_event) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "playing", false);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
    const _p$22 = "图形上下文丢失，请重试";
    _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "fail", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$32, [_p$22])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$31, "addEventListener", [_p$20, _p$21, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "signal", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "events"), "signal") }], 1))]);
  if (_bind$26.$tag === 1) {
    const _ok = _bind$26;
    _ok._0;
  } else {
    return _bind$26;
  }
  const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(instance_1422, "showView", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view"), true]);
  if (_bind$27.$tag === 1) {
    const _ok = _bind$27;
    _ok._0;
  } else {
    return _bind$27;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "loading"), "hidden", true);
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb15town__space__js10initialize(bindings) {
  const v_memories = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_names = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_disclosure = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__town_space = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_install_town_spaces = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_label, v_icon, v_action, arg_3) => {
    const v_compact = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => false);
    const _tmp$2 = v_node.val;
    const _p$3 = "button";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$3]);
    const _p$4 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "type", _p$4);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "title", v_label);
    const _p$5 = "aria-label";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$5, v_label]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_icon)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon"), [v_icon])]);
    }
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_compact);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      const _tmp$3 = v_node.val;
      const _p$7 = "span";
      const _p$8 = "";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$7, _p$8, v_label])]);
    }
    const _p$7 = "click";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "addEventListener", [_p$7, v_action]);
    return v_b;
  };
  v_button.val = _p$2;
  const _p$3 = (v_label) => {
    const _tmp$2 = v_node.val;
    const _p$4 = "details";
    const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$4]);
    const _tmp$3 = v_node.val;
    const _p$5 = "summary";
    const _p$6 = "";
    const v_summary = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$5, _p$6, v_label]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [v_summary]);
    return v_details;
  };
  v_disclosure.val = _p$3;
  const _p$4 = (v_deliver) => {
    const v_active = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_scan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$5 = () => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_active.val);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item_31280 = _bind$5[_];
          const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_31280, "isConnected"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
            _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(item_31280, "__townSpace"), "dispose", []);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_active.val, "delete", [item_31280]);
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$6 = ".town-space-host";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "querySelectorAll", [_p$6]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$7) {
          const item_31402 = _bind$8[_];
          _L: {
            const v_raw = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_31402, "dataset"), "space");
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_31402, "__spaceRaw"), v_raw);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
              break _L;
            }
            const v_payload = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
              v_payload.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [v_raw]);
              v_payload.val;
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
              break _L;
            }
            const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_31402, "__townSpace"), "key"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload.val, "context"), "key"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
              _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(item_31402, "__townSpace"), "dispose", []);
              _M0FP36vectie14moontown_2dweb6bridge3put(item_31402, "__townSpace", _M0FP36vectie14moontown_2dweb6bridge9construct(v__town_space.val, [item_31402, v_payload.val, v_deliver]));
              _M0FP36vectie14moontown_2dweb6bridge4call(v_active.val, "add", [item_31402]);
            } else {
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_31402, "__townSpace"), "update", [v_payload.val]);
            }
            _M0FP36vectie14moontown_2dweb6bridge3put(item_31402, "__spaceRaw", v_raw);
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
    v_scan.val = _p$5;
    v_active.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_observer = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("MutationObserver"), [v_scan.val]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$6 = "app";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getElementById", [_p$6]), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"));
    const _tmp$4 = { _0: "childList", _1: true };
    const _tmp$5 = { _0: "subtree", _1: true };
    const _tmp$6 = { _0: "attributes", _1: true };
    const _p$7 = "data-space";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_observer, "observe", [_tmp$3, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "attributeFilter", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$7]) }], 4))]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_scan.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_install_town_spaces.val = _p$4;
  v_memories.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
  const _p$5 = "园区";
  const _tmp$2 = { _0: "site", _1: _p$5 };
  const _p$6 = "机房";
  const _tmp$3 = { _0: "hall", _1: _p$6 };
  const _p$7 = "机柜";
  const _tmp$4 = { _0: "rack", _1: _p$7 };
  const _p$8 = "服务器";
  const _tmp$5 = { _0: "server", _1: _p$8 };
  const _p$9 = "主板";
  const _tmp$6 = { _0: "board", _1: _p$9 };
  const _p$10 = "室内";
  const _tmp$7 = { _0: "room", _1: _p$10 };
  const _p$11 = "G 座 · 三层";
  v_names.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "g3", _1: _p$11 }], 7));
  const _p$12 = (v_tag, v_class_name, v_text) => {
    const v_element = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createElement", [v_tag]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_class_name)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "className", v_class_name);
    }
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_text, _M0FP36vectie14moontown_2dweb6bridge7missing);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "textContent", v_text);
    }
    return v_element;
  };
  v_node.val = _p$12;
  v__town_space.val = _M0FP36vectie14moontown_2dweb6bridge7factory((arguments$$) => {
    const instance_1422 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "prototype")]);
    const _p$13 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host"), "replaceChildren", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host"), "dataset"), "kind", _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind"));
      const _tmp$8 = v_node.val;
      const _p$14 = "div";
      const _p$15 = "space-toolbar";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "toolbar", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$14, _p$15]));
      const _tmp$9 = v_node.val;
      const _p$16 = "nav";
      const _p$17 = "space-breadcrumb";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "breadcrumb", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$16, _p$17]));
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "breadcrumb");
      const _p$18 = "aria-label";
      const _p$19 = "空间层级";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "setAttribute", [_p$18, _p$19]);
      const _tmp$11 = v_node.val;
      const _p$20 = "div";
      const _p$21 = "space-tools";
      const v_tools = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$20, _p$21]);
      const _tmp$12 = v_button.val;
      const _p$22 = "环视";
      const _p$23 = "cube";
      const _p$24 = () => {
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state");
        const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "orbit"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "orbit", _p$25);
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "syncOrbit", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "orbit", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$22, _p$23, _p$24]));
      const _tmp$13 = v_button.val;
      const _p$25 = "空间报告";
      const _p$26 = "chart";
      const _p$27 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "showSpaceReport"), [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host"), _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "reportContext", [])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "report", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$25, _p$26, _p$27]));
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$28 = "g3";
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$28);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "breadcrumb"), "hidden", true);
        const _tmp$15 = v_button.val;
        const _p$30 = "全层";
        const _p$31 = "top";
        const _p$32 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "resetCamera", [true]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_tools, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$30, _p$31, _p$32])]);
      }
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "orbit");
      const _tmp$16 = v_button.val;
      const _p$30 = "复位";
      const _p$31 = "reset";
      const _p$32 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "homeCamera", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_tools, "append", [_tmp$15, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$30, _p$31, _p$32, true])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "toolbar"), "append", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "breadcrumb"), v_tools]);
      const _tmp$17 = v_node.val;
      const _p$33 = "div";
      const _p$34 = "space-viewport";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "viewport", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$33, _p$34]));
      const _tmp$18 = v_node.val;
      const _p$35 = "canvas";
      const _p$36 = "space-canvas";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "canvas", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$35, _p$36]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas"), "tabIndex", 0);
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas");
      const _p$37 = "aria-label";
      const _p$38 = "空间模型；方向键环视，加减键缩放，Home 复位；也可用下方对象列表选择";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "setAttribute", [_p$37, _p$38]);
      const _tmp$20 = v_node.val;
      const _p$39 = "div";
      const _p$40 = "space-labels";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "labelLayer", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$39, _p$40]));
      const _tmp$21 = v_node.val;
      const _p$41 = "p";
      const _p$42 = "space-loading";
      const _p$43 = "正在载入空间…";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "loading", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$41, _p$42, _p$43]));
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "loading");
      const _p$44 = "role";
      const _p$45 = "status";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "setAttribute", [_p$44, _p$45]);
      const _tmp$23 = v_node.val;
      const _p$46 = "span";
      const _p$47 = "space-badge";
      let _tmp$24;
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$48 = "indoor";
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$25, _p$48);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
        const _p$50 = "工作空间 · 示意布局";
        _tmp$24 = _p$50;
      } else {
        const _p$50 = "设计模型";
        _tmp$24 = _p$50;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "badge", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$46, _p$47, _tmp$24]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "viewport"), "append", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "labelLayer"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "badge"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "loading")]);
      const _tmp$26 = v_node.val;
      const _p$50 = "div";
      const _p$51 = "space-selection-bar";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "selectionBar", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$50, _p$51]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "selectionBar"), "hidden", true);
      const _tmp$27 = v_node.val;
      const _p$52 = "span";
      const _p$53 = "";
      const _p$54 = "未选择";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "selectionName", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$52, _p$53, _p$54]));
      const _tmp$28 = v_button.val;
      const _p$55 = "定位";
      const _p$56 = "fit";
      const _p$57 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "focusSelected", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "focus", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$55, _p$56, _p$57, true]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "focus"), "disabled", true);
      const _tmp$29 = v_button.val;
      const _p$58 = "进入";
      const _p$59 = "indoor";
      const _p$60 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "enterSelected", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "enter", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$58, _p$59, _p$60]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "enter"), "hidden", true);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "selectionBar"), "append", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "selectionName"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "focus"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "enter")]);
      const _tmp$30 = v_node.val;
      const _p$61 = "div";
      const _p$62 = "space-runtime";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "runtime", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$61, _p$62]));
      const _tmp$31 = v_disclosure.val;
      const _p$63 = "对象列表";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "objectList", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$63]));
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "objectList");
      const _p$64 = "space-objects";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "className", _p$64);
      const _tmp$33 = v_node.val;
      const _p$65 = "div";
      const _p$66 = "space-object-buttons";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "objectButtons", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$65, _p$66]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "objectList"), "append", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "objectButtons")]);
      const _tmp$34 = v_disclosure.val;
      const _p$67 = "高级";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "advanced", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$67]));
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "advanced");
      const _p$68 = "space-advanced";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "className", _p$68);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "advanced");
      const _p$69 = "summary";
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "querySelector", [_p$69]);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon");
      const _p$70 = "sliders";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "prepend", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$70])]);
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "advanced");
      const _p$71 = "summary";
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "querySelector", [_p$71]);
      const _p$72 = "空间报告、显示选项与完整模型审阅";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "title", _p$72);
      const _tmp$41 = v_node.val;
      const _p$73 = "div";
      const _p$74 = "space-options";
      const v_options = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$73, _p$74]);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "report");
      const _tmp$43 = v_button.val;
      const _p$75 = "俯视";
      const _p$76 = "top";
      const _p$77 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "resetCamera", [true]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_options, "append", [_tmp$42, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$75, _p$76, _p$77])]);
      const _p$78 = "标签";
      const _p$79 = (v_value) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "showLabels", v_value);
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "check", [v_options, _p$78, false, _p$79]);
      const _p$80 = "剖切";
      const _p$81 = (v_value) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "cutaway", v_value);
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "applyLayers", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "check", [v_options, _p$80, true, _p$81]);
      const _p$82 = "暖光";
      const _p$83 = (v_value) => {
        const _p$84 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$84)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "color");
        let _tmp$45;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_value)) {
          const _p$85 = "#ffd2a0";
          _tmp$45 = _p$85;
        } else {
          const _p$85 = "#fff0d5";
          _tmp$45 = _p$85;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "set", [_tmp$45]);
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "check", [v_options, _p$82, false, _p$83]);
      const _tmp$44 = v_node.val;
      const _p$84 = "label";
      const _p$85 = "";
      const _p$86 = "拆解 ";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "explodeLabel", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [_p$84, _p$85, _p$86]));
      const _tmp$45 = v_node.val;
      const _p$87 = "input";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "explode", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$87]));
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "explode");
      const _p$88 = "range";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "assign", [_tmp$47, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$88 }, { _0: "min", _1: 0 }, { _0: "max", _1: 100 }, { _0: "value", _1: 0 }], 4))]);
      const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "explode");
      const _p$89 = "aria-label";
      const _p$90 = "散热器拆解距离";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "setAttribute", [_p$89, _p$90]);
      const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "explode");
      const _p$91 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "applyLayers", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "oninput", _p$91);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "explodeLabel"), "append", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "explode")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_options, "append", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "explodeLabel")]);
      const _tmp$50 = v_node.val;
      const _p$92 = "div";
      const _p$93 = "space-flow-panel";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "flowPanel", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [_p$92, _p$93]));
      const _tmp$51 = v_node.val;
      const _p$94 = "div";
      const _p$95 = "space-tools";
      const v_families = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$94, _p$95]);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "flowButtons", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []));
      const _p$96 = "none";
      const _p$97 = "关闭";
      const _p$98 = "close";
      const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$96, _p$97, _p$98]);
      const _p$99 = "data";
      const _p$100 = "信号";
      const _p$101 = "network";
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$99, _p$100, _p$101]);
      const _p$102 = "power";
      const _p$103 = "供电";
      const _p$104 = "power";
      const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$102, _p$103, _p$104]);
      const _p$105 = "cooling";
      const _p$106 = "冷却";
      const _p$107 = "cooling";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$52, _tmp$53, _tmp$54, _M0FP36vectie14moontown_2dweb6bridge4list([_p$105, _p$106, _p$107])]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$55 = 0;
      while (true) {
        const _ = _tmp$55;
        if (_ < _bind$4) {
          const item_5346 = _bind$5[_];
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_5346, "0");
          const v_title = _M0FP36vectie14moontown_2dweb6bridge3get(item_5346, "1");
          const v_icon = _M0FP36vectie14moontown_2dweb6bridge3get(item_5346, "2");
          const _tmp$56 = v_button.val;
          const _p$108 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "setFamily", [v_id]);
          const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [v_title, v_icon, _p$108]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_families, "append", [v_b]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowButtons"), "set", [v_id, v_b]);
          _tmp$55 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$56 = v_button.val;
      const _p$108 = "播放流动示意";
      const _p$109 = "play";
      const _p$110 = () => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "reduced"), "matches"))) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$111 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "playing"));
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "playing", _p$111);
        let v_label;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "playing"))) {
          const _p$112 = "暂停流动示意";
          v_label = _p$112;
        } else {
          const _p$112 = "播放流动示意";
          v_label = _p$112;
        }
        const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
        const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon");
        let _tmp$59;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "playing"))) {
          const _p$112 = "pause";
          _tmp$59 = _p$112;
        } else {
          const _p$112 = "play";
          _tmp$59 = _p$112;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$57, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [_tmp$59])]);
        const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
        const _p$112 = "aria-label";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$60, "setAttribute", [_p$112, v_label]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play"), "title", v_label);
        const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
        const _p$113 = "aria-pressed";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$61, "setAttribute", [_p$113, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "playing")])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "play", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [_p$108, _p$109, _p$110, true]));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_families, "append", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play")]);
      const _tmp$57 = v_node.val;
      const _p$111 = "select";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "flowSelect", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$111]));
      const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowSelect");
      const _p$112 = "aria-label";
      const _p$113 = "流动路径";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "setAttribute", [_p$112, _p$113]);
      const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowSelect");
      const _p$114 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "selectFlow", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "onchange", _p$114);
      const _tmp$60 = v_node.val;
      const _p$115 = "p";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "flowDetail", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [_p$115]));
      const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowPanel");
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowSelect");
      const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowDetail");
      const _tmp$64 = v_node.val;
      const _p$116 = "small";
      const _p$117 = "";
      const _p$118 = "路径与流动为原理示意，不是实时任务或传感器数据。";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$61, "append", [v_families, _tmp$62, _tmp$63, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [_p$116, _p$117, _p$118])]);
      const _tmp$65 = v_node.val;
      const _p$119 = "a";
      const _p$120 = "";
      const _p$121 = "完整模型审阅 ↗";
      const v_review = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [_p$119, _p$120, _p$121]);
      const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      let _tmp$67;
      const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$122 = "compute";
      const _p$123 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$68, _p$122);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$123)) {
        const _p$124 = "datacenter.html";
        _tmp$67 = _p$124;
      } else {
        const _p$124 = "interior.html";
        _tmp$67 = _p$124;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_review, "href", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$66, [_tmp$67, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]), "href"));
      const _p$124 = "_blank";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_review, "target", _p$124);
      const _p$125 = "noopener";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_review, "rel", _p$125);
      const _tmp$69 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$126 = "indoor";
      const _p$127 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$69, _p$126);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_review, "hidden", _p$127);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "advanced"), "append", [v_options, _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowPanel"), v_review]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host"), "append", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "toolbar"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "viewport"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "selectionBar"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "runtime"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "objectList"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "advanced")]);
      const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "advanced");
      const _p$128 = "keydown";
      const _p$129 = (v_event) => {
        const _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
        const _p$130 = "Escape";
        const _p$131 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$71, _p$130);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$131)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "advanced"), "open", false);
          const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "advanced");
          const _p$132 = "summary";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$72, "querySelector", [_p$132]), "focus", []);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$70, "addEventListener", [_p$128, _p$129]);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "updateRuntime", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "buildUI", _p$13);
    const _p$14 = (v_parent, v_label, v_checked, v_action) => {
      const _tmp$8 = v_node.val;
      const _p$15 = "label";
      const v_field = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$15]);
      const _tmp$9 = v_node.val;
      const _p$16 = "input";
      const v_input = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$16]);
      const _p$17 = "checkbox";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "type", _p$17);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "checked", v_checked);
      const _p$18 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_action, [_M0FP36vectie14moontown_2dweb6bridge3get(v_input, "checked")]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "onchange", _p$18);
      const _tmp$10 = v_node.val;
      const _p$19 = "span";
      const _p$20 = "";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_field, "append", [v_input, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$19, _p$20, v_label])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "append", [v_field]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "check", _p$14);
    const _p$15 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./models.js"), []), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moontown_2dweb15town__space__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moontown_2dweb15town__space__js57_24vectie_2fmoontown_2dweb_2ftown__space__js_2einitializeL5StateS3438State__0(_cont_param, bindings, instance_1422));
          let _tmp$8;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$8 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$8 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$9 = _tmp$8;
      if (_tmp$9.$tag === 1) {
        const _Some = _tmp$9;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb15town__space__js10initializeN16_2aasync__driverS895(new _M0DTP36vectie14moontown_2dweb15town__space__js57_24vectie_2fmoontown_2dweb_2ftown__space__js_2einitializeL5StateS3438State__0(_payload, bindings, instance_1422));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "start", _p$15);
    const _p$16 = (v_id) => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$17 = "compute";
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$17);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "moonDataCenter"), "views");
        const _p$19 = (v_v) => {
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "study"), "id"), v_id);
          return _p$20;
        };
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "find", [_p$19]), () => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "moonDataCenter"), "views");
          const _p$20 = (v_v) => {
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "study"), "id");
            const _p$21 = "hall";
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$21);
            return _p$22;
          };
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "find", [_p$20]);
        });
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$19 = "indoor";
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$19);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "moonTownInteriorStudy", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload")]);
      }
      const v_data = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "wenyuInteriorStudy");
      const _tmp$10 = { _0: "study", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_data, "study") };
      const _tmp$11 = { _0: "flows", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) };
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_data, "zones");
      const _p$21 = (v_z) => {
        const _tmp$13 = { _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_z, "id") };
        const _tmp$14 = { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_z, "name") };
        const _p$22 = "房间";
        const _tmp$15 = { _0: "kind", _1: _p$22 };
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_z, "bounds"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_z, "bounds"), _M0FP36vectie14moontown_2dweb6bridge4text(2)))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) - _M0FP36vectie14moontown_2dweb6bridge6number(840);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_z, "bounds"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_z, "bounds"), _M0FP36vectie14moontown_2dweb6bridge4text(3)))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) - _M0FP36vectie14moontown_2dweb6bridge6number(710);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) * _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
        const _tmp$16 = { _0: "position", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 0.3, _p$28]) };
        const _tmp$17 = { _0: "bounds", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_z, "bounds") };
        const _p$29 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_z, "area"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_z, "evidence"))} ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_z, "proposal"))}`;
        const _tmp$18 = { _0: "detail", _1: _p$29 };
        const _p$30 = "";
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, { _0: "visit", _1: _p$30 }], 7));
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "entities", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "map", [_p$21]) }], 3));
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "dataFor", _p$16);
    const _p$17 = () => {
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
        const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"));
        return _p$19;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "cameras"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view")), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "position", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "position"), "toArray", []) }, { _0: "target", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "target"), "toArray", []) }, { _0: "zoom", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "zoom") }], 3)));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "saveCamera", _p$17);
    const _p$18 = (v_id, arg_1) => {
      const v_restore = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
      const v_span = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "saveCamera", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "clearModel", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "current", _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "dataFor", [v_id]));
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$21 = "空间模型未构建";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$21]));
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state");
      let _tmp$9;
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$21 = "g3";
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$21);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        const _p$23 = "g3";
        _tmp$9 = _p$23;
      } else {
        _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "id");
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "view", _tmp$9);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host"), "dataset"), "view", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view"));
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "model", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildStudy"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "materials")]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"), "root")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fixtureLights"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model")]);
      const v_roads = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "modelRoads"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study")]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_roads, "length"))) {
        const v_life = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "streetLife"), [v_roads]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"), "context"), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_life, "root")]);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "runStreet");
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "domElement");
        const _p$23 = () => {
          const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "raf"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$24, () => {
            const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "disposed"));
            return _p$25;
          }))) {
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame");
            const _p$25 = (v_t) => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "render", [v_t]);
            _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "raf", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$25]));
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "streetClock", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_life, _tmp$12, _p$23]));
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "flows", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildFlows"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "flows"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "span")]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flows"), "root")]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "title");
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "slots");
      const _p$23 = (arg_0) => {
        _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "actors");
        return _M0FP36vectie14moontown_2dweb6bridge4omit(arg_0, new _M0TPB5ArrayGsE(["actors"], 1));
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "geometryKey", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "stringify", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$13, "map", [_p$23])])]));
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "entity", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "clearHighlight", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "buildObjects", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "buildBreadcrumb", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "addActors", []);
      v_span.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "span");
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "position");
      const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_span.val);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(0.45);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.85);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.6);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "set", [_p$25, _p$26, _p$27]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "target"), "position"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "focus")]);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "shadow"), "camera");
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_span.val);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
      const _tmp$17 = { _0: "left", _1: _p$29 };
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
      const _tmp$18 = { _0: "right", _1: _p$30 };
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
      const _tmp$19 = { _0: "top", _1: _p$31 };
      const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_span.val);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
      const _tmp$20 = { _0: "bottom", _1: _p$33 };
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.001);
      const _tmp$21 = { _0: "near", _1: _p$34 };
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "assign", [_tmp$16, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, { _0: "far", _1: _p$35 }], 6))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "shadow"), "camera"), "updateProjectionMatrix", []);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "shadow");
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0002);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "normalBias", _p$36);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "shadow");
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(6e-05);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "bias", _p$37);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "explode"), "value", 0);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "explodeLabel");
      const _p$38 = "server";
      const _p$39 = "board";
      const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, _p$39]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view")]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "hidden", _p$40);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowPanel");
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$41 = "compute";
      const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$41);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "hidden", _p$42);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "applyLayers", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "setFamily", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "family")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "homeCamera", []);
      const v_saved = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "cameras"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view")));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_restore, () => v_saved))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "position"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "position")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "target"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "target")]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "zoom", _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "zoom"));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "update", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "updateProjectionMatrix", []);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "syncSelection", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "resize", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "showView", _p$18);
    const _p$19 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "breadcrumb"), "replaceChildren", []);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$20 = "g3";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$20);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$22 = "compute";
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$22);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "breadcrumb");
        const _tmp$11 = v_node.val;
        const _p$24 = "span";
        const _p$25 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$24, _p$25, _M0FP36vectie14moontown_2dweb6bridge3get(v_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view")))])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$24 = "site";
      const _p$25 = "园区";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25]);
      const _p$26 = "hall";
      const _p$27 = "机房";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27]);
      const _p$28 = "rack";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "rack"), () => {
        const _p$29 = "机柜";
        return _p$29;
      })]);
      const _p$29 = "server";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "slot"), () => {
        const _p$30 = "服务器";
        return _p$30;
      })]);
      const _p$30 = "board";
      const _p$31 = "主板";
      const v_path = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _tmp$11, _tmp$12, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31])]);
      const _p$32 = (arg_0) => {
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view"));
        return _p$33;
      };
      const v_depth = _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "findIndex", [_p$32]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_path, "entries", []));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$14 = 0;
      while (true) {
        const _ = _tmp$14;
        if (_ < _bind$4) {
          const item_12855 = _bind$5[_];
          const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_12855, "0");
          const group_12869 = _M0FP36vectie14moontown_2dweb6bridge3get(item_12855, "1");
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(group_12869, "0");
          const v_title = _M0FP36vectie14moontown_2dweb6bridge3get(group_12869, "1");
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_depth, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
            break;
          }
          const _tmp$15 = v_button.val;
          const _p$34 = "";
          const _p$35 = () => {
            const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
              _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "homeCamera", []);
              return _M0FP36vectie14moontown_2dweb6bridge7missing;
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "showView", [v_id, true]);
            _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "emitView", []);
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas"), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_title, _p$34, _p$35]);
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, v_depth);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
            const _p$37 = "aria-current";
            const _p$38 = "location";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$37, _p$38]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "breadcrumb"), "append", [v_b]);
          _tmp$14 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "buildBreadcrumb", _p$19);
    const _p$20 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "objectButtons"), "replaceChildren", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "labelLayer"), "replaceChildren", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "labels"), "clear", []);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "objectList");
      const _p$21 = "summary";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "querySelector", [_p$21]);
      const _p$22 = `对象 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities"), "length"))}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _p$22);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities"));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$10 = 0;
      while (true) {
        const _ = _tmp$10;
        if (_ < _bind$4) {
          const item_13478 = _bind$5[_];
          const _p$23 = () => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "selectEntity", [_M0FP36vectie14moontown_2dweb6bridge3get(item_13478, "id"), true]);
          const v_select = _p$23;
          const _tmp$11 = v_button.val;
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(item_13478, "name");
          const _p$24 = "";
          const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _p$24, v_select]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "entity", _M0FP36vectie14moontown_2dweb6bridge3get(item_13478, "id"));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "objectButtons"), "append", [v_b]);
          const _tmp$13 = v_button.val;
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(item_13478, "name");
          const _p$25 = "";
          const v_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$25, v_select]);
          const _p$26 = "space-label";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "className", _p$26);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "hidden", true);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "labelLayer"), "append", [v_label]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "labels"), "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_13478, "id"), v_label]);
          _tmp$10 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "buildObjects", _p$20);
    const _p$21 = () => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$22 = "compute";
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$22);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "runtime"), "hidden", true);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "nodes"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$24 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "kind")]);
      const v_signature = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "stringify", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$24])]);
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_signature, _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "runtimeKey"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "runtimeKey", v_signature);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "runtimeButtons", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []));
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "runtime");
        const _tmp$12 = v_node.val;
        const _p$26 = "p";
        const _p$27 = "space-runtime-title";
        const _p$28 = "连接对象 · 位置未绑定";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$26, _p$27, _p$28])]);
        const _tmp$13 = v_node.val;
        const _p$29 = "div";
        const _p$30 = "space-runtime-nodes";
        const v_group = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$29, _p$30]);
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "nodes"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$14 = 0;
        while (true) {
          const _ = _tmp$14;
          if (_ < _bind$4) {
            const item_14334 = _bind$5[_];
            const _tmp$15 = v_button.val;
            const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(item_14334, "name");
            let _tmp$17;
            const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(item_14334, "kind");
            const _p$31 = "machine";
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$31);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
              const _p$33 = "server";
              _tmp$17 = _p$33;
            } else {
              const _p$33 = "network";
              _tmp$17 = _p$33;
            }
            const _tmp$19 = _tmp$17;
            const _p$33 = () => {
              const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "nodes");
              const _p$34 = (v_n) => {
                const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_14334, "id"));
                return _p$35;
              };
              const v_current = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "find", [_p$34]);
              const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_current);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
                return _M0FP36vectie14moontown_2dweb6bridge7missing;
              }
              _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "entity", _M0FP36vectie14moontown_2dweb6bridge11null__value);
              _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "clearHighlight", []);
              const _tmp$21 = { _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "id") };
              const _tmp$22 = { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "name") };
              const _tmp$23 = { _0: "detail", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "state") };
              const _p$36 = "";
              const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, _tmp$23, { _0: "visit", _1: _p$36 }], 4));
              const _p$37 = "runtime";
              _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "emit", [_tmp$24, _p$37]);
              return _M0FP36vectie14moontown_2dweb6bridge7missing;
            };
            const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _tmp$19, _p$33]);
            const _tmp$20 = v_node.val;
            const _p$34 = "small";
            const v_status = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$34]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "append", [v_status]);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "runtime", _M0FP36vectie14moontown_2dweb6bridge3get(item_14334, "id"));
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "runtimeButtons"), "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_14334, "id"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "button", _1: v_b }, { _0: "status", _1: v_status }], 2))]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "append", [v_b]);
            _tmp$14 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "runtime"), "append", [v_group]);
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "nodes"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$4) {
          const item_15011 = _bind$5[_];
          const group_15070 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "runtimeButtons"), "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_15011, "id")]);
          const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(group_15070, "button");
          const v_status = _M0FP36vectie14moontown_2dweb6bridge3get(group_15070, "status");
          const _p$26 = "span";
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(v_b, "querySelector", [_p$26]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(item_15011, "name"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "title", _M0FP36vectie14moontown_2dweb6bridge3get(item_15011, "name"));
          const _p$27 = "aria-label";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$27, _M0FP36vectie14moontown_2dweb6bridge3get(item_15011, "name")]);
          let _tmp$12;
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(item_15011, "kind");
          const _p$28 = "route";
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$28);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
            const _p$30 = "外部服务 · ";
            _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, _M0FP36vectie14moontown_2dweb6bridge3get(item_15011, "state"));
          } else {
            _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(item_15011, "state");
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_status, "textContent", _tmp$12);
          const _p$30 = "aria-pressed";
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "context"), "selection"), "scope");
          const _p$31 = "design";
          const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$31);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$30, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$32, () => {
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_15011, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "selected"));
            return _p$33;
          })])]);
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "updateRuntime", _p$21);
    const _p$22 = (v_payload) => {
      const v_previous = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload");
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "payload", v_payload);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "updateRuntime", []);
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "title");
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "slots");
      const _p$24 = (arg_0) => {
        _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "actors");
        return _M0FP36vectie14moontown_2dweb6bridge4omit(arg_0, new _M0TPB5ArrayGsE(["actors"], 1));
      };
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "stringify", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$10, "map", [_p$24])])]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$25 = "indoor";
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$25);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$26, () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "geometryKey"));
        return _p$27;
      }))) {
        const _p$27 = "room";
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "showView", [_p$27, true]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "addActors", []);
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "selected"), _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "selected"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => {
          const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "context"), "selection")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "context"), "selection")]));
          return _p$28;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "syncSelection", []);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "update", _p$22);
    const _p$23 = () => {
      const v_selection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_selection.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "context"), "selection");
      let _tmp$8;
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$24 = "indoor";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$24);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
        _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "selected");
      } else {
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_selection.val, "scope");
        const _p$26 = "design";
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$26);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$27, () => {
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_selection.val, "view"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view"));
          return _p$28;
        }))) {
          _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_selection.val, "id");
        } else {
          const _p$28 = "";
          _tmp$8 = _p$28;
        }
      }
      v_id.val = _tmp$8;
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities");
      const _p$26 = (v_e) => {
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), v_id.val);
        return _p$27;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "entity", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "find", [_p$26]), () => _M0FP36vectie14moontown_2dweb6bridge11null__value));
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "paintSelection", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "syncSelection", _p$23);
    const _p$24 = (v_id, arg_1) => {
      const v_announce = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities");
      const _p$25 = (v_e) => {
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), v_id);
        return _p$26;
      };
      const v_entity = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "find", [_p$25]);
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entity);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "entity", v_entity);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "paintSelection", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_announce, () => {
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
        const _p$27 = "g3";
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$27);
        return _p$28;
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "focusSelected", []);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_announce)) {
        let _tmp$9;
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
        const _p$27 = "indoor";
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$27);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
          const _p$29 = "runtime";
          _tmp$9 = _p$29;
        } else {
          const _p$29 = "design";
          _tmp$9 = _p$29;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "emit", [v_entity, _tmp$9]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "selectEntity", _p$24);
    const _p$25 = (v_entity, v_scope) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "deliver", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "key") }, { _0: "view", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view") }, { _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id") }, { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "name") }, { _0: "detail", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "detail"), () => {
        const _p$26 = "";
        return _p$26;
      }) }, { _0: "scope", _1: v_scope }, { _0: "visit", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "visit"), () => {
        const _p$26 = "";
        return _p$26;
      }) }], 7))])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "emit", _p$25);
    const _p$26 = () => {
      const _p$27 = "view:";
      const _tmp$8 = { _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view")) };
      const _tmp$9 = { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view"))) };
      const _p$28 = "";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "detail", _1: _p$28 }], 3));
      const _p$29 = "design";
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "emit", [_tmp$10, _p$29]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "emitView", _p$26);
    const _p$27 = () => {
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "highlight"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "remove", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "highlight")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "highlight"), "geometry"), "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "highlight"), "material"), "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "highlight", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "clearHighlight", _p$27);
    const _p$28 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "clearHighlight", []);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "selectionBar");
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "hidden", _p$29);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host"), "dataset"), "selected", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "id"), () => {
        const _p$30 = "";
        return _p$30;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "selectionName"), "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "name"), () => {
        const _p$30 = "未选择";
        return _p$30;
      }));
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "focus");
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$30, () => {
        const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"));
        return _p$31;
      }));
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "enter");
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "visit"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => {
        const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"));
        return _p$32;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "visit"))) {
        const _p$32 = "进入";
        const v_label = _M0FP36vectie14moontown_2dweb6bridge3add(_p$32, _M0FP36vectie14moontown_2dweb6bridge3get(v_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "visit"))));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "enter"), "lastElementChild"), "textContent", v_label);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "enter"), "title", v_label);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "enter");
        const _p$33 = "aria-label";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "setAttribute", [_p$33, v_label]);
      }
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "objectButtons");
      const _p$32 = "button";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "querySelectorAll", [_p$32]);
      const _p$33 = (v_b) => {
        const _p$34 = "aria-pressed";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "entity"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "id"));
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$34, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$35])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "forEach", [_p$33]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "labels"));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$13 = 0;
      while (true) {
        const _ = _tmp$13;
        if (_ < _bind$4) {
          const item_17839 = _bind$5[_];
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_17839, "0");
          const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_17839, "1");
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_label, "classList");
          const _p$34 = "selected";
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "id"));
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "toggle", [_p$34, _p$35]);
          _tmp$13 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), () => _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model")))) {
        const v_group = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"), "layers"), "get", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "id")]);
        const v_bounds = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge5truth(v_group) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Box3"), []), "setFromObject", [v_group]) : _M0FP36vectie14moontown_2dweb6bridge11null__value);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "bounds"))) {
          const group_18151 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "bounds");
          const v_x0 = _M0FP36vectie14moontown_2dweb6bridge3get(group_18151, "0");
          const v_z0 = _M0FP36vectie14moontown_2dweb6bridge3get(group_18151, "1");
          const v_x1 = _M0FP36vectie14moontown_2dweb6bridge3get(group_18151, "2");
          const v_z1 = _M0FP36vectie14moontown_2dweb6bridge3get(group_18151, "3");
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Box3");
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x0) - _M0FP36vectie14moontown_2dweb6bridge6number(840);
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) * _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z0) - _M0FP36vectie14moontown_2dweb6bridge6number(710);
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) * _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$15, [_p$35, 0.05, _p$37]);
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x1) - _M0FP36vectie14moontown_2dweb6bridge6number(840);
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z1) - _M0FP36vectie14moontown_2dweb6bridge6number(710);
          const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) * _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
          v_bounds.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_tmp$16, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$17, [_p$39, 0.12, _p$41])]);
          v_bounds.val;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_bounds.val, () => {
          const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_bounds.val, "isEmpty", []));
          return _p$34;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "highlight", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Box3Helper"), [v_bounds.val, 4813656]));
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "highlight"), "material"), "depthTest", false);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "highlight"), "renderOrder", 30);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "highlight")]);
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "paintSelection", _p$28);
    const _p$29 = () => {
      const v_visit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "visit"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const group_18654 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity");
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(group_18654, "id");
      v_visit.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_18654, "visit");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view");
      const _p$31 = "hall";
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$31);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "rack", v_id);
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view");
      const _p$33 = "rack";
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$33);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "slot", v_id);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "showView", [v_visit.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "emitView", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas"), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "toolbar");
      const _p$35 = "start";
      const _tmp$11 = { _0: "block", _1: _p$35 };
      const _p$36 = "instant";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, { _0: "behavior", _1: _p$36 }], 2))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "enterSelected", _p$29);
    const _p$30 = () => {
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$32 = "g3";
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$32);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "resetCamera", []);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "frame", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity")]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "focusSelected", _p$30);
    const _p$31 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "resetCamera", []);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$32 = "g3";
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$32);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities");
        const _p$34 = (v_e) => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id");
          const _p$35 = "social";
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$35);
          return _p$36;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "frame", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "find", [_p$34])]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "homeCamera", _p$31);
    const _p$32 = (v_entity) => {
      const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entity);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$33, () => {
        const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"));
        return _p$34;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_direction = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "position"), "clone", []), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "target")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "target"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "position")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "target")]), "add", [v_direction]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "bounds"), () => {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
        const _p$34 = "g3";
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$34);
        return _p$35;
      }))) {
        const group_19676 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "bounds");
        const v_x0 = _M0FP36vectie14moontown_2dweb6bridge3get(group_19676, "0");
        const v_z0 = _M0FP36vectie14moontown_2dweb6bridge3get(group_19676, "1");
        const v_x1 = _M0FP36vectie14moontown_2dweb6bridge3get(group_19676, "2");
        const v_z1 = _M0FP36vectie14moontown_2dweb6bridge3get(group_19676, "3");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x0);
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_z0);
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "hypot", [_p$34, _p$35])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.071);
        const v_width = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "max", [18, _p$36]);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera");
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "maxZoom");
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "span")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.86);
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) / _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "zoom", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "min", [_tmp$12, _p$38]));
      } else {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "zoom", 1.8);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "updateProjectionMatrix", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "update", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "frame", _p$32);
    const _p$33 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "enableRotate", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "orbit"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "mouseButtons"), "LEFT", _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "orbit")) ? _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MOUSE"), "ROTATE") : _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MOUSE"), "PAN"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "touches"), "ONE", _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "orbit")) ? _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "TOUCH"), "ROTATE") : _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "TOUCH"), "PAN"));
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "orbit");
      const _p$34 = "aria-pressed";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "setAttribute", [_p$34, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "orbit")])]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "orbit");
      let _tmp$10;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "orbit"))) {
        const _p$35 = "关闭自由环视";
        _tmp$10 = _p$35;
      } else {
        const _p$35 = "开启自由环视";
        _tmp$10 = _p$35;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "title", _tmp$10);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "syncOrbit", _p$33);
    const _p$34 = (arg_0) => {
      const v_top = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => false);
      const v_span = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_span.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "span");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "target");
      let _tmp$9;
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$36 = "g3";
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$36);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0, 0]);
      } else {
        _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "focus");
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "fromArray", [_tmp$9]);
      let v_offset;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_top)) {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) * _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
        v_offset = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$11, [0, _p$38, 0.001]);
      } else {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
        const _p$38 = "g3";
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$38);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
          v_offset = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [25, 76, 83]);
        } else {
          v_offset = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "detail_offset")]);
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "target")]), "add", [v_offset]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "zoom", 1);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera");
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) / _M0FP36vectie14moontown_2dweb6bridge6number(10000);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "near", _p$38);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera");
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val) * _M0FP36vectie14moontown_2dweb6bridge6number(50);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "far", _p$39);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "updateProjectionMatrix", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "update", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "resetCamera", _p$34);
    const _p$35 = () => {
      const v_span = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$36, () => {
        const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"));
        return _p$37;
      }), () => _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "disposed")))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_w = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "viewport"), "clientWidth"), 1]);
      const v_h = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "viewport"), "clientHeight"), 1]);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
      const v_aspect = _p$37;
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "span"));
      let _tmp$9;
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$38 = "g3";
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$38);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        _tmp$9 = 0.36;
      } else {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view");
        const _p$40 = "room";
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$40);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
          _tmp$9 = 0.4;
        } else {
          _tmp$9 = 0.56;
        }
      }
      const _p$40 = _tmp$8 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$9);
      v_span.val = _p$40;
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(1.3) / _M0FP36vectie14moontown_2dweb6bridge6number(v_aspect);
      const _p$42 = _tmp$11 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "max", [1, _p$41]));
      const v_vertical = _p$42;
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera");
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_vertical);
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$43) * _M0FP36vectie14moontown_2dweb6bridge6number(v_aspect);
      const _tmp$15 = { _0: "left", _1: _p$44 };
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_vertical) * _M0FP36vectie14moontown_2dweb6bridge6number(v_aspect);
      const _tmp$16 = { _0: "right", _1: _p$45 };
      const _tmp$17 = { _0: "top", _1: v_vertical };
      const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_vertical);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "assign", [_tmp$14, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, { _0: "bottom", _1: _p$46 }], 4))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "updateProjectionMatrix", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "resizeScene"), [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), v_w, v_h, 1.5]);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "resize", _p$35);
    const _p$36 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "shadowMap"), "needsUpdate", true);
      }
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$38 = "shell";
      const _p$39 = "walls";
      const _p$40 = "lid";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, _p$39, _p$40]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$4) {
          const item_21678 = _bind$5[_];
          _L: {
            const v_layer = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"), "layers"), "get", [item_21678]);
            const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_layer);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
              break _L;
            }
            const _p$42 = "walls";
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_21678, _p$42);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
              const _p$44 = "compute";
              const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$44);
              return _p$45;
            }))) {
              _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_layer, "scale"), "y", _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "cutaway")) ? 0.4 : 1);
            } else {
              const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "cutaway"));
              _M0FP36vectie14moontown_2dweb6bridge3put(v_layer, "visible", _p$44);
            }
            break _L;
          }
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"), "layers");
      const _p$41 = "ceiling";
      const v_ceiling = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "get", [_p$41]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_ceiling)) {
        const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "cutaway"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ceiling, "visible", _p$42);
      }
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"), "layers");
      const _p$42 = "heatsink";
      const v_sink = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "get", [_p$42]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sink)) {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sink, "position");
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "explode"), "value")])) / _M0FP36vectie14moontown_2dweb6bridge6number(100);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$43) * _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "y", _p$44);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "paintSelection", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "applyLayers", _p$36);
    const _p$37 = (v_id) => {
      const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flows"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "family", v_id);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowSelect"), "replaceChildren", []);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "flows");
      const _p$39 = (v_f) => {
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "family"), v_id);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$40, () => {
          const _p$41 = "cooling";
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$41);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$42, () => {
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "family");
            const _p$43 = "heat";
            const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$43);
            return _p$44;
          });
        });
      };
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "filter", [_p$39]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$4) {
          const item_22286 = _bind$5[_];
          const _tmp$10 = v_node.val;
          const _p$40 = "option";
          const _p$41 = "";
          const v_option = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$40, _p$41, _M0FP36vectie14moontown_2dweb6bridge3get(item_22286, "title")]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moontown_2dweb6bridge3get(item_22286, "id"));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowSelect"), "append", [v_option]);
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowButtons");
      const _p$40 = (v_b, v_key) => {
        const _p$41 = "aria-pressed";
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_id);
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$41, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$42])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "forEach", [_p$40]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowSelect");
      const _p$41 = "none";
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$41);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", _p$42);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
      const _p$43 = "none";
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$43);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$44, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "reduced"), "matches")));
      const _p$45 = "none";
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$45);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "playing", false);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
        const _p$47 = "aria-pressed";
        const _p$48 = "false";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "setAttribute", [_p$47, _p$48]);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon");
        const _p$49 = "play";
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$49]);
        const _tmp$17 = v_node.val;
        const _p$50 = "span";
        const _p$51 = "";
        const _p$52 = "播放流动示意";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "replaceChildren", [_tmp$16, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$50, _p$51, _p$52])]);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
        const _p$53 = "aria-label";
        const _p$54 = "播放流动示意";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "setAttribute", [_p$53, _p$54]);
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "play");
        const _p$55 = "播放流动示意";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "title", _p$55);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "selectFlow", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "setFamily", _p$37);
    const _p$38 = () => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "flows");
      const _p$39 = (v_f) => {
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowSelect"), "value"));
        return _p$40;
      };
      const v_flow = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "find", [_p$39]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flowDetail"), "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_flow, "detail"), () => {
        const _p$40 = "";
        return _p$40;
      }));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flows"), "set", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "family"), _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_flow, "id"), () => {
        const _p$40 = "";
        return _p$40;
      })]);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "selectFlow", _p$38);
    const _p$39 = () => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$40 = "indoor";
      const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$40);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$41, () => {
        const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"));
        return _p$42;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "slots");
      const _p$42 = (v_s) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "actors")]);
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "stringify", [_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$10, "map", [_p$42])]);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "actorKey"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "actorKey", v_key);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "clearActors", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "actors", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "actors")]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "slots"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$4) {
          const item_23521 = _bind$5[_];
          _L: {
            const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities");
            const _p$44 = (v_e) => {
              const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_23521, "id"));
              return _p$45;
            };
            const v_entity = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "find", [_p$44]);
            const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entity);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
              break _L;
            }
            const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_23521, "actors"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])), "slice", [0, 8]), "entries", []));
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$13 = 0;
            while (true) {
              const _$2 = _tmp$13;
              if (_$2 < _bind$7) {
                const item_23669 = _bind$8[_$2];
                const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_23669, "0");
                const v_actor = _M0FP36vectie14moontown_2dweb6bridge3get(item_23669, "1");
                const v_sprite = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
                const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "TextureLoader"), []);
                const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_actor, "sprite");
                const _p$46 = () => {
                  const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "disposed"));
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
                    _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
                  }
                  return _M0FP36vectie14moontown_2dweb6bridge7missing;
                };
                const v_texture = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "load", [_tmp$15, _p$46]);
                _M0FP36vectie14moontown_2dweb6bridge3put(v_texture, "colorSpace", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SRGBColorSpace"));
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "textures"), "push", [v_texture]);
                const v_material = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SpriteMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "map", _1: v_texture }, { _0: "transparent", _1: true }, { _0: "depthTest", _1: true }], 3))]);
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "actorMaterials"), "push", [v_material]);
                v_sprite.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Sprite"), [v_material]);
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_sprite.val, "scale"), "set", [1.3, 1.65, 1]);
                const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sprite.val, "position");
                const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "position"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
                const _p$47 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(4));
                const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) - _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
                const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
                const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$49);
                const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "position"), _M0FP36vectie14moontown_2dweb6bridge4text(2)), 1.2);
                const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
                const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "floor", [_p$50])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
                _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "set", [_tmp$18, 0.85, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$19, _p$51)]);
                _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_sprite.val, "userData"), "slot", _M0FP36vectie14moontown_2dweb6bridge3get(item_23521, "id"));
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "actors"), "add", [v_sprite.val]);
                _tmp$13 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            break _L;
          }
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "addActors", _p$39);
    const _p$40 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "actors"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "remove", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "actors")]);
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "textures");
      const _p$41 = (v_t) => _M0FP36vectie14moontown_2dweb6bridge4call(v_t, "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "forEach", [_p$41]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "actorMaterials");
      const _p$42 = (v_m) => _M0FP36vectie14moontown_2dweb6bridge4call(v_m, "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "forEach", [_p$42]);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "textures", _M0FP36vectie14moontown_2dweb6bridge4list([]));
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "actorMaterials", _M0FP36vectie14moontown_2dweb6bridge4list([]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "clearActors", _p$40);
    const _p$41 = () => {
      const v_signal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_signal.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "events"), "signal");
      const v_start = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas");
      const _p$42 = "pointerdown";
      const _p$43 = (v_event) => {
        v_start.val = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY")]);
        v_start.val;
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "addEventListener", [_p$42, _p$43, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "signal", _1: v_signal.val }], 1))]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas");
      const _p$44 = "pointerup";
      const _p$45 = (v_event) => {
        const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_start.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$46, () => {
          const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "button"), 0);
          return _p$47;
        }), () => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_start.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_start.val, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "hypot", [_p$47, _p$48]), 5, ">");
          return _p$49;
        }))) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const v_bounds = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas"), "getBoundingClientRect", []);
        const v_ray = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Raycaster"), []);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector2");
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "left"));
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "width"));
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$49) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "top"));
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(_p$51);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "height"));
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$53) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ray, "setFromCamera", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_p$50, _M0FP36vectie14moontown_2dweb6bridge3add(_p$54, 1)]), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera")]);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
        const _p$55 = "g3";
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$55);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
          const v_point = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_ray, "ray"), "intersectPlane", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Plane"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1, 0]), 0]), _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [])]);
          const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_point);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          }
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities");
          const _p$58 = (v_e) => {
            const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            const group_25380 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "bounds");
            const v_x0 = _M0FP36vectie14moontown_2dweb6bridge3get(group_25380, "0");
            const v_z0 = _M0FP36vectie14moontown_2dweb6bridge3get(group_25380, "1");
            const v_x1 = _M0FP36vectie14moontown_2dweb6bridge3get(group_25380, "2");
            const v_z1 = _M0FP36vectie14moontown_2dweb6bridge3get(group_25380, "3");
            const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "x")) / _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
            v_x.val = _M0FP36vectie14moontown_2dweb6bridge3add(_p$59, 840);
            const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
            v_z.val = _M0FP36vectie14moontown_2dweb6bridge3add(_p$60, 710);
            const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x.val, v_x0, ">=");
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$61, () => {
              const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x.val, v_x1, "<=");
              return _p$62;
            }), () => {
              const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z.val, v_z0, ">=");
              return _p$62;
            }), () => {
              const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z.val, v_z1, "<=");
              return _p$62;
            });
          };
          const v_entity = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "find", [_p$58]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entity)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "selectEntity", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id"), true]);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_ray, "intersectObject", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"), "root"), true]));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$12 = 0;
        while (true) {
          const _ = _tmp$12;
          if (_ < _bind$4) {
            const item_25588 = _bind$5[_];
            const v_id = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_25588, "object"), "userData"), "entities"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_25588, "instanceId"))));
            let v_visible = true;
            const v_object = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge3get(item_25588, "object"));
            let first_25740 = true;
            while (true) {
              if (first_25740) {
                first_25740 = false;
              } else {
                v_object.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_object.val, "parent");
                v_object.val;
              }
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(v_object.val)) {
                break;
              }
              const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_object.val, "visible"));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
                v_visible = false;
                v_visible;
              }
              const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities");
              const _p$58 = (v_e) => {
                const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_object.val, "name"));
                return _p$59;
              };
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "some", [_p$58]))) {
                v_id.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_object.val, "name");
                v_id.val;
              }
              continue;
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_visible, () => {
              const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities");
              const _p$57 = (v_e) => {
                const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), v_id.val);
                return _p$58;
              };
              return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "some", [_p$57]);
            }))) {
              _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "selectEntity", [v_id.val, true]);
              break;
            }
            _tmp$12 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "addEventListener", [_p$44, _p$45, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "signal", _1: v_signal.val }], 1))]);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "canvas");
      const _p$46 = "keydown";
      const _p$47 = (v_event) => {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
        const _p$48 = "Home";
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$48);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "resetCamera", []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
        const _p$50 = "Enter";
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$50);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "enterSelected", []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
        const _tmp$13 = { _0: "ArrowLeft", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, 0]) };
        const _tmp$14 = { _0: "ArrowRight", _1: _M0FP36vectie14moontown_2dweb6bridge4list([0.12, 0]) };
        const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
        const v_directions = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, { _0: "ArrowUp", _1: _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$53]) }, { _0: "ArrowDown", _1: _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.1]) }], 4));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_directions, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key"))))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
          const v_spherical = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Spherical"), []), "setFromVector3", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "position"), "clone", []), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "target")])]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_spherical, "theta", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_spherical, "theta"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_directions, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key"))), _M0FP36vectie14moontown_2dweb6bridge4text(0))));
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_spherical, "phi"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_directions, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key"))), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
          const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.02);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_spherical, "phi", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "clamp", [_tmp$16, 0.02, _p$54]));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "target")]), "add", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "setFromSpherical", [v_spherical])]);
        }
        const _p$54 = "+";
        const _p$55 = "=";
        const _p$56 = "-";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55, _p$56]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key")]))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera");
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "zoom"));
          let _tmp$18;
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
          const _p$57 = "-";
          const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$19, _p$57);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
            _tmp$18 = 0.87;
          } else {
            _tmp$18 = 1.15;
          }
          const _p$59 = _tmp$17 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$18);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "zoom", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "clamp", [_p$59, 0.4, 12]));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "updateProjectionMatrix", []);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "update", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "invalidate", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "addEventListener", [_p$46, _p$47, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "signal", _1: v_signal.val }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "bindPicking", _p$41);
    const _p$42 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "disposed"), () => {
        const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"));
        return _p$43;
      }), () => {
        const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"));
        return _p$43;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "dirty", 2);
      const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "raf"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
        const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
        return _p$44;
      }))) {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame");
        const _p$44 = (v_time) => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "render", [v_time]);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "raf", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$44]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "invalidate", _p$42);
    const _p$43 = (v_time) => {
      const v_entities = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "raf", 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "disposed"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden")))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "playing"), () => {
        const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "reduced"), "matches"));
        return _p$44;
      }))) {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "time");
        let _tmp$9;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "frameTime"))) {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_time) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "frameTime"));
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
          _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "min", [_p$45, 0.05]);
        } else {
          _tmp$9 = 0;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "time", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _tmp$9));
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "frameTime", v_time);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "update", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flows"), "tick", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "time")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "render", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera")]);
      const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "viewport"), "clientWidth");
      const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "viewport"), "clientHeight");
      const v_boxes = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "entities")])]));
      const _p$44 = (v_a, v_b) => {
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "id"));
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$45]));
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "id"));
        const _p$47 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$46]));
        return _p$47;
      };
      v_entities.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "sort", [_p$44]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_entities.val);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$4) {
          const item_27903 = _bind$5[_];
          const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_label = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "labels"), "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_27903, "id")]);
          const v_point = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(item_27903, "position")]), "project", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera")]);
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$45, 0.5)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
          v_x.val = _p$46;
          const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "y"));
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$48, 0.5)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
          v_y.val = _p$49;
          const v_box = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: v_x.val }, { _0: "y", _1: v_y.val }], 2));
          const _p$50 = (v_b) => {
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val);
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "abs", [_p$51]), 125, "<");
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$52, () => {
              const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val);
              const _p$54 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "abs", [_p$53]), 40, "<");
              return _p$54;
            });
          };
          const v_overlaps = _M0FP36vectie14moontown_2dweb6bridge4call(v_boxes, "some", [_p$50]);
          const _p$51 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "showLabels"), () => {
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_27903, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "entity"), "id"));
            return _p$52;
          }));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$51, () => {
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "z"), 1, ">");
            return _p$52;
          }), () => {
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "z");
            const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$10, _p$52, "<");
            return _p$53;
          }), () => {
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x.val, 65, "<");
            return _p$52;
          }), () => {
            const _tmp$10 = v_x.val;
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) - _M0FP36vectie14moontown_2dweb6bridge6number(65);
            const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$10, _p$52, ">");
            return _p$53;
          }), () => {
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y.val, 60, "<");
            return _p$52;
          }), () => {
            const _tmp$10 = v_y.val;
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) - _M0FP36vectie14moontown_2dweb6bridge6number(30);
            const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$10, _p$52, ">");
            return _p$53;
          }), () => v_overlaps));
          const _p$52 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_label, "hidden"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_boxes, "push", [v_box]);
          }
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_label, "style");
          const _tmp$11 = v_x.val;
          const _p$53 = "px";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "left", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$53));
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_label, "style");
          const _tmp$13 = v_y.val;
          const _p$54 = "px";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "top", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$54));
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host"), "dataset"), "drawCalls", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "info"), "render"), "calls"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host"), "dataset"), "parts", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"), "study"), "parts"), "length"));
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host"), "dataset");
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "camera"), "position"), "toArray", []);
      const _p$45 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge4call(v_n, "toFixed", [3]);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$45]);
      const _p$46 = ",";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "camera", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "join", [_p$46]));
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "dirty")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "dirty", _p$47), 0, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$48, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "playing"), () => {
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "family");
        const _p$49 = "none";
        const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$49);
        return _p$50;
      }), () => {
        const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "reduced"), "matches"));
        return _p$49;
      })), () => {
        const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "raf"));
        return _p$49;
      }))) {
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame");
        const _p$49 = (v_t) => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "render", [v_t]);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "raf", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$49]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "render", _p$43);
    const _p$44 = () => {
      const v_selected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "nodes");
      const _p$45 = (v_item) => {
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "selected"));
        return _p$46;
      };
      const v_runtime_selection = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$8, "find", [_p$45]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "slots");
      const _p$46 = (v_item) => {
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "selected"));
        return _p$47;
      };
      const v_slot_selection = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$9, "find", [_p$46]);
      v_selected.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "context"), "selection"), () => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_runtime_selection, () => v_slot_selection))) {
          const _tmp$10 = { _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_runtime_selection, () => v_slot_selection), "id") };
          const _tmp$11 = { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_runtime_selection, () => v_slot_selection), "name") };
          const _p$47 = "runtime";
          return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "scope", _1: _p$47 }], 3));
        } else {
          return _M0FP36vectie14moontown_2dweb6bridge11null__value;
        }
      });
      const _p$47 = "moontown.space-report.v1";
      const _tmp$10 = { _0: "schema", _1: _p$47 };
      let _tmp$11;
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
      const _p$48 = "indoor";
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$48);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
        const _p$50 = "semantic-layout";
        _tmp$11 = _p$50;
      } else {
        const _p$50 = "design";
        _tmp$11 = _p$50;
      }
      const _tmp$13 = { _0: "scope", _1: _tmp$11 };
      const object_29407 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_29407, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(object_29407, "payload"), "context")]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29407, "selection", v_selected.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29407, "view", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(object_29407, "state"), "view"));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29407, "design_rack", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(object_29407, "state"), "rack"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29407, "design_slot", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(object_29407, "state"), "slot"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value));
      const _tmp$14 = { _0: "context", _1: object_29407 };
      const _tmp$15 = { _0: "observed_at", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "observed_at"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value) };
      const _tmp$16 = { _0: "nodes", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "nodes"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])) };
      const _tmp$17 = { _0: "slots", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload"), "slots"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])) };
      const _p$50 = "unassigned";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "physical_mapping", _1: _p$50 }], 7));
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "reportContext", _p$44);
    const _p$45 = (v_error) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "disposed"))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
      const _p$46 = "Town space";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "error", [_p$46, v_error]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "loading"), "hidden", false);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "loading");
      const _tmp$10 = v_node.val;
      const _p$47 = "span";
      const _p$48 = "";
      const _p$49 = "3D 暂不可用；对象列表与右侧工作仍可使用。";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$47, _p$48, _p$49]);
      const _tmp$12 = v_button.val;
      const _p$50 = "重试";
      const _p$51 = "";
      const _p$52 = () => {
        const v_host = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host");
        const v_payload = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "payload");
        const v_deliver = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "deliver");
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "dispose", []);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_host, "__townSpace", _M0FP36vectie14moontown_2dweb6bridge9construct(v__town_space.val, [v_host, v_payload, v_deliver]));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "replaceChildren", [_tmp$11, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$50, _p$51, _p$52])]);
      const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "current"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$53, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "moonDataCenter")))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "current", _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "dataFor", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state"), "view")]));
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "buildObjects", []);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "objectList"), "open", true);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "fail", _p$45);
    const _p$46 = () => {
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "streetClock"), "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "streetClock", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "clearHighlight", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "clearActors", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "actorKey", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "remove", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"), "root")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "model"), "dispose", []);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flows"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "scene"), "remove", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flows"), "root")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "flows"), "dispose", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "clearModel", _p$46);
    const _p$47 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "disposed"))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "saveCamera", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_memories.val, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "key"), _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "state")]);
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_memories.val, "size"), 16, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_memories.val, "delete", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_memories.val, "keys", []), "next", []), "value")]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "disposed", true);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("cancelAnimationFrame"), [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "raf")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "events"), "abort", []);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "resizeObserver"), "disconnect", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "clearModel", []);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "controls"), "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "sun"), "shadow"), "map"), "dispose", []);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "values", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "materials"), () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))]);
      const _p$49 = (v_m) => _M0FP36vectie14moontown_2dweb6bridge4call(v_m, "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "forEach", [_p$49]);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "renderer"), "forceContextLoss", []);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "host");
      const _p$50 = "dialog";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "querySelectorAll", [_p$50]);
      const _p$51 = (v_dialog) => _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "close", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "forEach", [_p$51]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "dispose", _p$47);
    const _p$48 = (v_host, v_payload, v_deliver) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "host", v_host);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "payload", v_payload);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "deliver", v_deliver);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "key", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "context"), "key"));
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "kind", _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "kind"));
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "events", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("AbortController"), []));
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "state", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_memories.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "key")]), () => {
        let _tmp$8;
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
        const _p$49 = "compute";
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$49);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
          const _p$51 = "hall";
          _tmp$8 = _p$51;
        } else {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_1422, "kind");
          const _p$51 = "g3";
          const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$51);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
            const _p$53 = "g3";
            _tmp$8 = _p$53;
          } else {
            const _p$53 = "room";
            _tmp$8 = _p$53;
          }
        }
        const _tmp$10 = { _0: "view", _1: _tmp$8 };
        const _p$51 = "";
        const _tmp$11 = { _0: "rack", _1: _p$51 };
        const _p$52 = "";
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "slot", _1: _p$52 }, { _0: "cameras", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)) }, { _0: "orbit", _1: true }], 5));
      }));
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
      const _p$49 = "(prefers-reduced-motion: reduce)";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "reduced", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$49]));
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "labels", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []));
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "textures", _M0FP36vectie14moontown_2dweb6bridge4list([]));
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "actorMaterials", _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$50 = "none";
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "family", _p$50);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "playing", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "raf", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "dirty", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "frameTime", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "time", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_1422, "cutaway", true);
      _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "buildUI", []);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "start", []);
      const _p$51 = (v_error) => _M0FP36vectie14moontown_2dweb6bridge4call(instance_1422, "fail", [v_error]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "catch", [_p$51]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_p$48, arguments$$);
    return instance_1422;
  }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "installTownSpaces", _1: v_install_town_spaces.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb15town__space__js10initialize({meta: import.meta, "compactGraphics": townImport0["compactGraphics"], "resizeScene": townImport0["resizeScene"], "shadowSize": townImport0["shadowSize"], "Rend": townImport1, "OrbitControls": townImport2["OrbitControls"], "modelRoads": townImport3["modelRoads"], "streetLife": townImport3["streetLife"], "runStreet": townImport3["runStreet"], "fixtureLights": townImport3["fixtureLights"], "buildStudy": townImport4["buildStudy"], "createMaterials": townImport4["createMaterials"], "buildFlows": townImport5["buildFlows"], "viewerIcon": townImport6["viewerIcon"], "showSpaceReport": townImport7["showSpaceReport"], "load:./models.js": () => import("./models.js")});
export const installTownSpaces = townModule["installTownSpaces"];
