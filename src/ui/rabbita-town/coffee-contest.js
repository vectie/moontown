// Generated from src/ui/town-web/coffee_contest_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./coffee-auth.js"
import * as townImport1 from "./coffee-drafts.js"
import * as townImport2 from "./coffee-claim.js"
import * as townImport3 from "./coffee-share.js"
import * as townImport4 from "./coffee-themes.js"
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
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function $f64_convert_i32_u(a) {
  return a < 0 ? a + 4294967296.0 : a + 0.0;
}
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
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6238State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6238State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6238State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6238State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61711_2awhile__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61711_2awhile__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61719_2adefer__try_2f458(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61719_2adefer__try_2f458.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__6.prototype.$tag = 6;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7728State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7728State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7728State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7728State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8188State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8188State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8188State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8188State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8948State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8948State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS89419_2adefer__try_2f528(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS89419_2adefer__try_2f528.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8948State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8948State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9898State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9898State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS98919_2adefer__try_2f552(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS98919_2adefer__try_2f552.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9898State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9898State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10518State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10518State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS105119_2adefer__try_2f567(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS105119_2adefer__try_2f567.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10518State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10518State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11648State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11648State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11648State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11648State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12288State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12288State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12288State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12288State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12958State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12958State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS129519_2adefer__try_2f591(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS129519_2adefer__try_2f591.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12958State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12958State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13408State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13408State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS134019_2adefer__try_2f605(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS134019_2adefer__try_2f605.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13408State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13408State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__3.prototype.$tag = 3;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7768State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7768State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8148State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8148State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8608State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8608State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8778State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8778State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9038State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9038State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9948State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9948State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11888State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11888State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12118State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12118State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12578State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12578State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12738State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12738State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13008State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13008State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item) : f();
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS822(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS822(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS822(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS841(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS841(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS841(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge12loose__equal(a, b) {
  return !_M0FP36vectie14moontown_2dweb6bridge7present(a) || !_M0FP36vectie14moontown_2dweb6bridge7present(b) ? !_M0FP36vectie14moontown_2dweb6bridge7present(a) && !_M0FP36vectie14moontown_2dweb6bridge7present(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moontown_2dweb6bridge6number(a) === _M0FP36vectie14moontown_2dweb6bridge6number(b) : _M0FP36vectie14moontown_2dweb6bridge5equal(a, b);
}
function _M0FP36vectie14moontown_2dweb6bridge4bits(a) {
  return Number(BigInt.asIntN(32, $i64_trunc_f64(_M0FP36vectie14moontown_2dweb6bridge6number(a)))) | 0;
}
function _M0FP36vectie14moontown_2dweb6bridge8bit__and(a, b) {
  const _p$2 = _M0FP36vectie14moontown_2dweb6bridge4bits(a) & _M0FP36vectie14moontown_2dweb6bridge4bits(b);
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb6bridge8bit__xor(a, b) {
  const _p$2 = _M0FP36vectie14moontown_2dweb6bridge4bits(a) ^ _M0FP36vectie14moontown_2dweb6bridge4bits(b);
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb6bridge15unsigned__shift(a, b) {
  const _p$2 = $f64_convert_i32_u(_M0FP36vectie14moontown_2dweb6bridge4bits(a) >>> (_M0FP36vectie14moontown_2dweb6bridge4bits(b) & 31) | 0);
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS880(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS880(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS880(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS880(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS880(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
}
function _M0FP36vectie14moontown_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moontown_2dweb6bridge4wait(() => item, _cont, _err_cont);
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS918(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_blob = _State_0._1;
      const _cont_param = _State_0._0;
      v_blob.val = _cont_param;
      const _p$2 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_blob.val, "size"), 32, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_blob.val, "size");
        const _p$3 = _M0FP36vectie14moontown_2dweb6bridge6number(12) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$3) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$3, _p$4, ">");
        return _p$5;
      }))) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$3 = "原图数据不完整";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_p$3]);
        let v_error;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_error = _ok._0;
        } else {
          return _bind$3;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_error, "status", 422);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7invalid(v_error);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_blob.val));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const v_blob = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$3 = "原图暂不可用";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_p$3]);
        let v_error;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_error = _ok._0;
        } else {
          return _bind$3;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_error, "status", _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "status"));
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7invalid(v_error);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "blob", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6238State__0(_cont_param$2, v_blob));
          let _bind$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _bind$6 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$6 === undefined) {
            return;
          } else {
            const _Some = _bind$6;
            const _payload = _Some;
            _cont(_payload);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6238State__0(_payload, v_blob);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS919(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$while_1 = _state$2;
        const _err_cont = _$42$while_1._7;
        const _cont = _$42$while_1._6;
        const first_2376 = _$42$while_1._5;
        const v_attempt = _$42$while_1._4;
        const v_on_retry = _$42$while_1._3;
        const v_fetcher = _$42$while_1._2;
        const v_signal = _$42$while_1._1;
        const v_path = _$42$while_1._0;
        if (first_2376.val) {
          first_2376.val = false;
        } else {
          v_attempt.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_attempt.val, 1);
          v_attempt.val;
        }
        const _p$2 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_attempt.val, 2, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__0(undefined);
          continue _L;
        }
        const v_abort = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_signal, "aborted"))) {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("DOMException");
          const _p$3 = "请求已取消";
          const _p$4 = "AbortError";
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_p$3, _p$4]);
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
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
        }
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("AbortController"), []);
        let v_controller;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_controller = _ok._0;
        } else {
          return _bind$3;
        }
        const _p$3 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_controller, "abort", []);
        v_abort.val = _p$3;
        const _p$4 = "abort";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(v_signal, "addEventListener", [_p$4, v_abort.val, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "once", _1: true }], 1))]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setTimeout"), [v_abort.val, 12000]);
        let v_timeout;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_timeout = _ok._0;
        } else {
          return _bind$5;
        }
        const _defer = () => {
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timeout]);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _p$5 = "abort";
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(v_signal, "removeEventListener", [_p$5, v_abort.val]);
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
        };
        let _err;
        _L$2: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
            const v_blob = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            const _p$5 = "same-origin";
            const _tmp$3 = { _0: "credentials", _1: _p$5 };
            const _p$6 = "no-store";
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fetcher, [v_path, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "cache", _1: _p$6 }, { _0: "signal", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_controller, "signal") }], 3))]);
            let _tmp$4;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$4 = _ok._0;
            } else {
              return _bind$7;
            }
            const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
              let _err$2;
              _L$3: {
                const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6238State__1(_cont_param, v_blob, _cont$2, _err_cont$2));
                let _bind$10;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _bind$10 = _ok._0;
                } else {
                  const _err$3 = _bind$9;
                  _err$2 = _err$3._0;
                  break _L$3;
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
              return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6238State__1(_payload, v_blob, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err$2;
            _L$3: {
              const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__6(_cont_param, v_path, v_signal, v_fetcher, v_on_retry, v_attempt, first_2376, _defer, _cont, _err_cont));
              let _tmp$3;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$3 = _ok._0;
              } else {
                const _err$3 = _bind$7;
                _err$2 = _err$3._0;
                break _L$3;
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
            _err_cont(_err$2);
          }, (_cont_param) => {
            let _err$2;
            _L$3: {
              const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61719_2adefer__try_2f458(_cont_param, _defer));
              let _tmp$3;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$3 = _ok._0;
              } else {
                const _err$3 = _bind$7;
                _err$2 = _err$3._0;
                break _L$3;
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
            _err_cont(_err$2);
          });
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L$2;
          }
          if (_bind$7 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__6(_payload, v_path, v_signal, v_fetcher, v_on_retry, v_attempt, first_2376, _defer, _cont, _err_cont);
            continue _L;
          }
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61719_2adefer__try_2f458(_err, _defer);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const first_2376$2 = _State_2._6;
        const v_attempt$2 = _State_2._5;
        const v_on_retry$2 = _State_2._4;
        const v_fetcher$2 = _State_2._3;
        const v_signal$2 = _State_2._2;
        const v_path$2 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61711_2awhile__1(v_path$2, v_signal$2, v_fetcher$2, v_on_retry$2, v_attempt$2, first_2376$2, _cont$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _$42$defer_try$47$458 = _state$2;
        const _defer$2 = _$42$defer_try$47$458._1;
        const _err$2 = _$42$defer_try$47$458._0;
        const _bind$6 = _defer$2();
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err$2);
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$3 = _State_4._9;
        const _cont$3 = _State_4._8;
        const _defer$3 = _State_4._7;
        const first_2376$3 = _State_4._6;
        const v_attempt$3 = _State_4._5;
        const v_on_retry$3 = _State_4._4;
        const v_fetcher$3 = _State_4._3;
        const v_signal$3 = _State_4._2;
        const v_path$3 = _State_4._1;
        const _cont_param = _State_4._0;
        const _bind$7 = _defer$3();
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__2(_cont_param, v_path$3, v_signal$3, v_fetcher$3, v_on_retry$3, v_attempt$3, first_2376$3, _cont$3, _err_cont$3);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$4 = _State_5._9;
        const _cont$4 = _State_5._8;
        const _defer$4 = _State_5._7;
        const first_2376$4 = _State_5._6;
        const v_attempt$4 = _State_5._5;
        const v_on_retry$4 = _State_5._4;
        const v_fetcher$4 = _State_5._3;
        const v_signal$4 = _State_5._2;
        const v_path$4 = _State_5._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__4(undefined, v_path$4, v_signal$4, v_fetcher$4, v_on_retry$4, v_attempt$4, first_2376$4, _defer$4, _cont$4, _err_cont$4);
        continue _L;
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$5 = _State_6._9;
        const _cont$5 = _State_6._8;
        const _defer$5 = _State_6._7;
        const first_2376$5 = _State_6._6;
        const v_attempt$5 = _State_6._5;
        const v_on_retry$5 = _State_6._4;
        const v_fetcher$5 = _State_6._3;
        const v_signal$5 = _State_6._2;
        const v_path$5 = _State_6._1;
        const _cont_param$2 = _State_6._0;
        if (_cont_param$2.$tag === 1) {
          const _Ok = _cont_param$2;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$8 = _defer$5();
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _ok._0;
            } else {
              return _bind$8;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          } else {
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__4(undefined, v_path$5, v_signal$5, v_fetcher$5, v_on_retry$5, v_attempt$5, first_2376$5, _defer$5, _cont$5, _err_cont$5);
            continue _L;
          }
        } else {
          const _Err = _cont_param$2;
          const _failure = _Err._0;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_signal$5, "aborted"), () => v_attempt$5.val), () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), () => {
            const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), 500, "<");
            return _p$5;
          })))) {
            let _bind$8;
            let _err$3;
            _L$3: {
              _L$4: {
                const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _bind$8 = _ok._0;
                } else {
                  const _err$4 = _bind$9;
                  _err$3 = _err$4._0;
                  break _L$4;
                }
                break _L$3;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61719_2adefer__try_2f458(_err$3, _defer$5);
              continue _L;
            }
            const _bind$9 = _defer$5();
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _ok._0;
            } else {
              return _bind$9;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$8));
          }
          let _err$3;
          _L$3: {
            _L$4: {
              const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_on_retry$5, []);
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _ok._0;
              } else {
                const _err$4 = _bind$8;
                _err$3 = _err$4._0;
                break _L$4;
              }
              break _L$3;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61719_2adefer__try_2f458(_err$3, _defer$5);
            continue _L;
          }
          let _err$4;
          _L$4: {
            let _tmp$3;
            let _err$5;
            _L$5: {
              _L$6: {
                const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
                const _p$5 = (v_resolve) => {
                  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
                  const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "random", [])) * _M0FP36vectie14moontown_2dweb6bridge6number(250);
                  return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_resolve, _M0FP36vectie14moontown_2dweb6bridge3add(250, _p$6)]);
                };
                const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$4, [_p$5]);
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _tmp$3 = _ok._0;
                } else {
                  const _err$6 = _bind$8;
                  _err$5 = _err$6._0;
                  break _L$6;
                }
                break _L$5;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61719_2adefer__try_2f458(_err$5, _defer$5);
              continue _L;
            }
            const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param$3) => {
              let _err$6;
              _L$6: {
                const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__5(_cont_param$3, v_path$5, v_signal$5, v_fetcher$5, v_on_retry$5, v_attempt$5, first_2376$5, _defer$5, _cont$5, _err_cont$5));
                let _tmp$4;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _tmp$4 = _ok._0;
                } else {
                  const _err$7 = _bind$9;
                  _err$6 = _err$7._0;
                  break _L$6;
                }
                const _tmp$5 = _tmp$4;
                if (_tmp$5.$tag === 1) {
                  const _Some = _tmp$5;
                  const _payload = _Some._0;
                  _cont$5(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$5(_err$6);
            }, (_cont_param$3) => {
              let _err$6;
              _L$6: {
                const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61719_2adefer__try_2f458(_cont_param$3, _defer$5));
                let _tmp$4;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _tmp$4 = _ok._0;
                } else {
                  const _err$7 = _bind$9;
                  _err$6 = _err$7._0;
                  break _L$6;
                }
                const _tmp$5 = _tmp$4;
                if (_tmp$5.$tag === 1) {
                  const _Some = _tmp$5;
                  const _payload = _Some._0;
                  _cont$5(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$5(_err$6);
            });
            let _tmp$4;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$4 = _ok._0;
            } else {
              const _err$6 = _bind$8;
              _err$4 = _err$6._0;
              break _L$4;
            }
            const _tmp$5 = _tmp$4;
            if (_tmp$5.$tag === 1) {
              const _Some = _tmp$5;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS6178State__5(_payload, v_path$5, v_signal$5, v_fetcher$5, v_on_retry$5, v_attempt$5, first_2376$5, _defer$5, _cont$5, _err_cont$5);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61719_2adefer__try_2f458(_err$4, _defer$5);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS920(_state) {
  const _State_0 = _state;
  const v_prompt_before = _State_0._19;
  const v_epoch = _State_0._18;
  const v_value = _State_0._17;
  const v_inherited = _State_0._16;
  const v_owner = _State_0._15;
  const v_render = _State_0._14;
  const v_notice = _State_0._13;
  const v_save_draft = _State_0._12;
  const v_drafts = _State_0._11;
  const v_title_auto = _State_0._10;
  const v_title_job = _State_0._9;
  const v_upload_draft = _State_0._8;
  const v_draft_owner = _State_0._7;
  const v_identity_epoch = _State_0._6;
  const v_follow_generation = _State_0._5;
  const v_pending_intent = _State_0._4;
  const v_selected = _State_0._3;
  const v_state = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  v_value.val = _cont_param;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_owner, v_draft_owner.val);
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
    return _p$3;
  }), () => {
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inherited);
    return _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$3, () => {
      const _tmp$2 = v__dollar.val;
      const _p$4 = "prompt";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$4]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$3, "value"), v_prompt_before);
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$5);
    });
  });
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_value.val)) {
    const _tmp$3 = v__dollar.val;
    const _p$3 = "prompt";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$3]);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$5 = _tmp$4;
    let _tmp$6;
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "prompt"));
    const _p$5 = "string";
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$4, _p$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "prompt"), "slice", [0, 2000]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _p$7 = "";
      _tmp$6 = _p$7;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "value", _tmp$6);
    const _tmp$7 = v__dollar.val;
    const _p$7 = "prompt-count";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$7]);
    let _tmp$8;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$8 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$9 = _tmp$8;
    const _tmp$10 = v__dollar.val;
    const _p$8 = "prompt";
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$8]);
    let _tmp$11;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$11 = _ok._0;
    } else {
      return _bind$6;
    }
    const _p$9 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$11, "value"), "length"))} / 2000`;
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _p$9);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$10 = "[data-prompt]";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "querySelectorAll", [_p$10]);
    let _tmp$13;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$13 = _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$14 = _tmp$13;
    const _p$11 = (v_button) => {
      const _p$12 = "aria-pressed";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "prompt");
      const _tmp$17 = v__dollar.val;
      const _p$13 = "prompt";
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$13]), "value"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$12, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$14])]);
    };
    const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "forEach", [_p$11]);
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    let _tmp$15;
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "selected"));
    const _p$13 = "string";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$12, _p$13);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
      _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "selected");
    } else {
      const _p$15 = "";
      _tmp$15 = _p$15;
    }
    v_selected.val = _tmp$15;
    v_selected.val;
    v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "pendingIntent"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
    v_pending_intent.val;
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "following")]);
    let _tmp$16;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$16 = _ok._0;
    } else {
      return _bind$9;
    }
    v_follow_generation.val = _tmp$16;
    v_follow_generation.val;
    const _tmp$17 = v__dollar.val;
    const _p$15 = "entry-title";
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$17, [_p$15]);
    let _tmp$18;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$18 = _ok._0;
    } else {
      return _bind$10;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "title"), () => {
      const _p$16 = "";
      return _p$16;
    }));
    const _tmp$19 = v__dollar.val;
    const _p$16 = "display-name";
    const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$19, [_p$16]);
    let _tmp$20;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$20 = _ok._0;
    } else {
      return _bind$11;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "name"), () => {
      const _p$17 = "";
      return _p$17;
    }));
    v_title_job.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "titleJob"), () => {
      const _p$17 = "";
      return _p$17;
    });
    v_title_job.val;
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_value.val, "titleAuto")]);
    let _tmp$21;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _tmp$21 = _ok._0;
    } else {
      return _bind$12;
    }
    v_title_auto.val = _tmp$21;
    v_title_auto.val;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inherited)) {
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft.val, []);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
    }
  }
  v_upload_draft.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
  v_upload_draft.val;
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_drafts.val, "readFile", [v_owner]);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _tmp$3;
  const _p$3 = (v_value$2) => {
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_owner, v_draft_owner.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$4, () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
      return _p$5;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    v_upload_draft.val = v_value$2;
    v_upload_draft.val;
    const _tmp$5 = v__dollar.val;
    const _p$5 = "replace-upload";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$5]);
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_value$2, "file"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "hidden", _p$6);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_value$2, "file"))) {
      const _tmp$7 = v__dollar.val;
      const _p$7 = "choose-upload";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$7]);
      const _p$8 = "继续上传已选作品";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "textContent", _p$8);
      const _tmp$9 = v_notice.val;
      const _p$9 = `已恢复：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_value$2, "name"))}`;
      const _p$10 = "upload-notice";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$9, false, _p$10]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "then", [_p$3]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("queueMicrotask");
  const _p$4 = () => {
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_owner, v_draft_owner.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
      return _p$6;
    }), () => v_state.val))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, [v_state.val]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$4]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response.val, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Error"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "message"), () => {
          const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_response.val, "status"), 401);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
            const _p$4 = "登录后就能开始创作。";
            return _p$4;
          } else {
            const _p$4 = "暂时无法完成，请稍后重试。";
            return _p$4;
          }
        })]);
        let v_error;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_error = _ok._0;
        } else {
          return _bind$3;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_error, "status", _M0FP36vectie14moontown_2dweb6bridge3get(v_response.val, "status"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_error, "code", _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "error"));
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7invalid(v_error);
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const v_response = _State_1._1;
      const _cont_param = _State_1._0;
      if (_cont_param.$tag === 1) {
        const _Ok = _cont_param;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
        }
      } else {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$2 = "连接暂时中断，草稿已保留。恢复网络后可以继续。";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_p$2]);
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
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_response.val, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      const _p$2 = () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "catch", [_p$2]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7728State__0(_cont_param$2, v_response));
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
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7728State__0(_payload, v_response);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS922(_state) {
  const _State_0 = _state;
  const v_response = _State_0._1;
  const _cont_param = _State_0._0;
  v_response.val = _cont_param;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS923(_state) {
  const _State_0 = _state;
  const v_current = _State_0._2;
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
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_current, []);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$2);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    }
    const _tmp$3 = v__dollar.val;
    const _p$3 = "artwork-loading";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$3]);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$5 = _tmp$4;
    const _p$4 = "原图暂时无法加载，请重试。";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "textContent", _p$4);
    const _tmp$6 = v__dollar.val;
    const _p$5 = "retry-artwork";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$5]);
    let _tmp$7;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$7 = _ok._0;
    } else {
      return _bind$5;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", false);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS924(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_current = _State_0._2;
      const v__dollar = _State_0._1;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_current, []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$4 = v__dollar.val;
      const _p$3 = "artwork-image";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$3]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "hidden", false);
      const _tmp$6 = v__dollar.val;
      const _p$4 = "artwork-loading";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$4]);
      let _tmp$7;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$7 = _ok._0;
      } else {
        return _bind$5;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", true);
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const v_current = _State_1._3;
      const v_artwork_url = _State_1._2;
      const v__dollar = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_current, []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "createObjectURL", [_cont_param]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      v_artwork_url.val = _tmp$4;
      v_artwork_url.val;
      const _tmp$5 = v__dollar.val;
      const _p$3 = "artwork-image";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$3]);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "src", v_artwork_url.val);
      const _tmp$7 = v__dollar.val;
      const _p$4 = "artwork-image";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$4]);
      let _tmp$8;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$8 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "decode", []);
      let _tmp$9;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$9 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8188State__0(_cont_param$2, v__dollar, v_current));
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
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$10;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$10 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$11 = _tmp$10;
      if (_tmp$11.$tag === 1) {
        const _Some = _tmp$11;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8188State__0(_payload, v__dollar, v_current);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS925(_state) {
  const _State_0 = _state;
  const v_next = _State_0._3;
  const v_button = _State_0._2;
  const v_focus_next_review = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_focus_next_review.val, [v_next]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "isConnected"))) {
      const _p$2 = "批准参赛";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _p$2);
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS926(_state) {
  const _State_0 = _state;
  const v_next = _State_0._3;
  const v_confirm = _State_0._2;
  const v_focus_next_review = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_focus_next_review.val, [v_next]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_confirm, "isConnected"))) {
      const _p$2 = "确认退回";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_confirm, "textContent", _p$2);
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$528 = _state$2;
        const _defer = _$42$defer_try$47$528._1;
        const _err = _$42$defer_try$47$528._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._5;
        const v_notice = _State_2._4;
        const v_refresh_error = _State_2._3;
        const v_state = _State_2._2;
        const v__dollar = _State_2._1;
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
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_notice.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true]);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS89419_2adefer__try_2f528(_err$2, _defer$2);
            continue _L;
          }
          v_refresh_error.val = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
          v_refresh_error.val;
          const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
            let _tmp$3;
            let _err$3;
            _L$3: {
              _L$4: {
                const _tmp$4 = v__dollar.val;
                const _p$3 = "phase";
                const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$3]);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS89419_2adefer__try_2f528(_err$3, _defer$2);
              continue _L;
            }
            const _tmp$4 = _tmp$3;
            const _p$3 = "活动暂未载入";
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$3);
          }
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8948State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS928(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_value = _State_0._6;
        const v_epoch = _State_0._5;
        const v_render = _State_0._4;
        const v_notice = _State_0._3;
        const v_refresh_error = _State_0._2;
        const v_identity_epoch = _State_0._1;
        const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [v_value.val]);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_refresh_error.val)) {
            const _tmp$3 = v_notice.val;
            const _p$3 = "";
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$3]);
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
          }
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const v_value$2 = _State_1._6;
        const v_epoch$2 = _State_1._5;
        const v_render$2 = _State_1._4;
        const v_notice$2 = _State_1._3;
        const v_refresh_error$2 = _State_1._2;
        const v_identity_epoch$2 = _State_1._1;
        const _cont_param = _State_1._0;
        v_value$2.val = _cont_param;
        v_value$2.val;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__0(undefined, v_identity_epoch$2, v_refresh_error$2, v_notice$2, v_render$2, v_epoch$2, v_value$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._9;
        const _cont = _State_2._8;
        const v_value$3 = _State_2._7;
        const v_epoch$3 = _State_2._6;
        const v_render$3 = _State_2._5;
        const v_request = _State_2._4;
        const v_notice$3 = _State_2._3;
        const v_refresh_error$3 = _State_2._2;
        const v_identity_epoch$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        if (_cont_param$2.$tag === 1) {
          const _Ok = _cont_param$2;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          } else {
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__0(undefined, v_identity_epoch$3, v_refresh_error$3, v_notice$3, v_render$3, v_epoch$3, v_value$3);
            continue _L;
          }
        } else {
          const _Err = _cont_param$2;
          const _failure = _Err._0;
          const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), 401);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
            const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
            let _tmp$3;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp$3 = _ok._0;
            } else {
              return _bind$3;
            }
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
          }
          const _tmp$3 = v_request.val;
          const _p$4 = "guest";
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$4]);
          let _tmp$4;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$4 = _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$5 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__1(_cont_param$3, v_identity_epoch$3, v_refresh_error$3, v_notice$3, v_render$3, v_epoch$3, v_value$3));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$2 = _bind$5;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$6 === undefined) {
                return;
              } else {
                const _Some = _bind$6;
                const _payload = _Some;
                _cont(_payload);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__1(_payload, v_identity_epoch$3, v_refresh_error$3, v_notice$3, v_render$3, v_epoch$3, v_value$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS929(_state) {
  const _State_0 = _state;
  const v_value = _State_0._1;
  const _cont_param = _State_0._0;
  v_value.val = _cont_param;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$552 = _state$2;
        const _defer = _$42$defer_try$47$552._1;
        const _err = _$42$defer_try$47$552._0;
        const _bind$3 = _defer();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._9;
        const v_target = _State_2._8;
        const v_refresh = _State_2._7;
        const v_clear_private = _State_2._6;
        const v_notice = _State_2._5;
        const v_save_draft = _State_2._4;
        const v_identity_epoch = _State_2._3;
        const v_actor = _State_2._2;
        const v_state = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$4 = _defer$2();
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          let _err$2;
          _L$2: {
            _L$3: {
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_notice.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true, v_target.val]);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS98919_2adefer__try_2f552(_err$2, _defer$2);
            continue _L;
          }
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "code");
          const _p$2 = "identity_changed";
          const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$2);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$3, () => {
            const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), 401);
            return _p$4;
          }))) {
            let _err$3;
            _L$3: {
              _L$4: {
                const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft.val, []);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  const _err$4 = _bind$4;
                  _err$3 = _err$4._0;
                  break _L$4;
                }
                break _L$3;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS98919_2adefer__try_2f552(_err$3, _defer$2);
              continue _L;
            }
            v_identity_epoch.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_identity_epoch.val, 1);
            v_identity_epoch.val;
            let _err$4;
            _L$4: {
              _L$5: {
                const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_clear_private.val, []);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  const _err$5 = _bind$4;
                  _err$4 = _err$5._0;
                  break _L$5;
                }
                break _L$4;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS98919_2adefer__try_2f552(_err$4, _defer$2);
              continue _L;
            }
            const _p$4 = "";
            v_actor.val = _p$4;
            v_actor.val;
            v_state.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
            v_state.val;
            let _err$5;
            _L$5: {
              _L$6: {
                const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setTimeout"), [v_refresh.val, 0]);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  const _err$6 = _bind$4;
                  _err$5 = _err$6._0;
                  break _L$6;
                }
                break _L$5;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS98919_2adefer__try_2f552(_err$5, _defer$2);
              continue _L;
            }
          }
          const _bind$4 = false;
          const _bind$5 = _defer$2();
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9898State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS931(_state) {
  const _State_0 = _state;
  const v_target = _State_0._6;
  const v_action = _State_0._5;
  const v_render = _State_0._4;
  const v_notice = _State_0._3;
  const v_voting_dirty = _State_0._2;
  const v_writing = _State_0._1;
  const _cont_param = _State_0._0;
  v_writing.val = false;
  v_writing.val;
  const _p$2 = "set-voting-url";
  const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$2);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
    v_voting_dirty.val = false;
    v_voting_dirty.val;
  }
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [_cont_param]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = v_notice.val;
  let _tmp$3;
  const _p$4 = "generate";
  const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$4);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
    const _p$6 = "灵感已加入队列，可以留在这里等它画好。";
    _tmp$3 = _p$6;
  } else {
    const _p$6 = "submit";
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$6);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
      const _p$8 = "投稿已收到，可在“我的作品”查看审核状态。";
      _tmp$3 = _p$8;
    } else {
      const _p$8 = "vote";
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$8);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        const _p$10 = "选票已保存，截止前可以改投。";
        _tmp$3 = _p$10;
      } else {
        const _p$10 = "cancel-vote";
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$10);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
          const _p$12 = "选票已撤回。";
          _tmp$3 = _p$12;
        } else {
          const _p$12 = "已保存。";
          _tmp$3 = _p$12;
        }
      }
    }
  }
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, false, v_target.val]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS932(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$567 = _state$2;
        const _defer = _$42$defer_try$47$567._1;
        const _err = _$42$defer_try$47$567._0;
        const _bind$3 = _defer();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._7;
        const v_epoch = _State_2._6;
        const v_owner = _State_2._5;
        const v_notice = _State_2._4;
        const v_draft_owner = _State_2._3;
        const v_identity_epoch = _State_2._2;
        const v__dollar = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$4 = _defer$2();
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_owner, v_draft_owner.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$2, () => {
            const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
            return _p$3;
          }))) {
            let _err$2;
            _L$2: {
              _L$3: {
                const _tmp$3 = v_notice.val;
                const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), () => {
                  const _p$3 = "连接中断，已保留所选图片，可继续上传。";
                  return _p$3;
                });
                const _p$3 = "upload-notice";
                const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, true, _p$3]);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  const _err$3 = _bind$4;
                  _err$2 = _err$3._0;
                  break _L$3;
                }
                break _L$2;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS105119_2adefer__try_2f567(_err$2, _defer$2);
              continue _L;
            }
            let _tmp$3;
            let _err$3;
            _L$3: {
              _L$4: {
                const _tmp$4 = v__dollar.val;
                const _p$3 = "choose-upload";
                const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$3]);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _tmp$3 = _ok._0;
                } else {
                  const _err$4 = _bind$4;
                  _err$3 = _err$4._0;
                  break _L$4;
                }
                break _L$3;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS105119_2adefer__try_2f567(_err$3, _defer$2);
              continue _L;
            }
            const _tmp$4 = _tmp$3;
            const _p$3 = "继续上传已选作品";
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$3);
          }
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10518State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS933(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_value = _State_0._9;
        const v_draft = _State_0._8;
        const v_show_wall = _State_0._7;
        const v_render = _State_0._6;
        const v_notice = _State_0._5;
        const v_save_draft = _State_0._4;
        const v_selected = _State_0._3;
        const v_state = _State_0._2;
        const v__dollar = _State_0._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [v_value]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations");
        const _p$2 = (v_j) => {
          const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_j, "intent"), _M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "intent"));
          return _p$3;
        };
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "find", [_p$2]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_tmp$4, () => {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations");
          const _p$3 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          return _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "at", [_p$3]);
        });
        let v_job;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_job = _ok._0;
        } else {
          return _bind$5;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_job)) {
          v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id");
          v_selected.val;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft.val, []);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [v_state.val]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$5 = v_show_wall.val;
        const _p$3 = "mine";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$3]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$6 = v_notice.val;
        const _p$4 = "图片已通过文件安全检查并保存。点击“用这张参赛”提交内容审核。";
        const _p$5 = "upload-notice";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$4, false, _p$5]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$7 = v__dollar.val;
        const _p$6 = "choose-upload";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$6]);
        let _tmp$8;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$8 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$9 = _tmp$8;
        const _p$7 = "上传其他 AI 创作的作品";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _p$7);
        const _tmp$10 = v__dollar.val;
        const _p$8 = "replace-upload";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$8]);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", true);
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._17;
        const _cont = _State_1._16;
        const v_epoch = _State_1._15;
        const v_owner = _State_1._14;
        const v_draft$2 = _State_1._13;
        const v_show_wall$2 = _State_1._12;
        const v_render$2 = _State_1._11;
        const v_notice$2 = _State_1._10;
        const v_save_draft$2 = _State_1._9;
        const v_drafts = _State_1._8;
        const v_upload_draft = _State_1._7;
        const v_draft_owner = _State_1._6;
        const v_identity_epoch = _State_1._5;
        const v_writing = _State_1._4;
        const v_selected$2 = _State_1._3;
        const v_state$2 = _State_1._2;
        const v__dollar$2 = _State_1._1;
        const _cont_param = _State_1._0;
        const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_owner, v_draft_owner.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
          const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
          return _p$10;
        }))) {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        v_writing.val = false;
        v_writing.val;
        v_upload_draft.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        v_upload_draft.val;
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_drafts.val, "writeFile", [v_owner, _M0FP36vectie14moontown_2dweb6bridge11null__value]);
        let _tmp$12;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$12 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__0(_cont_param$2, v__dollar$2, v_state$2, v_selected$2, v_save_draft$2, v_notice$2, v_render$2, v_show_wall$2, v_draft$2, _cont_param));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__0(_payload, v__dollar$2, v_state$2, v_selected$2, v_save_draft$2, v_notice$2, v_render$2, v_show_wall$2, v_draft$2, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._19;
        const _cont$2 = _State_2._18;
        const v_epoch$2 = _State_2._17;
        const v_owner$2 = _State_2._16;
        const v_draft$3 = _State_2._15;
        const v_show_wall$3 = _State_2._14;
        const v_render$3 = _State_2._13;
        const v_request = _State_2._12;
        const v_notice$3 = _State_2._11;
        const v_save_draft$3 = _State_2._10;
        const v_drafts$2 = _State_2._9;
        const v_upload_draft$2 = _State_2._8;
        const v_draft_owner$2 = _State_2._7;
        const v_identity_epoch$2 = _State_2._6;
        const v_writing$2 = _State_2._5;
        const v_actor = _State_2._4;
        const v_selected$3 = _State_2._3;
        const v_state$3 = _State_2._2;
        const v__dollar$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _tmp$15 = v_request.val;
        const _p$10 = "uploads";
        const _p$11 = "POST";
        const _tmp$16 = { _0: "method", _1: _p$11 };
        const _p$12 = "application/json";
        const _tmp$17 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$12 }], 1)) };
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expected_actor_id", _1: v_actor.val }, { _0: "filename", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_draft$3, "name") }, { _0: "content_type", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_draft$3, "type") }, { _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_draft$3, "intent") }, { _0: "data_base64", _1: _cont_param$2 }], 5))]);
        let _tmp$18;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$18 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_p$10, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, { _0: "body", _1: _tmp$18 }], 3))]);
        let _tmp$19;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$19 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$19, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__1(_cont_param$3, v__dollar$3, v_state$3, v_selected$3, v_writing$2, v_identity_epoch$2, v_draft_owner$2, v_upload_draft$2, v_drafts$2, v_save_draft$3, v_notice$3, v_render$3, v_show_wall$3, v_draft$3, v_owner$2, v_epoch$2, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__1(_payload, v__dollar$3, v_state$3, v_selected$3, v_writing$2, v_identity_epoch$2, v_draft_owner$2, v_upload_draft$2, v_drafts$2, v_save_draft$3, v_notice$3, v_render$3, v_show_wall$3, v_draft$3, v_owner$2, v_epoch$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS934(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_poll = _State_0._4;
      const v_active = _State_0._3;
      const v_timer = _State_0._2;
      const v_state = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
      const _tmp$4 = v_poll.val;
      let _tmp$5;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_active.val, []);
      let _tmp$6;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$6 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_tmp$6, () => {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting"), "mode");
        const _p$2 = "builtin";
        const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$2);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$3, () => {
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting"), "phase");
          const _p$4 = "open";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$4);
          return _p$5;
        });
      }))) {
        _tmp$5 = 4000;
      } else {
        _tmp$5 = 15000;
      }
      const _tmp$7 = _tmp$5;
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "random", []);
      let _tmp$9;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$9 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$9) * _M0FP36vectie14moontown_2dweb6bridge6number(1000);
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "floor", [_p$2]);
      let _tmp$10;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$10 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _tmp$10)]);
      let _tmp$11;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$11 = _ok._0;
      } else {
        return _bind$6;
      }
      v_timer.val = _tmp$11;
      v_timer.val;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const v_poll = _State_1._4;
      const v_active = _State_1._3;
      const v_timer = _State_1._2;
      const v_state = _State_1._1;
      _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11648State__0(undefined, v_state, v_timer, v_active, v_poll);
      continue;
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS935(_state) {
  const _State_0 = _state;
  const _arg = _State_0._8;
  const v_open_submission = _State_0._7;
  const v_show_wall = _State_0._6;
  const v_notice = _State_0._5;
  const v_after_auth = _State_0._4;
  const v_actor = _State_0._3;
  const v_selected = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_arg, [_cont_param]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
    const _p$3 = "登录状态尚未确认，请重试。";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$2, [_p$3]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$3);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
  }
  const _tmp$2 = v_notice.val;
  const _p$3 = "已登录，草稿和之前生成的作品已保留。";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const v_next = v_after_auth.val;
  const _p$4 = "";
  v_after_auth.val = _p$4;
  v_after_auth.val;
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
  const _p$5 = () => {
    const _p$6 = "submit";
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_next, _p$6);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => v_selected.val))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_submission.val, []);
    } else {
      const _p$8 = "upload";
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_next, _p$8);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        const _tmp$4 = v__dollar.val;
        const _p$10 = "choose-upload";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$10]), "focus", []);
        const _tmp$5 = v_notice.val;
        const _p$11 = "已登录，点击上传按钮选择作品。";
        const _p$12 = "upload-notice";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$11, false, _p$12]);
      } else {
        const _p$10 = "mine";
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_next, _p$10);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
          const _tmp$4 = v_show_wall.val;
          const _p$12 = "mine";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$12]);
        }
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$5, 0]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS936(_state) {
  const _State_0 = _state;
  const v_save_draft = _State_0._3;
  const v_follow_generation = _State_0._2;
  const v_pending_intent = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_pending_intent.val;
  } else {
    v_follow_generation.val = false;
    v_follow_generation.val;
  }
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft.val, []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS937(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v__dollar = _State_0._1;
      const _tmp$3 = v__dollar.val;
      const _p$2 = "upload-file";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _tmp$4;
      const _p$3 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "value", _p$3);
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const v_send_upload = _State_1._3;
      const v_save_draft = _State_1._2;
      const v__dollar = _State_1._1;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft.val, []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_send_upload.val, []);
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12288State__0(_cont_param, v__dollar));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12288State__0(_payload, v__dollar);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS938(_state) {
  const _State_0 = _state;
  const v_notice = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _tmp$2 = v__dollar.val;
    const _p$2 = "disqualify-dialog";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$2]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "close", []);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$4 = v_notice.val;
    const _p$3 = "作品已撤下。";
    const _p$4 = "vote-feedback";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$3, false, _p$4]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS939(_state) {
  const _State_0 = _state;
  const v_show_wall = _State_0._8;
  const v_notice = _State_0._7;
  const v_claim = _State_0._6;
  const v_save_draft = _State_0._5;
  const v_drafts = _State_0._4;
  const v_actor = _State_0._3;
  const v_state = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _tmp$2 = v_drafts.val;
    const _tmp$3 = v_actor.val;
    const _tmp$4 = v__dollar.val;
    const _p$2 = "display-name";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$2]);
    let _tmp$5;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$5 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "writeNickname", [_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, "value")]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft.val, []);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$6 = v__dollar.val;
    const _p$3 = "submit-dialog";
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$3]);
    let _tmp$7;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$7 = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "close", []);
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$8 = v_show_wall.val;
    const _p$4 = "mine";
    const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$4]);
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$9 = v_notice.val;
    const _p$5 = "投稿成功，可在“我的作品”查看审核状态。";
    const _p$6 = "vote-feedback";
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$5, false, _p$6]);
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _ok._0;
    } else {
      return _bind$9;
    }
    const _tmp$10 = v__dollar.val;
    const _p$7 = "gallery";
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$7]);
    let _tmp$11;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$11 = _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$12 = _tmp$11;
    const _p$8 = "start";
    const _tmp$13 = { _0: "block", _1: _p$8 };
    const _p$9 = "instant";
    const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "behavior", _1: _p$9 }], 2))]);
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _ok._0;
    } else {
      return _bind$11;
    }
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_claim.val, "open", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), true]);
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _ok._0;
    } else {
      return _bind$12;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS940(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$591 = _state$2;
        const _defer = _$42$defer_try$47$591._1;
        const _err = _$42$defer_try$47$591._0;
        const _bind$3 = _defer();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._2;
        const v_notice = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$4 = _defer$2();
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          let _err$2;
          _L$2: {
            _L$3: {
              const _tmp$3 = v_notice.val;
              const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
              const _p$2 = "host-notice";
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, true, _p$2]);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS129519_2adefer__try_2f591(_err$2, _defer$2);
            continue _L;
          }
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12958State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS941(_state) {
  const _State_0 = _state;
  const v_save_blob = _State_0._2;
  const v_notice = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "settlement"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
    const _p$3 = "结算尚未完成，请刷新后重试。";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$2, [_p$3]);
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
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
  }
  const _tmp$2 = v_save_blob.val;
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Blob");
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "settlement"), _M0FP36vectie14moontown_2dweb6bridge11null__value, 2]);
  let _tmp$4;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$4 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4]);
  const _p$3 = "application/json";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$3 }], 1))]);
  let _tmp$6;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$6 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$7 = _tmp$6;
  const _p$4 = `活动结算-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "settlement"), "version"))}.json`;
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$7, _p$4]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$8 = v_notice.val;
  const _p$5 = "已导出服务端结算快照。";
  const _p$6 = "host-notice";
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$5, false, _p$6]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS942(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$605 = _state$2;
        const _defer = _$42$defer_try$47$605._1;
        const _err = _$42$defer_try$47$605._0;
        const _bind$3 = _defer();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._6;
        const v_download_epoch = _State_2._5;
        const v_download_actor = _State_2._4;
        const v_notice = _State_2._3;
        const v_identity_epoch = _State_2._2;
        const v_actor = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$4 = _defer$2();
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_download_actor, v_actor.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$2, () => {
            const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_download_epoch, v_identity_epoch.val);
            return _p$3;
          }))) {
            let _err$2;
            _L$2: {
              _L$3: {
                const _tmp$3 = v_notice.val;
                const _p$3 = "原图暂时无法保存，请重试。";
                const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$3, true]);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  const _err$3 = _bind$4;
                  _err$2 = _err$3._0;
                  break _L$3;
                }
                break _L$2;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS134019_2adefer__try_2f605(_err$2, _defer$2);
              continue _L;
            }
          }
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13408State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS943(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._5;
        const _arg$2 = _State_0._4;
        const _arg$3 = _State_0._3;
        const _arg$4 = _State_0._2;
        const v_download_job = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_arg, [_cont_param]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_arg$2, [_tmp$3, v_download_job]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4]);
        const _p$2 = "image/png";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_arg$3, [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$2 }], 1))]);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _tmp$6;
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_download_job, "slice", [0, 8]);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _p$3 = `半醒咖啡-AI生成-${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$8)}.png`;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_arg$4, [_tmp$7, _p$3]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._9;
        const _cont = _State_1._8;
        const v_download_epoch = _State_1._7;
        const v_download_actor = _State_1._6;
        const v_download_job$2 = _State_1._5;
        const v_save_blob = _State_1._4;
        const v_identity_epoch = _State_1._3;
        const v_actor = _State_1._2;
        const v_label_png = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param$2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$5 = "无法保存图片";
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$9, [_p$5]);
          let _tmp$10;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$10 = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$10);
          let _tmp$11;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$11 = _ok._0;
          } else {
            return _bind$9;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$11));
        }
        const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_download_actor, v_actor.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$5, () => {
          const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_download_epoch, v_identity_epoch.val);
          return _p$6;
        }))) {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _arg$5 = v_save_blob.val;
        const _arg$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Blob");
        const _arg$7 = v_label_png.val;
        const _arg$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Uint8Array");
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$2, "arrayBuffer", []);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__0(_cont_param$3, v_download_job$2, _arg$5, _arg$6, _arg$7, _arg$8));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__0(_payload, v_download_job$2, _arg$5, _arg$6, _arg$7, _arg$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _cont$2 = _State_2._9;
        const v_img = _State_2._8;
        const v_download_epoch$2 = _State_2._7;
        const v_download_actor$2 = _State_2._6;
        const v_download_job$3 = _State_2._5;
        const v_save_blob$2 = _State_2._4;
        const v_identity_epoch$2 = _State_2._3;
        const v_actor$2 = _State_2._2;
        const v_label_png$2 = _State_2._1;
        const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_download_actor$2, v_actor$2.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
          const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_download_epoch$2, v_identity_epoch$2.val);
          return _p$7;
        }))) {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$7 = "canvas";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "createElement", [_p$7]);
        let v_canvas;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          v_canvas = _ok._0;
        } else {
          return _bind$10;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "width", _M0FP36vectie14moontown_2dweb6bridge3get(v_img, "naturalWidth"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "height", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_img, "naturalHeight"), 60));
        const _p$8 = "2d";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_canvas, "getContext", [_p$8]);
        let v_ctx;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          v_ctx = _ok._0;
        } else {
          return _bind$11;
        }
        const _p$9 = "#f7f4e9";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$9);
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_ctx, "fillRect", [0, 0, _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "width"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "height")]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_ctx, "drawImage", [v_img, 0, 0]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _p$10 = "#243e32";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$10);
        const _p$11 = "22px sans-serif";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "font", _p$11);
        const _p$12 = "AI 生成 · 半醒咖啡每周创作";
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "height")) - _M0FP36vectie14moontown_2dweb6bridge6number(22);
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_ctx, "fillText", [_p$12, 24, _p$13]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
        const _p$14 = (v_resolve) => {
          const _p$15 = "image/png";
          return _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "toBlob", [v_resolve, _p$15]);
        };
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$13, [_p$14]);
        let _tmp$14;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$14 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__1(_cont_param$3, v_label_png$2, v_actor$2, v_identity_epoch$2, v_save_blob$2, v_download_job$3, v_download_actor$2, v_download_epoch$2, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$15;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$15 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__1(_payload, v_label_png$2, v_actor$2, v_identity_epoch$2, v_save_blob$2, v_download_job$3, v_download_actor$2, v_download_epoch$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._10;
        const _cont$3 = _State_3._9;
        const v_source = _State_3._8;
        const v_download_epoch$3 = _State_3._7;
        const v_download_actor$3 = _State_3._6;
        const v_download_job$4 = _State_3._5;
        const v_save_blob$3 = _State_3._4;
        const v_identity_epoch$3 = _State_3._3;
        const v_actor$3 = _State_3._2;
        const v_label_png$3 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "createObjectURL", [_cont_param$3]);
        let _tmp$17;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$17 = _ok._0;
        } else {
          return _bind$17;
        }
        v_source.val = _tmp$17;
        v_source.val;
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Image"), []);
        let v_img$2;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_img$2 = _ok._0;
        } else {
          return _bind$18;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_img$2, "src", v_source.val);
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_img$2, "decode", []);
        let _tmp$18;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$18 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__2(_cont_param$4, v_label_png$3, v_actor$3, v_identity_epoch$3, v_save_blob$3, v_download_job$4, v_download_actor$3, v_download_epoch$3, v_img$2, _cont$3, _err_cont$3));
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
        let _tmp$19;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$19 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__2(_payload, v_label_png$3, v_actor$3, v_identity_epoch$3, v_save_blob$3, v_download_job$4, v_download_actor$3, v_download_epoch$3, v_img$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initialize(bindings) {
  const v_generation_prompt = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stale_snapshot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_personal_works = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_creative_endpoint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_voting_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_creation_phase = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_generation_credits = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_original_image = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_job_labels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_entry_labels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_generation_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_prize_labels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_csv_cell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_label_png = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_init = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_value, v_event) => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_value, "trim", []), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "creationGuide"), [v_event]), "prompts"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
  v_generation_prompt.val = _p$2;
  const _p$3 = (v_previous, v_next, v_actor) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_previous, () => {
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_next, "event"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "event"), "id"));
    return _p$4;
  }), () => {
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_next, "viewer"), "account_id"), v_actor);
    return _p$4;
  }), () => {
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_next, "revision"), _M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "revision"), "<");
    return _p$4;
  })]);
  v_stale_snapshot.val = _p$3;
  const _p$4 = (v_value) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "generations"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$5 = (v_job) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
      const _p$6 = "completed";
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$6);
      return _p$7;
    };
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$5]), "toReversed", []);
    const _p$6 = (v_job) => {
      const _tmp$4 = { _0: "job", _1: v_job };
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "entries"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])), "toReversed", []);
      const _p$7 = (v_entry) => {
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "generation_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id"));
        return _p$8;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "entry", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "find", [_p$7]) }], 2));
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$6]);
  };
  v_personal_works.val = _p$4;
  const _p$5 = (v_href) => {
    const v_page = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_href]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "searchParams");
    const _p$6 = "activity";
    const v_id = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "get", [_p$6]);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$8 = "./api/creative/";
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$8, v_page]);
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$8 = "^[A-Za-z0-9_-]{1,128}$";
    const _p$9 = "";
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$8, _p$9]), "test", [v_id]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$11 = "活动链接无效，请从活动列表重新打开。";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$11]));
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$11 = `./api/activities/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [v_id]))}/`;
    return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$11, v_page]);
  };
  v_creative_endpoint.val = _p$5;
  const _p$6 = (v_value) => {
    const v_gallery = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "gallery"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$7 = (v_entry) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"), v_entry]);
    v_gallery.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$7])]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "voting"), "counts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$8 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "eligible");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "filter", [_p$8]);
    const _p$9 = (v_row) => {
      const object_1425 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1425, v_row]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_1425, "title", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_gallery.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id")]), "title"), () => {
        const _p$10 = "作品已撤回";
        return _p$10;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_1425, "display_name", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_gallery.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id")]), "display_name"), () => {
        const _p$10 = "";
        return _p$10;
      }));
      return object_1425;
    };
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$9]);
    const _p$10 = (v_a, v_b) => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "rank")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "rank"));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$11, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "entry_id"), "localeCompare", [_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "entry_id")]));
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "sort", [_p$10]);
  };
  v_voting_rows.val = _p$6;
  const _p$7 = (v_event, v_now) => {
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "opens_ms")]), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
      const _p$9 = "waiting";
      return _p$9;
    } else {
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "deadline_ms")]), "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        const _p$10 = "open";
        return _p$10;
      } else {
        const _p$10 = "closed";
        return _p$10;
      }
    }
  };
  v_creation_phase.val = _p$7;
  const _p$8 = (v_value, v_signed_in) => {
    const v_remaining = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_signed_in, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "generations");
      const _p$9 = (v_job) => {
        const _p$10 = "queued";
        const _p$11 = "running";
        const _p$12 = "needs_reconcile";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _p$11, _p$12]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "some", [_p$9]);
    }))) {
      const _p$9 = "";
      return _p$9;
    }
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event_remaining"), 0);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _p$10 = "本期生成名额已用完 · 已生成图片仍可投稿";
      return _p$10;
    }
    const v_personal = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_signed_in, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "guest_id"))) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "remaining") : _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event"), "participant_quota");
    v_remaining.val = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event_remaining")])) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_personal, _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event_remaining")]) : v_personal;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_signed_in)) {
      const _p$10 = `本期还可生成 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_remaining.val)} 张 · 投稿前仅自己可见`;
      return _p$10;
    } else {
      const _p$10 = `本期最多可生成 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_remaining.val)} 张 · 投稿前仅自己可见`;
      return _p$10;
    }
  };
  v_generation_credits.val = _p$8;
  const _p$9 = (v_path, arg_1, arg_2, v_signal) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_fetcher = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6global("fetch"));
    const v_on_retry = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
      const _p$10 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
      return _p$10;
    });
    const v_attempt = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const first_2376 = new _M0TPB8MutLocalGbE(true);
    return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS61711_2awhile__1(v_path, v_signal, v_fetcher, v_on_retry, v_attempt, first_2376, _cont, _err_cont));
  });
  v_original_image.val = _p$9;
  const _p$10 = (v_job, v_now, v_activity) => {
    const v_ahead = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_job);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      const _p$12 = "";
      return _p$12;
    }
    const _p$12 = "queued";
    const _p$13 = "running";
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$14, () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "queue"));
      return _p$15;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_job_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state"))), () => {
        const _p$15 = "";
        return _p$15;
      });
    }
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "generation_allowed"), false);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
      const _p$16 = "活动暂不可生成，排队进度等待主办确认。";
      return _p$16;
    }
    const v_q = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "queue");
    v_ahead.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_q, "ahead")]), () => 0)]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "status");
    const _p$16 = "blocked";
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$16);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
      let _tmp$3;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "reason");
      const _p$18 = "closed";
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$18);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
        const _p$20 = "本期已截止，排队任务正在结算。";
        _tmp$3 = _p$20;
      } else {
        const _p$20 = "队列暂时暂停，等待主办核对。";
        _tmp$3 = _p$20;
      }
      return _tmp$3;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "status");
    const _p$18 = "delayed";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
      let _tmp$4;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
      const _p$20 = "running";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$20);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        const _p$22 = "还在生成，已超过预计时间。离开页面也不会丢失任务。";
        _tmp$4 = _p$22;
      } else {
        const _p$22 = `前面还有 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_ahead.val)} 人，当前生成比预计久一些。`;
        _tmp$4 = _p$22;
      }
      return _tmp$4;
    }
    let v_time;
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
    const _p$20 = "running";
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$20);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_ahead.val, 0);
      return _p$22;
    }))) {
      v_time = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "estimated_ready_ms");
    } else {
      v_time = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "estimated_start_ms");
    }
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge12loose__equal(v_time, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_time])]));
      return _p$23;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge3get(v_job_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")));
    }
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_time])) - _M0FP36vectie14moontown_2dweb6bridge6number(v_now);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
    const v_seconds = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "ceil", [_p$24])]);
    let v_duration;
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_seconds, 60, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seconds) / _M0FP36vectie14moontown_2dweb6bridge6number(60);
      const _p$27 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "ceil", [_p$26]))} 分钟`;
      v_duration = _p$27;
    } else {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seconds) / _M0FP36vectie14moontown_2dweb6bridge6number(5);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "ceil", [_p$26])) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
      const _p$28 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [5, _p$27]))} 秒`;
      v_duration = _p$28;
    }
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
    const _p$26 = "running";
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$26);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      let _tmp$8;
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_seconds, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        const _p$29 = "正在收尾，请稍等。";
        _tmp$8 = _p$29;
      } else {
        const _p$29 = `正在生成 · 预计还需约 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_duration)}`;
        _tmp$8 = _p$29;
      }
      return _tmp$8;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_ahead.val)) {
      const _p$28 = `前面还有 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_ahead.val)} 人 · 预计约 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_duration)}开始`;
      return _p$28;
    } else {
      const _p$28 = `马上轮到你 · 预计约 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_duration)}完成`;
      return _p$28;
    }
  };
  v_generation_status.val = _p$10;
  const _p$11 = (v_value) => {
    const v_text = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge8or__else(v_value, () => {
      const _p$12 = "";
      return _p$12;
    })]);
    let _tmp$2;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$12 = "^[\\s]*[=+@\\-\\t\\r]";
    const _p$13 = "";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$12, _p$13]), "test", [v_text]))) {
      const _p$14 = "'";
      _tmp$2 = _p$14;
    } else {
      const _p$14 = "";
      _tmp$2 = _p$14;
    }
    const _tmp$4 = _tmp$2;
    const _p$14 = "\"";
    const _p$15 = "\"\"";
    const _p$16 = `\"${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "replaceAll", [_p$14, _p$15])))}\"`;
    return _p$16;
  };
  v_csv_cell.val = _p$11;
  const _p$12 = (v_bytes, arg_1) => {
    const v_produce_id = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
      const _p$13 = "";
      return _p$13;
    });
    const v_signature = _M0FP36vectie14moontown_2dweb6bridge4list([137, 80, 78, 71, 13, 10, 26, 10]);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, "length"), 20, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$13, () => {
      const _p$14 = (v_n, v_i) => {
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), v_n);
        return _p$15;
      };
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_signature, "every", [_p$14]));
      return _p$15;
    }))) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$14 = "图片格式不可用";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$14]));
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []);
    const _p$14 = "AIGC\u0000";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
    const _p$15 = "1";
    const _tmp$4 = { _0: "Label", _1: _p$15 };
    const _p$16 = "LunaNexa";
    const _tmp$5 = { _0: "ContentProducer", _1: _p$16 };
    const _tmp$6 = { _0: "ProduceID", _1: v_produce_id };
    const _p$17 = "MoonTown";
    const v_payload = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "encode", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$14, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "ContentPropagator", _1: _p$17 }, { _0: "PropagateID", _1: v_produce_id }], 5))]))]);
    const v_chunk = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "length"), 12)]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("DataView"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_chunk, "buffer")]), "setUint32", [0, _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "length")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_chunk, "set", [_M0FP36vectie14moontown_2dweb6bridge4list([116, 69, 88, 116]), 4]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_chunk, "set", [v_payload, 8]);
    let v_crc = 4294967295;
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_chunk, "subarray", [4, _p$18]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$4) {
        const item_5768 = _bind$5[_];
        v_crc = _M0FP36vectie14moontown_2dweb6bridge8bit__xor(v_crc, item_5768);
        v_crc;
        let v_bit = 0;
        let first_5833 = true;
        while (true) {
          if (first_5833) {
            first_5833 = false;
          } else {
            v_bit = _M0FP36vectie14moontown_2dweb6bridge3add(v_bit, 1);
            v_bit;
          }
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_bit, 8, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
            break;
          }
          v_crc = _M0FP36vectie14moontown_2dweb6bridge8bit__xor(_M0FP36vectie14moontown_2dweb6bridge15unsigned__shift(v_crc, 1), _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge8bit__and(v_crc, 1)) ? 3988292384 : 0);
          v_crc;
          continue;
        }
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("DataView"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_chunk, "buffer")]);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_chunk, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(4);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "setUint32", [_p$19, _M0FP36vectie14moontown_2dweb6bridge15unsigned__shift(_M0FP36vectie14moontown_2dweb6bridge8bit__xor(v_crc, 4294967295), 0)]);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(12);
    const v_offset = _p$20;
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("String"), "fromCharCode", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_bytes, "subarray", [_M0FP36vectie14moontown_2dweb6bridge3add(v_offset, 4), _M0FP36vectie14moontown_2dweb6bridge3add(v_offset, 8)])])]));
    const _p$21 = "IEND";
    const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$21);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$23 = "图片数据不完整";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_p$23]));
    }
    const v_result = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_chunk, "length"))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_result, "set", [_M0FP36vectie14moontown_2dweb6bridge4call(v_bytes, "subarray", [0, v_offset])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_result, "set", [v_chunk, v_offset]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_result, "set", [_M0FP36vectie14moontown_2dweb6bridge4call(v_bytes, "subarray", [v_offset]), _M0FP36vectie14moontown_2dweb6bridge3add(v_offset, _M0FP36vectie14moontown_2dweb6bridge3get(v_chunk, "length"))]);
    return v_result;
  };
  v_label_png.val = _p$12;
  const _p$13 = () => {
    const v__dollar = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_endpoint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_url = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_selected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_actor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pending_intent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_writing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_refreshing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_timer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clock_offset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_review_drafts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_review_returns = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_review_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_voting_dirty = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_follow_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_identity_epoch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ranking_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_history_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_refresh_error = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_artwork_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_artwork_url = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_artwork_controller = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_download_controller = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_artwork_return = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_disqualify_entry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_draft_owner = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_after_auth = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_upload_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_own_wall_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_wall = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_title_job = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_title_auto = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_presentation_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_draft_event_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_drafts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_current_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_save_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_restore_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fit_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_claim = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sharing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_shared_target_handled = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_shared_target = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_auth = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_notice = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_active = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clear_private = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_load_artwork = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open_artwork = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_image = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_wall = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_own_wall = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_voting = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_host_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_host = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_focus_next_review = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_perform = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open_submission = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_send_upload = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_reveal_details_target = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_save_blob = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_poll = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$14 = () => {
      const _tmp$2 = v__dollar.val;
      const _p$15 = "prompt";
      const _tmp$3 = { _0: "prompt", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$15]), "value") };
      const _tmp$4 = { _0: "selected", _1: v_selected.val };
      const _tmp$5 = { _0: "pendingIntent", _1: v_pending_intent.val };
      const _tmp$6 = { _0: "following", _1: v_follow_generation.val };
      const _tmp$7 = v__dollar.val;
      const _p$16 = "entry-title";
      const _tmp$8 = { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$16]), "value") };
      const _tmp$9 = v__dollar.val;
      const _p$17 = "display-name";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$8, { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$17]), "value") }, { _0: "titleJob", _1: v_title_job.val }, { _0: "titleAuto", _1: v_title_auto.val }], 8));
    };
    v_current_draft.val = _p$14;
    const _p$15 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_drafts.val, "write", [v_draft_owner.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_draft.val, [])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_save_draft.val = _p$15;
    const _p$16 = (v_owner, v_inherited) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_epoch = v_identity_epoch.val;
      const _tmp$2 = v__dollar.val;
      const _p$17 = "prompt";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$17]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const v_prompt_before = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$3, "value");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inherited)) {
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__0(v_inherited, v__dollar, v_state, v_selected, v_pending_intent, v_follow_generation, v_identity_epoch, v_draft_owner, v_upload_draft, v_title_job, v_title_auto, v_drafts, v_save_draft, v_notice, v_render, v_owner, v_inherited, v_value, v_epoch, v_prompt_before));
      } else {
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_drafts.val, "read", [v_owner]);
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
            const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__0(_cont_param, v__dollar, v_state, v_selected, v_pending_intent, v_follow_generation, v_identity_epoch, v_draft_owner, v_upload_draft, v_title_job, v_title_auto, v_drafts, v_save_draft, v_notice, v_render, v_owner, v_inherited, v_value, v_epoch, v_prompt_before));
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__0(_payload, v__dollar, v_state, v_selected, v_pending_intent, v_follow_generation, v_identity_epoch, v_draft_owner, v_upload_draft, v_title_job, v_title_auto, v_drafts, v_save_draft, v_notice, v_render, v_owner, v_inherited, v_value, v_epoch, v_prompt_before));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    });
    v_restore_draft.val = _p$16;
    const _p$17 = () => {
      const v_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_viewport = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "visualViewport");
      v_height.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport, "height"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "innerHeight"));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$18 = "dialog[open]";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelectorAll", [_p$18]);
      const _p$19 = (v_open_dialog) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_open_dialog, "style");
        const _p$20 = "--dialog-height";
        const _p$21 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_height.val)}px`;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "setProperty", [_p$20, _p$21]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_open_dialog, "style");
        const _p$22 = "--dialog-center";
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport, "offsetTop"), () => 0);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$24 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$23))}px`;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "setProperty", [_p$22, _p$24]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$19]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_fit_dialog.val = _p$17;
    const _p$18 = () => {
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_download_controller.val, "abort", []);
      v_download_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_download_controller.val;
      const _tmp$2 = v__dollar.val;
      const _p$19 = "download";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$19]), "disabled", false);
      const _tmp$3 = v__dollar.val;
      const _p$20 = "download";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$20]);
      const _p$21 = "保存图片 ↓";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$21);
      const _p$22 = "";
      v_selected.val = _p$22;
      v_selected.val;
      const _p$23 = "";
      v_title_job.val = _p$23;
      v_title_job.val;
      v_title_auto.val = false;
      v_title_auto.val;
      v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_pending_intent.val;
      v_follow_generation.val = false;
      v_follow_generation.val;
      const _tmp$5 = v__dollar.val;
      const _p$24 = "create-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$24]), "reset", []);
      const _tmp$6 = v__dollar.val;
      const _p$25 = "submit-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$25]), "reset", []);
      const _tmp$7 = v__dollar.val;
      const _p$26 = "prompt-count";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$26]);
      const _p$27 = "0 / 2000";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "textContent", _p$27);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$28 = "[data-prompt]";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "querySelectorAll", [_p$28]);
      const _p$29 = (v_button) => {
        const _p$30 = "aria-pressed";
        const _p$31 = "false";
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$30, _p$31]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "forEach", [_p$29]);
      const _tmp$11 = v__dollar.val;
      const _p$30 = "submit-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$30]), "close", []);
      const _tmp$12 = v__dollar.val;
      const _p$31 = "artwork-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$31]), "close", []);
      const _tmp$13 = v__dollar.val;
      const _p$32 = "disqualify-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$32]), "close", []);
      const _p$33 = "";
      v_disqualify_entry.val = _p$33;
      v_disqualify_entry.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_claim.val, "close", []);
      const _p$34 = "auto";
      v_wall.val = _p$34;
      v_wall.val;
      const _p$35 = "";
      v_own_wall_key.val = _p$35;
      v_own_wall_key.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sharing.val, "close", []);
      const _tmp$14 = v__dollar.val;
      const _p$36 = "artwork-image";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$36]);
      const _p$37 = "src";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "removeAttribute", [_p$37]);
      const _tmp$16 = v__dollar.val;
      const _p$38 = "result-image";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$38]);
      const _p$39 = "src";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "removeAttribute", [_p$39]);
      const _tmp$18 = v__dollar.val;
      const _p$40 = "result-image";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$40]);
      const _p$41 = "data-job";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "removeAttribute", [_p$41]);
      const _tmp$20 = v__dollar.val;
      const _p$42 = "result";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$42]), "hidden", true);
      const _tmp$21 = v__dollar.val;
      const _p$43 = "empty-preview";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$43]), "hidden", false);
      const _tmp$22 = v__dollar.val;
      const _p$44 = "result-panel";
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$44]), "classList");
      const _p$45 = "is-empty";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "add", [_p$45]);
      const _tmp$24 = v__dollar.val;
      const _p$46 = "moderation";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$46]), "hidden", true);
      const _tmp$25 = v__dollar.val;
      const _p$47 = "host-shortcut";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$47]), "hidden", true);
      const _tmp$26 = v__dollar.val;
      const _p$48 = "vote-feedback";
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$48]);
      const _p$49 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "textContent", _p$49);
      const _p$50 = "";
      v_ranking_key.val = _p$50;
      v_ranking_key.val;
      const _tmp$28 = v__dollar.val;
      const _p$51 = "my-entry";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$51]), "hidden", true);
      const _tmp$29 = v__dollar.val;
      const _p$52 = "history";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$52]), "replaceChildren", []);
      const _p$53 = "";
      v_history_key.val = _p$53;
      v_history_key.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "clear", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_review_returns.val, "clear", []);
      const _p$54 = "";
      v_review_key.val = _p$54;
      v_review_key.val;
      v_voting_dirty.val = false;
      v_voting_dirty.val;
      const _tmp$30 = v__dollar.val;
      const _p$55 = "voting-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$55]), "reset", []);
      const _tmp$31 = v__dollar.val;
      const _p$56 = "award-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$56]), "reset", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_clear_private.val = _p$18;
    const _p$19 = (v_path, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_options = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const v_response = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_url.val, [v_path]);
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$4 = _tmp$3;
        const object_13412 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _p$20 = "same-origin";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_13412, "credentials", _p$20);
        const _p$21 = "no-store";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_13412, "cache", _p$21);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("AbortSignal");
        let _tmp$6;
        const _p$22 = "uploads";
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$22);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
          _tmp$6 = 60000;
        } else {
          _tmp$6 = 15000;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "timeout", [_tmp$6]);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(object_13412, "signal", _tmp$7);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_13412, v_options]);
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$4, object_13412]);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7768State__0(_cont_param, v_response));
            let _bind$9;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _bind$9 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$9 === undefined) {
              return;
            } else {
              const _Some = _bind$9;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7768State__0(_payload, v_response));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7728State__1(_cont_param, v_response, _cont, _err_cont));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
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
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7728State__1(_payload, v_response, _cont, _err_cont));
      }
    });
    v_request.val = _p$19;
    const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(v_artwork_controller.val, "abort", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("AbortController"), []);
      let _tmp$2;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$2 = _ok._0;
      } else {
        return _bind$4;
      }
      v_artwork_controller.val = _tmp$2;
      v_artwork_controller.val;
      const v_controller = v_artwork_controller.val;
      v_artwork_request.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_artwork_request.val, 1);
      const v_token = v_artwork_request.val;
      const v_epoch = v_identity_epoch.val;
      const _p$21 = () => {
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_token, v_artwork_request.val);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$22, () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
          return _p$23;
        }), () => {
          const _tmp$3 = v__dollar.val;
          const _p$23 = "artwork-dialog";
          return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$23]), "open");
        });
      };
      const v_current = _p$21;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_artwork_url.val)) {
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [v_artwork_url.val]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
      }
      const _p$22 = "";
      v_artwork_url.val = _p$22;
      v_artwork_url.val;
      const _tmp$3 = v__dollar.val;
      const _p$23 = "artwork-image";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$23]);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", true);
      const _tmp$5 = v__dollar.val;
      const _p$24 = "artwork-loading";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$24]);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "hidden", false);
      const _tmp$7 = v__dollar.val;
      const _p$25 = "artwork-loading";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$25]);
      let _tmp$8;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$8 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$9 = _tmp$8;
      const _p$26 = "正在加载原图…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _p$26);
      const _tmp$10 = v__dollar.val;
      const _p$27 = "retry-artwork";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$27]);
      let _tmp$11;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$11 = _ok._0;
      } else {
        return _bind$8;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", true);
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$12 = v_original_image.val;
        const _tmp$13 = v_url.val;
        const _tmp$14 = v__dollar.val;
        const _p$28 = "artwork-image";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [_p$28]);
        let _tmp$15;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$15 = _ok._0;
        } else {
          return _bind$10;
        }
        const _p$29 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$15, "dataset"), "job"))}`;
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$29]);
        let _tmp$16;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$16 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$17 = _tmp$16;
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
        const _p$30 = () => {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_current, []))) {
            const _tmp$19 = v__dollar.val;
            const _p$31 = "artwork-loading";
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$31]);
            const _p$32 = "连接较慢，正在重新加载…";
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "textContent", _p$32);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_tmp$17, _tmp$18, _p$30, _M0FP36vectie14moontown_2dweb6bridge3get(v_controller, "signal")]);
        let _tmp$19;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$19 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
          let _err;
          _L: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8188State__1(_cont_param, v__dollar, v_artwork_url, v_current, _cont$2, _err_cont$2));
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
        let _tmp$20;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$20 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8188State__1(_payload, v__dollar, v_artwork_url, v_current, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8148State__0(_cont_param, v__dollar, v_current));
          let _tmp$12;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$12 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$13 = _tmp$12;
          if (_tmp$13.$tag === 1) {
            const _Some = _tmp$13;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _bind$10;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _bind$10 = _ok._0;
      } else {
        return _bind$9;
      }
      if (_bind$10 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$10;
        const _payload = _Some;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8148State__0(_payload, v__dollar, v_current));
      }
    });
    v_load_artwork.val = _p$20;
    const _p$21 = (v_job_id, v_title) => {
      v_artwork_return.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement");
      v_artwork_return.val;
      const _tmp$2 = v__dollar.val;
      const _p$22 = "artwork-title";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$22]), "textContent", v_title);
      const _tmp$3 = v__dollar.val;
      const _p$23 = "artwork-image";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$23]), "dataset"), "job", v_job_id);
      const _tmp$4 = v__dollar.val;
      const _p$24 = "artwork-image";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$24]), "alt", v_title);
      const _tmp$5 = v__dollar.val;
      const _p$25 = "artwork-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$25]), "showModal", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_load_artwork.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_open_artwork.val = _p$21;
    const _p$22 = (v_job_id, v_title, arg_2) => {
      const v_variant = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
        const _p$23 = "thumb";
        return _p$23;
      });
      const _tmp$2 = v_node.val;
      const _p$23 = "button";
      const _p$24 = "image-wrap image-open";
      const v_wrap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$23, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$24]);
      const _p$25 = "button";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wrap, "type", _p$25);
      const _p$26 = "aria-label";
      const _p$27 = `放大查看：${_M0FP36vectie14moontown_2dweb6bridge4text(v_title)}`;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_wrap, "setAttribute", [_p$26, _p$27]);
      const _p$28 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_artwork.val, [v_job_id, v_title]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wrap, "onclick", _p$28);
      const _tmp$3 = v_node.val;
      const _p$29 = "img";
      const v_img = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$29]);
      const _p$30 = "thumb";
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_variant, _p$30);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
        const _p$32 = "(max-width: 590px) calc((100vw - 44px) / 2), (max-width: 800px) calc((100vw - 92px) / 3), (max-width: 1180px) calc((100vw - 120px) / 3), 354px";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "sizes", _p$32);
        const _tmp$4 = v_url.val;
        const _p$33 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_job_id)}/thumb`;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$33]));
        const _tmp$6 = v_url.val;
        const _p$34 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_job_id)}/preview`;
        const _p$35 = `${_tmp$5} 384w, ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$34]))} 768w`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "srcset", _p$35);
      }
      const _tmp$4 = v_url.val;
      const _p$32 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_job_id)}/${_M0FP36vectie14moontown_2dweb6bridge4text(v_variant)}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "src", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$32]));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "alt", v_title);
      const _p$33 = "lazy";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "loading", _p$33);
      const _p$34 = "async";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "decoding", _p$34);
      let _tmp$5;
      const _p$35 = "preview";
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_variant, _p$35);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
        _tmp$5 = 768;
      } else {
        _tmp$5 = 384;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "width", _tmp$5);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "height", _M0FP36vectie14moontown_2dweb6bridge3get(v_img, "width"));
      const _p$37 = "error";
      const _p$38 = () => {
        const _p$39 = "预览暂不可用，点按查看原图。";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "alt", _p$39);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_img, "addEventListener", [_p$37, _p$38]);
      const _tmp$6 = v_node.val;
      const _p$39 = "span";
      const _p$40 = "AI 生成";
      const _p$41 = "ai-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_wrap, "append", [v_img, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$39, _p$40, _p$41])]);
      return v_wrap;
    };
    v_image.val = _p$22;
    const _p$23 = (v_value) => {
      const v_now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_gallery = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_stale_snapshot.val, [v_state.val, v_value, v_actor.val]))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event"), "id"), v_draft_event_id.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
        let v_inherited;
        const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
          v_inherited = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_draft.val, []);
        } else {
          v_inherited = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
        v_identity_epoch.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_identity_epoch.val, 1);
        v_identity_epoch.val;
        v_draft_event_id.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event"), "id");
        v_draft_event_id.val;
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "scopedDraftStore");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_endpoint.val, "href");
        const _tmp$4 = v_draft_event_id.val;
        const _p$26 = (v_message) => {
          const _tmp$5 = v_notice.val;
          const _p$27 = "draft-notice";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_message, true, _p$27]);
        };
        v_drafts.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _tmp$4, _p$26]);
        v_drafts.val;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_private.val, []);
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_draft.val, [v_draft_owner.val, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_inherited, () => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_inherited, "prompt"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_inherited, "selected")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_inherited, "title")))) ? v_inherited : _M0FP36vectie14moontown_2dweb6bridge11null__value]);
        const _p$27 = "";
        v_own_wall_key.val = _p$27;
        v_own_wall_key.val;
        const _p$28 = "";
        v_history_key.val = _p$28;
        v_history_key.val;
        const _p$29 = "";
        v_ranking_key.val = _p$29;
        v_ranking_key.val;
      }
      const v_next_actor = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "account_id");
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val);
      const v_gallery_changed = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
        const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "gallery")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery")]));
        return _p$26;
      });
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val);
      const v_changed = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "revision"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision"));
        return _p$27;
      }), () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_next_actor, v_actor.val);
        return _p$27;
      }), () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "operator"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "operator"));
        return _p$27;
      }), () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "awards"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "awards"), "length"));
        return _p$27;
      });
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "server_ms"))) {
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "server_ms")])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []));
        v_clock_offset.val = _p$27;
        v_clock_offset.val;
      }
      const v_next_owner = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_next_actor, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "guest_id")), () => {
        const _p$27 = "visitor";
        return _p$27;
      });
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_next_owner, v_draft_owner.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        const v_current = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_draft.val, []);
        const v_meaningful = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_current, "prompt"), "trim", []), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "selected")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "title")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "pendingIntent"));
        let v_inherited;
        const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => v_meaningful), () => _M0FP36vectie14moontown_2dweb6bridge11alternative(v_next_actor, () => {
          const _tmp$2 = v_draft_owner.val;
          const _p$29 = "visitor";
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$29);
          return _p$30;
        })))) {
          v_inherited = v_current;
        } else {
          v_inherited = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_actor.val, () => {
          const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_actor.val, v_next_actor);
          return _p$29;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_private.val, []);
          const _tmp$2 = v_notice.val;
          const _p$29 = "已切换账户，原账户草稿仍保存在本机。";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$29]);
        }
        v_draft_owner.val = v_next_owner;
        v_draft_owner.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_draft.val, [v_next_owner, v_inherited]);
        const _p$29 = "";
        v_own_wall_key.val = _p$29;
        v_own_wall_key.val;
      }
      v_actor.val = v_next_actor;
      v_actor.val;
      v_state.val = v_value;
      v_state.val;
      v_now.val = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val);
      const v_ev = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event");
      const v_phase = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_creation_phase.val, [v_ev, v_now.val]);
      const v_guide = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "creationGuide"), [v_ev]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$28 = ".prompt-chips";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$28]), "hidden", false);
      const _tmp$3 = v__dollar.val;
      const _p$29 = "previous-round";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$29]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "id");
      const _p$30 = "banxing-coffee-20261106";
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$30);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", _p$31);
      const _tmp$6 = v__dollar.val;
      const _p$32 = "previous-round";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$32]);
      let _tmp$8;
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
      const _p$33 = "winter";
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$33);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        const _p$35 = "/coffee-week03/coffee-contest.html";
        _tmp$8 = _p$35;
      } else {
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
        const _p$35 = "warm";
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$35);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
          const _p$37 = "/coffee-week02/coffee-contest.html";
          _tmp$8 = _p$37;
        } else {
          const _p$37 = "/coffee-week01/coffee-contest.html";
          _tmp$8 = _p$37;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "href", _tmp$8);
      const _tmp$10 = v__dollar.val;
      const _p$35 = "previous-round";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$35]);
      let _tmp$12;
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
      const _p$36 = "winter";
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$36);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        const _p$38 = "第三期作品";
        _tmp$12 = _p$38;
      } else {
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
        const _p$38 = "warm";
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$38);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
          const _p$40 = "第二期作品";
          _tmp$12 = _p$40;
        } else {
          const _p$40 = "第一期作品";
          _tmp$12 = _p$40;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "textContent", _tmp$12);
      const _tmp$14 = v__dollar.val;
      const _p$38 = "claim-group";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$38]);
      let _tmp$16;
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "claimGroup"), [v_ev]), "kind");
      const _p$39 = "community";
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$39);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        const _p$41 = "开奖与领奖通知";
        _tmp$16 = _p$41;
      } else {
        const _p$41 = "开奖与领奖群";
        _tmp$16 = _p$41;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "textContent", _tmp$16);
      const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_presentation_key.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
        v_presentation_key.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
        v_presentation_key.val;
        const _tmp$18 = v__dollar.val;
        const _p$42 = "create-title";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$42]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "label"));
        const _tmp$19 = v__dollar.val;
        const _p$43 = "prompt";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$43]), "placeholder", _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "placeholder"));
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$44 = "[data-prompt]";
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "querySelectorAll", [_p$44]);
        const _p$45 = (v_button, v_index) => {
          const v_item = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "prompts"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
          const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_item);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_item, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "prompt", _M0FP36vectie14moontown_2dweb6bridge3get(v_item, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
          const _p$47 = "aria-pressed";
          const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
          const _tmp$23 = v__dollar.val;
          const _p$48 = "prompt";
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$48]), "value"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$47, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$49])]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "forEach", [_p$45]);
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$46 = ".hero img";
        const v_reference = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "querySelector", [_p$46]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reference, "src", _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "reference"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reference, "alt", _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "referenceAlt"));
        const _tmp$23 = v__dollar.val;
        const _p$47 = "share-title";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$47]), "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "shareTitle"), () => {
          const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
          const _p$48 = "transformation";
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$24, _p$48);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
            const _p$50 = "分享我的变身作品";
            return _p$50;
          } else {
            const _p$50 = "分享我的半醒时刻";
            return _p$50;
          }
        }));
        const _tmp$24 = v__dollar.val;
        const _p$48 = "theme-inspiration-copy";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$48]), "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "inspirationCopy"), () => {
          const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
          const _p$49 = "transformation";
          const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$25, _p$49);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
            const _p$51 = "可以从折光变身、自我成蝶、风雨蜕变开始。自由发挥，不必照着示例画。";
            return _p$51;
          } else {
            const _p$51 = "可以从清晨的小城、打盹的云朵、杯里的森林开始。准确中文、logo 和价格使用主办原稿，不要求模型重新绘制。";
            return _p$51;
          }
        }));
      }
      const _tmp$18 = v__dollar.val;
      const _p$42 = "login";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$42]);
      let _tmp$20;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val)) {
        const _p$43 = "账户 ↗";
        _tmp$20 = _p$43;
      } else {
        const _p$43 = "登录 ↗";
        _tmp$20 = _p$43;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "textContent", _tmp$20);
      const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "generation_allowed"), false);
      const v_activity_allowed = _p$43;
      const _tmp$21 = v__dollar.val;
      const _p$44 = "activity-message";
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$44]);
      const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "message"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "hidden", _p$45);
      const _tmp$23 = v__dollar.val;
      const _p$46 = "activity-message";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$46]), "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "message"), () => {
        const _p$47 = "";
        return _p$47;
      }));
      const v_can_create = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_actor.val, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "guest_id"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "guest_generation")))]);
      const _tmp$24 = v__dollar.val;
      const _p$47 = "generate";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$47]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_activity_allowed);
        return _p$48;
      }), () => {
        const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_open.val, []));
        return _p$48;
      }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_active.val, [])), () => {
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "remaining"), 0);
        return _p$48;
      }), () => {
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event_remaining"), 0);
        return _p$48;
      }), () => {
        const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "provider_ready"));
        return _p$48;
      }), () => {
        const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_create);
        return _p$48;
      }));
      const _tmp$25 = v__dollar.val;
      const _p$48 = "generate";
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$48]);
      let _tmp$27;
      const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_activity_allowed);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
        const _p$50 = "活动暂不可生成";
        _tmp$27 = _p$50;
      } else {
        const _p$50 = "waiting";
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$50);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
          const _p$52 = "创作尚未开始";
          _tmp$27 = _p$52;
        } else {
          const _p$52 = "closed";
          const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$52);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
            const _p$54 = "本期投稿已截止";
            _tmp$27 = _p$54;
          } else {
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active.val, []))) {
              const _p$54 = "正在生成，请稍等…";
              _tmp$27 = _p$54;
            } else {
              const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "remaining"), 0);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
                const _p$55 = "本期次数已用完";
                _tmp$27 = _p$55;
              } else {
                const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event_remaining"), 0);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
                  const _p$56 = "本期生成名额已用完";
                  _tmp$27 = _p$56;
                } else {
                  const _p$56 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "provider_ready"));
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$56, () => {
                    const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_create);
                    return _p$57;
                  }))) {
                    const _p$57 = "生成服务准备中";
                    _tmp$27 = _p$57;
                  } else {
                    const _p$57 = "生成一张图";
                    _tmp$27 = _p$57;
                  }
                }
              }
            }
          }
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "textContent", _tmp$27);
      const _tmp$28 = v__dollar.val;
      const _p$50 = "generate";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$50]), "formNoValidate", false);
      const _tmp$29 = v__dollar.val;
      const _p$51 = "generate";
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$51]);
      const _p$52 = "aria-busy";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "setAttribute", [_p$52, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_active.val, []))])]);
      const _tmp$31 = v__dollar.val;
      const _p$53 = "submit-entry";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$53]), "disabled", v_writing.val);
      const _tmp$32 = v__dollar.val;
      const _p$54 = "submit-entry";
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$54]);
      let _tmp$34;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_writing.val, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open")))) {
        const _p$55 = "正在提交…";
        _tmp$34 = _p$55;
      } else {
        const _p$55 = "提交审核";
        _tmp$34 = _p$55;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "textContent", _tmp$34);
      const _tmp$35 = v__dollar.val;
      const _p$55 = "credits";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$55]), "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_generation_credits.val, [v_state.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_actor.val])]));
      const _tmp$36 = v__dollar.val;
      const _p$56 = "credits";
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_p$56]);
      const _tmp$38 = v__dollar.val;
      const _p$57 = "credits";
      const _p$58 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$57]), "textContent"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "hidden", _p$58);
      const _p$59 = "closed";
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$59);
      const v_closed = _p$60;
      const _tmp$39 = v__dollar.val;
      const _p$61 = "create-form";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$61]), "hidden", v_closed);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$62 = ".create-section";
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "querySelector", [_p$62]), "classList");
      const _p$63 = "is-closed";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "toggle", [_p$63, v_closed]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "name"))) {
        const _tmp$42 = v__dollar.val;
        const _p$64 = "event-name";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$64]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "name"));
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$65 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "name"))}｜未来社区`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "title", _p$65);
      }
      const _tmp$42 = v__dollar.val;
      const _p$64 = "choose-upload";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$64]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$65 = "open";
        const _p$66 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$65);
        return _p$66;
      }), () => {
        const _p$65 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_activity_allowed);
        return _p$65;
      }));
      const _tmp$43 = v__dollar.val;
      const _p$65 = "replace-upload";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$65]), "disabled", v_writing.val);
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$66 = ".upload-option";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "querySelector", [_p$66]), "hidden", v_closed);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "topic"))) {
        const _tmp$45 = v__dollar.val;
        const _p$67 = "event-topic";
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$67]);
        const _p$68 = `本期主题：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "topic"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "textContent", _p$68);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "scope"))) {
        const _tmp$45 = v__dollar.val;
        const _p$67 = "event-scope";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$67]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "scope"));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "first_person_solution"))) {
        const _tmp$45 = v__dollar.val;
        const _p$67 = "first-person-solution";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$67]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "first_person_solution"));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "prize_plan"))) {
        const _tmp$45 = v__dollar.val;
        const _p$67 = "prize-description";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$67]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "prize_plan"));
      }
      const _p$67 = (v_value$2, arg_1) => {
        const v_with_time = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Intl"), "DateTimeFormat");
        const _p$68 = "zh-CN";
        const object_21453 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _p$69 = "Asia/Shanghai";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21453, "timeZone", _p$69);
        const _p$70 = "2-digit";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21453, "month", _p$70);
        const _p$71 = "2-digit";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21453, "day", _p$71);
        const _p$72 = "short";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_21453, "weekday", _p$72);
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
        let _tmp$47;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_with_time)) {
          const _p$73 = "2-digit";
          const _tmp$48 = { _0: "hour", _1: _p$73 };
          const _p$74 = "2-digit";
          _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$48, { _0: "minute", _1: _p$74 }, { _0: "hour12", _1: false }], 3));
        } else {
          _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "assign", [object_21453, _tmp$47]);
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$45, [_p$68, object_21453]), "format", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_value$2])]);
      };
      const v_date = _p$67;
      const _tmp$45 = v__dollar.val;
      const _p$68 = "start-time";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$68]), "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "opens_ms")]));
      const _tmp$46 = v__dollar.val;
      const _p$69 = "deadline-time";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [_p$69]), "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "deadline_ms"), true]));
      const _tmp$47 = v__dollar.val;
      const _p$70 = "deadline-note";
      const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_p$70]);
      const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Intl"), "DateTimeFormat");
      const _p$71 = "zh-CN";
      const _p$72 = "Asia/Shanghai";
      const _tmp$50 = { _0: "timeZone", _1: _p$72 };
      const _p$73 = "2-digit";
      const _tmp$51 = { _0: "month", _1: _p$73 };
      const _p$74 = "2-digit";
      const _tmp$52 = { _0: "day", _1: _p$74 };
      const _p$75 = "2-digit";
      const _tmp$53 = { _0: "hour", _1: _p$75 };
      const _p$76 = "2-digit";
      const _p$77 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$49, [_p$71, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$50, _tmp$51, _tmp$52, _tmp$53, { _0: "minute", _1: _p$76 }, { _0: "hour12", _1: false }], 6))]), "format", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "deadline_ms")])]))} 截稿`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "textContent", _p$77);
      const _tmp$54 = v__dollar.val;
      const _p$78 = "awards-time";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_p$78]), "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "awards_ms"), true]));
      const _tmp$55 = v__dollar.val;
      const _p$79 = "voting-window";
      const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_p$79]);
      const _p$80 = `大众投票：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_opens_ms"), true]))} 至 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_closes_ms"), true]))}（北京时间）`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$56, "textContent", _p$80);
      const _tmp$57 = v__dollar.val;
      const _p$81 = "phase";
      const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$81]);
      let _tmp$59;
      const _p$82 = "waiting";
      const _p$83 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$82);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$83)) {
        const _p$84 = "即将开始";
        _tmp$59 = _p$84;
      } else {
        const _p$84 = "open";
        const _p$85 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$84);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$85, () => {
          const _p$86 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "provider_ready"));
          return _p$86;
        }))) {
          const _p$86 = "创作即将开放";
          _tmp$59 = _p$86;
        } else {
          const _p$86 = "open";
          const _p$87 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$86);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$87)) {
            const _p$88 = "正在征集灵感";
            _tmp$59 = _p$88;
          } else {
            const _p$88 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_opens_ms")]), "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$88)) {
              const _p$89 = "投稿结束 · 正在审核";
              _tmp$59 = _p$89;
            } else {
              const _p$89 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_closes_ms")]), "<");
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$89)) {
                const _p$90 = "一起为灵感投票";
                _tmp$59 = _p$90;
              } else {
                const _p$90 = "本期已结束";
                _tmp$59 = _p$90;
              }
            }
          }
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "textContent", _tmp$59);
      const v_jobs = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$84 = (v_j) => {
        const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge3get(v_j, "state");
        const _p$85 = "completed";
        const _p$86 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$60, _p$85);
        return _p$86;
      };
      const v_completed = _M0FP36vectie14moontown_2dweb6bridge4call(v_jobs, "filter", [_p$84]);
      const _tmp$60 = v__dollar.val;
      const _p$85 = "studio";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [_p$85]), "hidden", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_closed, () => {
        const _p$86 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_jobs, "length"));
        return _p$86;
      }));
      const _p$86 = (v_j) => {
        const _p$87 = "queued";
        const _p$88 = "running";
        const _p$89 = "needs_reconcile";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$87, _p$88, _p$89]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_j, "state")]);
      };
      const v_job = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_jobs, "find", [_p$86]), () => {
        const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_jobs, "at", [_p$87]);
      });
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_follow_generation.val, () => {
        const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
        const _p$87 = "completed";
        const _p$88 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$61, _p$87);
        return _p$88;
      }))) {
        v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id");
        v_selected.val;
      }
      const _p$87 = (v_j) => {
        const _p$88 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_j, "id"), v_selected.val);
        return _p$88;
      };
      const _p$88 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "some", [_p$87]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$88)) {
        const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_selected.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "at", [_p$89]), "id"), () => {
          const _p$90 = "";
          return _p$90;
        });
        v_selected.val;
      }
      const _tmp$61 = v__dollar.val;
      const _p$89 = "result";
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_p$89]);
      const _p$90 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$62, "hidden", _p$90);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected.val, () => {
        const _tmp$63 = v__dollar.val;
        const _p$91 = "result-image";
        const _p$92 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$91]), "dataset"), "job"), v_selected.val);
        return _p$92;
      }))) {
        const _tmp$63 = v__dollar.val;
        const _p$91 = "result-image";
        const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$91]);
        const _tmp$65 = v_url.val;
        const _p$92 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_selected.val)}/preview`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$64, "src", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [_p$92]));
        const _tmp$66 = v__dollar.val;
        const _p$93 = "result-image";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [_p$93]), "dataset"), "job", v_selected.val);
      }
      const _tmp$63 = v__dollar.val;
      const _p$91 = "choose";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$91]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$92 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_open.val, []));
        return _p$92;
      }), () => {
        const _p$92 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_activity_allowed);
        return _p$92;
      }));
      const _tmp$64 = v__dollar.val;
      const _p$92 = "choose";
      const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [_p$92]), "firstChild");
      let _tmp$66;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_closed)) {
        const _p$93 = "投稿已截止 ";
        _tmp$66 = _p$93;
      } else {
        const _p$93 = "waiting";
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$93);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$94)) {
          const _p$95 = "投稿尚未开始 ";
          _tmp$66 = _p$95;
        } else {
          const _p$95 = "用这张参赛 ";
          _tmp$66 = _p$95;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$65, "textContent", _tmp$66);
      const _tmp$67 = v__dollar.val;
      const _p$93 = "result-note";
      const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [_p$93]);
      let _tmp$69;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_closed)) {
        const _p$94 = "本期投稿已截止，仍可保存自己的图片。";
        _tmp$69 = _p$94;
      } else {
        const _p$94 = "先看看喜不喜欢，再决定是否公开参赛。";
        _tmp$69 = _p$94;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$68, "textContent", _tmp$69);
      const _tmp$70 = v__dollar.val;
      const _p$94 = "empty-preview";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [_p$94]), "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_selected.val, () => v_job)]));
      const _tmp$71 = v__dollar.val;
      const _p$95 = "result-panel";
      const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [_p$95]), "classList");
      const _p$96 = "is-empty";
      const _p$97 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected.val);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$72, "toggle", [_p$96, _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$97, () => {
        const _p$98 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_job);
        return _p$98;
      })]);
      const _tmp$73 = v__dollar.val;
      const _p$98 = "job-status";
      const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [_p$98]);
      const _p$99 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_job);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$74, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$99, () => {
        const _tmp$75 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
        const _p$100 = "completed";
        const _p$101 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$75, _p$100);
        return _p$101;
      }));
      const _tmp$75 = v__dollar.val;
      const _p$100 = "job-status";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$75, [_p$100]), "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_generation_status.val, [v_job, v_now.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity")]));
      const _tmp$76 = v__dollar.val;
      const _p$101 = "job-status";
      const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [_p$101]), "dataset");
      const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$102 = "queued";
      const _p$103 = "running";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$77, "active", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$102, _p$103]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")])]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_follow_generation.val, () => v_job), () => {
        const _p$104 = "queued";
        const _p$105 = "running";
        const _p$106 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$104, _p$105]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")]));
        return _p$106;
      }))) {
        v_follow_generation.val = false;
        v_follow_generation.val;
        const _tmp$79 = v_notice.val;
        let _tmp$80;
        const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
        const _p$104 = "completed";
        const _p$105 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$81, _p$104);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$105)) {
          const _p$106 = "图片已生成，喜欢就用这张参赛。";
          _tmp$80 = _p$106;
        } else {
          const _p$106 = "";
          _tmp$80 = _p$106;
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [_tmp$80]);
        const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
        const _p$106 = "completed";
        const _p$107 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$82, _p$106);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$107, () => {
          const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
          const _p$108 = "(max-width: 800px)";
          return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$83, "matchMedia", [_p$108]), "matches");
        }), () => {
          const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement");
          const _p$108 = "input, textarea, select";
          const _p$109 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$83, "matches", [_p$108]));
          return _p$109;
        }))) {
          const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame");
          const _p$108 = () => {
            const _tmp$84 = v__dollar.val;
            const _p$109 = "result";
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$84, [_p$109]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
            const _tmp$85 = v__dollar.val;
            const _p$110 = "result";
            const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [_p$110]);
            const _p$111 = "start";
            const _tmp$87 = { _0: "block", _1: _p$111 };
            let _tmp$88;
            const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
            const _p$112 = "(prefers-reduced-motion: reduce)";
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "matchMedia", [_p$112]), "matches"))) {
              const _p$113 = "instant";
              _tmp$88 = _p$113;
            } else {
              const _p$113 = "smooth";
              _tmp$88 = _p$113;
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$86, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$87, { _0: "behavior", _1: _tmp$88 }], 2))]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$108]);
        }
      }
      const _p$104 = (v_job$2) => _M0FP36vectie14moontown_2dweb6bridge3get(v_job$2, "id");
      const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "map", [_p$104]);
      const _p$105 = ":";
      const v_next_history_key = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$79, "join", [_p$105]);
      const _p$106 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_history_key.val, v_next_history_key);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$106)) {
        const _tmp$80 = v__dollar.val;
        const _p$107 = "history";
        const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [_p$107]);
        const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _p$108 = (v_job2) => {
          const _tmp$83 = v_node.val;
          const _p$109 = "button";
          const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$109]);
          const _p$110 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "type", _p$110);
          const _p$111 = "aria-label";
          const _p$112 = `查看第 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "indexOf", [v_job2]), 1))} 张生成图片`;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$111, _p$112]);
          const _p$113 = "aria-pressed";
          const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
          const _p$114 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_job2, "id"), v_selected.val);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$113, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$84, [_p$114])]);
          const _tmp$85 = v_node.val;
          const _p$115 = "img";
          const v_img = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [_p$115]);
          const _tmp$86 = v_url.val;
          const _p$116 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_job2, "id"))}/thumb`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "src", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$116]));
          const _p$117 = "lazy";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "loading", _p$117);
          const _p$118 = "async";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "decoding", _p$118);
          const _p$119 = "";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "alt", _p$119);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "append", [v_img]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "job", _M0FP36vectie14moontown_2dweb6bridge3get(v_job2, "id"));
          const _p$120 = () => {
            v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_job2, "id");
            v_selected.val;
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, [v_state.val]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$120);
          return v_button;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$81, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$82, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "map", [_p$108])])]));
      }
      v_history_key.val = v_next_history_key;
      v_history_key.val;
      const _tmp$80 = v__dollar.val;
      const _p$107 = "history";
      const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [_p$107]);
      const _p$108 = "button";
      const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$81, "querySelectorAll", [_p$108]);
      const _p$109 = (v_button) => {
        const _p$110 = "aria-pressed";
        const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
        const _p$111 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "job"), v_selected.val);
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$110, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$111])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$82, "forEach", [_p$109]);
      const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]))])])), "reverse", []);
      const _p$110 = (v_e) => {
        const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "state");
        const _p$111 = "superseded";
        const _p$112 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$84, _p$111);
        return _p$112;
      };
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$83, "find", [_p$110]);
      const _tmp$84 = v__dollar.val;
      const _p$111 = "my-entry";
      const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$84, [_p$111]);
      const _p$112 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$85, "hidden", _p$112);
      const _tmp$86 = v__dollar.val;
      const _p$113 = "my-entry";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$113]), "replaceChildren", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry)) {
        const _tmp$87 = v_node.val;
        const _p$114 = "div";
        const _p$115 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state")))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"))}`;
        const v_info = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$87, [_p$114, _p$115]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reason"))) {
          const _tmp$88 = v_node.val;
          const _p$116 = "small";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_info, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [_p$116, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reason")])]);
        }
        const _tmp$88 = v__dollar.val;
        const _p$116 = "my-entry";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [_p$116]), "append", [v_info]);
        const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state");
        const _p$117 = "rejected";
        const _p$118 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$89, _p$117);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$118)) {
          const _tmp$90 = v_node.val;
          const _p$119 = "button";
          const _p$120 = "修改后重新投稿";
          const _p$121 = "secondary";
          const v_revise = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [_p$119, _p$120, _p$121]);
          const _p$122 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_revise, "type", _p$122);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_revise, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
            const _p$123 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_open.val, []));
            return _p$123;
          }));
          const _p$123 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_submission.val, [v_entry]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_revise, "onclick", _p$123);
          const _tmp$91 = v__dollar.val;
          const _p$124 = "my-entry";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$91, [_p$124]), "append", [v_revise]);
        }
        const _p$119 = "pending";
        const _p$120 = "approved";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$119, _p$120]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state")]))) {
          const _tmp$90 = v_node.val;
          const _p$121 = "button";
          const _p$122 = "撤回投稿";
          const _p$123 = "text-button";
          const v_withdraw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [_p$121, _p$122, _p$123]);
          const _p$124 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "type", _p$124);
          const _p$125 = () => {
            const _tmp$91 = v_perform.val;
            const _p$126 = "withdraw";
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$91, [_p$126, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id") }], 1))]);
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "onclick", _p$125);
          const _tmp$91 = v__dollar.val;
          const _p$126 = "my-entry";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$91, [_p$126]), "append", [v_withdraw]);
        }
      }
      v_gallery.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _tmp$87 = v__dollar.val;
      const _p$114 = "artwork-dialog";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$87, [_p$114]), "open"), () => {
        const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$89 = v_gallery.val;
        const _p$115 = (v_e) => _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "generation_id");
        const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$88, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "map", [_p$115])]);
        const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _p$116 = (v_j) => _M0FP36vectie14moontown_2dweb6bridge3get(v_j, "id");
        const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$91, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_jobs, "map", [_p$116])]);
        const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const _p$117 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "generation"), "id");
        const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$90, _tmp$92, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$93, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$94, "map", [_p$117])])]));
        const _tmp$96 = v__dollar.val;
        const _p$118 = "artwork-image";
        const _p$119 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$95, "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$96, [_p$118]), "dataset"), "job")]));
        return _p$119;
      }))) {
        const _tmp$88 = v__dollar.val;
        const _p$115 = "artwork-dialog";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [_p$115]), "close", []);
        const _tmp$89 = v__dollar.val;
        const _p$116 = "artwork-image";
        const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$89, [_p$116]);
        const _p$117 = "src";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$90, "removeAttribute", [_p$117]);
      }
      const _tmp$88 = v__dollar.val;
      const _p$115 = "gallery-empty";
      const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [_p$115]);
      const _p$116 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_gallery.val, "length"), 0, ">");
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$89, "hidden", _p$116);
      const _tmp$90 = v__dollar.val;
      const _p$117 = "vote-note";
      const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [_p$117]);
      const _p$118 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_gallery.val, "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$91, "hidden", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$118, () => {
        const _p$119 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_url"));
        return _p$119;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_gallery_changed)) {
        const _tmp$92 = v__dollar.val;
        const _p$119 = "gallery-grid";
        const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$92, [_p$119]);
        const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$95 = v_gallery.val;
        const _p$120 = (v_entry2) => {
          const _tmp$96 = v_node.val;
          const _p$121 = "article";
          const _p$122 = "gallery-card";
          const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$96, [_p$121, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$122]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "dataset"), "entryId", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id"));
          const _p$123 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_card, "tabIndex", _p$123);
          const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_image.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "generation_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "title")]);
          const _tmp$98 = v_node.val;
          const _p$124 = "h3";
          const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$98, [_p$124, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "title")]);
          const _tmp$100 = v_node.val;
          const _p$125 = "p";
          const _p$126 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "display_name"))} · 作品 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id"), "slice", [0, 8]))}`;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$97, _tmp$99, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$100, [_p$125, _p$126])]);
          const _tmp$101 = v_node.val;
          const _p$127 = "button";
          const _p$128 = "";
          const _p$129 = "secondary gallery-vote";
          const v_cast = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$101, [_p$127, _p$128, _p$129]);
          const _p$130 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_cast, "type", _p$130);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_cast, "dataset"), "voteEntry", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_cast, "hidden", true);
          const _p$131 = () => {
            const _tmp$102 = v_perform.val;
            const _p$132 = "vote";
            const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id") }, { _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []) }], 2));
            const _p$133 = "vote-feedback";
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$102, [_p$132, _tmp$103, _p$133]);
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_cast, "onclick", _p$131);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_cast]);
          const _tmp$102 = v_node.val;
          const _p$132 = "button";
          const _p$133 = "分享作品";
          const _p$134 = "text-button";
          const v_share = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$102, [_p$132, _p$133, _p$134]);
          const _p$135 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_share, "type", _p$135);
          const _p$136 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_sharing.val, "open", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_share, "onclick", _p$136);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_share]);
          const _tmp$103 = v_node.val;
          const _p$137 = "button";
          const _p$138 = "撤下作品";
          const _p$139 = "text-button";
          const v_remove = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$103, [_p$137, _p$138, _p$139]);
          const _p$140 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_remove, "type", _p$140);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_remove, "dataset"), "disqualifyEntry", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_remove, "hidden", true);
          const _p$141 = () => {
            v_disqualify_entry.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id");
            v_disqualify_entry.val;
            const _tmp$104 = v__dollar.val;
            const _p$142 = "disqualify-work";
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [_p$142]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "title"));
            const _tmp$105 = v__dollar.val;
            const _p$143 = "disqualify-reason";
            const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$105, [_p$143]);
            const _p$144 = "";
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$106, "value", _p$144);
            const _tmp$107 = v_notice.val;
            const _p$145 = "";
            const _p$146 = "disqualify-notice";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$107, [_p$145, false, _p$146]);
            const _tmp$108 = v__dollar.val;
            const _p$147 = "disqualify-dialog";
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$108, [_p$147]), "showModal", []);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog.val, []);
            const _tmp$109 = v__dollar.val;
            const _p$148 = "disqualify-reason";
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$109, [_p$148]), "focus", []);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_remove, "onclick", _p$141);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_remove]);
          return v_card;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$93, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$94, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$95, "map", [_p$120])])]));
      }
      const v_vote = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_url");
      const _tmp$92 = v__dollar.val;
      const _p$119 = "vote";
      const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$92, [_p$119]);
      const _p$120 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_vote);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$93, "hidden", _p$120);
      const _tmp$94 = v__dollar.val;
      const _p$121 = "vote";
      const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$94, [_p$121]);
      let _tmp$96;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_preview"))) {
        const _p$122 = "预览投票页（不计票） ↗";
        _tmp$96 = _p$122;
      } else {
        const _p$122 = "为喜欢的作品投一票 ↗";
        _tmp$96 = _p$122;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$95, "textContent", _tmp$96);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vote)) {
        const _tmp$97 = v__dollar.val;
        const _p$122 = "vote";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$97, [_p$122]), "href", v_vote);
      }
      const _tmp$97 = v__dollar.val;
      const _p$122 = "vote-note";
      const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$97, [_p$122]);
      let _tmp$99;
      const _p$123 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_opens_ms")]), ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$123, () => {
        const _p$124 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_closes_ms")]), "<");
        return _p$124;
      }))) {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vote)) {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_preview"))) {
            const _p$124 = "作品名单已锁定。当前为投票预览，不记录票数；正式投票入口稍后公布。";
            _tmp$99 = _p$124;
          } else {
            const _p$124 = "作品名单已锁定。到腾讯文档，为喜欢的灵感加油。";
            _tmp$99 = _p$124;
          }
        } else {
          const _p$124 = "投票入口正在准备，主办配置后会出现在这里。";
          _tmp$99 = _p$124;
        }
      } else {
        const _p$124 = "过审作品会出现在这里。投票开放后，可以为喜欢的作品加油。";
        _tmp$99 = _p$124;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$98, "textContent", _tmp$99);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_voting.val, []);
      const _tmp$100 = v__dollar.val;
      const _p$124 = "awards";
      const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$100, [_p$124]);
      const _p$125 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "awards"), "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$101, "hidden", _p$125);
      const _tmp$102 = v__dollar.val;
      const _p$126 = "awards";
      const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$102, [_p$126]);
      const _tmp$104 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "awards"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$127 = (v_award) => {
        const _tmp$106 = v_gallery.val;
        const _p$128 = (v_e) => {
          const _p$129 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_award, "entry_id"));
          return _p$129;
        };
        const v_entry2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$106, "find", [_p$128]);
        const _tmp$107 = v_node.val;
        const _p$129 = "article";
        const _p$130 = `award-card award-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "prize"))}`;
        const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$107, [_p$129, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$130]);
        const _tmp$108 = v_node.val;
        const _p$131 = "i";
        const _p$132 = "figure";
        const _tmp$109 = { _0: "creative", _1: _p$132 };
        const _p$133 = "tote";
        const _tmp$110 = { _0: "popular", _1: _p$133 };
        const _p$134 = "coffee";
        const _p$135 = `prize-mini prize-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$109, _tmp$110, { _0: "coffee", _1: _p$134 }], 3)), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "prize"))), () => {
          const _p$136 = "coffee";
          return _p$136;
        }))}`;
        const v_art = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$108, [_p$131, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$135]);
        const _p$136 = "aria-hidden";
        const _p$137 = "true";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_art, "setAttribute", [_p$136, _p$137]);
        const _tmp$111 = v_node.val;
        const _p$138 = "div";
        const v_text = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$111, [_p$138]);
        const _tmp$112 = v_node.val;
        const _p$139 = "span";
        const _tmp$113 = _M0FP36vectie14moontown_2dweb6bridge3get(v_prize_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "prize")));
        const _p$140 = "fine-print";
        const _tmp$114 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$112, [_p$139, _tmp$113, _p$140]);
        const _tmp$115 = v_node.val;
        const _p$141 = "h3";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "append", [_tmp$114, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$115, [_p$141, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "title"), () => {
          const _p$142 = "作品已撤回";
          return _p$142;
        })])]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry2)) {
          const _tmp$116 = v_node.val;
          const _p$142 = "p";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$116, [_p$142, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "display_name")])]);
        }
        const _tmp$116 = v_node.val;
        const _p$142 = "p";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$116, [_p$142, _M0FP36vectie14moontown_2dweb6bridge3get(v_award, "reason")])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_art, v_text]);
        return v_card;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$103, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$104, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$105, "map", [_p$127])])]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_changed)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_host.val, []);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_host_controls.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_own_wall.val, []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sharing.val, "update", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_shared_target.val, () => {
        const _p$128 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_shared_target_handled.val);
        return _p$128;
      }))) {
        v_shared_target_handled.val = true;
        v_shared_target_handled.val;
        const _tmp$106 = v_show_wall.val;
        const _p$128 = "public";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$106, [_p$128]);
        const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$108 = v__dollar.val;
        const _p$129 = "gallery-grid";
        const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$107, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$108, [_p$129]), "children")])]));
        const _p$130 = (v_card) => {
          const _p$131 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "dataset"), "entryId"), v_shared_target.val);
          return _p$131;
        };
        const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$109, "find", [_p$130]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_target)) {
          const _p$131 = "center";
          const _tmp$110 = { _0: "block", _1: _p$131 };
          const _p$132 = "instant";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$110, { _0: "behavior", _1: _p$132 }], 2))]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
        } else {
          const _tmp$110 = v_notice.val;
          const _p$131 = "这件作品暂不可公开展示，可以看看其他作品。";
          const _p$132 = "vote-feedback";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$110, [_p$131, false, _p$132]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render.val = _p$23;
    const _p$24 = (v_value) => {
      v_wall.val = v_value;
      v_wall.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_own_wall.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show_wall.val = _p$24;
    const _p$25 = () => {
      const _tmp$2 = v_wall.val;
      const _p$26 = "mine";
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$26);
      const v_mine = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => {
        const _tmp$3 = v_wall.val;
        const _p$28 = "auto";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$28);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$29, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations"), "length")]));
      });
      const _tmp$3 = v__dollar.val;
      const _p$28 = "wall-public";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$28]);
      const _p$29 = "aria-pressed";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$29, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$30])]);
      const _tmp$6 = v__dollar.val;
      const _p$31 = "wall-mine";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$31]);
      const _p$32 = "aria-pressed";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "setAttribute", [_p$32, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_mine])]);
      const _tmp$8 = v__dollar.val;
      const _p$33 = "gallery-grid";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$33]), "hidden", v_mine);
      const _tmp$9 = v__dollar.val;
      const _p$34 = "gallery-empty";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$34]), "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_mine, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), "length")])));
      const _tmp$10 = v__dollar.val;
      const _p$35 = "own-wall";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$35]);
      const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", _p$36);
      const _tmp$12 = v__dollar.val;
      const _p$37 = "own-wall-tools";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$37]);
      const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$38, () => {
        const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        return _p$39;
      }), () => {
        const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries"), "length"));
        return _p$39;
      }), () => {
        const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "claimGroup"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val)]));
        return _p$39;
      }));
      const _tmp$14 = v__dollar.val;
      const _p$39 = "vote-note";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$39]), "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_mine, () => {
        const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), "length"));
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$40, () => {
          const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_url"));
          return _p$41;
        });
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine)) {
        const _tmp$15 = v__dollar.val;
        const _p$40 = "my-entry";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$40]), "hidden", true);
      }
      const v_works = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_personal_works.val, [v_state.val]);
      const _p$40 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "job");
      const v_jobs = _M0FP36vectie14moontown_2dweb6bridge4call(v_works, "map", [_p$40]);
      const _tmp$15 = v__dollar.val;
      const _p$41 = "own-wall-empty";
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$41]);
      const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$42, () => {
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_jobs, "length"), 0, ">");
        return _p$43;
      }));
      const _tmp$17 = v__dollar.val;
      const _p$43 = "own-wall-empty";
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$43]);
      const _p$44 = "生成或上传的作品会保存在这里，投稿后可以查看审核状态。";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "textContent", _p$44);
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge4list([v_jobs, _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), v_writing.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open.val, []), v_actor.val])]);
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_own_wall_key.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_own_wall_key.val = v_key;
      v_own_wall_key.val;
      const _tmp$19 = v__dollar.val;
      const _p$46 = "own-wall";
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$46]);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$47 = (arg_0) => {
        const v_job = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "job");
        const v_entry = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "entry");
        const v_title = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$22 = v_node.val;
        const _p$48 = "article";
        const _p$49 = "gallery-card own-work";
        const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$48, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$49]);
        v_title.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"), () => {
          const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "source");
          const _p$50 = "upload";
          const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$23, _p$50);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
            const _p$52 = "上传的作品";
            return _p$52;
          } else {
            const _p$52 = "我的创作";
            return _p$52;
          }
        });
        let v_status;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry)) {
          v_status = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state"));
        } else {
          const _p$50 = "未投稿";
          v_status = _p$50;
        }
        const v_preview = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_image.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id"), v_title.val]);
        const _p$50 = "aria-label";
        const _p$51 = `查看${_M0FP36vectie14moontown_2dweb6bridge4text(v_title.val)}原图，状态：${_M0FP36vectie14moontown_2dweb6bridge4text(v_status)}`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_preview, "setAttribute", [_p$50, _p$51]);
        const _tmp$23 = v_node.val;
        const _p$52 = "span";
        const _p$53 = `entry-status state-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state"), () => {
          const _p$54 = "draft";
          return _p$54;
        }))}`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_preview, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$52, v_status, _p$53])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_preview]);
        const _tmp$24 = v_node.val;
        const _p$54 = "h3";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$54, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"), () => {
          const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "source");
          const _p$55 = "upload";
          const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$25, _p$55);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
            const _p$57 = "上传的作品";
            return _p$57;
          } else {
            const _p$57 = "未命名作品";
            return _p$57;
          }
        })])]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reason"))) {
          const _tmp$25 = v_node.val;
          const _p$55 = "p";
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reason");
          const _p$56 = "review-reason";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$55, _tmp$26, _p$56])]);
        }
        const _tmp$25 = v_node.val;
        const _p$55 = "div";
        const _p$56 = "own-work-actions";
        const v_controls = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$55, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$56]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_entry, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shareableEntry"), [v_state.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")])))) {
          const _tmp$26 = v_node.val;
          const _p$57 = "button";
          const _p$58 = "分享作品";
          const _p$59 = "secondary";
          const v_share = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$57, _p$58, _p$59]);
          const _p$60 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_share, "type", _p$60);
          const _p$61 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_sharing.val, "open", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_share, "onclick", _p$61);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "append", [v_share]);
        }
        const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$57, () => {
          const _p$58 = "pending";
          const _p$59 = "approved";
          const _p$60 = "disqualified";
          const _p$61 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$58, _p$59, _p$60]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state")]));
          return _p$61;
        }))) {
          const _tmp$26 = v_node.val;
          const _p$58 = "button";
          let _tmp$27;
          const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state");
          const _p$59 = "rejected";
          const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$28, _p$59);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
            const _p$61 = "修改后重新投稿";
            _tmp$27 = _p$61;
          } else {
            const _p$61 = "用这张参赛";
            _tmp$27 = _p$61;
          }
          const _tmp$29 = _tmp$27;
          const _p$61 = "secondary";
          const v_submit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$58, _tmp$29, _p$61]);
          const _p$62 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "type", _p$62);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
            const _p$63 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_open.val, []));
            return _p$63;
          }));
          const _p$63 = () => {
            v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id");
            v_selected.val;
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
            const _p$64 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$64)) {
              const _p$65 = "submit";
              v_after_auth.val = _p$65;
              v_after_auth.val;
              _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
            } else {
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_submission.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_entry, () => _M0FP36vectie14moontown_2dweb6bridge11null__value)]);
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "onclick", _p$63);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "append", [v_submit]);
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_entry, () => {
          const _p$58 = "pending";
          const _p$59 = "approved";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$58, _p$59]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state")]);
        }))) {
          const _tmp$26 = v_node.val;
          const _p$58 = "button";
          const _p$59 = "撤回参赛";
          const _p$60 = "text-button";
          const v_withdraw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$58, _p$59, _p$60]);
          const _p$61 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "type", _p$61);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "disabled", v_writing.val);
          const _p$62 = () => {
            const _tmp$27 = v_perform.val;
            const _p$63 = "withdraw";
            const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id") }], 1));
            const _p$64 = "vote-feedback";
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$63, _tmp$28, _p$64]);
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "onclick", _p$62);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "append", [v_withdraw]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_controls]);
        return v_card;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_works, "map", [_p$47])])]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_own_wall.val = _p$25;
    const _p$26 = () => {
      const v_voting = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_counts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_voting.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "mode");
      const _p$27 = "builtin";
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$27);
      const v_builtin = _p$28;
      const _tmp$3 = v__dollar.val;
      const _p$29 = "leaderboard";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$29]);
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$30, () => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$31 = "waiting";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$31);
        return _p$32;
      }));
      const _tmp$5 = v__dollar.val;
      const _p$31 = "cancel-vote";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$31]);
      const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$32, () => {
        const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        return _p$33;
      }), () => {
        const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "my_entry_id"));
        return _p$33;
      }), () => {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$33 = "open";
        const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$33);
        return _p$34;
      }));
      const _tmp$7 = v__dollar.val;
      const _p$33 = "cancel-vote";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$33]), "disabled", v_writing.val);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$34 = (v_entry) => _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id");
      const v_own = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "map", [_p$34])]);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "counts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$35 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id"), v_row]);
      v_counts.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$35])]);
      const _tmp$12 = v__dollar.val;
      const _p$36 = "gallery-grid";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$36]);
      const _p$37 = "[data-vote-entry]";
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "querySelectorAll", [_p$37]);
      const _p$38 = (v_button) => {
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "voteEntry");
        const v_count = _M0FP36vectie14moontown_2dweb6bridge4call(v_counts.val, "get", [v_id]);
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "my_entry_id"), v_id);
        const v_chosen = _p$39;
        const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$40, () => {
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
          const _p$41 = "waiting";
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$41);
          return _p$42;
        }));
        const _p$41 = "aria-pressed";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$41, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_chosen])]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
          const _p$42 = "open";
          const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$42);
          return _p$43;
        }), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_own, "has", [v_id])), () => {
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_count, "eligible"), false);
          return _p$42;
        }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge9and__then(v_actor.val, () => {
          const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "can_vote"));
          return _p$42;
        })])));
        let _tmp$15;
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$42 = "closed";
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _p$42);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
          const _p$44 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_count, "votes"), () => 0))} 票 · 已封榜`;
          _tmp$15 = _p$44;
        } else {
          let _tmp$17;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_own, "has", [v_id]))) {
            const _p$44 = "你的作品";
            _tmp$17 = _p$44;
          } else {
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_chosen)) {
              const _p$44 = "已投这张";
              _tmp$17 = _p$44;
            } else {
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val)) {
                const _p$44 = "投给这张";
                _tmp$17 = _p$44;
              } else {
                const _p$44 = "登录后投票";
                _tmp$17 = _p$44;
              }
            }
          }
          const _p$44 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$17)} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_count, "votes"), () => 0))} 票`;
          _tmp$15 = _p$44;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _tmp$15);
        const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$44, () => v_builtin), () => {
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
          const _p$45 = "open";
          const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$45);
          return _p$46;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", v_writing.val);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "forEach", [_p$38]);
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$15 = v__dollar.val;
      const _p$40 = "vote";
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$40]);
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
      const _p$41 = "waiting";
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$41);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "hidden", _p$42);
      const _tmp$18 = v__dollar.val;
      const _p$43 = "vote";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$43]);
      let _tmp$20;
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
      const _p$44 = "closed";
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$44);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
        const _p$46 = "#leaderboard";
        _tmp$20 = _p$46;
      } else {
        const _p$46 = "#gallery";
        _tmp$20 = _p$46;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "href", _tmp$20);
      const _tmp$22 = v__dollar.val;
      const _p$46 = "vote";
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$46]);
      const _p$47 = "target";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "removeAttribute", [_p$47]);
      const _tmp$24 = v__dollar.val;
      const _p$48 = "vote";
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$48]);
      let _tmp$26;
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
      const _p$49 = "closed";
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$27, _p$49);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
        const _p$51 = "查看封榜结果";
        _tmp$26 = _p$51;
      } else {
        const _p$51 = "为喜欢的作品投票";
        _tmp$26 = _p$51;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "textContent", _tmp$26);
      const _tmp$28 = v__dollar.val;
      const _p$51 = "vote-note";
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$51]);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
      const _p$52 = "waiting";
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$30, _p$52);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "hidden", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$53, () => {
        const _p$54 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), "length"));
        return _p$54;
      }));
      const _tmp$31 = v__dollar.val;
      const _p$54 = "vote-note";
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$54]);
      let _tmp$33;
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
      const _p$55 = "waiting";
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$34, _p$55);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
        const _p$57 = "审核通过的作品将在投票开始时锁定名单。";
        _tmp$33 = _p$57;
      } else {
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$57 = "open";
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$35, _p$57);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
          _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "rules"), () => {
            const _p$59 = "每个账户一张选票，可以改投或撤回，不能投给自己。";
            return _p$59;
          });
        } else {
          let _tmp$36;
          const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "counts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
          const _p$59 = (v_row) => {
            const _p$60 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "eligible"));
            return _p$60;
          };
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "some", [_p$59]))) {
            const _p$60 = "已撤回或下架的作品不再展示，封榜总票数保留历史记录。";
            _tmp$36 = _p$60;
          } else {
            const _p$60 = "";
            _tmp$36 = _p$60;
          }
          const _p$60 = `投票已结束，结果已按截止时的有效选票封榜。${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$36)}`;
          _tmp$33 = _p$60;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "textContent", _tmp$33);
      const _tmp$35 = v__dollar.val;
      const _p$57 = "voting-rules";
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$57]);
      const _p$58 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "rules"), () => {
        const _p$59 = "每个账户一张选票，可以改投或撤回，不能投给自己。";
        return _p$59;
      }))} 活动时间均为北京时间。`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$36, "textContent", _p$58);
      const _tmp$37 = v__dollar.val;
      const _p$59 = "tally-status";
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$59]);
      let _tmp$39;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "settled"))) {
        const _p$60 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "total_votes"))} 张截止时有效票 · 已封榜`;
        _tmp$39 = _p$60;
      } else {
        const _p$60 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "total_votes"))} 张有效票 · 每 4 秒更新`;
        _tmp$39 = _p$60;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "textContent", _tmp$39);
      const _tmp$40 = v__dollar.val;
      const _p$60 = "vote-version";
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$60]);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "roster_version"), () => 0));
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "roster_digest"), () => {
        const _p$61 = "尚未锁定";
        return _p$61;
      }));
      let _tmp$44;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "settled"))) {
        const _p$61 = `\n结算版本 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "settlement_version"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "settlement_digest"))}`;
        _tmp$44 = _p$61;
      } else {
        const _p$61 = "";
        _tmp$44 = _p$61;
      }
      const _p$61 = `名单版本 ${_tmp$42} · ${_tmp$43}${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$44)}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "textContent", _p$61);
      const v_rows = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_voting_rows.val, [v_state.val]);
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_rows]);
      const _p$62 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_ranking_key.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
        v_ranking_key.val = v_key;
        v_ranking_key.val;
        const _tmp$45 = v__dollar.val;
        const _p$63 = "leaderboard-list";
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$63]);
        const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _p$64 = (v_row) => {
          const v_title = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_entry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$48 = v_node.val;
          const _p$65 = "li";
          const _p$66 = "ranking-row";
          const v_li = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [_p$65, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$66]);
          const _tmp$49 = v_node.val;
          const _p$67 = "button";
          const _p$68 = "ranking-work";
          const v_work = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$67, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$68]);
          const _tmp$50 = v_node.val;
          const _p$69 = "span";
          v_title.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [_p$69, _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "title")]);
          const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
          const _p$70 = (v_entry$2) => {
            const _p$71 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id"));
            return _p$71;
          };
          v_entry.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "find", [_p$70]);
          const _p$71 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_work, "type", _p$71);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_work, "dataset"), "rankingEntry", _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id"));
          const _p$72 = "aria-label";
          const _p$73 = `查看榜单作品：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "title"))}`;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_work, "setAttribute", [_p$72, _p$73]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry.val)) {
            const _tmp$52 = v_node.val;
            const _p$74 = "img";
            const _p$75 = "ranking-thumb";
            const v_thumb = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_p$74, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$75]);
            const _tmp$53 = v_url.val;
            const _p$76 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry.val, "generation_id"))}/thumb`;
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "src", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$76]));
            const _p$77 = "";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "alt", _p$77);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "width", 48);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "height", 48);
            const _p$78 = "lazy";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "loading", _p$78);
            const _p$79 = "async";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "decoding", _p$79);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_work, "append", [v_thumb]);
            const _p$80 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_artwork.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry.val, "generation_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "title")]);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_work, "onclick", _p$80);
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "display_name"))) {
            const _tmp$52 = v_title.val;
            const _tmp$53 = v_node.val;
            const _p$74 = "small";
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$74, _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "display_name")])]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_work, "append", [v_title.val]);
          const _tmp$52 = v_node.val;
          const _p$74 = "strong";
          const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_p$74, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "rank")])]);
          const _tmp$54 = v_node.val;
          const _p$75 = "strong";
          const _p$76 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "votes"))} 票`;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_li, "append", [_tmp$53, v_work, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_p$75, _p$76])]);
          return v_li;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "map", [_p$64])])]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_voting.val = _p$26;
    const _p$27 = () => {
      const v_manager = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "operator"), () => {
        const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "management_allowed"), false);
        return _p$28;
      });
      const _tmp$2 = v__dollar.val;
      const _p$28 = "moderation";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$28]);
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manager);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$29);
      const _tmp$4 = v__dollar.val;
      const _p$30 = "host-shortcut";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$30]);
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manager);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "hidden", _p$31);
      const _tmp$6 = v__dollar.val;
      const _p$32 = "gallery-grid";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$32]);
      const _p$33 = "[data-disqualify-entry]";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "querySelectorAll", [_p$33]);
      const _p$34 = (v_button) => {
        const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manager);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "hidden", _p$35);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", v_writing.val);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "forEach", [_p$34]);
      const _tmp$9 = v__dollar.val;
      const _p$35 = "confirm-disqualify";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$35]), "disabled", v_writing.val);
      const _tmp$10 = v__dollar.val;
      const _p$36 = "close-disqualify";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$36]), "disabled", v_writing.val);
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manager);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        const _tmp$11 = v__dollar.val;
        const _p$38 = "disqualify-dialog";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$38]), "open"))) {
          const _tmp$12 = v__dollar.val;
          const _p$39 = "disqualify-dialog";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$39]), "close", []);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$11 = v__dollar.val;
      const _p$38 = "host-shortcut";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$38]);
      let _tmp$13;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), "length"))) {
        const _p$39 = `审核投稿 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), "length"))} 条待审`;
        _tmp$13 = _p$39;
      } else {
        const _p$39 = "管理活动";
        _tmp$13 = _p$39;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "textContent", _tmp$13);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "voting_opens_ms")]), ">=");
      const v_voting_locked = _p$39;
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting"), "mode");
      const _p$40 = "builtin";
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$40);
      const v_builtin = _p$41;
      const _tmp$15 = v__dollar.val;
      const _p$42 = "award-form";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$42]), "hidden", v_builtin);
      const _tmp$16 = v__dollar.val;
      const _p$43 = "ranked-awards";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$43]);
      const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "hidden", _p$44);
      const _tmp$18 = v__dollar.val;
      const _p$45 = "ranked-awards-note";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$45]), "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "ranked_awards"), "message"), () => {
        const _p$46 = "投票截止后，按有效票数确定一、二、三等奖。";
        return _p$46;
      }));
      const _tmp$19 = v__dollar.val;
      const _p$46 = "publish-ranked-results";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$46]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "ranked_awards"), "ready"));
        return _p$47;
      }));
      const _tmp$20 = v__dollar.val;
      const _p$47 = "publish-ranked-results";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$47]), "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "awards"), "length")]));
      const _tmp$21 = v__dollar.val;
      const _p$48 = "ranked-awards-list";
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$48]);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "ranked_awards"), "candidates"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$49 = (v_award) => {
        const v_entry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
        const _p$50 = (v_entry$2) => {
          const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_award, "entry_id"));
          return _p$51;
        };
        v_entry.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "find", [_p$50]);
        const _tmp$26 = v_node.val;
        const _p$51 = "p";
        const _p$52 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_prize_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "prize"))))}：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry.val, "title"), () => {
          const _p$53 = "作品状态已变化";
          return _p$53;
        }))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "reason"))}`;
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$51, _p$52]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "map", [_p$49])])]));
      const _tmp$25 = v__dollar.val;
      const _p$50 = "voting-form";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$50]), "hidden", v_builtin);
      const _tmp$26 = v__dollar.val;
      const _p$51 = "settlement-export";
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$51]);
      const _p$52 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "hidden", _p$52);
      const _tmp$28 = v__dollar.val;
      const _p$53 = "settlement-export";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$53]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting"), "phase");
        const _p$54 = "closed";
        const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$29, _p$54);
        return _p$55;
      }));
      const _tmp$29 = v__dollar.val;
      const _p$54 = "voting-url";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$54]), "disabled", v_voting_locked);
      const _tmp$30 = v__dollar.val;
      const _p$55 = "voting-form";
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$55]);
      const _p$56 = "button[type=\"submit\"]";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "querySelector", [_p$56]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_voting_locked, () => v_writing.val));
      const _tmp$32 = v__dollar.val;
      const _p$57 = "voting-preview";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$57]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_voting_locked, () => v_writing.val));
      const _tmp$33 = v__dollar.val;
      const _p$58 = "voting-config-note";
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$58]);
      const _p$59 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_voting_locked);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "hidden", _p$59);
      const _tmp$35 = v__dollar.val;
      const _p$60 = "voting-config-note";
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$60]);
      let _tmp$37;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin)) {
        const _p$61 = "投票名单已锁定，投票结束后可导出结算快照。";
        _tmp$37 = _p$61;
      } else {
        const _p$61 = "投票已开始，投票入口和批准名单已锁定。";
        _tmp$37 = _p$61;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$36, "textContent", _tmp$37);
      const _tmp$38 = v__dollar.val;
      const _p$61 = "record-award";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$61]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "voting_closes_ms")]), "<");
        return _p$62;
      }), () => {
        const _p$62 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), "length"));
        return _p$62;
      }));
      const _tmp$39 = v__dollar.val;
      const _p$62 = "publish-results";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$62]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$63 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "awards_ms")]), "<");
        return _p$63;
      }), () => {
        const _p$63 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "award_drafts"), "length"), 3);
        return _p$63;
      }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "awards"), "length")])));
      const _tmp$40 = v__dollar.val;
      const _p$63 = "review-queue";
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$63]);
      const _p$64 = "[data-review-action]";
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "querySelectorAll", [_p$64]);
      const _p$65 = (v_button) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
          const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "reviewAction");
          const _p$66 = "approve";
          const _p$67 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$43, _p$66);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$67, () => {
            const _p$68 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "author"), v_actor.val);
            return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$68, () => v_voting_locked);
          });
        }));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "forEach", [_p$65]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_host_controls.val = _p$27;
    const _p$28 = () => {
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "operator"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_voting_dirty.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
        const _tmp$2 = v__dollar.val;
        const _p$31 = "voting-url";
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$31]);
        let _tmp$4;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "configured_voting_url");
        const _p$32 = "preview";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$32);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
          const _p$34 = "";
          _tmp$4 = _p$34;
        } else {
          _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "configured_voting_url"), () => {
            const _p$34 = "";
            return _p$34;
          });
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "value", _tmp$4);
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue");
      const _p$31 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "entry"), "id");
      const v_pending = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$31])]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "keys", []));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$4) {
          const item_38347 = _bind$5[_];
          const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_pending, "has", [item_38347]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "delete", [item_38347]);
          }
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_review_returns.val);
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$7) {
          const item_38436 = _bind$8[_];
          const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_pending, "has", [item_38436]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_review_returns.val, "delete", [item_38436]);
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "reconcile_queue"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "award_drafts"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery")])]);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_review_key.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_review_key.val = v_key;
      v_review_key.val;
      const v_focused = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement");
      const _p$33 = "[data-review-entry]";
      const v_focused_card = _M0FP36vectie14moontown_2dweb6bridge10method__if(v_focused, "closest", [_p$33]);
      const v_focused_id = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_focused_card, "dataset"), "reviewEntry");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_focused, "tagName");
      const _p$34 = "TEXTAREA";
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$34);
      const v_focus_reason = _p$35;
      const v_caret = _M0FP36vectie14moontown_2dweb6bridge5truth(v_focus_reason) ? _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_focused, "selectionStart"), _M0FP36vectie14moontown_2dweb6bridge3get(v_focused, "selectionEnd")]) : _M0FP36vectie14moontown_2dweb6bridge11null__value;
      const _tmp$7 = v__dollar.val;
      const _p$36 = "review-queue";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$36]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue");
      const _p$37 = (arg_0) => {
        const v_entry = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "entry");
        const v_generation = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "generation");
        const _tmp$11 = v_node.val;
        const _p$38 = "article";
        const _p$39 = "review-card";
        const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$38, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$39]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "dataset"), "reviewEntry", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"));
        const _tmp$12 = v_image.val;
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_generation, "id");
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title");
        const _p$40 = "preview";
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _tmp$14, _p$40]);
        const _tmp$16 = v_node.val;
        const _p$41 = "h3";
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$41, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title")]);
        const _tmp$18 = v_node.val;
        const _p$42 = "p";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$15, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$42, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "display_name")])]);
        const _tmp$19 = v_node.val;
        const _p$43 = "details";
        const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$43]);
        const _tmp$20 = v_node.val;
        const _p$44 = "summary";
        const _p$45 = "查看提示词";
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$44, _p$45]);
        const _tmp$22 = v_node.val;
        const _p$46 = "p";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_tmp$21, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$46, _M0FP36vectie14moontown_2dweb6bridge3get(v_generation, "prompt")])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_details]);
        const _tmp$23 = v_node.val;
        const _p$47 = "textarea";
        const v_reason = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$47]);
        const _p$48 = "退回时，请写一句可操作的修改建议";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "placeholder", _p$48);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "maxLength", 1000);
        const _p$49 = "aria-label";
        const _p$50 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"))} 的审核意见`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_reason, "setAttribute", [_p$49, _p$50]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]), () => {
          const _p$51 = "";
          return _p$51;
        }));
        const _p$51 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "value")]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "oninput", _p$51);
        const _tmp$24 = v_node.val;
        const _p$52 = "form";
        const _p$53 = "review-return";
        const v_return_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$52, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$53]);
        const _p$54 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_review_returns.val, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "hidden", _p$54);
        const _p$55 = `review-return-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "id", _p$55);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "required", true);
        const _tmp$25 = v_node.val;
        const _p$56 = "label";
        const _p$57 = "修改建议";
        const v_reason_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$56, _p$57]);
        const _p$58 = `review-reason-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "id", _p$58);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason_label, "htmlFor", _M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "id"));
        const _tmp$26 = v_node.val;
        const _p$59 = "p";
        const _p$60 = "notice";
        const v_local_notice = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$59, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$60]);
        const _p$61 = `review-notice-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_local_notice, "id", _p$61);
        const _p$62 = "role";
        const _p$63 = "status";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_local_notice, "setAttribute", [_p$62, _p$63]);
        const _tmp$27 = v_node.val;
        const _p$64 = "div";
        const _p$65 = "review-actions";
        const v_controls = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$64, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$65]);
        const _p$66 = "approve";
        const _p$67 = "批准展示";
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$66, _p$67]);
        const _p$68 = "reject";
        const _p$69 = "退回修改";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$28, _M0FP36vectie14moontown_2dweb6bridge4list([_p$68, _p$69])]));
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$29 = 0;
        while (true) {
          const _ = _tmp$29;
          if (_ < _bind$10) {
            const item_40261 = _bind$11[_];
            const v_action = _M0FP36vectie14moontown_2dweb6bridge3get(item_40261, "0");
            const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_40261, "1");
            const _tmp$30 = v_node.val;
            const _p$70 = "button";
            let _tmp$31;
            const _p$71 = "approve";
            const _p$72 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$71);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$72)) {
              const _p$73 = "批准参赛";
              _tmp$31 = _p$73;
            } else {
              _tmp$31 = v_label;
            }
            const _tmp$32 = _tmp$31;
            let _tmp$33;
            const _p$73 = "approve";
            const _p$74 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$73);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$74)) {
              const _p$75 = "primary";
              _tmp$33 = _p$75;
            } else {
              const _p$75 = "secondary";
              _tmp$33 = _p$75;
            }
            const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$70, _tmp$32, _tmp$33]);
            const _p$75 = "button";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "type", _p$75);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "reviewAction", v_action);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "author", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "actor"));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
              const _p$76 = "approve";
              const _p$77 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$76);
              return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$77, () => {
                const _p$78 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "actor"), v_actor.val);
                return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$78, () => {
                  const _p$79 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "voting_opens_ms")]), ">=");
                  return _p$79;
                });
              });
            }));
            const _p$76 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
              const _p$77 = "reject";
              const _p$78 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$77);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$78)) {
                const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review_returns.val, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]);
                if (_bind$12.$tag === 1) {
                  const _ok = _bind$12;
                  _ok._0;
                } else {
                  return _bind$12;
                }
                _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "hidden", false);
                const _p$79 = "aria-expanded";
                const _p$80 = "true";
                const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_button, "setAttribute", [_p$79, _p$80]);
                if (_bind$13.$tag === 1) {
                  const _ok = _bind$13;
                  _ok._0;
                } else {
                  return _bind$13;
                }
                const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_reason, "focus", []);
                if (_bind$14.$tag === 1) {
                  const _ok = _bind$14;
                  _ok._0;
                } else {
                  return _bind$14;
                }
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
              }
              const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "nextElementSibling"), "dataset"), "reviewEntry");
              const _p$79 = "正在批准…";
              _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _p$79);
              const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_perform.val, [v_action, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id") }], 1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_local_notice, "id")]);
              let _tmp$34;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$34 = _ok._0;
              } else {
                return _bind$12;
              }
              const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$34, (_cont_param) => {
                let _err;
                _L: {
                  const _bind$14 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8608State__0(_cont_param, v_focus_next_review, v_button, v_next));
                  let _tmp$35;
                  if (_bind$14.$tag === 1) {
                    const _ok = _bind$14;
                    _tmp$35 = _ok._0;
                  } else {
                    const _err$2 = _bind$14;
                    _err = _err$2._0;
                    break _L;
                  }
                  const _tmp$36 = _tmp$35;
                  if (_tmp$36.$tag === 1) {
                    const _Some = _tmp$36;
                    const _payload = _Some._0;
                    _cont(_payload);
                    return;
                  } else {
                    return;
                  }
                }
                _err_cont(_err);
              }, _err_cont);
              let _tmp$35;
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _tmp$35 = _ok._0;
              } else {
                return _bind$13;
              }
              const _tmp$36 = _tmp$35;
              if (_tmp$36.$tag === 1) {
                const _Some = _tmp$36;
                const _payload = _Some._0;
                return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8608State__0(_payload, v_focus_next_review, v_button, v_next));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            });
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$76);
            const _p$77 = "reject";
            const _p$78 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$77);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$78)) {
              const _p$79 = "aria-expanded";
              const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
              const _p$80 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_return_form, "hidden"));
              _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$79, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$80])]);
              const _p$81 = "aria-controls";
              _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$81, _M0FP36vectie14moontown_2dweb6bridge3get(v_return_form, "id")]);
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "append", [v_button]);
            _tmp$29 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$30 = v_node.val;
        const _p$70 = "button";
        const _p$71 = "确认退回";
        const _p$72 = "secondary";
        const v_confirm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$70, _p$71, _p$72]);
        const _tmp$31 = v_node.val;
        const _p$73 = "button";
        const _p$74 = "取消";
        const _p$75 = "text-button";
        const v_cancel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$73, _p$74, _p$75]);
        const _p$76 = "submit";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_confirm, "type", _p$76);
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_confirm, "dataset");
        const _p$77 = "reject";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "reviewAction", _p$77);
        const _p$78 = "button";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_cancel, "type", _p$78);
        const _p$79 = () => {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_review_returns.val, "delete", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "hidden", true);
          const _p$80 = "[data-review-action=\"reject\"]";
          const v_toggle = _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "querySelector", [_p$80]);
          const _p$81 = "aria-expanded";
          const _p$82 = "false";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_toggle, "setAttribute", [_p$81, _p$82]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_toggle, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(v_cancel, "onclick", _p$79);
        const _p$80 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "value"), "trim", []);
          let _tmp$33;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$33 = _ok._0;
          } else {
            return _bind$13;
          }
          const _p$81 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$33);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$81)) {
            const _p$82 = "请写一句可操作的修改建议。";
            const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_reason, "setCustomValidity", [_p$82]);
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _ok._0;
            } else {
              return _bind$14;
            }
            const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_reason, "reportValidity", []);
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _ok._0;
            } else {
              return _bind$15;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
          }
          const _p$82 = "";
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_reason, "setCustomValidity", [_p$82]);
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "nextElementSibling"), "dataset"), "reviewEntry");
          const _p$83 = "正在退回…";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_confirm, "textContent", _p$83);
          const _tmp$34 = v_perform.val;
          const _p$84 = "reject";
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$34, [_p$84, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id") }, { _0: "reason", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "value") }], 2)), _M0FP36vectie14moontown_2dweb6bridge3get(v_local_notice, "id")]);
          let _tmp$35;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$35 = _ok._0;
          } else {
            return _bind$15;
          }
          const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$35, (_cont_param) => {
            let _err;
            _L: {
              const _bind$17 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8778State__0(_cont_param, v_focus_next_review, v_confirm, v_next));
              let _tmp$36;
              if (_bind$17.$tag === 1) {
                const _ok = _bind$17;
                _tmp$36 = _ok._0;
              } else {
                const _err$2 = _bind$17;
                _err = _err$2._0;
                break _L;
              }
              const _tmp$37 = _tmp$36;
              if (_tmp$37.$tag === 1) {
                const _Some = _tmp$37;
                const _payload = _Some._0;
                _cont(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$36;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$36 = _ok._0;
          } else {
            return _bind$16;
          }
          const _tmp$37 = _tmp$36;
          if (_tmp$37.$tag === 1) {
            const _Some = _tmp$37;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8778State__0(_payload, v_focus_next_review, v_confirm, v_next));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "onsubmit", _p$80);
        const _p$81 = "input";
        const _p$82 = () => {
          const _p$83 = "";
          return _M0FP36vectie14moontown_2dweb6bridge4call(v_reason, "setCustomValidity", [_p$83]);
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_reason, "addEventListener", [_p$81, _p$82]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_return_form, "append", [v_reason_label, v_reason, v_confirm, v_cancel]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_controls, v_return_form, v_local_notice]);
        return v_card;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$37])])]));
      const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
        const _tmp$11 = v__dollar.val;
        const _p$39 = "review-queue";
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$39]);
        const _tmp$13 = v_node.val;
        const _p$40 = "p";
        const _p$41 = "暂时没有待审投稿。";
        const _p$42 = "fine-print";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$40, _p$41, _p$42])]);
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "reconcile_queue"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$10) {
          const item_42747 = _bind$11[_];
          const v_reason = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$12 = v_node.val;
          const _p$39 = "article";
          const _p$40 = "review-card";
          const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$39, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$40]);
          const _tmp$13 = v_node.val;
          const _p$41 = "h3";
          const _p$42 = "生成需要核对";
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$41, _p$42]);
          const _tmp$15 = v_node.val;
          const _p$43 = "p";
          const _p$44 = `任务 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_42747, "id"))}`;
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$43, _p$44]);
          const _tmp$17 = v_node.val;
          const _p$45 = "p";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$14, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$45, _M0FP36vectie14moontown_2dweb6bridge3get(item_42747, "reason")])]);
          const _tmp$18 = v_node.val;
          const _p$46 = "input";
          v_reason.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$46]);
          const _tmp$19 = v_reason.val;
          const _p$47 = "模型服务核对记录或结果";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "placeholder", _p$47);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_reason.val, "maxLength", 1000);
          const _tmp$20 = v_reason.val;
          const _p$48 = "aria-label";
          const _p$49 = "生成核对记录";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "setAttribute", [_p$48, _p$49]);
          const _tmp$21 = v_node.val;
          const _p$50 = "label";
          const _p$51 = "已在模型服务核实没有输出，且任务已结束";
          const v_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$50, _p$51]);
          const _tmp$22 = v_node.val;
          const _p$52 = "input";
          const v_check = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$52]);
          const _p$53 = "checkbox";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_check, "type", _p$53);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_label, "prepend", [v_check]);
          const _tmp$23 = v_node.val;
          const _p$54 = "button";
          const _p$55 = "确认未完成，退回次数";
          const _p$56 = "secondary";
          const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$54, _p$55, _p$56]);
          const _p$57 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "type", _p$57);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", true);
          const _p$58 = () => {
            const _p$59 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_check, "checked"));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", _p$59);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_check, "onchange", _p$58);
          const _p$59 = () => {
            const _tmp$24 = v_perform.val;
            const _p$60 = "resolve-failed";
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$60, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "generation_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_42747, "id") }, { _0: "confirmed_no_output", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_check, "checked") }, { _0: "reason", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_reason.val, "value") }], 3))]);
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$59);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_reason.val, v_label, v_button]);
          const _tmp$24 = v__dollar.val;
          const _p$60 = "review-queue";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$60]), "append", [v_card]);
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "award_drafts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$13 = _bind$12.len;
      const _bind$14 = _bind$12.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$13) {
          const item_43694 = _bind$14[_];
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
          const _p$39 = (v_e) => {
            const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_43694, "entry_id"));
            return _p$40;
          };
          const v_entry = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "find", [_p$39]);
          const _tmp$14 = v__dollar.val;
          const _p$40 = "review-queue";
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$40]);
          const _tmp$16 = v_node.val;
          const _p$41 = "p";
          const _p$42 = `已记录 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_prize_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_43694, "prize"))))}：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"), () => {
            const _p$43 = "作品已撤回";
            return _p$43;
          }))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_43694, "reason"))}`;
          const _p$43 = "fine-print";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$41, _p$42, _p$43])]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$13 = v__dollar.val;
      const _p$39 = "award-entry";
      const v_previous = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$39]), "value");
      const _tmp$14 = v__dollar.val;
      const _p$40 = "award-entry";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$40]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
      const _p$41 = (v_entry) => {
        const _tmp$18 = v_node.val;
        const _p$42 = "option";
        const _p$43 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"))} / ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "display_name"))}`;
        const v_option = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$42, _p$43]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"));
        return v_option;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "map", [_p$41])])]));
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
      const _p$42 = (v_e) => {
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), v_previous);
        return _p$43;
      };
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "some", [_p$42]))) {
        const _tmp$19 = v__dollar.val;
        const _p$43 = "award-entry";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$43]), "value", v_previous);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focused_id)) {
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$43 = `[data-review-entry=\"${_M0FP36vectie14moontown_2dweb6bridge4text(v_focused_id)}\"]`;
        const v_card = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "querySelector", [_p$43]);
        let _tmp$20;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focus_reason)) {
          const _p$44 = "textarea";
          _tmp$20 = _p$44;
        } else {
          const _p$44 = "[data-review-action=\"approve\"]";
          _tmp$20 = _p$44;
        }
        const v_target = _M0FP36vectie14moontown_2dweb6bridge10method__if(v_card, "querySelector", [_tmp$20]);
        _M0FP36vectie14moontown_2dweb6bridge10method__if(v_target, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_caret)) {
          _M0FP36vectie14moontown_2dweb6bridge10method__if(v_target, "setSelectionRange", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_caret])]));
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_host.val = _p$28;
    const _p$29 = (v_id) => {
      const v_card = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_id, () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$30 = `[data-review-entry=\"${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}\"]`;
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$30]);
      }), () => {
        const _tmp$2 = v__dollar.val;
        const _p$30 = "review-queue";
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$30]);
        const _p$31 = "[data-review-entry]";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "querySelector", [_p$31]);
      });
      const _p$30 = "[data-review-action=\"approve\"]";
      const v_next = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_card, "querySelector", [_p$30]), () => {
        const _tmp$2 = v__dollar.val;
        const _p$31 = "refresh";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$31]);
      });
      _M0FP36vectie14moontown_2dweb6bridge4call(v_next, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_card)) {
        const v_rect = _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "getBoundingClientRect", []);
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top"), 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => {
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top");
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6global("innerHeight")) - _M0FP36vectie14moontown_2dweb6bridge6number(100);
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$2, _p$32, ">");
          return _p$33;
        }))) {
          const _p$32 = "start";
          const _tmp$2 = { _0: "block", _1: _p$32 };
          const _p$33 = "instant";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "behavior", _1: _p$33 }], 2))]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_focus_next_review.val = _p$29;
    const _p$30 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_refreshing.val, () => v_writing.val))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const v_epoch = v_identity_epoch.val;
      v_refreshing.val = true;
      v_refreshing.val;
      const _defer = () => {
        v_refreshing.val = false;
        v_refreshing.val;
      };
      let _err;
      _L: {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const v_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
            const _tmp$2 = v_request.val;
            const _p$31 = "mine";
            const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$31]);
            let _tmp$3;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$3 = _ok._0;
            } else {
              return _bind$5;
            }
            const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
              let _err$2;
              _L$2: {
                const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9038State__0(_cont_param, v_value));
                let _bind$8;
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _bind$8 = _ok._0;
                } else {
                  const _err$3 = _bind$7;
                  _err$2 = _err$3._0;
                  break _L$2;
                }
                if (_bind$8 === undefined) {
                  return;
                } else {
                  const _Some = _bind$8;
                  const _payload = _Some;
                  _cont$3(_payload);
                  return;
                }
              }
              _err_cont$3(_err$2);
            }, _err_cont$3);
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
              return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9038State__0(_payload, v_value));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__2(_cont_param, v_identity_epoch, v_refresh_error, v_notice, v_request, v_render, v_epoch, v_value, _cont$2, _err_cont$2));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$3 = _bind$5;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$6 === undefined) {
                return;
              } else {
                const _Some = _bind$6;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            return _bind$4;
          }
          if (_bind$5 === undefined) {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          } else {
            const _Some = _bind$5;
            const _payload = _Some;
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8998State__2(_payload, v_identity_epoch, v_refresh_error, v_notice, v_request, v_render, v_epoch, v_value, _cont$2, _err_cont$2));
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8948State__2(_cont_param, v__dollar, v_state, v_refresh_error, v_notice, _defer));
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
            const _bind$4 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS89419_2adefer__try_2f528(_cont_param, _defer));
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
        if (_bind$4 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8948State__2(_payload, v__dollar, v_state, v_refresh_error, v_notice, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS89419_2adefer__try_2f528(_err, _defer));
    });
    v_refresh.val = _p$30;
    const _p$31 = (v_action, v_payload, arg_2) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_target = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
        const _p$32 = "notice";
        return _p$32;
      }));
      const _tmp$2 = v_target.val;
      const _p$32 = "notice";
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$32);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$33, () => {
        const _p$34 = "approve";
        const _p$35 = "reject";
        const _p$36 = "set-voting-url";
        const _p$37 = "award";
        const _p$38 = "publish-results";
        const _p$39 = "resolve-failed";
        return _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35, _p$36, _p$37, _p$38, _p$39]), "includes", [v_action]);
      });
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3)) {
        const _p$34 = "host-notice";
        v_target.val = _p$34;
        v_target.val;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$34, () => {
        const _p$35 = "generate";
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$35);
        const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$36, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "guest_id")), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "guest_generation")));
        return _p$37;
      }))) {
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft.val, []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_auth.val, "open", []);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      v_writing.val = true;
      v_writing.val;
      const _tmp$4 = v__dollar.val;
      const _p$35 = "generate";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$35]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "disabled", true);
      const _p$36 = "generate";
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$36);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        const _tmp$6 = v__dollar.val;
        const _p$38 = "generate";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$38]);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        const _p$39 = "正在提交灵感…";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "textContent", _p$39);
      }
      const _tmp$6 = v__dollar.val;
      const _p$38 = "generate";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$38]);
      let _tmp$7;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$7 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$8 = _tmp$7;
      const _p$39 = "aria-busy";
      const _p$40 = "true";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "setAttribute", [_p$39, _p$40]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_host_controls.val, []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_voting.val, []);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_own_wall.val, []);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$9 = v__dollar.val;
      const _p$41 = "choose";
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$41]);
      let _tmp$10;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$10 = _ok._0;
      } else {
        return _bind$10;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "disabled", true);
      const _tmp$11 = v__dollar.val;
      const _p$42 = "submit-entry";
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [_p$42]);
      let _tmp$12;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$12 = _ok._0;
      } else {
        return _bind$11;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "disabled", true);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"))) {
        const _tmp$13 = v__dollar.val;
        const _p$43 = "submit-entry";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$43]);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$15 = _tmp$14;
        const _p$44 = "正在提交…";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "textContent", _p$44);
      }
      const _defer = () => {
        v_writing.val = false;
        v_writing.val;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val)) {
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [v_state.val]);
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$13 = v_request.val;
          const _p$43 = "actions";
          const _p$44 = "POST";
          const _tmp$14 = { _0: "method", _1: _p$44 };
          const _p$45 = "application/json";
          const _tmp$15 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$45 }], 1)) };
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: v_action }, { _0: "payload", _1: v_payload }, { _0: "expected_actor_id", _1: v_actor.val }], 3))]);
          let _tmp$16;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$16 = _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$43, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, { _0: "body", _1: _tmp$16 }], 3))]);
          let _tmp$17;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$17 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$16 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9948State__0(_cont_param, v_writing, v_voting_dirty, v_notice, v_render, v_action, v_target));
              let _bind$17;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _bind$17 = _ok._0;
              } else {
                const _err$3 = _bind$16;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$17 === undefined) {
                return;
              } else {
                const _Some = _bind$17;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _tmp$18;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$18 = _ok._0;
          } else {
            return _bind$15;
          }
          const _tmp$19 = _tmp$18;
          if (_tmp$19.$tag === 1) {
            const _Some = _tmp$19;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9948State__0(_payload, v_writing, v_voting_dirty, v_notice, v_render, v_action, v_target));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9898State__2(_cont_param, v_state, v_actor, v_identity_epoch, v_save_draft, v_notice, v_clear_private, v_refresh, v_target, _defer));
            let _tmp$13;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$13 = _ok._0;
            } else {
              const _err$3 = _bind$13;
              _err$2 = _err$3._0;
              break _L$2;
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
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS98919_2adefer__try_2f552(_cont_param, _defer));
            let _tmp$13;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$13 = _ok._0;
            } else {
              const _err$3 = _bind$13;
              _err$2 = _err$3._0;
              break _L$2;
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
          _err_cont(_err$2);
        });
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
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$13;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9898State__2(_payload, v_state, v_actor, v_identity_epoch, v_save_draft, v_notice, v_clear_private, v_refresh, v_target, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS98919_2adefer__try_2f552(_err, _defer));
    });
    v_perform.val = _p$31;
    const _p$32 = (arg_0) => {
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry)) {
        v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "generation_id");
        v_selected.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, [v_state.val]);
        const _tmp$2 = v__dollar.val;
        const _p$33 = "entry-title";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$33]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"));
        const _tmp$3 = v__dollar.val;
        const _p$34 = "display-name";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$34]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "display_name"));
        v_title_job.val = v_selected.val;
        v_title_job.val;
        v_title_auto.val = false;
        v_title_auto.val;
      }
      const _tmp$2 = v__dollar.val;
      const _p$33 = "entry-title";
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$33]), "value"), "trim", []));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$34, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_title_auto.val, () => {
        const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_title_job.val, v_selected.val);
        return _p$35;
      })))) {
        const _tmp$3 = v__dollar.val;
        const _p$35 = "entry-title";
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$35]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "suggestedTitle");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations");
        const _p$36 = (v_job) => {
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id"), v_selected.val);
          return _p$37;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "find", [_p$36]), "prompt"), () => {
          const _p$37 = "";
          return _p$37;
        }), 0, _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event")]));
        v_title_auto.val = true;
        v_title_auto.val;
      }
      v_title_job.val = v_selected.val;
      v_title_job.val;
      const v_owner = v_actor.val;
      const v_epoch = v_identity_epoch.val;
      const _tmp$3 = v__dollar.val;
      const _p$35 = "display-name";
      const v_before = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$35]), "value");
      const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_before);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(v_drafts.val, "readNickname", [v_owner]);
        const _p$37 = (v_name) => {
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_owner, v_actor.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$38, () => {
            const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
            return _p$39;
          }), () => {
            const _tmp$5 = v__dollar.val;
            const _p$39 = "display-name";
            const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$39]), "value"));
            return _p$40;
          }), () => v_name))) {
            const _tmp$5 = v__dollar.val;
            const _p$39 = "display-name";
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$39]), "value", v_name);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "then", [_p$37]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      const _tmp$4 = v__dollar.val;
      const _p$37 = "consent";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$37]), "checked", false);
      const _tmp$5 = v_notice.val;
      const _p$38 = "";
      const _p$39 = "submit-notice";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$38, false, _p$39]);
      const _tmp$6 = v__dollar.val;
      const _p$40 = "submit-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$40]), "showModal", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog.val, []);
      const _tmp$7 = v__dollar.val;
      const _p$41 = "entry-title";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$41]), "focus", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_open_submission.val = _p$32;
    const _p$33 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_upload_draft.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$34, () => v_writing.val))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        const _p$36 = "upload";
        v_after_auth.val = _p$36;
        v_after_auth.val;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_auth.val, "open", []);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const v_draft = v_upload_draft.val;
      const v_owner = v_draft_owner.val;
      const v_epoch = v_identity_epoch.val;
      v_writing.val = true;
      v_writing.val;
      const _tmp$2 = v__dollar.val;
      const _p$36 = "choose-upload";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$36]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      const _p$37 = "正在检查并上传…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$37);
      const _tmp$5 = v__dollar.val;
      const _p$38 = "choose-upload";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$38]);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "disabled", true);
      const _tmp$7 = v_notice.val;
      const _p$39 = "正在上传并检查图片，请稍等。";
      const _p$40 = "upload-notice";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$39, false, _p$40]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val)) {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [v_state.val]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
      const _defer = () => {
        v_writing.val = false;
        v_writing.val;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val)) {
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [v_state.val]);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
          const _p$41 = (v_resolve, v_reject) => {
            const v_reader = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("FileReader"), []);
            const _p$42 = () => {
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_reader, "result");
              const _p$43 = ",";
              return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_resolve, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "split", [_p$43]), _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
            };
            _M0FP36vectie14moontown_2dweb6bridge3put(v_reader, "onload", _p$42);
            const _p$43 = () => {
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
              const _p$44 = "无法读取图片，请重新选择。";
              return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reject, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [_p$44])]);
            };
            _M0FP36vectie14moontown_2dweb6bridge3put(v_reader, "onerror", _p$43);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_reader, "readAsDataURL", [_M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "file")]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$8, [_p$41]);
          let _tmp$9;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$9 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__2(_cont_param, v__dollar, v_state, v_selected, v_actor, v_writing, v_identity_epoch, v_draft_owner, v_upload_draft, v_drafts, v_save_draft, v_notice, v_request, v_render, v_show_wall, v_draft, v_owner, v_epoch, _cont$2, _err_cont$2));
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
          let _tmp$10;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$10 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__2(_payload, v__dollar, v_state, v_selected, v_actor, v_writing, v_identity_epoch, v_draft_owner, v_upload_draft, v_drafts, v_save_draft, v_notice, v_request, v_render, v_show_wall, v_draft, v_owner, v_epoch, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10518State__2(_cont_param, v__dollar, v_identity_epoch, v_draft_owner, v_notice, v_owner, v_epoch, _defer));
            let _tmp$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$8 = _ok._0;
            } else {
              const _err$3 = _bind$7;
              _err$2 = _err$3._0;
              break _L$2;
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
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS105119_2adefer__try_2f567(_cont_param, _defer));
            let _tmp$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$8 = _ok._0;
            } else {
              const _err$3 = _bind$7;
              _err$2 = _err$3._0;
              break _L$2;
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10518State__2(_payload, v__dollar, v_identity_epoch, v_draft_owner, v_notice, v_owner, v_epoch, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS105119_2adefer__try_2f567(_err, _defer));
    });
    v_send_upload.val = _p$33;
    const _p$34 = () => {
      const _p$35 = "#about";
      const _p$36 = "#inspiration";
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash")]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = v__dollar.val;
      const _p$38 = "about";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$38]), "open", true);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash");
      const _p$39 = "#inspiration";
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$39);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        const _tmp$4 = v__dollar.val;
        const _p$41 = "inspiration";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$41]), "open", true);
      }
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "querySelector", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash")]);
      const _p$41 = "start";
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$4, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$41 }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_reveal_details_target.val = _p$34;
    const _p$35 = (v_blob, v_name) => {
      const _tmp$2 = v_node.val;
      const _p$36 = "a";
      const v_link = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$36]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "createObjectURL", [v_blob]));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "download", v_name);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_link, "click", []);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
      const _p$37 = () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [_M0FP36vectie14moontown_2dweb6bridge3get(v_link, "href")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$37, 1000]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_save_blob.val = _p$35;
    const _p$36 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timer.val]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_refresh.val, []);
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
            const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11648State__1(_cont_param, v_state, v_timer, v_active, v_poll));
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11648State__1(_payload, v_state, v_timer, v_active, v_poll));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11648State__0(undefined, v_state, v_timer, v_active, v_poll));
      }
    });
    v_poll.val = _p$36;
    const v_archived = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "archivedShareHref"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_archived)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "replace", [v_archived]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$37 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
    v__dollar.val = _p$37;
    v_endpoint.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      v_endpoint.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_creative_endpoint.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
      v_endpoint.val;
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
      const _tmp$2 = v__dollar.val;
      const _p$38 = "notice";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$38]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"));
      const _tmp$3 = v__dollar.val;
      const _p$39 = "notice";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$39]), "dataset");
      const _p$40 = "true";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "error", _p$40);
      const _tmp$5 = v__dollar.val;
      const _p$41 = "phase";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$41]);
      const _p$42 = "活动链接无效";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "textContent", _p$42);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$38 = (v_path) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_path, v_endpoint.val]), "href");
    v_url.val = _p$38;
    v_state.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _p$39 = "";
    v_selected.val = _p$39;
    const _p$40 = "";
    v_actor.val = _p$40;
    v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_writing.val = false;
    v_refreshing.val = false;
    v_timer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_clock_offset.val = 0;
    v_review_drafts.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    v_review_returns.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const _p$41 = "";
    v_review_key.val = _p$41;
    v_voting_dirty.val = false;
    v_follow_generation.val = false;
    v_identity_epoch.val = 0;
    const _p$42 = "";
    v_ranking_key.val = _p$42;
    const _p$43 = "";
    v_history_key.val = _p$43;
    const _p$44 = "";
    v_refresh_error.val = _p$44;
    v_artwork_request.val = 0;
    const _p$45 = "";
    v_artwork_url.val = _p$45;
    v_artwork_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_download_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_artwork_return.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _p$46 = "";
    v_disqualify_entry.val = _p$46;
    const _p$47 = "visitor";
    v_draft_owner.val = _p$47;
    const _p$48 = "";
    v_after_auth.val = _p$48;
    v_upload_draft.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _p$49 = "";
    v_own_wall_key.val = _p$49;
    const _p$50 = "auto";
    v_wall.val = _p$50;
    const _p$51 = "";
    v_title_job.val = _p$51;
    v_title_auto.val = false;
    const _p$52 = "";
    v_presentation_key.val = _p$52;
    v_draft_event_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "dataset"), "eventId"), () => {
      const _p$53 = "";
      return _p$53;
    });
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "scopedDraftStore");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_endpoint.val, "href");
    const _tmp$4 = v_draft_event_id.val;
    const _p$53 = (v_message) => {
      const _tmp$5 = v_notice.val;
      const _p$54 = "draft-notice";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_message, true, _p$54]);
    };
    v_drafts.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _tmp$4, _p$53]);
    const v_initial_draft = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_draft.val, [v_draft_owner.val]);
    const _tmp$5 = v__dollar.val;
    const _p$54 = "submit-dialog";
    v_dialog.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$54]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "coffeeClaim");
    const _tmp$7 = { _0: "fitDialog", _1: v_fit_dialog.val };
    const _p$55 = () => _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val);
    const _tmp$8 = { _0: "now", _1: _p$55 };
    const _p$56 = () => {
      const _tmp$9 = v_show_wall.val;
      const _p$57 = "mine";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$57]);
      const _tmp$10 = v__dollar.val;
      const _p$58 = "own-wall";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$58]);
      const _p$59 = "button";
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "querySelector", [_p$59]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_claim.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "onDone", _1: _p$56 }], 3))]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "coffeeShare");
    const _p$57 = () => v_state.val;
    const _tmp$10 = { _0: "getState", _1: _p$57 };
    const _tmp$11 = { _0: "fitDialog", _1: v_fit_dialog.val };
    const _p$58 = () => _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val);
    const _tmp$12 = { _0: "now", _1: _p$58 };
    const _p$59 = (v_id) => {
      const _tmp$13 = v_url.val;
      const _p$60 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}/preview`;
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$60]);
    };
    const _tmp$13 = { _0: "imageUrl", _1: _p$59 };
    const _p$60 = (v_path, v_signal) => {
      const _tmp$14 = v_original_image.val;
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
      const _p$61 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_path, _tmp$15, _p$61, v_signal]);
    };
    v_sharing.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "loadImage", _1: _p$60 }, { _0: "labelPng", _1: v_label_png.val }], 6))]);
    const v_title_variant = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    v_shared_target_handled.val = false;
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$61 = "entry";
    v_shared_target.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "get", [_p$61]);
    const _tmp$15 = v__dollar.val;
    const _p$62 = "claim-group";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$62]);
    const _p$63 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_claim.val, "open", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "onclick", _p$63);
    const _tmp$17 = v__dollar.val;
    const _p$64 = "my-works-link";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$64]);
    const _p$65 = () => {
      const _tmp$19 = v_show_wall.val;
      const _p$66 = "mine";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$66]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "onclick", _p$65);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "coffeeAuth");
    const _tmp$20 = v__dollar.val;
    const _p$66 = "login";
    const _tmp$21 = { _0: "loginUrl", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$66]), "href") };
    const _tmp$22 = { _0: "fitDialog", _1: v_fit_dialog.val };
    const _p$67 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      v_identity_epoch.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_identity_epoch.val, 1);
      v_identity_epoch.val;
      const _arg = v_render.val;
      const _tmp$23 = v_request.val;
      const _p$68 = "mine";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$23, [_p$68]);
      let _tmp$24;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$24 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11888State__0(_cont_param, v__dollar, v_selected, v_actor, v_after_auth, v_notice, v_show_wall, v_open_submission, _arg));
          let _tmp$25;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$25 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$26 = _tmp$25;
          if (_tmp$26.$tag === 1) {
            const _Some = _tmp$26;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$25;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$25 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$26 = _tmp$25;
      if (_tmp$26.$tag === 1) {
        const _Some = _tmp$26;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11888State__0(_payload, v__dollar, v_selected, v_actor, v_after_auth, v_notice, v_show_wall, v_open_submission, _arg));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_auth.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, { _0: "onSignedIn", _1: _p$67 }], 3))]);
    const _tmp$23 = v__dollar.val;
    const _p$68 = "login";
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$68]);
    const _p$69 = "click";
    const _p$70 = (v_event) => {
      const _p$71 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$71)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "addEventListener", [_p$69, _p$70]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "visualViewport");
    const _p$71 = "resize";
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$25, "addEventListener", [_p$71, v_fit_dialog.val]);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "visualViewport");
    const _p$72 = "scroll";
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$26, "addEventListener", [_p$72, v_fit_dialog.val]);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$73 = "resize";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "addEventListener", [_p$73, v_fit_dialog.val]);
    const _p$74 = (v_tag, v_text, v_class_name) => {
      const v_element = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createElement", [v_tag]);
      const _p$75 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_text, _M0FP36vectie14moontown_2dweb6bridge7missing);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$75)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "textContent", v_text);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_class_name)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "className", v_class_name);
      }
      return v_element;
    };
    v_node.val = _p$74;
    const _p$75 = (v_message, arg_1, arg_2) => {
      const v_error = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
      const v_target = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
        const _p$76 = "notice";
        return _p$76;
      });
      const _p$76 = "notice";
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_target, _p$76);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$77)) {
        const _p$78 = "";
        v_refresh_error.val = _p$78;
        v_refresh_error.val;
      }
      const v_surface = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_target]);
      const _p$78 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_surface);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$78)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "textContent", v_message);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_surface, "dataset"), "error", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_error]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_notice.val = _p$75;
    const _p$76 = () => {
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations");
      const _p$77 = (v_job) => {
        const _p$78 = "queued";
        const _p$79 = "running";
        const _p$80 = "needs_reconcile";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$78, _p$79, _p$80]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$28, "some", [_p$77]);
    };
    v_active.val = _p$76;
    const _p$77 = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_state.val, () => {
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "opens_ms")]), ">=");
      return _p$78;
    }), () => {
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "deadline_ms")]), "<");
      return _p$78;
    });
    v_open.val = _p$77;
    const _tmp$28 = v__dollar.val;
    const _p$78 = "retry-artwork";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$78]), "onclick", v_load_artwork.val);
    const _tmp$29 = v__dollar.val;
    const _p$79 = "open-result-image";
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$79]);
    const _p$80 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected.val)) {
        const _tmp$31 = v_open_artwork.val;
        const _tmp$32 = v_selected.val;
        const _p$81 = "生成作品";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_tmp$32, _p$81]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "onclick", _p$80);
    const _tmp$31 = v__dollar.val;
    const _p$81 = "wall-public";
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$81]);
    const _p$82 = () => {
      const _tmp$33 = v_show_wall.val;
      const _p$83 = "public";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$83]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "onclick", _p$82);
    const _tmp$33 = v__dollar.val;
    const _p$83 = "wall-mine";
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$83]);
    const _p$84 = () => {
      const _tmp$35 = v_show_wall.val;
      const _p$85 = "mine";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$85]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "onclick", _p$84);
    const _tmp$35 = v__dollar.val;
    const _p$85 = "prompt";
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$85]);
    const _p$86 = "input";
    const _p$87 = () => {
      const _tmp$37 = v__dollar.val;
      const _p$88 = "prompt-count";
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$88]);
      const _tmp$39 = v__dollar.val;
      const _p$89 = "prompt";
      const _p$90 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$89]), "value"), "length"))} / 2000`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "textContent", _p$90);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$91 = "[data-prompt]";
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "querySelectorAll", [_p$91]);
      const _p$92 = (v_button) => {
        const _p$93 = "aria-pressed";
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "prompt");
        const _tmp$44 = v__dollar.val;
        const _p$94 = "prompt";
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$43, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [_p$94]), "value"));
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$93, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$95])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "forEach", [_p$92]);
      v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_pending_intent.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "addEventListener", [_p$86, _p$87]);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$88 = "[data-prompt]";
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "querySelectorAll", [_p$88]);
    const _p$89 = (v_button) => {
      const _p$90 = () => {
        const _tmp$39 = v__dollar.val;
        const _p$91 = "prompt";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$91]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "prompt"));
        const _tmp$40 = v__dollar.val;
        const _p$92 = "prompt";
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$92]);
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6global("Event");
        const _p$93 = "input";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "dispatchEvent", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$42, [_p$93])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$90);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "forEach", [_p$89]);
    const _tmp$39 = v__dollar.val;
    const _p$90 = "create-form";
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$90]);
    const _p$91 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$41 = v_generation_prompt.val;
      const _tmp$42 = v__dollar.val;
      const _p$92 = "prompt";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$42, [_p$92]);
      let _tmp$43;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$43 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$41, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$43, "value"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event")]);
      let v_prompt;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        v_prompt = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$44 = v__dollar.val;
      const _p$93 = "prompt";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$44, [_p$93]);
      let _tmp$45;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$45 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$45, "value"), "trim", []);
      let _tmp$46;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$46 = _ok._0;
      } else {
        return _bind$8;
      }
      const _p$94 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$46);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$94)) {
        const _tmp$47 = v__dollar.val;
        const _p$95 = "prompt";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$47, [_p$95]);
        let _tmp$48;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$48 = _ok._0;
        } else {
          return _bind$9;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "value", v_prompt);
        const _tmp$49 = v__dollar.val;
        const _p$96 = "prompt";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$49, [_p$96]);
        let _tmp$50;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$50 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$51 = _tmp$50;
        const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6global("Event");
        const _p$97 = "input";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$52, [_p$97]);
        let _tmp$53;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$53 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$51, "dispatchEvent", [_tmp$53]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
      }
      const _tmp$47 = v__dollar.val;
      const _p$95 = "prompt";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$47, [_p$95]);
      let _tmp$48;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$48 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$48, "blur", []);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      v_follow_generation.val = true;
      v_follow_generation.val;
      const _p$96 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending_intent.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$96, () => {
        const _p$97 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_pending_intent.val, "prompt"), v_prompt);
        return _p$97;
      }))) {
        const _tmp$49 = { _0: "prompt", _1: v_prompt };
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []);
        let _tmp$50;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$50 = _ok._0;
        } else {
          return _bind$11;
        }
        v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$49, { _0: "intent", _1: _tmp$50 }], 2));
        v_pending_intent.val;
      }
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft.val, []);
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$49 = v_perform.val;
      const _p$97 = "generate";
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$49, [_p$97, v_pending_intent.val]);
      let _tmp$50;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$50 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$50, (_cont_param) => {
        let _err;
        _L: {
          const _bind$14 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12118State__0(_cont_param, v_pending_intent, v_follow_generation, v_save_draft));
          let _tmp$51;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$51 = _ok._0;
          } else {
            const _err$2 = _bind$14;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$52 = _tmp$51;
          if (_tmp$52.$tag === 1) {
            const _Some = _tmp$52;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$51;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$51 = _ok._0;
      } else {
        return _bind$13;
      }
      const _tmp$52 = _tmp$51;
      if (_tmp$52.$tag === 1) {
        const _Some = _tmp$52;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12118State__0(_payload, v_pending_intent, v_follow_generation, v_save_draft));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "onsubmit", _p$91);
    const _tmp$41 = v__dollar.val;
    const _p$92 = "choose";
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$92]);
    const _p$93 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      const _p$94 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$94)) {
        const _p$95 = "submit";
        v_after_auth.val = _p$95;
        v_after_auth.val;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_submission.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "onclick", _p$93);
    const _tmp$43 = v__dollar.val;
    const _p$94 = "entry-title";
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$94]);
    const _p$95 = "input";
    const _p$96 = () => {
      v_title_auto.val = false;
      v_title_auto.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "addEventListener", [_p$95, _p$96]);
    const _tmp$45 = v__dollar.val;
    const _p$97 = "display-name";
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$97]);
    const _p$98 = "input";
    const _p$99 = () => {
      const _tmp$47 = v_drafts.val;
      const _tmp$48 = v_actor.val;
      const _tmp$49 = v__dollar.val;
      const _p$100 = "display-name";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "writeNickname", [_tmp$48, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$100]), "value")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "addEventListener", [_p$98, _p$99]);
    const _tmp$47 = v__dollar.val;
    const _p$100 = "suggest-title";
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_p$100]);
    const _p$101 = () => {
      const _tmp$49 = v__dollar.val;
      const _p$102 = "entry-title";
      const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$102]);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "suggestedTitle");
      const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations");
      const _p$103 = (v_job) => {
        const _p$104 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id"), v_selected.val);
        return _p$104;
      };
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "find", [_p$103]), "prompt"), () => {
        const _p$104 = "";
        return _p$104;
      });
      v_title_variant.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_title_variant.val, 1);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$50, "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_tmp$53, v_title_variant.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event")]));
      v_title_auto.val = true;
      v_title_auto.val;
      v_title_job.val = v_selected.val;
      v_title_job.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "onclick", _p$101);
    const _tmp$49 = v__dollar.val;
    const _p$102 = "choose-upload";
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$102]);
    const _p$103 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      const _p$104 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$104)) {
        const _p$105 = "upload";
        v_after_auth.val = _p$105;
        v_after_auth.val;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_upload_draft.val)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_send_upload.val, []);
        } else {
          const _tmp$51 = v__dollar.val;
          const _p$105 = "upload-file";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$105]), "click", []);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$50, "onclick", _p$103);
    const _tmp$51 = v__dollar.val;
    const _p$104 = "replace-upload";
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$104]);
    const _p$105 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_actor.val, () => {
        const _p$106 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val);
        return _p$106;
      }))) {
        const _tmp$53 = v__dollar.val;
        const _p$106 = "upload-file";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$106]), "click", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$52, "onclick", _p$105);
    const _tmp$53 = v__dollar.val;
    const _p$106 = "upload-file";
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$106]);
    const _p$107 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_match = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$55 = v__dollar.val;
      const _p$108 = "upload-file";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$55, [_p$108]);
      let _tmp$56;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$56 = _ok._0;
      } else {
        return _bind$4;
      }
      const v_file = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$56, "files"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$109 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_file);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$109)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "name"), "toLowerCase", []);
      let _tmp$57;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$57 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$58 = _tmp$57;
      const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$110 = "\\.(png|jpe?g|webp)$";
      const _p$111 = "";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$58, "match", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$59, [_p$110, _p$111])]);
      let _tmp$60;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$60 = _ok._0;
      } else {
        return _bind$6;
      }
      v_match.val = _tmp$60;
      let v_type;
      const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge3get(v_match.val, _M0FP36vectie14moontown_2dweb6bridge4text(1));
      const _p$112 = "png";
      const _p$113 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$61, _p$112);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$113)) {
        const _p$114 = "image/png";
        v_type = _p$114;
      } else {
        const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge3get(v_match.val, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$114 = "webp";
        const _p$115 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$62, _p$114);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$115)) {
          const _p$116 = "image/webp";
          v_type = _p$116;
        } else {
          const _p$116 = "image/jpeg";
          v_type = _p$116;
        }
      }
      const _p$114 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_match.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$114, () => {
        const _p$115 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "size"), 32, "<");
        return _p$115;
      }), () => {
        const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "size");
        const _p$115 = _M0FP36vectie14moontown_2dweb6bridge6number(8) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$115) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$117 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$62, _p$116, ">");
        return _p$117;
      }), () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "type"), () => {
        const _p$115 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "type"), v_type);
        return _p$115;
      })))) {
        const _tmp$62 = v_notice.val;
        const _p$115 = "请选择 8 MB 以内的 PNG、JPG 或静态 WebP 图片。";
        const _p$116 = "upload-notice";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$62, [_p$115, true, _p$116]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$63 = v__dollar.val;
        const _p$117 = "upload-file";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$63, [_p$117]);
        let _tmp$64;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$64 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$65 = _tmp$64;
        const _p$118 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$65, "value", _p$118);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$62 = { _0: "file", _1: v_file };
      const _tmp$63 = { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "name") };
      const _tmp$64 = { _0: "type", _1: v_type };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []);
      let _tmp$65;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$65 = _ok._0;
      } else {
        return _bind$7;
      }
      v_upload_draft.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$62, _tmp$63, _tmp$64, { _0: "intent", _1: _tmp$65 }], 4));
      v_upload_draft.val;
      const _tmp$66 = v__dollar.val;
      const _p$115 = "replace-upload";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$66, [_p$115]);
      let _tmp$67;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$67 = _ok._0;
      } else {
        return _bind$8;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$67, "hidden", false);
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_drafts.val, "writeFile", [v_draft_owner.val, v_upload_draft.val]);
      let _tmp$68;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$68 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$68, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12288State__1(_cont_param, v__dollar, v_save_draft, v_send_upload, _cont, _err_cont));
          let _tmp$69;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$69 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$70 = _tmp$69;
          if (_tmp$70.$tag === 1) {
            const _Some = _tmp$70;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$69;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$69 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$70 = _tmp$69;
      if (_tmp$70.$tag === 1) {
        const _Some = _tmp$70;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12288State__1(_payload, v__dollar, v_save_draft, v_send_upload, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$54, "onchange", _p$107);
    const _tmp$55 = v__dollar.val;
    const _p$108 = "close-dialog";
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_p$108]);
    const _p$109 = () => {
      const _tmp$57 = v__dollar.val;
      const _p$110 = "submit-dialog";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$110]), "close", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$56, "onclick", _p$109);
    const _tmp$57 = v__dollar.val;
    const _p$110 = "close-artwork";
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$110]);
    const _p$111 = () => {
      const _tmp$59 = v__dollar.val;
      const _p$112 = "artwork-dialog";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [_p$112]), "close", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "onclick", _p$111);
    const _tmp$59 = v__dollar.val;
    const _p$112 = "artwork-dialog";
    const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [_p$112]);
    const _p$113 = "close";
    const _p$114 = () => {
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_artwork_controller.val, "abort", []);
      v_artwork_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_artwork_controller.val;
      v_artwork_request.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_artwork_request.val, 1);
      v_artwork_request.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_artwork_url.val)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [v_artwork_url.val]);
      }
      const _p$115 = "";
      v_artwork_url.val = _p$115;
      v_artwork_url.val;
      const _tmp$61 = v__dollar.val;
      const _p$116 = "artwork-image";
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_p$116]);
      const _p$117 = "src";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$62, "removeAttribute", [_p$117]);
      let v_target;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_artwork_return.val, "isConnected"))) {
        v_target = v_artwork_return.val;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_artwork_return.val, "dataset"), "rankingEntry"))) {
          const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$118 = `[data-ranking-entry=\"${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_artwork_return.val, "dataset"), "rankingEntry"))}\"]`;
          v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$63, "querySelector", [_p$118]);
        } else {
          v_target = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_target, "getClientRects", []), "length"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      }
      v_artwork_return.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_artwork_return.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$60, "addEventListener", [_p$113, _p$114]);
    const _tmp$61 = v__dollar.val;
    const _p$115 = "close-disqualify";
    const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_p$115]);
    const _p$116 = () => {
      const _tmp$63 = v__dollar.val;
      const _p$117 = "disqualify-dialog";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$117]), "close", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$62, "onclick", _p$116);
    const _tmp$63 = v__dollar.val;
    const _p$117 = "disqualify-dialog";
    const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$117]);
    const _p$118 = "cancel";
    const _p$119 = (v_event) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$64, "addEventListener", [_p$118, _p$119]);
    const _tmp$65 = v__dollar.val;
    const _p$120 = "disqualify-form";
    const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [_p$120]);
    const _p$121 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$67 = v__dollar.val;
      const _p$122 = "disqualify-reason";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$67, [_p$122]);
      let _tmp$68;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$68 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$68, "value"), "trim", []);
      let v_reason;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        v_reason = _ok._0;
      } else {
        return _bind$6;
      }
      const _p$123 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_reason);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$123)) {
        const _tmp$69 = v_notice.val;
        const _p$124 = "请填写撤下作品的原因。";
        const _p$125 = "disqualify-notice";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$69, [_p$124, true, _p$125]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$70 = v__dollar.val;
        const _p$126 = "disqualify-reason";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$70, [_p$126]);
        let _tmp$71;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$71 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$71, "focus", []);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$69 = v_perform.val;
      const _p$124 = "disqualify";
      const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: v_disqualify_entry.val }, { _0: "reason", _1: v_reason }], 2));
      const _p$125 = "disqualify-notice";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$69, [_p$124, _tmp$70, _p$125]);
      let _tmp$71;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$71 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$71, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS938(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12578State__0(_cont_param, v__dollar, v_notice));
          let _tmp$72;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$72 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$73 = _tmp$72;
          if (_tmp$73.$tag === 1) {
            const _Some = _tmp$73;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$72;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$72 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$73 = _tmp$72;
      if (_tmp$73.$tag === 1) {
        const _Some = _tmp$73;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS938(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12578State__0(_payload, v__dollar, v_notice));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$66, "onsubmit", _p$121);
    const _tmp$67 = v__dollar.val;
    const _p$122 = "submit-form";
    const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [_p$122]);
    const _p$123 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$69 = v_perform.val;
      const _p$124 = "submit";
      const _tmp$70 = { _0: "generation_id", _1: v_selected.val };
      const _tmp$71 = v__dollar.val;
      const _p$125 = "entry-title";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$71, [_p$125]);
      let _tmp$72;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$72 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$73 = { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$72, "value") };
      const _tmp$74 = v__dollar.val;
      const _p$126 = "display-name";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$74, [_p$126]);
      let _tmp$75;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$75 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$76 = { _0: "display_name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$75, "value") };
      const _tmp$77 = v__dollar.val;
      const _p$127 = "consent";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$77, [_p$127]);
      let _tmp$78;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$78 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$70, _tmp$73, _tmp$76, { _0: "consent", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$78, "checked") }], 4));
      const _p$128 = "submit-notice";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$69, [_p$124, _tmp$79, _p$128]);
      let _tmp$80;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$80 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$80, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12738State__0(_cont_param, v__dollar, v_state, v_actor, v_drafts, v_save_draft, v_claim, v_notice, v_show_wall));
          let _tmp$81;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$81 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$82 = _tmp$81;
          if (_tmp$82.$tag === 1) {
            const _Some = _tmp$82;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$81;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$81 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$82 = _tmp$81;
      if (_tmp$82.$tag === 1) {
        const _Some = _tmp$82;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12738State__0(_payload, v__dollar, v_state, v_actor, v_drafts, v_save_draft, v_claim, v_notice, v_show_wall));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$68, "onsubmit", _p$123);
    const _tmp$69 = v__dollar.val;
    const _p$124 = "voting-form";
    const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [_p$124]);
    const _p$125 = (v_event) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      const _tmp$71 = v_perform.val;
      const _p$126 = "set-voting-url";
      const _tmp$72 = v__dollar.val;
      const _p$127 = "voting-url";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [_p$126, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$72, [_p$127]), "value") }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$70, "onsubmit", _p$125);
    const _tmp$71 = v__dollar.val;
    const _p$126 = "voting-url";
    const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [_p$126]);
    const _p$127 = () => {
      v_voting_dirty.val = true;
      v_voting_dirty.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$72, "oninput", _p$127);
    const _tmp$73 = v__dollar.val;
    const _p$128 = "voting-preview";
    const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [_p$128]);
    const _p$129 = () => {
      const _tmp$75 = v_perform.val;
      const _p$130 = "set-voting-url";
      const _p$131 = "preview";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$75, [_p$130, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _p$131 }], 1))]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$74, "onclick", _p$129);
    const _tmp$75 = v__dollar.val;
    const _p$130 = "award-form";
    const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$75, [_p$130]);
    const _p$131 = (v_event) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      const _tmp$77 = v_perform.val;
      const _p$132 = "award";
      const _tmp$78 = v__dollar.val;
      const _p$133 = "award-entry";
      const _tmp$79 = { _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [_p$133]), "value") };
      const _tmp$80 = v__dollar.val;
      const _p$134 = "prize";
      const _tmp$81 = { _0: "prize", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [_p$134]), "value") };
      const _tmp$82 = v__dollar.val;
      const _p$135 = "award-reason";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [_p$132, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$79, _tmp$81, { _0: "reason", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [_p$135]), "value") }], 3))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$76, "onsubmit", _p$131);
    const _tmp$77 = v__dollar.val;
    const _p$132 = "publish-results";
    const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [_p$132]);
    const _p$133 = () => {
      const _tmp$79 = v_perform.val;
      const _p$134 = "publish-results";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [_p$134, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$78, "onclick", _p$133);
    const _tmp$79 = v__dollar.val;
    const _p$134 = "publish-ranked-results";
    const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [_p$134]);
    const _p$135 = () => {
      const _tmp$81 = v_perform.val;
      const _p$136 = "publish-results";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [_p$136, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$80, "onclick", _p$135);
    const _tmp$81 = v__dollar.val;
    const _p$136 = "cancel-vote";
    const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [_p$136]);
    const _p$137 = () => {
      const _tmp$83 = v_perform.val;
      const _p$138 = "cancel-vote";
      const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []) }], 1));
      const _p$139 = "vote-feedback";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$138, _tmp$84, _p$139]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$82, "onclick", _p$137);
    const _tmp$83 = v__dollar.val;
    const _p$138 = "settlement-export";
    const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$138]);
    const _p$139 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$140 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        return _p$140;
      }))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      v_writing.val = true;
      v_writing.val;
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_host_controls.val, []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _defer = () => {
        v_writing.val = false;
        v_writing.val;
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_host_controls.val, []);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$85 = v_request.val;
          const _p$140 = "actions";
          const _p$141 = "POST";
          const _tmp$86 = { _0: "method", _1: _p$141 };
          const _p$142 = "application/json";
          const _tmp$87 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$142 }], 1)) };
          const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
          const _p$143 = "settlement";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$88, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$143 }, { _0: "payload", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)) }, { _0: "expected_actor_id", _1: v_actor.val }], 3))]);
          let _tmp$89;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$89 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$85, [_p$140, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$86, _tmp$87, { _0: "body", _1: _tmp$89 }], 3))]);
          let _tmp$90;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$90 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$90, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS941(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13008State__0(_cont_param, v_notice, v_save_blob));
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
          let _tmp$91;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$91 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$92 = _tmp$91;
          if (_tmp$92.$tag === 1) {
            const _Some = _tmp$92;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS941(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13008State__0(_payload, v_notice, v_save_blob));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12958State__2(_cont_param, v_notice, _defer));
            let _tmp$85;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$85 = _ok._0;
            } else {
              const _err$3 = _bind$6;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$86 = _tmp$85;
            if (_tmp$86.$tag === 1) {
              const _Some = _tmp$86;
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
            const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS129519_2adefer__try_2f591(_cont_param, _defer));
            let _tmp$85;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$85 = _ok._0;
            } else {
              const _err$3 = _bind$6;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$86 = _tmp$85;
            if (_tmp$86.$tag === 1) {
              const _Some = _tmp$86;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$6 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$6;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12958State__2(_payload, v_notice, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS129519_2adefer__try_2f591(_err, _defer));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$84, "onclick", _p$139);
    const _tmp$85 = v__dollar.val;
    const _p$140 = "refresh";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [_p$140]), "onclick", v_refresh.val);
    const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$141 = "a[href=\"#about\"]";
    const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$86, "querySelector", [_p$141]);
    const _p$142 = "click";
    const _p$143 = () => {
      const _tmp$88 = v__dollar.val;
      const _p$144 = "about";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [_p$144]), "open", true);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$87, "addEventListener", [_p$142, _p$143]);
    const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$144 = "hashchange";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$88, "addEventListener", [_p$144, v_reveal_details_target.val]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reveal_details_target.val, []);
    const _tmp$89 = v__dollar.val;
    const _p$145 = "export";
    const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$89, [_p$145]);
    const _p$146 = () => {
      const _p$147 = "作品编号";
      const _p$148 = "作品名";
      const _p$149 = "展示昵称";
      const _p$150 = "图片 SHA256";
      const _p$151 = "图片链接";
      const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$147, _p$148, _p$149, _p$150, _p$151])]);
      const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
      const _p$152 = (v_e) => {
        const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id");
        const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "title");
        const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "display_name");
        const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "sha256");
        const _tmp$98 = v_url.val;
        const _p$153 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "generation_id"))}`;
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$94, _tmp$95, _tmp$96, _tmp$97, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$98, [_p$153])]);
      };
      const v_rows = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$91, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$92, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$93, "map", [_p$152])])]));
      const _tmp$94 = v_save_blob.val;
      const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge6global("Blob");
      const _p$153 = "﻿";
      const _p$154 = (v_row) => {
        const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "map", [v_csv_cell.val]);
        const _p$155 = ",";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$96, "join", [_p$155]);
      };
      const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "map", [_p$154]);
      const _p$155 = "\r\n";
      const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_p$153, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$96, "join", [_p$155]))]);
      const _p$156 = "text/csv;charset=utf-8";
      const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$95, [_tmp$97, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$156 }], 1))]);
      const _p$157 = "半醒咖啡-过审作品.csv";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$94, [_tmp$98, _p$157]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$90, "onclick", _p$146);
    const _tmp$91 = v__dollar.val;
    const _p$147 = "download";
    const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$91, [_p$147]);
    const _p$148 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$149 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected.val);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_p$149, () => {
        const _tmp$93 = v__dollar.val;
        const _p$150 = "download";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$93, [_p$150]);
        let _tmp$94;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$94 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$94, "disabled"));
      });
      let _tmp$93;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$93 = _ok._0;
      } else {
        return _bind$4;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$93)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const v_download_job = v_selected.val;
      const v_download_actor = v_actor.val;
      const v_download_epoch = v_identity_epoch.val;
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("AbortController"), []);
      let v_controller;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_controller = _ok._0;
      } else {
        return _bind$5;
      }
      v_download_controller.val = v_controller;
      v_download_controller.val;
      const _tmp$94 = v__dollar.val;
      const _p$150 = "download";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$94, [_p$150]);
      let _tmp$95;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$95 = _ok._0;
      } else {
        return _bind$6;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$95, "disabled", true);
      const _tmp$96 = v__dollar.val;
      const _p$151 = "download";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$96, [_p$151]);
      let _tmp$97;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$97 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$98 = _tmp$97;
      const _p$152 = "正在保存…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$98, "textContent", _p$152);
      const v_source = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _defer = () => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_source.val)) {
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [v_source.val]);
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
        }
        const _p$153 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_download_controller.val, v_controller);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$153)) {
          v_download_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
          v_download_controller.val;
          const _tmp$99 = v__dollar.val;
          const _p$154 = "download";
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$99, [_p$154]);
          let _tmp$100;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$100 = _ok._0;
          } else {
            return _bind$8;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$100, "disabled", false);
          const _tmp$101 = v__dollar.val;
          const _p$155 = "download";
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$101, [_p$155]);
          let _tmp$102;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$102 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$103 = _tmp$102;
          const _p$156 = "保存图片 ↓";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$103, "textContent", _p$156);
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$99 = v_original_image.val;
          const _tmp$100 = v_url.val;
          const _p$153 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_download_job)}`;
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$100, [_p$153]);
          let _tmp$101;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$101 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$102 = _tmp$101;
          const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
          const _p$154 = () => {
            const _p$155 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_download_actor, v_actor.val);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$155, () => {
              const _p$156 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_download_epoch, v_identity_epoch.val);
              return _p$156;
            }))) {
              const _tmp$104 = v__dollar.val;
              const _p$156 = "download";
              const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [_p$156]);
              const _p$157 = "正在重试…";
              _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$105, "textContent", _p$157);
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$99, [_tmp$102, _tmp$103, _p$154, _M0FP36vectie14moontown_2dweb6bridge3get(v_controller, "signal")]);
          let _tmp$104;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$104 = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$104, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$12 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__3(_cont_param, v_label_png, v_actor, v_identity_epoch, v_save_blob, v_download_job, v_download_actor, v_download_epoch, v_source, _cont$2, _err_cont$2));
              let _bind$13;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _bind$13 = _ok._0;
              } else {
                const _err$3 = _bind$12;
                _err$2 = _err$3._0;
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
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _tmp$105;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$105 = _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$106 = _tmp$105;
          if (_tmp$106.$tag === 1) {
            const _Some = _tmp$106;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13458State__3(_payload, v_label_png, v_actor, v_identity_epoch, v_save_blob, v_download_job, v_download_actor, v_download_epoch, v_source, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13408State__2(_cont_param, v_actor, v_identity_epoch, v_notice, v_download_actor, v_download_epoch, _defer));
            let _tmp$99;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$99 = _ok._0;
            } else {
              const _err$3 = _bind$9;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$100 = _tmp$99;
            if (_tmp$100.$tag === 1) {
              const _Some = _tmp$100;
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
            const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS134019_2adefer__try_2f605(_cont_param, _defer));
            let _tmp$99;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$99 = _ok._0;
            } else {
              const _err$3 = _bind$9;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$100 = _tmp$99;
            if (_tmp$100.$tag === 1) {
              const _Some = _tmp$100;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _bind$9 = _ok._0;
        } else {
          const _err$2 = _bind$8;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$9 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$9;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13408State__2(_payload, v_actor, v_identity_epoch, v_notice, v_download_actor, v_download_epoch, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS134019_2adefer__try_2f605(_err, _defer));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$92, "onclick", _p$148);
    const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$149 = "visibilitychange";
    const _p$150 = () => {
      const _p$151 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$151)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_poll.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$93, "addEventListener", [_p$149, _p$150]);
    const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$151 = "focus";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$94, "addEventListener", [_p$151, v_refresh.val]);
    const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$152 = "offline";
    const _p$153 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      const _tmp$96 = v_notice.val;
      const _p$154 = "网络已断开，提示词和已保存的作品会保留。恢复连接后会核对任务进度。";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$96, [_p$154, true]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$95, "addEventListener", [_p$152, _p$153]);
    const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$154 = "online";
    const _p$155 = () => {
      const _tmp$97 = v_notice.val;
      const _p$156 = "网络已恢复，正在核对任务和作品…";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$97, [_p$156]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$96, "addEventListener", [_p$154, _p$155]);
    const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$156 = "pagehide";
    const _p$157 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timer.val]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$97, "addEventListener", [_p$156, _p$157]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_initial_draft, "finally", [v_poll.val]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_init.val = _p$13;
  const v__d_e_f_a_u_l_t__p_r_o_m_p_t = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "creationGuide"), []), "prompts"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(1));
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _p$14 = "已经排好队，轮到你就开始画。";
  const _tmp$3 = { _0: "queued", _1: _p$14 };
  const _p$15 = "正在把想象画出来，请稍等。离开页面也不会丢失任务。";
  const _tmp$4 = { _0: "running", _1: _p$15 };
  const _p$16 = "这次生成需要主办核对。我们会保留记录，不会自动重复生成。";
  const _tmp$5 = { _0: "needs_reconcile", _1: _p$16 };
  const _p$17 = "这次没有完成，次数已退回。可以再试一次。";
  v_job_labels.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "failed", _1: _p$17 }], 4))]);
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _p$18 = "审核中";
  const _tmp$7 = { _0: "pending", _1: _p$18 };
  const _p$19 = "参赛中";
  const _tmp$8 = { _0: "approved", _1: _p$19 };
  const _p$20 = "未过审";
  const _tmp$9 = { _0: "rejected", _1: _p$20 };
  const _p$21 = "已被新版替换";
  const _tmp$10 = { _0: "superseded", _1: _p$21 };
  const _p$22 = "已撤回";
  const _tmp$11 = { _0: "withdrawn", _1: _p$22 };
  const _p$23 = "已下架";
  v_entry_labels.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "disqualified", _1: _p$23 }], 6))]);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _p$24 = "一等奖 · 公仔";
  const _tmp$13 = { _0: "creative", _1: _p$24 };
  const _p$25 = "二等奖 · 帆布包";
  const _tmp$14 = { _0: "popular", _1: _p$25 };
  const _p$26 = "三等奖 · 咖啡券";
  v_prize_labels.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, { _0: "coffee", _1: _p$26 }], 3))]);
  const _p$27 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge6global("document"));
  const _p$28 = "undefined";
  const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$27, _p$28);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_init.val, []);
  }
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "DEFAULT_PROMPT", _1: v__d_e_f_a_u_l_t__p_r_o_m_p_t }, { _0: "generationPrompt", _1: v_generation_prompt.val }, { _0: "staleSnapshot", _1: v_stale_snapshot.val }, { _0: "personalWorks", _1: v_personal_works.val }, { _0: "creationPhase", _1: v_creation_phase.val }, { _0: "generationCredits", _1: v_generation_credits.val }, { _0: "generationStatus", _1: v_generation_status.val }, { _0: "originalImage", _1: v_original_image.val }, { _0: "creativeEndpoint", _1: v_creative_endpoint.val }, { _0: "votingRows", _1: v_voting_rows.val }, { _0: "csvCell", _1: v_csv_cell.val }, { _0: "jobLabels", _1: v_job_labels.val }, { _0: "labelPng", _1: v_label_png.val }], 13));
}

const townModule = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initialize({"coffeeAuth": townImport0["coffeeAuth"], "scopedDraftStore": townImport1["scopedDraftStore"], "coffeeClaim": townImport2["coffeeClaim"], "claimGroup": townImport2["claimGroup"], "coffeeShare": townImport3["coffeeShare"], "suggestedTitle": townImport3["suggestedTitle"], "shareableEntry": townImport3["shareableEntry"], "archivedShareHref": townImport3["archivedShareHref"], "creationGuide": townImport4["creationGuide"]});
export const DEFAULT_PROMPT = townModule["DEFAULT_PROMPT"];
export const generationPrompt = townModule["generationPrompt"];
export const staleSnapshot = townModule["staleSnapshot"];
export const personalWorks = townModule["personalWorks"];
export const creationPhase = townModule["creationPhase"];
export const generationCredits = townModule["generationCredits"];
export const generationStatus = townModule["generationStatus"];
export const originalImage = townModule["originalImage"];
export const creativeEndpoint = townModule["creativeEndpoint"];
export const votingRows = townModule["votingRows"];
export const csvCell = townModule["csvCell"];
export const jobLabels = townModule["jobLabels"];
export const labelPng = townModule["labelPng"];
