// Generated from src/ui/town-web/coffee_contest_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./coffee-entry.js"
import * as townImport1 from "./coffee-auth.js"
import * as townImport2 from "./coffee-drafts.js"
import * as townImport3 from "./coffee-claim.js"
import * as townImport4 from "./coffee-share.js"
import * as townImport5 from "./coffee-themes.js"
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
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7458State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7458State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7458State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7458State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73911_2awhile__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73911_2awhile__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73919_2adefer__try_2f537(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73919_2adefer__try_2f537.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__6.prototype.$tag = 6;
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
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14608State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14608State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14608State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14608State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15278State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15278State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS152719_2adefer__try_2f713(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS152719_2adefer__try_2f713.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15278State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15278State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15728State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15728State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS157219_2adefer__try_2f727(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS157219_2adefer__try_2f727.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15728State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15728State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__3.prototype.$tag = 3;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14208State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14208State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14438State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14438State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14898State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14898State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15058State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15058State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15328State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15328State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8988State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8988State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8988State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8988State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9448State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9448State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9448State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9448State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9908State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9908State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9908State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9908State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10738State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10738State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10738State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10738State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS118319_2adefer__try_2f658(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS118319_2adefer__try_2f658.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__4(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11898State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11898State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12808State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12808State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS128019_2adefer__try_2f673(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS128019_2adefer__try_2f673.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12808State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12808State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13958State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13958State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13958State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13958State__1.prototype.$tag = 1;
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8658State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8658State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9028State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9028State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9408State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9408State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9868State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9868State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10398State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10398State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10828State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10828State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS16848State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS16848State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8618State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33, param34, param35, param36, param37, param38, param39, param40, param41, param42, param43, param44, param45, param46, param47, param48, param49, param50, param51, param52, param53, param54, param55, param56, param57, param58, param59, param60, param61, param62, param63, param64, param65, param66, param67, param68, param69, param70, param71, param72, param73, param74) {
  this._0 = param0;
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
  this._36 = param36;
  this._37 = param37;
  this._38 = param38;
  this._39 = param39;
  this._40 = param40;
  this._41 = param41;
  this._42 = param42;
  this._43 = param43;
  this._44 = param44;
  this._45 = param45;
  this._46 = param46;
  this._47 = param47;
  this._48 = param48;
  this._49 = param49;
  this._50 = param50;
  this._51 = param51;
  this._52 = param52;
  this._53 = param53;
  this._54 = param54;
  this._55 = param55;
  this._56 = param56;
  this._57 = param57;
  this._58 = param58;
  this._59 = param59;
  this._60 = param60;
  this._61 = param61;
  this._62 = param62;
  this._63 = param63;
  this._64 = param64;
  this._65 = param65;
  this._66 = param66;
  this._67 = param67;
  this._68 = param68;
  this._69 = param69;
  this._70 = param70;
  this._71 = param71;
  this._72 = param72;
  this._73 = param73;
  this._74 = param74;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8618State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8618State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8618State__1.prototype.$tag = 1;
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS920(_state) {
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7458State__0(_cont_param$2, v_blob));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7458State__0(_payload, v_blob);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(_state) {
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
        const first_2437 = _$42$while_1._5;
        const v_attempt = _$42$while_1._4;
        const v_on_retry = _$42$while_1._3;
        const v_fetcher = _$42$while_1._2;
        const v_signal = _$42$while_1._1;
        const v_path = _$42$while_1._0;
        if (first_2437.val) {
          first_2437.val = false;
        } else {
          v_attempt.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_attempt.val, 1);
          v_attempt.val;
        }
        const _p$2 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_attempt.val, 2, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__0(undefined);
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
                const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7458State__1(_cont_param, v_blob, _cont$2, _err_cont$2));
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
              return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7458State__1(_payload, v_blob, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err$2;
            _L$3: {
              const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__6(_cont_param, v_path, v_signal, v_fetcher, v_on_retry, v_attempt, first_2437, _defer, _cont, _err_cont));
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
              const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73919_2adefer__try_2f537(_cont_param, _defer));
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__6(_payload, v_path, v_signal, v_fetcher, v_on_retry, v_attempt, first_2437, _defer, _cont, _err_cont);
            continue _L;
          }
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73919_2adefer__try_2f537(_err, _defer);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const first_2437$2 = _State_2._6;
        const v_attempt$2 = _State_2._5;
        const v_on_retry$2 = _State_2._4;
        const v_fetcher$2 = _State_2._3;
        const v_signal$2 = _State_2._2;
        const v_path$2 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73911_2awhile__1(v_path$2, v_signal$2, v_fetcher$2, v_on_retry$2, v_attempt$2, first_2437$2, _cont$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _$42$defer_try$47$537 = _state$2;
        const _defer$2 = _$42$defer_try$47$537._1;
        const _err$2 = _$42$defer_try$47$537._0;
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
        const first_2437$3 = _State_4._6;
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__2(_cont_param, v_path$3, v_signal$3, v_fetcher$3, v_on_retry$3, v_attempt$3, first_2437$3, _cont$3, _err_cont$3);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$4 = _State_5._9;
        const _cont$4 = _State_5._8;
        const _defer$4 = _State_5._7;
        const first_2437$4 = _State_5._6;
        const v_attempt$4 = _State_5._5;
        const v_on_retry$4 = _State_5._4;
        const v_fetcher$4 = _State_5._3;
        const v_signal$4 = _State_5._2;
        const v_path$4 = _State_5._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__4(undefined, v_path$4, v_signal$4, v_fetcher$4, v_on_retry$4, v_attempt$4, first_2437$4, _defer$4, _cont$4, _err_cont$4);
        continue _L;
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$5 = _State_6._9;
        const _cont$5 = _State_6._8;
        const _defer$5 = _State_6._7;
        const first_2437$5 = _State_6._6;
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__4(undefined, v_path$5, v_signal$5, v_fetcher$5, v_on_retry$5, v_attempt$5, first_2437$5, _defer$5, _cont$5, _err_cont$5);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73919_2adefer__try_2f537(_err$3, _defer$5);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73919_2adefer__try_2f537(_err$3, _defer$5);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73919_2adefer__try_2f537(_err$5, _defer$5);
              continue _L;
            }
            const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param$3) => {
              let _err$6;
              _L$6: {
                const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__5(_cont_param$3, v_path$5, v_signal$5, v_fetcher$5, v_on_retry$5, v_attempt$5, first_2437$5, _defer$5, _cont$5, _err_cont$5));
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
                const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73919_2adefer__try_2f537(_cont_param$3, _defer$5));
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS7398State__5(_payload, v_path$5, v_signal$5, v_fetcher$5, v_on_retry$5, v_attempt$5, first_2437$5, _defer$5, _cont$5, _err_cont$5);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          }
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73919_2adefer__try_2f537(_err$4, _defer$5);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS922(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS923(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS924(_state) {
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14608State__0(_cont_param, v__dollar));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14608State__0(_payload, v__dollar);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS925(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS926(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$713 = _state$2;
        const _defer = _$42$defer_try$47$713._1;
        const _err = _$42$defer_try$47$713._0;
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS152719_2adefer__try_2f713(_err$2, _defer$2);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15278State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS928(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS929(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$727 = _state$2;
        const _defer = _$42$defer_try$47$727._1;
        const _err = _$42$defer_try$47$727._0;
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS157219_2adefer__try_2f727(_err$2, _defer$2);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15728State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(_state) {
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
            const _bind$10 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__0(_cont_param$3, v_download_job$2, _arg$5, _arg$6, _arg$7, _arg$8));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__0(_payload, v_download_job$2, _arg$5, _arg$6, _arg$7, _arg$8);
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
            const _bind$17 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__1(_cont_param$3, v_label_png$2, v_actor$2, v_identity_epoch$2, v_save_blob$2, v_download_job$3, v_download_actor$2, v_download_epoch$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__1(_payload, v_label_png$2, v_actor$2, v_identity_epoch$2, v_save_blob$2, v_download_job$3, v_download_actor$2, v_download_epoch$2, _cont$2, _err_cont$2);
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
            const _bind$21 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__2(_cont_param$4, v_label_png$3, v_actor$3, v_identity_epoch$3, v_save_blob$3, v_download_job$4, v_download_actor$3, v_download_epoch$3, v_img$2, _cont$3, _err_cont$3));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__2(_payload, v_label_png$3, v_actor$3, v_identity_epoch$3, v_save_blob$3, v_download_job$4, v_download_actor$3, v_download_epoch$3, v_img$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS931(_state) {
  if (_state.$tag === 0) {
    const _State_0 = _state;
    const v_poll = _State_0._74;
    const v_save_blob = _State_0._73;
    const v_reveal_details_target = _State_0._72;
    const v_send_upload = _State_0._71;
    const v_open_submission = _State_0._70;
    const v_perform = _State_0._69;
    const v_refresh = _State_0._68;
    const v_render_host_controls = _State_0._67;
    const v_sync_renewal = _State_0._66;
    const v_renewal_key = _State_0._65;
    const v_show_wall = _State_0._64;
    const v_render = _State_0._63;
    const v_open_artwork = _State_0._62;
    const v_load_artwork = _State_0._61;
    const v_request = _State_0._60;
    const v_history_request = _State_0._59;
    const v_open = _State_0._58;
    const v_active = _State_0._57;
    const v_notice = _State_0._56;
    const v_node = _State_0._55;
    const v_auth = _State_0._54;
    const v_shared_target = _State_0._53;
    const v_landing_handled = _State_0._52;
    const v_shared_target_handled = _State_0._51;
    const v_sharing = _State_0._50;
    const v_claim = _State_0._49;
    const v_fit_dialog = _State_0._48;
    const v_dialog = _State_0._47;
    const v_origin = _State_0._46;
    const v_params = _State_0._45;
    const v_save_draft = _State_0._44;
    const v_drafts = _State_0._43;
    const v_draft_event_id = _State_0._42;
    const v_presentation_key = _State_0._41;
    const v_title_auto = _State_0._40;
    const v_title_job = _State_0._39;
    const v_wall = _State_0._38;
    const v_own_wall_key = _State_0._37;
    const v_upload_draft = _State_0._36;
    const v_after_auth = _State_0._35;
    const v_draft_owner = _State_0._34;
    const v_disqualify_entry = _State_0._33;
    const v_artwork_return = _State_0._32;
    const v_download_controller = _State_0._31;
    const v_artwork_controller = _State_0._30;
    const v_artwork_url = _State_0._29;
    const v_artwork_request = _State_0._28;
    const v_refresh_error = _State_0._27;
    const v_history_key = _State_0._26;
    const v_ranking_key = _State_0._25;
    const v_identity_epoch = _State_0._24;
    const v_follow_generation = _State_0._23;
    const v_voting_dirty = _State_0._22;
    const v_review_key = _State_0._21;
    const v_review_returns = _State_0._20;
    const v_review_drafts = _State_0._19;
    const v_clock_offset = _State_0._18;
    const v_timer = _State_0._17;
    const v_refreshing = _State_0._16;
    const v_writing = _State_0._15;
    const v_pending_intent = _State_0._14;
    const v_actor = _State_0._13;
    const v_selected = _State_0._12;
    const v_state = _State_0._11;
    const v_url = _State_0._10;
    const v_endpoint = _State_0._9;
    const v__dollar = _State_0._8;
    const v_scope = _State_0._7;
    const v_label_png = _State_0._6;
    const v_csv_cell = _State_0._5;
    const v_original_image = _State_0._4;
    const v_creative_endpoint = _State_0._3;
    const v_generation_prompt = _State_0._2;
    const bindings = _State_0._1;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "archivedShareHref"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    let v_archived;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_archived = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_archived)) {
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "replace", [v_archived]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    }
    const _p$2 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
    v__dollar.val = _p$2;
    v_endpoint.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      v_endpoint.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_creative_endpoint.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
      v_endpoint.val;
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
      }
    } else {
      const _Err = _bind$4;
      const _failure = _Err._0;
      const _tmp$2 = v__dollar.val;
      const _p$3 = "notice";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$3]);
      let _tmp$3;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"));
      const _tmp$4 = v__dollar.val;
      const _p$4 = "notice";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$4]);
      let _tmp$5;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$5 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, "dataset");
      const _p$5 = "true";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "error", _p$5);
      const _tmp$7 = v__dollar.val;
      const _p$6 = "phase";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$6]);
      let _tmp$8;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$8 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$9 = _tmp$8;
      const _p$7 = "活动链接无效";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _p$7);
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    }
    const _p$3 = (v_path) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_path, v_endpoint.val]), "href");
    v_url.val = _p$3;
    v_state.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _p$4 = "";
    v_selected.val = _p$4;
    const _p$5 = "";
    v_actor.val = _p$5;
    v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_writing.val = false;
    v_refreshing.val = false;
    v_timer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_clock_offset.val = 0;
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    let _tmp$2;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$2 = _ok._0;
    } else {
      return _bind$5;
    }
    v_review_drafts.val = _tmp$2;
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    let _tmp$3;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$3 = _ok._0;
    } else {
      return _bind$6;
    }
    v_review_returns.val = _tmp$3;
    const _p$6 = "";
    v_review_key.val = _p$6;
    v_voting_dirty.val = false;
    v_follow_generation.val = false;
    v_identity_epoch.val = 0;
    const _p$7 = "";
    v_ranking_key.val = _p$7;
    const _p$8 = "";
    v_history_key.val = _p$8;
    const _p$9 = "";
    v_refresh_error.val = _p$9;
    v_artwork_request.val = 0;
    const _p$10 = "";
    v_artwork_url.val = _p$10;
    v_artwork_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_download_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_artwork_return.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _p$11 = "";
    v_disqualify_entry.val = _p$11;
    const _p$12 = "visitor";
    v_draft_owner.val = _p$12;
    const _p$13 = "";
    v_after_auth.val = _p$13;
    v_upload_draft.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _p$14 = "";
    v_own_wall_key.val = _p$14;
    const _p$15 = "auto";
    v_wall.val = _p$15;
    const _p$16 = "";
    v_title_job.val = _p$16;
    v_title_auto.val = false;
    const _p$17 = "";
    v_presentation_key.val = _p$17;
    const _p$18 = "";
    v_draft_event_id.val = _p$18;
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "scopedDraftStore");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_endpoint.val, "href");
    const _tmp$6 = v_draft_event_id.val;
    const _p$19 = (v_message) => {
      const _tmp$7 = v_notice.val;
      const _p$20 = "draft-notice";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_message, true, _p$20]);
    };
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_tmp$5, _tmp$6, _p$19]);
    let _tmp$7;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$7 = _ok._0;
    } else {
      return _bind$7;
    }
    v_drafts.val = _tmp$7;
    const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    let _tmp$8;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$8 = _ok._0;
    } else {
      return _bind$8;
    }
    v_params.val = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, "searchParams");
    const _tmp$9 = v_params.val;
    const _p$20 = "source";
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "get", [_p$20]);
    let _tmp$10;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$10 = _ok._0;
    } else {
      return _bind$9;
    }
    v_origin.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_tmp$10, () => {
      const _p$21 = "activity-direct";
      return _p$21;
    });
    const _tmp$11 = v_params.val;
    const _p$21 = "entry";
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "has", [_p$21]);
    let _tmp$12;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$12 = _ok._0;
    } else {
      return _bind$10;
    }
    const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$12);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "watchVenue");
      const _tmp$14 = v_scope.val;
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$23 = "./";
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$15, [_p$23, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
      let _tmp$16;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$16 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$17 = _tmp$16;
      const _p$24 = (v_visit) => {
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "showVisit");
        const _tmp$19 = v__dollar.val;
        const _p$25 = "shop-window";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$25]), v_visit]);
      };
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_tmp$14, _tmp$17, _p$24]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
    }
    const _tmp$13 = v__dollar.val;
    const _p$23 = "showcase";
    const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$23]);
    let _tmp$14;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$14 = _ok._0;
    } else {
      return _bind$11;
    }
    const _tmp$15 = _tmp$14;
    const _p$24 = () => {
      const _tmp$16 = v__dollar.val;
      const _p$25 = "retain-consent";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$25]);
      const _tmp$18 = v_params.val;
      const _p$26 = "activity";
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "has", [_p$26]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => {
        const _tmp$19 = v__dollar.val;
        const _p$28 = "showcase";
        const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$28]), "checked"));
        return _p$29;
      }));
      const _tmp$19 = v__dollar.val;
      const _p$28 = "retain";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$28]), "checked", false);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "onchange", _p$24);
    const _tmp$16 = v__dollar.val;
    const _p$25 = "shop-consent";
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$16, [_p$25]);
    let _tmp$17;
    if (_bind$12.$tag === 1) {
      const _ok = _bind$12;
      _tmp$17 = _ok._0;
    } else {
      return _bind$12;
    }
    const _tmp$18 = _tmp$17;
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "pathname");
    const _p$26 = "coffee-week";
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "includes", [_p$26]);
    let _tmp$20;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _tmp$20 = _ok._0;
    } else {
      return _bind$13;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "hidden", _tmp$20);
    const _tmp$21 = v_params.val;
    const _p$27 = "activity";
    const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "has", [_p$27]);
    let _tmp$22;
    if (_bind$14.$tag === 1) {
      const _ok = _bind$14;
      _tmp$22 = _ok._0;
    } else {
      return _bind$14;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$22)) {
      const _tmp$23 = v__dollar.val;
      const _p$28 = "shop-consent";
      const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$23, [_p$28]);
      let _tmp$24;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$24 = _ok._0;
      } else {
        return _bind$15;
      }
      const _tmp$25 = _tmp$24;
      const _p$29 = "span";
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$25, "querySelector", [_p$29]);
      let _tmp$26;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _tmp$26 = _ok._0;
      } else {
        return _bind$16;
      }
      const _tmp$27 = _tmp$26;
      const _p$30 = "也在本期现场大屏展出";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "textContent", _p$30);
      const _tmp$28 = v__dollar.val;
      const _p$31 = "previous-round";
      const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$28, [_p$31]);
      let _tmp$29;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _tmp$29 = _ok._0;
      } else {
        return _bind$17;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "hidden", true);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$32 = ".prize-preview";
      const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$30, "querySelector", [_p$32]);
      let _tmp$31;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _tmp$31 = _ok._0;
      } else {
        return _bind$18;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "hidden", true);
    }
    const _tmp$23 = v_params.val;
    const _p$28 = "wall";
    const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "get", [_p$28]);
    let _tmp$24;
    if (_bind$15.$tag === 1) {
      const _ok = _bind$15;
      _tmp$24 = _ok._0;
    } else {
      return _bind$15;
    }
    const _tmp$25 = _tmp$24;
    const _p$29 = "mine";
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$25, _p$29);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
      const _p$31 = "mine";
      v_wall.val = _p$31;
      v_wall.val;
    }
    const _tmp$26 = v_params.val;
    const _p$31 = "source";
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$26, "get", [_p$31]);
    let _tmp$27;
    if (_bind$16.$tag === 1) {
      const _ok = _bind$16;
      _tmp$27 = _ok._0;
    } else {
      return _bind$16;
    }
    const _tmp$28 = _tmp$27;
    const _p$32 = "street-cafe";
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$28, _p$32);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$34 = ".town-link";
      const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$29, "querySelector", [_p$34]);
      let v_back;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        v_back = _ok._0;
      } else {
        return _bind$17;
      }
      const _p$35 = "./?view=living-room&place=cafe&community=0";
      let _tmp$30;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_scope.val)) {
        const _p$36 = "&";
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$36, _M0FP36vectie14moontown_2dweb6bridge3get(v_scope.val, "key"));
        const _p$37 = "=";
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$31, _p$37);
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_scope.val, "value")]);
        let _tmp$33;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$33 = _ok._0;
        } else {
          return _bind$18;
        }
        _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$32, _tmp$33);
      } else {
        const _p$36 = "";
        _tmp$30 = _p$36;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_back, "href", _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, _tmp$30));
      const _p$36 = "aria-label";
      const _p$37 = "回到咖啡亭";
      const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_back, "setAttribute", [_p$36, _p$37]);
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _ok._0;
      } else {
        return _bind$18;
      }
      const _p$38 = "span:last-child";
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_back, "querySelector", [_p$38]);
      let _tmp$31;
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _tmp$31 = _ok._0;
      } else {
        return _bind$19;
      }
      const _tmp$32 = _tmp$31;
      const _p$39 = "咖啡亭";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "textContent", _p$39);
    }
    const _tmp$29 = v__dollar.val;
    const _p$34 = "submit-dialog";
    const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$29, [_p$34]);
    let _tmp$30;
    if (_bind$17.$tag === 1) {
      const _ok = _bind$17;
      _tmp$30 = _ok._0;
    } else {
      return _bind$17;
    }
    v_dialog.val = _tmp$30;
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "coffeeClaim");
    const _tmp$32 = { _0: "fitDialog", _1: v_fit_dialog.val };
    const _p$35 = () => _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val);
    const _tmp$33 = { _0: "now", _1: _p$35 };
    const _p$36 = () => {
      const _tmp$34 = v_show_wall.val;
      const _p$37 = "mine";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$37]);
      const _tmp$35 = v__dollar.val;
      const _p$38 = "own-wall";
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$38]);
      const _p$39 = "button";
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "querySelector", [_p$39]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$31, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, _tmp$33, { _0: "onDone", _1: _p$36 }], 3))]);
    let _tmp$34;
    if (_bind$18.$tag === 1) {
      const _ok = _bind$18;
      _tmp$34 = _ok._0;
    } else {
      return _bind$18;
    }
    v_claim.val = _tmp$34;
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "coffeeShare");
    const _p$37 = () => v_state.val;
    const _tmp$36 = { _0: "getState", _1: _p$37 };
    const _tmp$37 = { _0: "fitDialog", _1: v_fit_dialog.val };
    const _p$38 = () => _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val);
    const _tmp$38 = { _0: "now", _1: _p$38 };
    const _p$39 = (v_id) => {
      const _tmp$39 = v_url.val;
      const _p$40 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}/preview`;
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$40]);
    };
    const _tmp$39 = { _0: "imageUrl", _1: _p$39 };
    const _p$40 = (v_path, v_signal) => {
      const _tmp$40 = v_original_image.val;
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
      const _p$41 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_path, _tmp$41, _p$41, v_signal]);
    };
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$35, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$36, _tmp$37, _tmp$38, _tmp$39, { _0: "loadImage", _1: _p$40 }, { _0: "labelPng", _1: v_label_png.val }], 6))]);
    let _tmp$40;
    if (_bind$19.$tag === 1) {
      const _ok = _bind$19;
      _tmp$40 = _ok._0;
    } else {
      return _bind$19;
    }
    v_sharing.val = _tmp$40;
    const v_title_variant = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    v_shared_target_handled.val = false;
    v_landing_handled.val = false;
    const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    let _tmp$41;
    if (_bind$20.$tag === 1) {
      const _ok = _bind$20;
      _tmp$41 = _ok._0;
    } else {
      return _bind$20;
    }
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$41, "searchParams");
    const _p$41 = "entry";
    const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$42, "get", [_p$41]);
    let _tmp$43;
    if (_bind$21.$tag === 1) {
      const _ok = _bind$21;
      _tmp$43 = _ok._0;
    } else {
      return _bind$21;
    }
    v_shared_target.val = _tmp$43;
    const _tmp$44 = v__dollar.val;
    const _p$42 = "claim-group";
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$44, [_p$42]);
    let _tmp$45;
    if (_bind$22.$tag === 1) {
      const _ok = _bind$22;
      _tmp$45 = _ok._0;
    } else {
      return _bind$22;
    }
    const _tmp$46 = _tmp$45;
    const _p$43 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_claim.val, "open", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "onclick", _p$43);
    const _tmp$47 = v__dollar.val;
    const _p$44 = "my-works-link";
    const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$47, [_p$44]);
    let _tmp$48;
    if (_bind$23.$tag === 1) {
      const _ok = _bind$23;
      _tmp$48 = _ok._0;
    } else {
      return _bind$23;
    }
    const _tmp$49 = _tmp$48;
    const _p$45 = () => {
      const _tmp$50 = v_show_wall.val;
      const _p$46 = "mine";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [_p$46]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "onclick", _p$45);
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "coffeeAuth");
    const _tmp$51 = v__dollar.val;
    const _p$46 = "login";
    const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$51, [_p$46]);
    let _tmp$52;
    if (_bind$24.$tag === 1) {
      const _ok = _bind$24;
      _tmp$52 = _ok._0;
    } else {
      return _bind$24;
    }
    const _tmp$53 = { _0: "loginUrl", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$52, "href") };
    const _tmp$54 = { _0: "fitDialog", _1: v_fit_dialog.val };
    const _p$47 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      v_identity_epoch.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_identity_epoch.val, 1);
      v_identity_epoch.val;
      const _arg = v_render.val;
      const _tmp$55 = v_request.val;
      const _p$48 = "mine";
      const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$55, [_p$48]);
      let _tmp$56;
      if (_bind$25.$tag === 1) {
        const _ok = _bind$25;
        _tmp$56 = _ok._0;
      } else {
        return _bind$25;
      }
      const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$56, (_cont_param) => {
        let _err;
        _L: {
          const _bind$27 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14208State__0(_cont_param, v__dollar, v_selected, v_actor, v_after_auth, v_notice, v_show_wall, v_open_submission, _arg));
          let _tmp$57;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _tmp$57 = _ok._0;
          } else {
            const _err$2 = _bind$27;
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
      if (_bind$26.$tag === 1) {
        const _ok = _bind$26;
        _tmp$57 = _ok._0;
      } else {
        return _bind$26;
      }
      const _tmp$58 = _tmp$57;
      if (_tmp$58.$tag === 1) {
        const _Some = _tmp$58;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14208State__0(_payload, v__dollar, v_selected, v_actor, v_after_auth, v_notice, v_show_wall, v_open_submission, _arg));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$50, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$53, _tmp$54, { _0: "onSignedIn", _1: _p$47 }], 3))]);
    let _tmp$55;
    if (_bind$25.$tag === 1) {
      const _ok = _bind$25;
      _tmp$55 = _ok._0;
    } else {
      return _bind$25;
    }
    v_auth.val = _tmp$55;
    const _tmp$56 = v__dollar.val;
    const _p$48 = "login";
    const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$56, [_p$48]);
    let _tmp$57;
    if (_bind$26.$tag === 1) {
      const _ok = _bind$26;
      _tmp$57 = _ok._0;
    } else {
      return _bind$26;
    }
    const _tmp$58 = _tmp$57;
    const _p$49 = "click";
    const _p$50 = (v_event) => {
      const _p$51 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$58, "addEventListener", [_p$49, _p$50]);
    if (_bind$27.$tag === 1) {
      const _ok = _bind$27;
      _ok._0;
    } else {
      return _bind$27;
    }
    const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "visualViewport");
    const _p$51 = "resize";
    const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$59, "addEventListener", [_p$51, v_fit_dialog.val]);
    if (_bind$28.$tag === 1) {
      const _ok = _bind$28;
      _ok._0;
    } else {
      return _bind$28;
    }
    const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "visualViewport");
    const _p$52 = "scroll";
    const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$60, "addEventListener", [_p$52, v_fit_dialog.val]);
    if (_bind$29.$tag === 1) {
      const _ok = _bind$29;
      _ok._0;
    } else {
      return _bind$29;
    }
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$53 = "resize";
    const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$61, "addEventListener", [_p$53, v_fit_dialog.val]);
    if (_bind$30.$tag === 1) {
      const _ok = _bind$30;
      _ok._0;
    } else {
      return _bind$30;
    }
    const _p$54 = (v_tag, v_text, v_class_name) => {
      const v_element = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createElement", [v_tag]);
      const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_text, _M0FP36vectie14moontown_2dweb6bridge7missing);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "textContent", v_text);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_class_name)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "className", v_class_name);
      }
      return v_element;
    };
    v_node.val = _p$54;
    const _p$55 = (v_message, arg_1, arg_2) => {
      const v_error = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
      const v_target = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
        const _p$56 = "notice";
        return _p$56;
      });
      const _p$56 = "notice";
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_target, _p$56);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$57, () => {
        const _p$58 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_error);
        return _p$58;
      }), () => {
        const _p$58 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_message);
        return _p$58;
      }))) {
        const _p$58 = "";
        v_refresh_error.val = _p$58;
        v_refresh_error.val;
      }
      const v_surface = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_target]);
      const _p$58 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_surface);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "textContent", v_message);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_surface, "dataset"), "error", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_error]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_notice.val = _p$55;
    const _p$56 = () => {
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations");
      const _p$57 = (v_job) => {
        const _p$58 = "queued";
        const _p$59 = "running";
        const _p$60 = "needs_reconcile";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$58, _p$59, _p$60]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$62, "some", [_p$57]);
    };
    v_active.val = _p$56;
    const _p$57 = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_state.val, () => {
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "opens_ms")]), ">=");
      return _p$58;
    }), () => {
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "deadline_ms")]), "<");
      return _p$58;
    });
    v_open.val = _p$57;
    v_history_request.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    const _tmp$62 = v__dollar.val;
    const _p$58 = "retry-artwork";
    const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$62, [_p$58]);
    let _tmp$63;
    if (_bind$31.$tag === 1) {
      const _ok = _bind$31;
      _tmp$63 = _ok._0;
    } else {
      return _bind$31;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$63, "onclick", v_load_artwork.val);
    const _tmp$64 = v__dollar.val;
    const _p$59 = "open-result-image";
    const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$64, [_p$59]);
    let _tmp$65;
    if (_bind$32.$tag === 1) {
      const _ok = _bind$32;
      _tmp$65 = _ok._0;
    } else {
      return _bind$32;
    }
    const _tmp$66 = _tmp$65;
    const _p$60 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected.val)) {
        const _tmp$67 = v_open_artwork.val;
        const _tmp$68 = v_selected.val;
        const _p$61 = "生成作品";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [_tmp$68, _p$61]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$66, "onclick", _p$60);
    const _tmp$67 = v__dollar.val;
    const _p$61 = "wall-public";
    const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$67, [_p$61]);
    let _tmp$68;
    if (_bind$33.$tag === 1) {
      const _ok = _bind$33;
      _tmp$68 = _ok._0;
    } else {
      return _bind$33;
    }
    const _tmp$69 = _tmp$68;
    const _p$62 = () => {
      const _tmp$70 = v_show_wall.val;
      const _p$63 = "public";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [_p$63]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$69, "onclick", _p$62);
    const _tmp$70 = v__dollar.val;
    const _p$63 = "wall-mine";
    const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$70, [_p$63]);
    let _tmp$71;
    if (_bind$34.$tag === 1) {
      const _ok = _bind$34;
      _tmp$71 = _ok._0;
    } else {
      return _bind$34;
    }
    const _tmp$72 = _tmp$71;
    const _p$64 = () => {
      const _tmp$73 = v_show_wall.val;
      const _p$65 = "mine";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [_p$65]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$72, "onclick", _p$64);
    const _p$65 = "";
    v_renewal_key.val = _p$65;
    const _tmp$73 = v__dollar.val;
    const _p$66 = "recap";
    const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$73, [_p$66]);
    let _tmp$74;
    if (_bind$35.$tag === 1) {
      const _ok = _bind$35;
      _tmp$74 = _ok._0;
    } else {
      return _bind$35;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$74, "ontoggle", v_sync_renewal.val);
    const _tmp$75 = v__dollar.val;
    const _p$67 = "save-recap";
    const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$75, [_p$67]);
    let _tmp$76;
    if (_bind$36.$tag === 1) {
      const _ok = _bind$36;
      _tmp$76 = _ok._0;
    } else {
      return _bind$36;
    }
    const _tmp$77 = _tmp$76;
    const _p$68 = () => {
      const v_rows = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "recapLines"), [v_state.val]);
      const _p$69 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_rows, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$69)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$70 = "活动复盘草稿 · ";
      const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_p$70, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "name"))]);
      const _p$71 = "来源 ";
      const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$71, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "id"));
      const _p$72 = " · 版本 ";
      const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$78, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$79, _p$72), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision"))]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_rows])]));
      const _p$73 = "\n";
      const v_text = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$80, "join", [_p$73]);
      const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge6global("Blob");
      const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge4list([v_text]);
      const _p$74 = "text/plain;charset=utf-8";
      const v_href = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$81, "createObjectURL", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$82, [_tmp$83, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$74 }], 1))])]);
      const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$75 = "a";
      const v_link = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$84, "createElement", [_p$75]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", v_href);
      const _p$76 = "recap-";
      const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$76, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "id"));
      const _p$77 = ".txt";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "download", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$85, _p$77));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_link, "click", []);
      const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
      const _p$78 = () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [v_href]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$78, 5000]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$77, "onclick", _p$68);
    const _tmp$78 = v__dollar.val;
    const _p$69 = "prompt";
    const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$78, [_p$69]);
    let _tmp$79;
    if (_bind$37.$tag === 1) {
      const _ok = _bind$37;
      _tmp$79 = _ok._0;
    } else {
      return _bind$37;
    }
    const _tmp$80 = _tmp$79;
    const _p$70 = "input";
    const _p$71 = () => {
      const _tmp$81 = v__dollar.val;
      const _p$72 = "prompt-count";
      const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [_p$72]);
      const _tmp$83 = v__dollar.val;
      const _p$73 = "prompt";
      const _p$74 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$73]), "value"), "length"))} / 2000`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$82, "textContent", _p$74);
      const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$75 = "[data-prompt]";
      const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$84, "querySelectorAll", [_p$75]);
      const _p$76 = (v_button) => {
        const _p$77 = "aria-pressed";
        const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
        const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "prompt");
        const _tmp$88 = v__dollar.val;
        const _p$78 = "prompt";
        const _p$79 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$87, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [_p$78]), "value"));
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$77, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$79])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$85, "forEach", [_p$76]);
      v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_pending_intent.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$80, "addEventListener", [_p$70, _p$71]);
    if (_bind$38.$tag === 1) {
      const _ok = _bind$38;
      _ok._0;
    } else {
      return _bind$38;
    }
    const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$72 = "[data-prompt]";
    const _bind$39 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$81, "querySelectorAll", [_p$72]);
    let _tmp$82;
    if (_bind$39.$tag === 1) {
      const _ok = _bind$39;
      _tmp$82 = _ok._0;
    } else {
      return _bind$39;
    }
    const _tmp$83 = _tmp$82;
    const _p$73 = (v_button) => {
      const _p$74 = () => {
        const _tmp$84 = v__dollar.val;
        const _p$75 = "prompt";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$84, [_p$75]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "prompt"));
        const _tmp$85 = v__dollar.val;
        const _p$76 = "prompt";
        const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [_p$76]);
        const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge6global("Event");
        const _p$77 = "input";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$86, "dispatchEvent", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$87, [_p$77])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$74);
    };
    const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$83, "forEach", [_p$73]);
    if (_bind$40.$tag === 1) {
      const _ok = _bind$40;
      _ok._0;
    } else {
      return _bind$40;
    }
    const _tmp$84 = v__dollar.val;
    const _p$74 = "create-form";
    const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$84, [_p$74]);
    let _tmp$85;
    if (_bind$41.$tag === 1) {
      const _ok = _bind$41;
      _tmp$85 = _ok._0;
    } else {
      return _bind$41;
    }
    const _tmp$86 = _tmp$85;
    const _p$75 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$42.$tag === 1) {
        const _ok = _bind$42;
        _ok._0;
      } else {
        return _bind$42;
      }
      const _tmp$87 = v_generation_prompt.val;
      const _tmp$88 = v__dollar.val;
      const _p$76 = "prompt";
      const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$88, [_p$76]);
      let _tmp$89;
      if (_bind$43.$tag === 1) {
        const _ok = _bind$43;
        _tmp$89 = _ok._0;
      } else {
        return _bind$43;
      }
      const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$87, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$89, "value"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event")]);
      let v_prompt;
      if (_bind$44.$tag === 1) {
        const _ok = _bind$44;
        v_prompt = _ok._0;
      } else {
        return _bind$44;
      }
      const _tmp$90 = v__dollar.val;
      const _p$77 = "prompt";
      const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$90, [_p$77]);
      let _tmp$91;
      if (_bind$45.$tag === 1) {
        const _ok = _bind$45;
        _tmp$91 = _ok._0;
      } else {
        return _bind$45;
      }
      const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$91, "value"), "trim", []);
      let _tmp$92;
      if (_bind$46.$tag === 1) {
        const _ok = _bind$46;
        _tmp$92 = _ok._0;
      } else {
        return _bind$46;
      }
      const _p$78 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$92);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$78)) {
        const _tmp$93 = v__dollar.val;
        const _p$79 = "prompt";
        const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$93, [_p$79]);
        let _tmp$94;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$94 = _ok._0;
        } else {
          return _bind$47;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$94, "value", v_prompt);
        const _tmp$95 = v__dollar.val;
        const _p$80 = "prompt";
        const _bind$48 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$95, [_p$80]);
        let _tmp$96;
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _tmp$96 = _ok._0;
        } else {
          return _bind$48;
        }
        const _tmp$97 = _tmp$96;
        const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge6global("Event");
        const _p$81 = "input";
        const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$98, [_p$81]);
        let _tmp$99;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$99 = _ok._0;
        } else {
          return _bind$49;
        }
        const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$97, "dispatchEvent", [_tmp$99]);
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _ok._0;
        } else {
          return _bind$50;
        }
      }
      const _tmp$93 = v__dollar.val;
      const _p$79 = "prompt";
      const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$93, [_p$79]);
      let _tmp$94;
      if (_bind$47.$tag === 1) {
        const _ok = _bind$47;
        _tmp$94 = _ok._0;
      } else {
        return _bind$47;
      }
      const _bind$48 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$94, "blur", []);
      if (_bind$48.$tag === 1) {
        const _ok = _bind$48;
        _ok._0;
      } else {
        return _bind$48;
      }
      v_follow_generation.val = true;
      v_follow_generation.val;
      const _p$80 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending_intent.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$80, () => {
        const _p$81 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_pending_intent.val, "prompt"), v_prompt);
        return _p$81;
      }))) {
        const _tmp$95 = { _0: "prompt", _1: v_prompt };
        const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []);
        let _tmp$96;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$96 = _ok._0;
        } else {
          return _bind$49;
        }
        v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$95, { _0: "intent", _1: _tmp$96 }], 2));
        v_pending_intent.val;
      }
      const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft.val, []);
      if (_bind$49.$tag === 1) {
        const _ok = _bind$49;
        _ok._0;
      } else {
        return _bind$49;
      }
      const _tmp$95 = v_perform.val;
      const _p$81 = "generate";
      const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$95, [_p$81, v_pending_intent.val]);
      let _tmp$96;
      if (_bind$50.$tag === 1) {
        const _ok = _bind$50;
        _tmp$96 = _ok._0;
      } else {
        return _bind$50;
      }
      const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$96, (_cont_param) => {
        let _err;
        _L: {
          const _bind$52 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14438State__0(_cont_param, v_pending_intent, v_follow_generation, v_save_draft));
          let _tmp$97;
          if (_bind$52.$tag === 1) {
            const _ok = _bind$52;
            _tmp$97 = _ok._0;
          } else {
            const _err$2 = _bind$52;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$98 = _tmp$97;
          if (_tmp$98.$tag === 1) {
            const _Some = _tmp$98;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$97;
      if (_bind$51.$tag === 1) {
        const _ok = _bind$51;
        _tmp$97 = _ok._0;
      } else {
        return _bind$51;
      }
      const _tmp$98 = _tmp$97;
      if (_tmp$98.$tag === 1) {
        const _Some = _tmp$98;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14438State__0(_payload, v_pending_intent, v_follow_generation, v_save_draft));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$86, "onsubmit", _p$75);
    const _tmp$87 = v__dollar.val;
    const _p$76 = "choose";
    const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$87, [_p$76]);
    let _tmp$88;
    if (_bind$42.$tag === 1) {
      const _ok = _bind$42;
      _tmp$88 = _ok._0;
    } else {
      return _bind$42;
    }
    const _tmp$89 = _tmp$88;
    const _p$77 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      const _p$78 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$78)) {
        const _p$79 = "submit";
        v_after_auth.val = _p$79;
        v_after_auth.val;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_submission.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$89, "onclick", _p$77);
    const _tmp$90 = v__dollar.val;
    const _p$78 = "entry-title";
    const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$90, [_p$78]);
    let _tmp$91;
    if (_bind$43.$tag === 1) {
      const _ok = _bind$43;
      _tmp$91 = _ok._0;
    } else {
      return _bind$43;
    }
    const _tmp$92 = _tmp$91;
    const _p$79 = "input";
    const _p$80 = () => {
      v_title_auto.val = false;
      v_title_auto.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$92, "addEventListener", [_p$79, _p$80]);
    if (_bind$44.$tag === 1) {
      const _ok = _bind$44;
      _ok._0;
    } else {
      return _bind$44;
    }
    const _tmp$93 = v__dollar.val;
    const _p$81 = "display-name";
    const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$93, [_p$81]);
    let _tmp$94;
    if (_bind$45.$tag === 1) {
      const _ok = _bind$45;
      _tmp$94 = _ok._0;
    } else {
      return _bind$45;
    }
    const _tmp$95 = _tmp$94;
    const _p$82 = "input";
    const _p$83 = () => {
      const _tmp$96 = v_drafts.val;
      const _tmp$97 = v_actor.val;
      const _tmp$98 = v__dollar.val;
      const _p$84 = "display-name";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$96, "writeNickname", [_tmp$97, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$98, [_p$84]), "value")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$95, "addEventListener", [_p$82, _p$83]);
    if (_bind$46.$tag === 1) {
      const _ok = _bind$46;
      _ok._0;
    } else {
      return _bind$46;
    }
    const _tmp$96 = v__dollar.val;
    const _p$84 = "suggest-title";
    const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$96, [_p$84]);
    let _tmp$97;
    if (_bind$47.$tag === 1) {
      const _ok = _bind$47;
      _tmp$97 = _ok._0;
    } else {
      return _bind$47;
    }
    const _tmp$98 = _tmp$97;
    const _p$85 = () => {
      const _tmp$99 = v__dollar.val;
      const _p$86 = "entry-title";
      const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$99, [_p$86]);
      const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "suggestedTitle");
      const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations");
      const _p$87 = (v_job) => {
        const _p$88 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id"), v_selected.val);
        return _p$88;
      };
      const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$102, "find", [_p$87]), "prompt"), () => {
        const _p$88 = "";
        return _p$88;
      });
      v_title_variant.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_title_variant.val, 1);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$100, "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$101, [_tmp$103, v_title_variant.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event")]));
      v_title_auto.val = true;
      v_title_auto.val;
      v_title_job.val = v_selected.val;
      v_title_job.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$98, "onclick", _p$85);
    const _tmp$99 = v__dollar.val;
    const _p$86 = "retry-create";
    const _bind$48 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$99, [_p$86]);
    let _tmp$100;
    if (_bind$48.$tag === 1) {
      const _ok = _bind$48;
      _tmp$100 = _ok._0;
    } else {
      return _bind$48;
    }
    const _tmp$101 = _tmp$100;
    const _p$87 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$101, "onclick", _p$87);
    const _tmp$102 = v__dollar.val;
    const _p$88 = "draft-toggle";
    const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$102, [_p$88]);
    let _tmp$103;
    if (_bind$49.$tag === 1) {
      const _ok = _bind$49;
      _tmp$103 = _ok._0;
    } else {
      return _bind$49;
    }
    const _tmp$104 = _tmp$103;
    const _p$89 = () => {
      const _tmp$105 = v__dollar.val;
      const _p$90 = "create-form";
      const v_show = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$105, [_p$90]), "hidden");
      const _tmp$106 = v__dollar.val;
      const _p$91 = "create-form";
      const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$106, [_p$91]);
      const _p$92 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_show);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$107, "hidden", _p$92);
      const _tmp$108 = v__dollar.val;
      const _p$93 = "draft-toggle";
      const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$108, [_p$93]);
      const _p$94 = "aria-expanded";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$109, "setAttribute", [_p$94, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_show])]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_show)) {
        const _tmp$110 = v__dollar.val;
        const _p$95 = "prompt";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$110, [_p$95]), "focus", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$104, "onclick", _p$89);
    const _tmp$105 = v__dollar.val;
    const _p$90 = "choose-upload";
    const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$105, [_p$90]);
    let _tmp$106;
    if (_bind$50.$tag === 1) {
      const _ok = _bind$50;
      _tmp$106 = _ok._0;
    } else {
      return _bind$50;
    }
    const _tmp$107 = _tmp$106;
    const _p$91 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      const _p$92 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$92)) {
        const _p$93 = "upload";
        v_after_auth.val = _p$93;
        v_after_auth.val;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_upload_draft.val)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_send_upload.val, []);
        } else {
          const _tmp$108 = v__dollar.val;
          const _p$93 = "upload-file";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$108, [_p$93]), "click", []);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$107, "onclick", _p$91);
    const _tmp$108 = v__dollar.val;
    const _p$92 = "replace-upload";
    const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$108, [_p$92]);
    let _tmp$109;
    if (_bind$51.$tag === 1) {
      const _ok = _bind$51;
      _tmp$109 = _ok._0;
    } else {
      return _bind$51;
    }
    const _tmp$110 = _tmp$109;
    const _p$93 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_actor.val, () => {
        const _p$94 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val);
        return _p$94;
      }))) {
        const _tmp$111 = v__dollar.val;
        const _p$94 = "upload-file";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$111, [_p$94]), "click", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$110, "onclick", _p$93);
    const _tmp$111 = v__dollar.val;
    const _p$94 = "upload-file";
    const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$111, [_p$94]);
    let _tmp$112;
    if (_bind$52.$tag === 1) {
      const _ok = _bind$52;
      _tmp$112 = _ok._0;
    } else {
      return _bind$52;
    }
    const _tmp$113 = _tmp$112;
    const _p$95 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_match = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$114 = v__dollar.val;
      const _p$96 = "upload-file";
      const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$114, [_p$96]);
      let _tmp$115;
      if (_bind$53.$tag === 1) {
        const _ok = _bind$53;
        _tmp$115 = _ok._0;
      } else {
        return _bind$53;
      }
      const v_file = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$115, "files"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$97 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_file);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$97)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$54 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "name"), "toLowerCase", []);
      let _tmp$116;
      if (_bind$54.$tag === 1) {
        const _ok = _bind$54;
        _tmp$116 = _ok._0;
      } else {
        return _bind$54;
      }
      const _tmp$117 = _tmp$116;
      const _tmp$118 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$98 = "\\.(png|jpe?g|webp)$";
      const _p$99 = "";
      const _bind$55 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$117, "match", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$118, [_p$98, _p$99])]);
      let _tmp$119;
      if (_bind$55.$tag === 1) {
        const _ok = _bind$55;
        _tmp$119 = _ok._0;
      } else {
        return _bind$55;
      }
      v_match.val = _tmp$119;
      let v_type;
      const _tmp$120 = _M0FP36vectie14moontown_2dweb6bridge3get(v_match.val, _M0FP36vectie14moontown_2dweb6bridge4text(1));
      const _p$100 = "png";
      const _p$101 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$120, _p$100);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$101)) {
        const _p$102 = "image/png";
        v_type = _p$102;
      } else {
        const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge3get(v_match.val, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$102 = "webp";
        const _p$103 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$121, _p$102);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$103)) {
          const _p$104 = "image/webp";
          v_type = _p$104;
        } else {
          const _p$104 = "image/jpeg";
          v_type = _p$104;
        }
      }
      const _p$102 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_match.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$102, () => {
        const _p$103 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "size"), 32, "<");
        return _p$103;
      }), () => {
        const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "size");
        const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(8) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$104 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$103) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$105 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$121, _p$104, ">");
        return _p$105;
      }), () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "type"), () => {
        const _p$103 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "type"), v_type);
        return _p$103;
      })))) {
        const _tmp$121 = v_notice.val;
        const _p$103 = "请选择 8 MB 以内的 PNG、JPG 或静态 WebP 图片。";
        const _p$104 = "upload-notice";
        const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$121, [_p$103, true, _p$104]);
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _ok._0;
        } else {
          return _bind$56;
        }
        const _tmp$122 = v__dollar.val;
        const _p$105 = "upload-file";
        const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$122, [_p$105]);
        let _tmp$123;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$123 = _ok._0;
        } else {
          return _bind$57;
        }
        const _tmp$124 = _tmp$123;
        const _p$106 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$124, "value", _p$106);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$121 = { _0: "file", _1: v_file };
      const _tmp$122 = { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "name") };
      const _tmp$123 = { _0: "type", _1: v_type };
      const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []);
      let _tmp$124;
      if (_bind$56.$tag === 1) {
        const _ok = _bind$56;
        _tmp$124 = _ok._0;
      } else {
        return _bind$56;
      }
      v_upload_draft.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$121, _tmp$122, _tmp$123, { _0: "intent", _1: _tmp$124 }], 4));
      v_upload_draft.val;
      const _tmp$125 = v__dollar.val;
      const _p$103 = "replace-upload";
      const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$125, [_p$103]);
      let _tmp$126;
      if (_bind$57.$tag === 1) {
        const _ok = _bind$57;
        _tmp$126 = _ok._0;
      } else {
        return _bind$57;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$126, "hidden", false);
      const _bind$58 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_drafts.val, "writeFile", [v_draft_owner.val, v_upload_draft.val]);
      let _tmp$127;
      if (_bind$58.$tag === 1) {
        const _ok = _bind$58;
        _tmp$127 = _ok._0;
      } else {
        return _bind$58;
      }
      const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$127, (_cont_param) => {
        let _err;
        _L: {
          const _bind$60 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14608State__1(_cont_param, v__dollar, v_save_draft, v_send_upload, _cont, _err_cont));
          let _tmp$128;
          if (_bind$60.$tag === 1) {
            const _ok = _bind$60;
            _tmp$128 = _ok._0;
          } else {
            const _err$2 = _bind$60;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$129 = _tmp$128;
          if (_tmp$129.$tag === 1) {
            const _Some = _tmp$129;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$128;
      if (_bind$59.$tag === 1) {
        const _ok = _bind$59;
        _tmp$128 = _ok._0;
      } else {
        return _bind$59;
      }
      const _tmp$129 = _tmp$128;
      if (_tmp$129.$tag === 1) {
        const _Some = _tmp$129;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14608State__1(_payload, v__dollar, v_save_draft, v_send_upload, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$113, "onchange", _p$95);
    const _tmp$114 = v__dollar.val;
    const _p$96 = "close-dialog";
    const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$114, [_p$96]);
    let _tmp$115;
    if (_bind$53.$tag === 1) {
      const _ok = _bind$53;
      _tmp$115 = _ok._0;
    } else {
      return _bind$53;
    }
    const _tmp$116 = _tmp$115;
    const _p$97 = () => {
      const _tmp$117 = v__dollar.val;
      const _p$98 = "submit-dialog";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$117, [_p$98]), "close", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$116, "onclick", _p$97);
    const _tmp$117 = v__dollar.val;
    const _p$98 = "close-artwork";
    const _bind$54 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$117, [_p$98]);
    let _tmp$118;
    if (_bind$54.$tag === 1) {
      const _ok = _bind$54;
      _tmp$118 = _ok._0;
    } else {
      return _bind$54;
    }
    const _tmp$119 = _tmp$118;
    const _p$99 = () => {
      const _tmp$120 = v__dollar.val;
      const _p$100 = "artwork-dialog";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$120, [_p$100]), "close", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$119, "onclick", _p$99);
    const _tmp$120 = v__dollar.val;
    const _p$100 = "artwork-dialog";
    const _bind$55 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$120, [_p$100]);
    let _tmp$121;
    if (_bind$55.$tag === 1) {
      const _ok = _bind$55;
      _tmp$121 = _ok._0;
    } else {
      return _bind$55;
    }
    const _tmp$122 = _tmp$121;
    const _p$101 = "close";
    const _p$102 = () => {
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_artwork_controller.val, "abort", []);
      v_artwork_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_artwork_controller.val;
      v_artwork_request.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_artwork_request.val, 1);
      v_artwork_request.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_artwork_url.val)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [v_artwork_url.val]);
      }
      const _p$103 = "";
      v_artwork_url.val = _p$103;
      v_artwork_url.val;
      const _tmp$123 = v__dollar.val;
      const _p$104 = "artwork-image";
      const _tmp$124 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$123, [_p$104]);
      const _p$105 = "src";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$124, "removeAttribute", [_p$105]);
      let v_target;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_artwork_return.val, "isConnected"))) {
        v_target = v_artwork_return.val;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_artwork_return.val, "dataset"), "rankingEntry"))) {
          const _tmp$125 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$106 = `[data-ranking-entry=\"${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_artwork_return.val, "dataset"), "rankingEntry"))}\"]`;
          v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$125, "querySelector", [_p$106]);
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
    const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$122, "addEventListener", [_p$101, _p$102]);
    if (_bind$56.$tag === 1) {
      const _ok = _bind$56;
      _ok._0;
    } else {
      return _bind$56;
    }
    const _tmp$123 = v__dollar.val;
    const _p$103 = "close-disqualify";
    const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$123, [_p$103]);
    let _tmp$124;
    if (_bind$57.$tag === 1) {
      const _ok = _bind$57;
      _tmp$124 = _ok._0;
    } else {
      return _bind$57;
    }
    const _tmp$125 = _tmp$124;
    const _p$104 = () => {
      const _tmp$126 = v__dollar.val;
      const _p$105 = "disqualify-dialog";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$126, [_p$105]), "close", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$125, "onclick", _p$104);
    const _tmp$126 = v__dollar.val;
    const _p$105 = "disqualify-dialog";
    const _bind$58 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$126, [_p$105]);
    let _tmp$127;
    if (_bind$58.$tag === 1) {
      const _ok = _bind$58;
      _tmp$127 = _ok._0;
    } else {
      return _bind$58;
    }
    const _tmp$128 = _tmp$127;
    const _p$106 = "cancel";
    const _p$107 = (v_event) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$128, "addEventListener", [_p$106, _p$107]);
    if (_bind$59.$tag === 1) {
      const _ok = _bind$59;
      _ok._0;
    } else {
      return _bind$59;
    }
    const _tmp$129 = v__dollar.val;
    const _p$108 = "disqualify-form";
    const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$129, [_p$108]);
    let _tmp$130;
    if (_bind$60.$tag === 1) {
      const _ok = _bind$60;
      _tmp$130 = _ok._0;
    } else {
      return _bind$60;
    }
    const _tmp$131 = _tmp$130;
    const _p$109 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$61.$tag === 1) {
        const _ok = _bind$61;
        _ok._0;
      } else {
        return _bind$61;
      }
      const _tmp$132 = v__dollar.val;
      const _p$110 = "disqualify-reason";
      const _bind$62 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$132, [_p$110]);
      let _tmp$133;
      if (_bind$62.$tag === 1) {
        const _ok = _bind$62;
        _tmp$133 = _ok._0;
      } else {
        return _bind$62;
      }
      const _bind$63 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$133, "value"), "trim", []);
      let v_reason;
      if (_bind$63.$tag === 1) {
        const _ok = _bind$63;
        v_reason = _ok._0;
      } else {
        return _bind$63;
      }
      const _p$111 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_reason);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$111)) {
        const _tmp$134 = v_notice.val;
        const _p$112 = "请填写撤下作品的原因。";
        const _p$113 = "disqualify-notice";
        const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$134, [_p$112, true, _p$113]);
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _ok._0;
        } else {
          return _bind$64;
        }
        const _tmp$135 = v__dollar.val;
        const _p$114 = "disqualify-reason";
        const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$135, [_p$114]);
        let _tmp$136;
        if (_bind$65.$tag === 1) {
          const _ok = _bind$65;
          _tmp$136 = _ok._0;
        } else {
          return _bind$65;
        }
        const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$136, "focus", []);
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          _ok._0;
        } else {
          return _bind$66;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$134 = v_perform.val;
      const _p$112 = "disqualify";
      const _tmp$135 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: v_disqualify_entry.val }, { _0: "reason", _1: v_reason }], 2));
      const _p$113 = "disqualify-notice";
      const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$134, [_p$112, _tmp$135, _p$113]);
      let _tmp$136;
      if (_bind$64.$tag === 1) {
        const _ok = _bind$64;
        _tmp$136 = _ok._0;
      } else {
        return _bind$64;
      }
      const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$136, (_cont_param) => {
        let _err;
        _L: {
          const _bind$66 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14898State__0(_cont_param, v__dollar, v_notice));
          let _tmp$137;
          if (_bind$66.$tag === 1) {
            const _ok = _bind$66;
            _tmp$137 = _ok._0;
          } else {
            const _err$2 = _bind$66;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$138 = _tmp$137;
          if (_tmp$138.$tag === 1) {
            const _Some = _tmp$138;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$137;
      if (_bind$65.$tag === 1) {
        const _ok = _bind$65;
        _tmp$137 = _ok._0;
      } else {
        return _bind$65;
      }
      const _tmp$138 = _tmp$137;
      if (_tmp$138.$tag === 1) {
        const _Some = _tmp$138;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS14898State__0(_payload, v__dollar, v_notice));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$131, "onsubmit", _p$109);
    const _tmp$132 = v__dollar.val;
    const _p$110 = "submit-form";
    const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$132, [_p$110]);
    let _tmp$133;
    if (_bind$61.$tag === 1) {
      const _ok = _bind$61;
      _tmp$133 = _ok._0;
    } else {
      return _bind$61;
    }
    const _tmp$134 = _tmp$133;
    const _p$111 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$62 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$62.$tag === 1) {
        const _ok = _bind$62;
        _ok._0;
      } else {
        return _bind$62;
      }
      const _tmp$135 = v_perform.val;
      const _p$112 = "submit";
      const _tmp$136 = { _0: "generation_id", _1: v_selected.val };
      const _tmp$137 = v__dollar.val;
      const _p$113 = "entry-title";
      const _bind$63 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$137, [_p$113]);
      let _tmp$138;
      if (_bind$63.$tag === 1) {
        const _ok = _bind$63;
        _tmp$138 = _ok._0;
      } else {
        return _bind$63;
      }
      const _tmp$139 = { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$138, "value") };
      const _tmp$140 = v__dollar.val;
      const _p$114 = "display-name";
      const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$140, [_p$114]);
      let _tmp$141;
      if (_bind$64.$tag === 1) {
        const _ok = _bind$64;
        _tmp$141 = _ok._0;
      } else {
        return _bind$64;
      }
      const _tmp$142 = { _0: "display_name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$141, "value") };
      const _tmp$143 = v__dollar.val;
      const _p$115 = "consent";
      const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$143, [_p$115]);
      let _tmp$144;
      if (_bind$65.$tag === 1) {
        const _ok = _bind$65;
        _tmp$144 = _ok._0;
      } else {
        return _bind$65;
      }
      const _tmp$145 = { _0: "consent", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$144, "checked") };
      const _tmp$146 = v__dollar.val;
      const _p$116 = "shop-consent";
      const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$146, [_p$116]);
      let _tmp$147;
      if (_bind$66.$tag === 1) {
        const _ok = _bind$66;
        _tmp$147 = _ok._0;
      } else {
        return _bind$66;
      }
      const _p$117 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$147, "hidden"));
      const _bind$67 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$117, () => {
        const _tmp$148 = v__dollar.val;
        const _p$118 = "showcase";
        const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$148, [_p$118]);
        let _tmp$149;
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          _tmp$149 = _ok._0;
        } else {
          return _bind$68;
        }
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$149, "checked"));
      });
      let _tmp$148;
      if (_bind$67.$tag === 1) {
        const _ok = _bind$67;
        _tmp$148 = _ok._0;
      } else {
        return _bind$67;
      }
      const _tmp$149 = { _0: "showcase", _1: _tmp$148 };
      const _tmp$150 = v__dollar.val;
      const _p$118 = "retain-consent";
      const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$150, [_p$118]);
      let _tmp$151;
      if (_bind$68.$tag === 1) {
        const _ok = _bind$68;
        _tmp$151 = _ok._0;
      } else {
        return _bind$68;
      }
      const _p$119 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$151, "hidden"));
      const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$119, () => {
        const _tmp$152 = v__dollar.val;
        const _p$120 = "retain";
        const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$152, [_p$120]);
        let _tmp$153;
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _tmp$153 = _ok._0;
        } else {
          return _bind$70;
        }
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$153, "checked"));
      });
      let _tmp$152;
      if (_bind$69.$tag === 1) {
        const _ok = _bind$69;
        _tmp$152 = _ok._0;
      } else {
        return _bind$69;
      }
      const _tmp$153 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$136, _tmp$139, _tmp$142, _tmp$145, _tmp$149, { _0: "retain", _1: _tmp$152 }], 6));
      const _p$120 = "submit-notice";
      const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$135, [_p$112, _tmp$153, _p$120]);
      let _tmp$154;
      if (_bind$70.$tag === 1) {
        const _ok = _bind$70;
        _tmp$154 = _ok._0;
      } else {
        return _bind$70;
      }
      const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$154, (_cont_param) => {
        let _err;
        _L: {
          const _bind$72 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15058State__0(_cont_param, v__dollar, v_state, v_actor, v_drafts, v_save_draft, v_claim, v_notice, v_show_wall));
          let _tmp$155;
          if (_bind$72.$tag === 1) {
            const _ok = _bind$72;
            _tmp$155 = _ok._0;
          } else {
            const _err$2 = _bind$72;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$156 = _tmp$155;
          if (_tmp$156.$tag === 1) {
            const _Some = _tmp$156;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$155;
      if (_bind$71.$tag === 1) {
        const _ok = _bind$71;
        _tmp$155 = _ok._0;
      } else {
        return _bind$71;
      }
      const _tmp$156 = _tmp$155;
      if (_tmp$156.$tag === 1) {
        const _Some = _tmp$156;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15058State__0(_payload, v__dollar, v_state, v_actor, v_drafts, v_save_draft, v_claim, v_notice, v_show_wall));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$134, "onsubmit", _p$111);
    const _tmp$135 = v__dollar.val;
    const _p$112 = "voting-form";
    const _bind$62 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$135, [_p$112]);
    let _tmp$136;
    if (_bind$62.$tag === 1) {
      const _ok = _bind$62;
      _tmp$136 = _ok._0;
    } else {
      return _bind$62;
    }
    const _tmp$137 = _tmp$136;
    const _p$113 = (v_event) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      const _tmp$138 = v_perform.val;
      const _p$114 = "set-voting-url";
      const _tmp$139 = v__dollar.val;
      const _p$115 = "voting-url";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$138, [_p$114, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$139, [_p$115]), "value") }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$137, "onsubmit", _p$113);
    const _tmp$138 = v__dollar.val;
    const _p$114 = "voting-url";
    const _bind$63 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$138, [_p$114]);
    let _tmp$139;
    if (_bind$63.$tag === 1) {
      const _ok = _bind$63;
      _tmp$139 = _ok._0;
    } else {
      return _bind$63;
    }
    const _tmp$140 = _tmp$139;
    const _p$115 = () => {
      v_voting_dirty.val = true;
      v_voting_dirty.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$140, "oninput", _p$115);
    const _tmp$141 = v__dollar.val;
    const _p$116 = "voting-preview";
    const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$141, [_p$116]);
    let _tmp$142;
    if (_bind$64.$tag === 1) {
      const _ok = _bind$64;
      _tmp$142 = _ok._0;
    } else {
      return _bind$64;
    }
    const _tmp$143 = _tmp$142;
    const _p$117 = () => {
      const _tmp$144 = v_perform.val;
      const _p$118 = "set-voting-url";
      const _p$119 = "preview";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$144, [_p$118, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "url", _1: _p$119 }], 1))]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$143, "onclick", _p$117);
    const _tmp$144 = v__dollar.val;
    const _p$118 = "award-form";
    const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$144, [_p$118]);
    let _tmp$145;
    if (_bind$65.$tag === 1) {
      const _ok = _bind$65;
      _tmp$145 = _ok._0;
    } else {
      return _bind$65;
    }
    const _tmp$146 = _tmp$145;
    const _p$119 = (v_event) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      const _tmp$147 = v_perform.val;
      const _p$120 = "award";
      const _tmp$148 = v__dollar.val;
      const _p$121 = "award-entry";
      const _tmp$149 = { _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$148, [_p$121]), "value") };
      const _tmp$150 = v__dollar.val;
      const _p$122 = "prize";
      const _tmp$151 = { _0: "prize", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$150, [_p$122]), "value") };
      const _tmp$152 = v__dollar.val;
      const _p$123 = "award-reason";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$147, [_p$120, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$149, _tmp$151, { _0: "reason", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$152, [_p$123]), "value") }], 3))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$146, "onsubmit", _p$119);
    const _tmp$147 = v__dollar.val;
    const _p$120 = "publish-results";
    const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$147, [_p$120]);
    let _tmp$148;
    if (_bind$66.$tag === 1) {
      const _ok = _bind$66;
      _tmp$148 = _ok._0;
    } else {
      return _bind$66;
    }
    const _tmp$149 = _tmp$148;
    const _p$121 = () => {
      const _tmp$150 = v_perform.val;
      const _p$122 = "publish-results";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$150, [_p$122, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$149, "onclick", _p$121);
    const _tmp$150 = v__dollar.val;
    const _p$122 = "publish-ranked-results";
    const _bind$67 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$150, [_p$122]);
    let _tmp$151;
    if (_bind$67.$tag === 1) {
      const _ok = _bind$67;
      _tmp$151 = _ok._0;
    } else {
      return _bind$67;
    }
    const _tmp$152 = _tmp$151;
    const _p$123 = () => {
      const _tmp$153 = v_perform.val;
      const _p$124 = "publish-results";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$153, [_p$124, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$152, "onclick", _p$123);
    const _tmp$153 = v__dollar.val;
    const _p$124 = "cancel-vote";
    const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$153, [_p$124]);
    let _tmp$154;
    if (_bind$68.$tag === 1) {
      const _ok = _bind$68;
      _tmp$154 = _ok._0;
    } else {
      return _bind$68;
    }
    const _tmp$155 = _tmp$154;
    const _p$125 = () => {
      const _tmp$156 = v_perform.val;
      const _p$126 = "cancel-vote";
      const _tmp$157 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []) }], 1));
      const _p$127 = "vote-feedback";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$156, [_p$126, _tmp$157, _p$127]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$155, "onclick", _p$125);
    const _tmp$156 = v__dollar.val;
    const _p$126 = "settlement-export";
    const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$156, [_p$126]);
    let _tmp$157;
    if (_bind$69.$tag === 1) {
      const _ok = _bind$69;
      _tmp$157 = _ok._0;
    } else {
      return _bind$69;
    }
    const _tmp$158 = _tmp$157;
    const _p$127 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$128 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        return _p$128;
      }))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      v_writing.val = true;
      v_writing.val;
      const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_host_controls.val, []);
      if (_bind$70.$tag === 1) {
        const _ok = _bind$70;
        _ok._0;
      } else {
        return _bind$70;
      }
      const _defer = () => {
        v_writing.val = false;
        v_writing.val;
        const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_host_controls.val, []);
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _ok._0;
        } else {
          return _bind$71;
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$159 = v_request.val;
          const _p$128 = "actions";
          const _p$129 = "POST";
          const _tmp$160 = { _0: "method", _1: _p$129 };
          const _p$130 = "application/json";
          const _tmp$161 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$130 }], 1)) };
          const _tmp$162 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
          const _p$131 = "settlement";
          const _bind$72 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$162, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$131 }, { _0: "payload", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expected_event_id", _1: v_draft_event_id.val }], 1)) }, { _0: "expected_actor_id", _1: v_actor.val }], 3))]);
          let _tmp$163;
          if (_bind$72.$tag === 1) {
            const _ok = _bind$72;
            _tmp$163 = _ok._0;
          } else {
            return _bind$72;
          }
          const _bind$73 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$159, [_p$128, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$160, _tmp$161, { _0: "body", _1: _tmp$163 }], 3))]);
          let _tmp$164;
          if (_bind$73.$tag === 1) {
            const _ok = _bind$73;
            _tmp$164 = _ok._0;
          } else {
            return _bind$73;
          }
          const _bind$74 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$164, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$75 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15328State__0(_cont_param, v_notice, v_save_blob));
              let _bind$76;
              if (_bind$75.$tag === 1) {
                const _ok = _bind$75;
                _bind$76 = _ok._0;
              } else {
                const _err$3 = _bind$75;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$76 === undefined) {
                return;
              } else {
                const _Some = _bind$76;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _tmp$165;
          if (_bind$74.$tag === 1) {
            const _ok = _bind$74;
            _tmp$165 = _ok._0;
          } else {
            return _bind$74;
          }
          const _tmp$166 = _tmp$165;
          if (_tmp$166.$tag === 1) {
            const _Some = _tmp$166;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15328State__0(_payload, v_notice, v_save_blob));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$72 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15278State__2(_cont_param, v_notice, _defer));
            let _tmp$159;
            if (_bind$72.$tag === 1) {
              const _ok = _bind$72;
              _tmp$159 = _ok._0;
            } else {
              const _err$3 = _bind$72;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$160 = _tmp$159;
            if (_tmp$160.$tag === 1) {
              const _Some = _tmp$160;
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
            const _bind$72 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS152719_2adefer__try_2f713(_cont_param, _defer));
            let _tmp$159;
            if (_bind$72.$tag === 1) {
              const _ok = _bind$72;
              _tmp$159 = _ok._0;
            } else {
              const _err$3 = _bind$72;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$160 = _tmp$159;
            if (_tmp$160.$tag === 1) {
              const _Some = _tmp$160;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$72;
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _bind$72 = _ok._0;
        } else {
          const _err$2 = _bind$71;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$72 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$72;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15278State__2(_payload, v_notice, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS152719_2adefer__try_2f713(_err, _defer));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$158, "onclick", _p$127);
    const _tmp$159 = v__dollar.val;
    const _p$128 = "refresh";
    const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$159, [_p$128]);
    let _tmp$160;
    if (_bind$70.$tag === 1) {
      const _ok = _bind$70;
      _tmp$160 = _ok._0;
    } else {
      return _bind$70;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$160, "onclick", v_refresh.val);
    const _tmp$161 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$129 = "a[href=\"#about\"]";
    const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$161, "querySelector", [_p$129]);
    let _tmp$162;
    if (_bind$71.$tag === 1) {
      const _ok = _bind$71;
      _tmp$162 = _ok._0;
    } else {
      return _bind$71;
    }
    const _tmp$163 = _tmp$162;
    const _p$130 = "click";
    const _p$131 = () => {
      const _tmp$164 = v__dollar.val;
      const _p$132 = "about";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$164, [_p$132]), "open", true);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$72 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$163, "addEventListener", [_p$130, _p$131]);
    if (_bind$72.$tag === 1) {
      const _ok = _bind$72;
      _ok._0;
    } else {
      return _bind$72;
    }
    const _tmp$164 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$132 = "hashchange";
    const _bind$73 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$164, "addEventListener", [_p$132, v_reveal_details_target.val]);
    if (_bind$73.$tag === 1) {
      const _ok = _bind$73;
      _ok._0;
    } else {
      return _bind$73;
    }
    const _bind$74 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_reveal_details_target.val, []);
    if (_bind$74.$tag === 1) {
      const _ok = _bind$74;
      _ok._0;
    } else {
      return _bind$74;
    }
    const _tmp$165 = v__dollar.val;
    const _p$133 = "export";
    const _bind$75 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$165, [_p$133]);
    let _tmp$166;
    if (_bind$75.$tag === 1) {
      const _ok = _bind$75;
      _tmp$166 = _ok._0;
    } else {
      return _bind$75;
    }
    const _tmp$167 = _tmp$166;
    const _p$134 = () => {
      const _p$135 = "作品编号";
      const _p$136 = "作品名";
      const _p$137 = "展示昵称";
      const _p$138 = "图片 SHA256";
      const _p$139 = "图片链接";
      const _tmp$168 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$135, _p$136, _p$137, _p$138, _p$139])]);
      const _tmp$169 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$170 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
      const _p$140 = (v_e) => {
        const _tmp$171 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id");
        const _tmp$172 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "title");
        const _tmp$173 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "display_name");
        const _tmp$174 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "sha256");
        const _tmp$175 = v_url.val;
        const _p$141 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "generation_id"))}`;
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$171, _tmp$172, _tmp$173, _tmp$174, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$175, [_p$141])]);
      };
      const v_rows = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$168, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$169, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$170, "map", [_p$140])])]));
      const _tmp$171 = v_save_blob.val;
      const _tmp$172 = _M0FP36vectie14moontown_2dweb6bridge6global("Blob");
      const _p$141 = "﻿";
      const _p$142 = (v_row) => {
        const _tmp$173 = _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "map", [v_csv_cell.val]);
        const _p$143 = ",";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$173, "join", [_p$143]);
      };
      const _tmp$173 = _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "map", [_p$142]);
      const _p$143 = "\r\n";
      const _tmp$174 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_p$141, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$173, "join", [_p$143]))]);
      const _p$144 = "text/csv;charset=utf-8";
      const _tmp$175 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$172, [_tmp$174, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$144 }], 1))]);
      const _p$145 = "半醒咖啡-过审作品.csv";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$171, [_tmp$175, _p$145]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$167, "onclick", _p$134);
    const _tmp$168 = v__dollar.val;
    const _p$135 = "download";
    const _bind$76 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$168, [_p$135]);
    let _tmp$169;
    if (_bind$76.$tag === 1) {
      const _ok = _bind$76;
      _tmp$169 = _ok._0;
    } else {
      return _bind$76;
    }
    const _tmp$170 = _tmp$169;
    const _p$136 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$137 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected.val);
      const _bind$77 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_p$137, () => {
        const _tmp$171 = v__dollar.val;
        const _p$138 = "download";
        const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$171, [_p$138]);
        let _tmp$172;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _tmp$172 = _ok._0;
        } else {
          return _bind$78;
        }
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$172, "disabled"));
      });
      let _tmp$171;
      if (_bind$77.$tag === 1) {
        const _ok = _bind$77;
        _tmp$171 = _ok._0;
      } else {
        return _bind$77;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$171)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const v_download_job = v_selected.val;
      const v_download_actor = v_actor.val;
      const v_download_epoch = v_identity_epoch.val;
      const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("AbortController"), []);
      let v_controller;
      if (_bind$78.$tag === 1) {
        const _ok = _bind$78;
        v_controller = _ok._0;
      } else {
        return _bind$78;
      }
      v_download_controller.val = v_controller;
      v_download_controller.val;
      const _tmp$172 = v__dollar.val;
      const _p$138 = "download";
      const _bind$79 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$172, [_p$138]);
      let _tmp$173;
      if (_bind$79.$tag === 1) {
        const _ok = _bind$79;
        _tmp$173 = _ok._0;
      } else {
        return _bind$79;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$173, "disabled", true);
      const _tmp$174 = v__dollar.val;
      const _p$139 = "download";
      const _bind$80 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$174, [_p$139]);
      let _tmp$175;
      if (_bind$80.$tag === 1) {
        const _ok = _bind$80;
        _tmp$175 = _ok._0;
      } else {
        return _bind$80;
      }
      const _tmp$176 = _tmp$175;
      const _p$140 = "正在保存…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$176, "textContent", _p$140);
      const v_source = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _defer = () => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_source.val)) {
          const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [v_source.val]);
          if (_bind$81.$tag === 1) {
            const _ok = _bind$81;
            _ok._0;
          } else {
            return _bind$81;
          }
        }
        const _p$141 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_download_controller.val, v_controller);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$141)) {
          v_download_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
          v_download_controller.val;
          const _tmp$177 = v__dollar.val;
          const _p$142 = "download";
          const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$177, [_p$142]);
          let _tmp$178;
          if (_bind$81.$tag === 1) {
            const _ok = _bind$81;
            _tmp$178 = _ok._0;
          } else {
            return _bind$81;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$178, "disabled", false);
          const _tmp$179 = v__dollar.val;
          const _p$143 = "download";
          const _bind$82 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$179, [_p$143]);
          let _tmp$180;
          if (_bind$82.$tag === 1) {
            const _ok = _bind$82;
            _tmp$180 = _ok._0;
          } else {
            return _bind$82;
          }
          const _tmp$181 = _tmp$180;
          const _p$144 = "保存图片 ↓";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$181, "textContent", _p$144);
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$177 = v_original_image.val;
          const _tmp$178 = v_url.val;
          const _p$141 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_download_job)}`;
          const _bind$82 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$178, [_p$141]);
          let _tmp$179;
          if (_bind$82.$tag === 1) {
            const _ok = _bind$82;
            _tmp$179 = _ok._0;
          } else {
            return _bind$82;
          }
          const _tmp$180 = _tmp$179;
          const _tmp$181 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
          const _p$142 = () => {
            const _p$143 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_download_actor, v_actor.val);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$143, () => {
              const _p$144 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_download_epoch, v_identity_epoch.val);
              return _p$144;
            }))) {
              const _tmp$182 = v__dollar.val;
              const _p$144 = "download";
              const _tmp$183 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$182, [_p$144]);
              const _p$145 = "正在重试…";
              _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$183, "textContent", _p$145);
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          const _bind$83 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$177, [_tmp$180, _tmp$181, _p$142, _M0FP36vectie14moontown_2dweb6bridge3get(v_controller, "signal")]);
          let _tmp$182;
          if (_bind$83.$tag === 1) {
            const _ok = _bind$83;
            _tmp$182 = _ok._0;
          } else {
            return _bind$83;
          }
          const _bind$84 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$182, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$85 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__3(_cont_param, v_label_png, v_actor, v_identity_epoch, v_save_blob, v_download_job, v_download_actor, v_download_epoch, v_source, _cont$2, _err_cont$2));
              let _bind$86;
              if (_bind$85.$tag === 1) {
                const _ok = _bind$85;
                _bind$86 = _ok._0;
              } else {
                const _err$3 = _bind$85;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$86 === undefined) {
                return;
              } else {
                const _Some = _bind$86;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _tmp$183;
          if (_bind$84.$tag === 1) {
            const _ok = _bind$84;
            _tmp$183 = _ok._0;
          } else {
            return _bind$84;
          }
          const _tmp$184 = _tmp$183;
          if (_tmp$184.$tag === 1) {
            const _Some = _tmp$184;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15778State__3(_payload, v_label_png, v_actor, v_identity_epoch, v_save_blob, v_download_job, v_download_actor, v_download_epoch, v_source, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$82 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15728State__2(_cont_param, v_actor, v_identity_epoch, v_notice, v_download_actor, v_download_epoch, _defer));
            let _tmp$177;
            if (_bind$82.$tag === 1) {
              const _ok = _bind$82;
              _tmp$177 = _ok._0;
            } else {
              const _err$3 = _bind$82;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$178 = _tmp$177;
            if (_tmp$178.$tag === 1) {
              const _Some = _tmp$178;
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
            const _bind$82 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS157219_2adefer__try_2f727(_cont_param, _defer));
            let _tmp$177;
            if (_bind$82.$tag === 1) {
              const _ok = _bind$82;
              _tmp$177 = _ok._0;
            } else {
              const _err$3 = _bind$82;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$178 = _tmp$177;
            if (_tmp$178.$tag === 1) {
              const _Some = _tmp$178;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$82;
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          _bind$82 = _ok._0;
        } else {
          const _err$2 = _bind$81;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$82 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$82;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS15728State__2(_payload, v_actor, v_identity_epoch, v_notice, v_download_actor, v_download_epoch, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS157219_2adefer__try_2f727(_err, _defer));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$170, "onclick", _p$136);
    const _tmp$171 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$137 = "visibilitychange";
    const _p$138 = () => {
      const _p$139 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$139)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_poll.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$77 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$171, "addEventListener", [_p$137, _p$138]);
    if (_bind$77.$tag === 1) {
      const _ok = _bind$77;
      _ok._0;
    } else {
      return _bind$77;
    }
    const _tmp$172 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$139 = "focus";
    const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$172, "addEventListener", [_p$139, v_refresh.val]);
    if (_bind$78.$tag === 1) {
      const _ok = _bind$78;
      _ok._0;
    } else {
      return _bind$78;
    }
    const _tmp$173 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$140 = "offline";
    const _p$141 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      const _tmp$174 = v_notice.val;
      const _p$142 = "网络已断开，提示词和已保存的作品会保留。恢复连接后会核对任务进度。";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$174, [_p$142, true]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$79 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$173, "addEventListener", [_p$140, _p$141]);
    if (_bind$79.$tag === 1) {
      const _ok = _bind$79;
      _ok._0;
    } else {
      return _bind$79;
    }
    const _tmp$174 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$142 = "online";
    const _p$143 = () => {
      const _tmp$175 = v_notice.val;
      const _p$144 = "网络已恢复，正在核对任务和作品…";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$175, [_p$144]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$80 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$174, "addEventListener", [_p$142, _p$143]);
    if (_bind$80.$tag === 1) {
      const _ok = _bind$80;
      _ok._0;
    } else {
      return _bind$80;
    }
    const _tmp$175 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$144 = "pagehide";
    const _p$145 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timer.val]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$175, "addEventListener", [_p$144, _p$145]);
    if (_bind$81.$tag === 1) {
      const _ok = _bind$81;
      _ok._0;
    } else {
      return _bind$81;
    }
    const _tmp$176 = v__dollar.val;
    const _p$146 = "reconnect";
    const _bind$82 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$176, [_p$146]);
    let _tmp$177;
    if (_bind$82.$tag === 1) {
      const _ok = _bind$82;
      _tmp$177 = _ok._0;
    } else {
      return _bind$82;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$177, "onclick", v_refresh.val);
    const _bind$83 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_poll.val, []);
    if (_bind$83.$tag === 1) {
      const _ok = _bind$83;
      _ok._0;
    } else {
      return _bind$83;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  } else {
    const _State_1 = _state;
    const v_retry = _State_1._3;
    const v_scope = _State_1._2;
    const v_init = _State_1._1;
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
      const _Err = _cont_param;
      const _failure = _Err._0;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$2 = "event-name";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "getElementById", [_p$2]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      let _tmp$5;
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scope.val, "key");
      const _p$3 = "venue";
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$3);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        const _p$5 = "店铺活动";
        _tmp$5 = _p$5;
      } else {
        const _p$5 = "系列活动";
        _tmp$5 = _p$5;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _tmp$5);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$5 = "phase";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "getElementById", [_p$5]);
      let _tmp$8;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$8 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$9 = _tmp$8;
      let _tmp$10;
      const _p$6 = "暂无公开活动";
      const _p$7 = "活动链接无效";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, _p$7]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message")]);
      let _tmp$11;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$11 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$11)) {
        _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
      } else {
        const _p$8 = "活动暂未连接";
        _tmp$10 = _p$8;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _tmp$10);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "hidden", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "onclick", v_init.val);
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS932(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS933(_state) {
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8988State__0(_cont_param$2, v_response));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8988State__0(_payload, v_response);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS934(_state) {
  const _State_0 = _state;
  const v_response = _State_0._1;
  const _cont_param = _State_0._0;
  v_response.val = _cont_param;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS935(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS936(_state) {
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
          const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9448State__0(_cont_param$2, v__dollar, v_current));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9448State__0(_payload, v__dollar, v_current);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS937(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS938(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_key = _State_0._7;
      const v_link = _State_0._6;
      const v_renewal_key = _State_0._5;
      const v_actor = _State_0._4;
      const v_state = _State_0._3;
      const v__dollar = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_renewal_key.val, v_key);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "viewer"), "account_id"), v_actor.val);
        return _p$3;
      }))) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "activities");
      const _p$3 = (v_a) => {
        const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "id"));
        return _p$4;
      };
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "find", [_p$3]);
      let v_round;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_round = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_round, "lesson"))) {
        const _tmp$4 = v__dollar.val;
        const _p$4 = "round-lesson";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$4]);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        const _p$5 = "本期尝试 · ";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_p$5, _M0FP36vectie14moontown_2dweb6bridge3get(v_round, "lesson")));
        const _tmp$7 = v__dollar.val;
        const _p$6 = "round-lesson";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$6]);
        let _tmp$8;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$8 = _ok._0;
        } else {
          return _bind$5;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "hidden", false);
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "renewalSource"), [_cont_param, v_round]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$4);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _p$5 = "./activity-program.html?renew=";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_round, "id")]);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moontown_2dweb6bridge3add(_p$5, _tmp$5));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "hidden", false);
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._9;
      const _cont = _State_1._8;
      const v_key = _State_1._7;
      const v_link = _State_1._6;
      const v_renewal_key = _State_1._5;
      const v_actor = _State_1._4;
      const v_state = _State_1._3;
      const v__dollar = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "json", []);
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS938(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9908State__0(_cont_param$2, bindings, v__dollar, v_state, v_actor, v_renewal_key, v_link, v_key));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9908State__0(_payload, bindings, v__dollar, v_state, v_actor, v_renewal_key, v_link, v_key);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS939(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS940(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS941(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$634 = _state$2;
        const _defer = _$42$defer_try$47$634._1;
        const _err = _$42$defer_try$47$634._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._5;
        const v_notice = _State_2._4;
        const v_params = _State_2._3;
        const v_refresh_error = _State_2._2;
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_err$2, _defer$2);
            continue _L;
          }
          v_refresh_error.val = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
          v_refresh_error.val;
          let _tmp$3;
          let _err$3;
          _L$3: {
            _L$4: {
              const _tmp$4 = v__dollar.val;
              const _p$2 = "reconnect";
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$2]);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_err$3, _defer$2);
            continue _L;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", false);
          let _tmp$4;
          let _err$4;
          _L$4: {
            _L$5: {
              const _tmp$5 = v__dollar.val;
              const _p$2 = "phase";
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$2]);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp$4 = _ok._0;
              } else {
                const _err$5 = _bind$3;
                _err$4 = _err$5._0;
                break _L$5;
              }
              break _L$4;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_err$4, _defer$2);
            continue _L;
          }
          const _tmp$5 = _tmp$4;
          const _p$2 = "活动暂未连接";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "textContent", _p$2);
          let _tmp$6;
          let _err$5;
          _L$5: {
            _L$6: {
              const _tmp$7 = v__dollar.val;
              const _p$3 = "generate";
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$3]);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp$6 = _ok._0;
              } else {
                const _err$6 = _bind$3;
                _err$5 = _err$6._0;
                break _L$6;
              }
              break _L$5;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_err$5, _defer$2);
            continue _L;
          }
          const _tmp$7 = _tmp$6;
          let _tmp$8;
          let _err$6;
          _L$6: {
            _L$7: {
              const _tmp$9 = v__dollar.val;
              const _p$3 = "choose-upload";
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$3]);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp$8 = _ok._0;
              } else {
                const _err$7 = _bind$3;
                _err$6 = _err$7._0;
                break _L$7;
              }
              break _L$6;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_err$6, _defer$2);
            continue _L;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "disabled", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "disabled", true));
          let _tmp$9;
          let _err$7;
          _L$7: {
            _L$8: {
              const _tmp$10 = v__dollar.val;
              const _p$3 = "vote";
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$3]);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp$9 = _ok._0;
              } else {
                const _err$8 = _bind$3;
                _err$7 = _err$8._0;
                break _L$8;
              }
              break _L$7;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_err$7, _defer$2);
            continue _L;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "hidden", true);
          let _tmp$10;
          let _err$8;
          _L$8: {
            _L$9: {
              const _tmp$11 = v__dollar.val;
              const _p$3 = "exhibition";
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [_p$3]);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp$10 = _ok._0;
              } else {
                const _err$9 = _bind$3;
                _err$8 = _err$9._0;
                break _L$9;
              }
              break _L$8;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_err$8, _defer$2);
            continue _L;
          }
          const _tmp$11 = _tmp$10;
          let _tmp$12;
          let _err$9;
          _L$9: {
            _L$10: {
              const _tmp$13 = v_params.val;
              const _p$3 = "activity";
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "has", [_p$3]);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _tmp$12 = _ok._0;
              } else {
                const _err$10 = _bind$3;
                _err$9 = _err$10._0;
                break _L$10;
              }
              break _L$9;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_err$9, _defer$2);
            continue _L;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", _tmp$12);
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10738State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS942(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_value = _State_0._7;
        const v_epoch = _State_0._6;
        const v_render = _State_0._5;
        const v_notice = _State_0._4;
        const v_refresh_error = _State_0._3;
        const v_identity_epoch = _State_0._2;
        const v__dollar = _State_0._1;
        const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_refresh_error.val)) {
            const _tmp$3 = v_notice.val;
            const _p$3 = "";
            const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$3]);
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _ok._0;
            } else {
              return _bind$3;
            }
          }
          const _tmp$3 = v__dollar.val;
          const _p$3 = "reconnect";
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$3]);
          let _tmp$4;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$4 = _ok._0;
          } else {
            return _bind$3;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", true);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [v_value.val]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const v_value$2 = _State_1._7;
        const v_epoch$2 = _State_1._6;
        const v_render$2 = _State_1._5;
        const v_notice$2 = _State_1._4;
        const v_refresh_error$2 = _State_1._3;
        const v_identity_epoch$2 = _State_1._2;
        const v__dollar$2 = _State_1._1;
        const _cont_param = _State_1._0;
        v_value$2.val = _cont_param;
        v_value$2.val;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__0(undefined, v__dollar$2, v_identity_epoch$2, v_refresh_error$2, v_notice$2, v_render$2, v_epoch$2, v_value$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._10;
        const _cont = _State_2._9;
        const v_value$3 = _State_2._8;
        const v_epoch$3 = _State_2._7;
        const v_render$3 = _State_2._6;
        const v_request = _State_2._5;
        const v_notice$3 = _State_2._4;
        const v_refresh_error$3 = _State_2._3;
        const v_identity_epoch$3 = _State_2._2;
        const v__dollar$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        if (_cont_param$2.$tag === 1) {
          const _Ok = _cont_param$2;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          } else {
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__0(undefined, v__dollar$3, v_identity_epoch$3, v_refresh_error$3, v_notice$3, v_render$3, v_epoch$3, v_value$3);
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
              const _bind$5 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__1(_cont_param$3, v__dollar$3, v_identity_epoch$3, v_refresh_error$3, v_notice$3, v_render$3, v_epoch$3, v_value$3));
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__1(_payload, v__dollar$3, v_identity_epoch$3, v_refresh_error$3, v_notice$3, v_render$3, v_epoch$3, v_value$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS943(_state) {
  const _State_0 = _state;
  const v_value = _State_0._1;
  const _cont_param = _State_0._0;
  v_value.val = _cont_param;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS944(_state) {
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
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS945(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$658 = _state$2;
        const _defer = _$42$defer_try$47$658._1;
        const _err = _$42$defer_try$47$658._0;
        const _bind$3 = _defer();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      case 2: {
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS118319_2adefer__try_2f658(_err$2, _defer$2);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS118319_2adefer__try_2f658(_err$3, _defer$2);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS118319_2adefer__try_2f658(_err$4, _defer$2);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS118319_2adefer__try_2f658(_err$5, _defer$2);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__0(_defer_result);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont = _State_3._24;
        const _cont = _State_3._23;
        const v_target$2 = _State_3._22;
        const v_payload = _State_3._21;
        const v_action = _State_3._20;
        const v_refresh$2 = _State_3._19;
        const v_render_host_controls = _State_3._18;
        const v_render_voting = _State_3._17;
        const v_render_own_wall = _State_3._16;
        const v_render = _State_3._15;
        const v_request = _State_3._14;
        const v_clear_private$2 = _State_3._13;
        const v_notice$2 = _State_3._12;
        const v_auth = _State_3._11;
        const v_dialog = _State_3._10;
        const v_origin = _State_3._9;
        const v_save_draft$2 = _State_3._8;
        const v_draft_event_id = _State_3._7;
        const v_identity_epoch$2 = _State_3._6;
        const v_voting_dirty = _State_3._5;
        const v_writing = _State_3._4;
        const v_actor$2 = _State_3._3;
        const v_state$2 = _State_3._2;
        const v__dollar = _State_3._1;
        const _tmp$3 = v_target$2.val;
        const _p$2 = "notice";
        const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$2);
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$3, () => {
          const _p$4 = "approve";
          const _p$5 = "reject";
          const _p$6 = "set-voting-url";
          const _p$7 = "award";
          const _p$8 = "publish-results";
          const _p$9 = "resolve-failed";
          return _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _p$5, _p$6, _p$7, _p$8, _p$9]), "includes", [v_action]);
        });
        let _tmp$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$4 = _ok._0;
        } else {
          return _bind$5;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$4)) {
          const _p$4 = "host-notice";
          v_target$2.val = _p$4;
          v_target$2.val;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
        }
        const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor$2.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$4, () => {
          const _p$5 = "generate";
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$5);
          const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state$2.val, "viewer"), "guest_id")), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state$2.val, "event"), "guest_generation")));
          return _p$7;
        }))) {
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_save_draft$2.val, []);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_auth.val, "open", []);
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
        }
        v_writing.val = true;
        v_writing.val;
        const _tmp$5 = v__dollar.val;
        const _p$5 = "generate";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$5]);
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "disabled", true);
        const _p$6 = "generate";
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$6);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
          const _tmp$7 = v__dollar.val;
          const _p$8 = "generate";
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$8]);
          let _tmp$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$8 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$9 = _tmp$8;
          const _p$9 = "正在提交灵感…";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _p$9);
        }
        const _tmp$7 = v__dollar.val;
        const _p$8 = "generate";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$8]);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$9 = _tmp$8;
        const _p$9 = "aria-busy";
        const _p$10 = "true";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "setAttribute", [_p$9, _p$10]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_host_controls.val, []);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_voting.val, []);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_own_wall.val, []);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$10 = v__dollar.val;
        const _p$11 = "choose";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$11]);
        let _tmp$11;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$11 = _ok._0;
        } else {
          return _bind$12;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "disabled", true);
        const _tmp$12 = v__dollar.val;
        const _p$12 = "submit-entry";
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_p$12]);
        let _tmp$13;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$13 = _ok._0;
        } else {
          return _bind$13;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "disabled", true);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"))) {
          const _tmp$14 = v__dollar.val;
          const _p$13 = "submit-entry";
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [_p$13]);
          let _tmp$15;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$15 = _ok._0;
          } else {
            return _bind$14;
          }
          const _tmp$16 = _tmp$15;
          const _p$14 = "正在提交…";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "textContent", _p$14);
        }
        const _defer$3 = () => {
          v_writing.val = false;
          v_writing.val;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_state$2.val)) {
            const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [v_state$2.val]);
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _ok._0;
            } else {
              return _bind$14;
            }
          }
          return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
        };
        let _err$2;
        _L$2: {
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
            const _tmp$14 = v_request.val;
            const _p$13 = "actions";
            const _p$14 = "POST";
            const _tmp$15 = { _0: "method", _1: _p$14 };
            const _p$15 = "application/json";
            const _tmp$16 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$15 }], 1)) };
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
            const _tmp$18 = { _0: "action", _1: v_action };
            const object_57235 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_57235, v_payload]);
            _M0FP36vectie14moontown_2dweb6bridge3put(object_57235, "origin", v_origin.val);
            _M0FP36vectie14moontown_2dweb6bridge3put(object_57235, "expected_event_id", v_draft_event_id.val);
            const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, { _0: "payload", _1: object_57235 }, { _0: "expected_actor_id", _1: v_actor$2.val }], 3))]);
            let _tmp$19;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$19 = _ok._0;
            } else {
              return _bind$15;
            }
            const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [_p$13, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, { _0: "body", _1: _tmp$19 }], 3))]);
            let _tmp$20;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$20 = _ok._0;
            } else {
              return _bind$16;
            }
            const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param$2) => {
              let _err$3;
              _L$3: {
                const _bind$18 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS944(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11898State__0(_cont_param$2, v_writing, v_voting_dirty, v_notice$2, v_render, v_action, v_target$2));
                let _bind$19;
                if (_bind$18.$tag === 1) {
                  const _ok = _bind$18;
                  _bind$19 = _ok._0;
                } else {
                  const _err$4 = _bind$18;
                  _err$3 = _err$4._0;
                  break _L$3;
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
              _err_cont$2(_err$3);
            }, _err_cont$2);
            let _tmp$21;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$21 = _ok._0;
            } else {
              return _bind$17;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS944(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11898State__0(_payload, v_writing, v_voting_dirty, v_notice$2, v_render, v_action, v_target$2));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param$2) => {
            let _err$3;
            _L$3: {
              const _bind$15 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS945(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__2(_cont_param$2, v_state$2, v_actor$2, v_identity_epoch$2, v_save_draft$2, v_notice$2, v_clear_private$2, v_refresh$2, v_target$2, _defer$3));
              let _tmp$14;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$14 = _ok._0;
              } else {
                const _err$4 = _bind$15;
                _err$3 = _err$4._0;
                break _L$3;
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
            _err_cont(_err$3);
          }, (_cont_param$2) => {
            let _err$3;
            _L$3: {
              const _bind$15 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS945(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS118319_2adefer__try_2f658(_cont_param$2, _defer$3));
              let _tmp$14;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$14 = _ok._0;
              } else {
                const _err$4 = _bind$15;
                _err$3 = _err$4._0;
                break _L$3;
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
            _err_cont(_err$3);
          });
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
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$15;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__2(_payload, v_state$2, v_actor$2, v_identity_epoch$2, v_save_draft$2, v_notice$2, v_clear_private$2, v_refresh$2, v_target$2, _defer$3);
            continue _L;
          }
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS118319_2adefer__try_2f658(_err$2, _defer$3);
        continue _L;
      }
      default: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS946(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$673 = _state$2;
        const _defer = _$42$defer_try$47$673._1;
        const _err = _$42$defer_try$47$673._0;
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS128019_2adefer__try_2f673(_err$2, _defer$2);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS128019_2adefer__try_2f673(_err$3, _defer$2);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12808State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS947(_state) {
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
            const _bind$14 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS947(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__0(_cont_param$2, v__dollar$2, v_state$2, v_selected$2, v_save_draft$2, v_notice$2, v_render$2, v_show_wall$2, v_draft$2, _cont_param));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__0(_payload, v__dollar$2, v_state$2, v_selected$2, v_save_draft$2, v_notice$2, v_render$2, v_show_wall$2, v_draft$2, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._21;
        const _cont$2 = _State_2._20;
        const v_epoch$2 = _State_2._19;
        const v_owner$2 = _State_2._18;
        const v_draft$3 = _State_2._17;
        const v_show_wall$3 = _State_2._16;
        const v_render$3 = _State_2._15;
        const v_request = _State_2._14;
        const v_notice$3 = _State_2._13;
        const v_origin = _State_2._12;
        const v_save_draft$3 = _State_2._11;
        const v_drafts$2 = _State_2._10;
        const v_draft_event_id = _State_2._9;
        const v_upload_draft$2 = _State_2._8;
        const v_draft_owner$2 = _State_2._7;
        const v_identity_epoch$2 = _State_2._6;
        const v_writing$2 = _State_2._5;
        const v_actor = _State_2._4;
        const v_selected$3 = _State_2._3;
        const v_state$3 = _State_2._2;
        const v__dollar$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_owner$2, v_draft_owner$2.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
          const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch$2, v_identity_epoch$2.val);
          return _p$11;
        }))) {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _tmp$15 = v_request.val;
        const _p$11 = "uploads";
        const _p$12 = "POST";
        const _tmp$16 = { _0: "method", _1: _p$12 };
        const _p$13 = "application/json";
        const _tmp$17 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$13 }], 1)) };
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expected_actor_id", _1: v_actor.val }, { _0: "expected_event_id", _1: v_draft_event_id.val }, { _0: "origin", _1: v_origin.val }, { _0: "filename", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_draft$3, "name") }, { _0: "content_type", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_draft$3, "type") }, { _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_draft$3, "intent") }, { _0: "data_base64", _1: _cont_param$2 }], 7))]);
        let _tmp$18;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$18 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_p$11, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, { _0: "body", _1: _tmp$18 }], 3))]);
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
            const _bind$17 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS947(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__1(_cont_param$3, v__dollar$3, v_state$3, v_selected$3, v_writing$2, v_identity_epoch$2, v_draft_owner$2, v_upload_draft$2, v_drafts$2, v_save_draft$3, v_notice$3, v_render$3, v_show_wall$3, v_draft$3, v_owner$2, v_epoch$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__1(_payload, v__dollar$3, v_state$3, v_selected$3, v_writing$2, v_identity_epoch$2, v_draft_owner$2, v_upload_draft$2, v_drafts$2, v_save_draft$3, v_notice$3, v_render$3, v_show_wall$3, v_draft$3, v_owner$2, v_epoch$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS948(_state) {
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
      _tmp$2 = new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13958State__0(undefined, v_state, v_timer, v_active, v_poll);
      continue;
    }
  }
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS949(_state) {
  const _State_0 = _state;
  const v_query = _State_0._2;
  const v_location_url = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = "activity";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_query, "set", [_p$2, _cont_param]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "replace", [_M0FP36vectie14moontown_2dweb6bridge3get(v_location_url, "href")]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb19coffee__contest__js10initialize(bindings) {
  const v_generation_prompt = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stale_snapshot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_personal_works = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_creative_endpoint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_voting_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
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
      const object_1574 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1574, v_row]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_1574, "title", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_gallery.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id")]), "title"), () => {
        const _p$10 = "作品已撤回";
        return _p$10;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_1574, "display_name", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_gallery.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id")]), "display_name"), () => {
        const _p$10 = "";
        return _p$10;
      }));
      return object_1574;
    };
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$9]);
    const _p$10 = (v_a, v_b) => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "rank")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "rank"));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$11, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "entry_id"), "localeCompare", [_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "entry_id")]));
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "sort", [_p$10]);
  };
  v_voting_rows.val = _p$6;
  const _p$7 = (v_value, v_signed_in) => {
    const v_remaining = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_signed_in, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "generations");
      const _p$8 = (v_job) => {
        const _p$9 = "queued";
        const _p$10 = "running";
        const _p$11 = "needs_reconcile";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$9, _p$10, _p$11]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "some", [_p$8]);
    }))) {
      const _p$8 = "";
      return _p$8;
    }
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event_remaining"), 0);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
      const _p$9 = "本期生成名额已用完 · 已生成图片仍可投稿";
      return _p$9;
    }
    const v_personal = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_signed_in, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "guest_id"))) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "remaining") : _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event"), "participant_quota");
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_personal]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _p$10 = "";
      return _p$10;
    }
    v_remaining.val = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event_remaining")])) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_personal, _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event_remaining")]) : v_personal;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_signed_in)) {
      const _p$10 = `本期还可生成 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_remaining.val)} 张 · 投稿前仅自己可见`;
      return _p$10;
    } else {
      const _p$10 = `本期最多可生成 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_remaining.val)} 张 · 投稿前仅自己可见`;
      return _p$10;
    }
  };
  v_generation_credits.val = _p$7;
  const _p$8 = (v_path, arg_1, arg_2, v_signal) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_fetcher = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6global("fetch"));
    const v_on_retry = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
      const _p$9 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
      return _p$9;
    });
    const v_attempt = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const first_2437 = new _M0TPB8MutLocalGbE(true);
    return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS73911_2awhile__1(v_path, v_signal, v_fetcher, v_on_retry, v_attempt, first_2437, _cont, _err_cont));
  });
  v_original_image.val = _p$8;
  const _p$9 = (v_job, v_now, v_activity) => {
    const v_ahead = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_job);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      const _p$11 = "";
      return _p$11;
    }
    const _p$11 = "queued";
    const _p$12 = "running";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _p$12]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$13, () => {
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "queue"));
      return _p$14;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_job_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state"))), () => {
        const _p$14 = "";
        return _p$14;
      });
    }
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "generation_allowed"), false);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
      const _p$15 = "活动暂不可生成，排队进度等待主办确认。";
      return _p$15;
    }
    const v_q = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "queue");
    v_ahead.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_q, "ahead")]), () => 0)]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "status");
    const _p$15 = "blocked";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$15);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
      let _tmp$3;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "reason");
      const _p$17 = "closed";
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$17);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        const _p$19 = "本期已截止，排队任务正在结算。";
        _tmp$3 = _p$19;
      } else {
        const _p$19 = "队列暂时暂停，等待主办核对。";
        _tmp$3 = _p$19;
      }
      return _tmp$3;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "status");
    const _p$17 = "delayed";
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$17);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      let _tmp$4;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
      const _p$19 = "running";
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$19);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _p$21 = "还在生成，已超过预计时间。离开页面也不会丢失任务。";
        _tmp$4 = _p$21;
      } else {
        const _p$21 = `前面还有 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_ahead.val)} 人，当前生成比预计久一些。`;
        _tmp$4 = _p$21;
      }
      return _tmp$4;
    }
    let v_time;
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
    const _p$19 = "running";
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$19);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$20, () => {
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_ahead.val, 0);
      return _p$21;
    }))) {
      v_time = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "estimated_ready_ms");
    } else {
      v_time = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "estimated_start_ms");
    }
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge12loose__equal(v_time, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_time])]));
      return _p$22;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge3get(v_job_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")));
    }
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_time])) - _M0FP36vectie14moontown_2dweb6bridge6number(v_now);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
    const v_seconds = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "ceil", [_p$23])]);
    let v_duration;
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_seconds, 60, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seconds) / _M0FP36vectie14moontown_2dweb6bridge6number(60);
      const _p$26 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "ceil", [_p$25]))} 分钟`;
      v_duration = _p$26;
    } else {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seconds) / _M0FP36vectie14moontown_2dweb6bridge6number(5);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "ceil", [_p$25])) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
      const _p$27 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [5, _p$26]))} 秒`;
      v_duration = _p$27;
    }
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
    const _p$25 = "running";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$25);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      let _tmp$8;
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_seconds, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        const _p$28 = "正在收尾，请稍等。";
        _tmp$8 = _p$28;
      } else {
        const _p$28 = `正在生成 · 预计还需约 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_duration)}`;
        _tmp$8 = _p$28;
      }
      return _tmp$8;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_ahead.val)) {
      const _p$27 = `前面还有 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_ahead.val)} 人 · 预计约 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_duration)}开始`;
      return _p$27;
    } else {
      const _p$27 = `马上轮到你 · 预计约 ${_M0FP36vectie14moontown_2dweb6bridge4text(v_duration)}完成`;
      return _p$27;
    }
  };
  v_generation_status.val = _p$9;
  const _p$10 = (v_value) => {
    const v_text = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge8or__else(v_value, () => {
      const _p$11 = "";
      return _p$11;
    })]);
    let _tmp$2;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$11 = "^[\\s]*[=+@\\-\\t\\r]";
    const _p$12 = "";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$11, _p$12]), "test", [v_text]))) {
      const _p$13 = "'";
      _tmp$2 = _p$13;
    } else {
      const _p$13 = "";
      _tmp$2 = _p$13;
    }
    const _tmp$4 = _tmp$2;
    const _p$13 = "\"";
    const _p$14 = "\"\"";
    const _p$15 = `\"${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "replaceAll", [_p$13, _p$14])))}\"`;
    return _p$15;
  };
  v_csv_cell.val = _p$10;
  const _p$11 = (v_bytes, arg_1) => {
    const v_produce_id = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
      const _p$12 = "";
      return _p$12;
    });
    const v_signature = _M0FP36vectie14moontown_2dweb6bridge4list([137, 80, 78, 71, 13, 10, 26, 10]);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, "length"), 20, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$12, () => {
      const _p$13 = (v_n, v_i) => {
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), v_n);
        return _p$14;
      };
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_signature, "every", [_p$13]));
      return _p$14;
    }))) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$13 = "图片格式不可用";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$13]));
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []);
    const _p$13 = "AIGC\u0000";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
    const _p$14 = "1";
    const _tmp$4 = { _0: "Label", _1: _p$14 };
    const _p$15 = "LunaNexa";
    const _tmp$5 = { _0: "ContentProducer", _1: _p$15 };
    const _tmp$6 = { _0: "ProduceID", _1: v_produce_id };
    const _p$16 = "MoonTown";
    const v_payload = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "encode", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$13, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "ContentPropagator", _1: _p$16 }, { _0: "PropagateID", _1: v_produce_id }], 5))]))]);
    const v_chunk = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "length"), 12)]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("DataView"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_chunk, "buffer")]), "setUint32", [0, _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "length")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_chunk, "set", [_M0FP36vectie14moontown_2dweb6bridge4list([116, 69, 88, 116]), 4]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_chunk, "set", [v_payload, 8]);
    let v_crc = 4294967295;
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_chunk, "subarray", [4, _p$17]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$4) {
        const item_5829 = _bind$5[_];
        v_crc = _M0FP36vectie14moontown_2dweb6bridge8bit__xor(v_crc, item_5829);
        v_crc;
        let v_bit = 0;
        let first_5894 = true;
        while (true) {
          if (first_5894) {
            first_5894 = false;
          } else {
            v_bit = _M0FP36vectie14moontown_2dweb6bridge3add(v_bit, 1);
            v_bit;
          }
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_bit, 8, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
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
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_chunk, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(4);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "setUint32", [_p$18, _M0FP36vectie14moontown_2dweb6bridge15unsigned__shift(_M0FP36vectie14moontown_2dweb6bridge8bit__xor(v_crc, 4294967295), 0)]);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(12);
    const v_offset = _p$19;
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("String"), "fromCharCode", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_bytes, "subarray", [_M0FP36vectie14moontown_2dweb6bridge3add(v_offset, 4), _M0FP36vectie14moontown_2dweb6bridge3add(v_offset, 8)])])]));
    const _p$20 = "IEND";
    const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$20);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$22 = "图片数据不完整";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_p$22]));
    }
    const v_result = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_chunk, "length"))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_result, "set", [_M0FP36vectie14moontown_2dweb6bridge4call(v_bytes, "subarray", [0, v_offset])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_result, "set", [v_chunk, v_offset]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_result, "set", [_M0FP36vectie14moontown_2dweb6bridge4call(v_bytes, "subarray", [v_offset]), _M0FP36vectie14moontown_2dweb6bridge3add(v_offset, _M0FP36vectie14moontown_2dweb6bridge3get(v_chunk, "length"))]);
    return v_result;
  };
  v_label_png.val = _p$11;
  const _p$12 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_scope = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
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
    const v_params = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_origin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fit_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_claim = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sharing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_shared_target_handled = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_landing_handled = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_personal_progress = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_land = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_shared_target = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_auth = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_notice = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_active = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_history_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clear_history = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clear_private = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_load_artwork = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open_artwork = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_image = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_wall = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_history = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_own_wall = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_voting = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_renewal_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clear_renewal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sync_renewal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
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
    const _p$13 = () => {
      const _tmp$2 = v__dollar.val;
      const _p$14 = "prompt";
      const _tmp$3 = { _0: "prompt", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$14]), "value") };
      const _tmp$4 = { _0: "selected", _1: v_selected.val };
      const _tmp$5 = { _0: "pendingIntent", _1: v_pending_intent.val };
      const _tmp$6 = { _0: "following", _1: v_follow_generation.val };
      const _tmp$7 = v__dollar.val;
      const _p$15 = "entry-title";
      const _tmp$8 = { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$15]), "value") };
      const _tmp$9 = v__dollar.val;
      const _p$16 = "display-name";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$8, { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$16]), "value") }, { _0: "titleJob", _1: v_title_job.val }, { _0: "titleAuto", _1: v_title_auto.val }], 8));
    };
    v_current_draft.val = _p$13;
    const _p$14 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_draft_event_id.val)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_drafts.val, "write", [v_draft_owner.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_draft.val, [])]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_save_draft.val = _p$14;
    const _p$15 = (v_owner, v_inherited) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const v_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_epoch = v_identity_epoch.val;
      const _tmp$2 = v__dollar.val;
      const _p$16 = "prompt";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$16]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const v_prompt_before = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$3, "value");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inherited)) {
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8658State__0(v_inherited, v__dollar, v_state, v_selected, v_pending_intent, v_follow_generation, v_identity_epoch, v_draft_owner, v_upload_draft, v_title_job, v_title_auto, v_drafts, v_save_draft, v_notice, v_render, v_owner, v_inherited, v_value, v_epoch, v_prompt_before));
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
            const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8658State__0(_cont_param, v__dollar, v_state, v_selected, v_pending_intent, v_follow_generation, v_identity_epoch, v_draft_owner, v_upload_draft, v_title_job, v_title_auto, v_drafts, v_save_draft, v_notice, v_render, v_owner, v_inherited, v_value, v_epoch, v_prompt_before));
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8658State__0(_payload, v__dollar, v_state, v_selected, v_pending_intent, v_follow_generation, v_identity_epoch, v_draft_owner, v_upload_draft, v_title_job, v_title_auto, v_drafts, v_save_draft, v_notice, v_render, v_owner, v_inherited, v_value, v_epoch, v_prompt_before));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    });
    v_restore_draft.val = _p$15;
    const _p$16 = () => {
      const v_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_viewport = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "visualViewport");
      v_height.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport, "height"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "innerHeight"));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$17 = "dialog[open]";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelectorAll", [_p$17]);
      const _p$18 = (v_open_dialog) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_open_dialog, "style");
        const _p$19 = "--dialog-height";
        const _p$20 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_height.val)}px`;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "setProperty", [_p$19, _p$20]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_open_dialog, "style");
        const _p$21 = "--dialog-center";
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport, "offsetTop"), () => 0);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$23 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$22))}px`;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "setProperty", [_p$21, _p$23]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$18]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_fit_dialog.val = _p$16;
    const _p$17 = (arg_0) => {
      const v_seen = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => false);
      const _tmp$2 = v__dollar.val;
      const _p$18 = "my-works-link";
      const v_link = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$18]);
      const _p$19 = "我的作品";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "textContent", _p$19);
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$20, () => {
        const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries"), "length"));
        return _p$21;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$21 = "town-review";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _M0FP36vectie14moontown_2dweb6bridge3get(v_endpoint.val, "pathname"), v_draft_event_id.val, v_actor.val]);
      const _p$22 = ":";
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "join", [_p$22]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries");
      const _p$23 = (v_entry) => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state");
        const _p$24 = "superseded";
        const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$24);
        return _p$25;
      };
      const v_latest = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "findLast", [_p$23]);
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_latest);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_latest, "id");
      const _p$25 = "-";
      const v_version = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$25), _M0FP36vectie14moontown_2dweb6bridge3get(v_latest, "state"));
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
        const v_previous = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("localStorage"), "getItem", [v_key]);
        const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_previous);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => v_seen))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("localStorage"), "setItem", [v_key, v_version]);
        } else {
          const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_previous, v_version);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
            const _p$28 = "我的作品 · ";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_p$28, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_latest, "state"))), () => {
              const _p$29 = "有更新";
              return _p$29;
            })));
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
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show_personal_progress.val = _p$17;
    const _p$18 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_landing_handled.val, () => v_shared_target.val))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_landing_handled.val = true;
      v_landing_handled.val;
      const v_anchor = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash"), "slice", [1]);
      const _p$19 = "gallery";
      const _p$20 = "awards";
      const _p$21 = "moderation";
      const _p$22 = "choose-upload";
      const _p$23 = "exhibition";
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20, _p$21, _p$22, _p$23]), "includes", [v_anchor]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$25 = "gallery";
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_anchor, _p$25);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        const _tmp$2 = v_show_wall.val;
        let _tmp$3;
        const _tmp$4 = v_params.val;
        const _p$27 = "wall";
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "get", [_p$27]);
        const _p$28 = "mine";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$28);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
          const _p$30 = "mine";
          _tmp$3 = _p$30;
        } else {
          const _p$30 = "public";
          _tmp$3 = _p$30;
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3]);
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame");
      const _p$27 = () => {
        const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_anchor]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_target, () => {
          const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "hidden"));
          return _p$28;
        }))) {
          const _p$28 = "start";
          const _tmp$3 = { _0: "block", _1: _p$28 };
          const _p$29 = "instant";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "behavior", _1: _p$29 }], 2))]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$27]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_land.val = _p$18;
    const _p$19 = () => {
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_history_request.val, "abort", []);
      v_history_request.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_history_request.val;
      const _tmp$2 = v__dollar.val;
      const _p$20 = "older-works";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$20]), "replaceChildren", []);
      const _tmp$3 = v__dollar.val;
      const _p$21 = "older-works";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$21]), "hidden", true);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_clear_history.val = _p$19;
    const _p$20 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_history.val, []);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_download_controller.val, "abort", []);
      v_download_controller.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_download_controller.val;
      const _tmp$2 = v__dollar.val;
      const _p$21 = "download";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$21]), "disabled", false);
      const _tmp$3 = v__dollar.val;
      const _p$22 = "download";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$22]);
      const _p$23 = "保存图片 ↓";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$23);
      const _p$24 = "";
      v_selected.val = _p$24;
      v_selected.val;
      const _p$25 = "";
      v_title_job.val = _p$25;
      v_title_job.val;
      v_title_auto.val = false;
      v_title_auto.val;
      v_pending_intent.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_pending_intent.val;
      v_follow_generation.val = false;
      v_follow_generation.val;
      const _tmp$5 = v__dollar.val;
      const _p$26 = "create-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$26]), "reset", []);
      const _tmp$6 = v__dollar.val;
      const _p$27 = "submit-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$27]), "reset", []);
      const _tmp$7 = v__dollar.val;
      const _p$28 = "prompt-count";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$28]);
      const _p$29 = "0 / 2000";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "textContent", _p$29);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$30 = "[data-prompt]";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "querySelectorAll", [_p$30]);
      const _p$31 = (v_button) => {
        const _p$32 = "aria-pressed";
        const _p$33 = "false";
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$32, _p$33]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "forEach", [_p$31]);
      const _tmp$11 = v__dollar.val;
      const _p$32 = "submit-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$32]), "close", []);
      const _tmp$12 = v__dollar.val;
      const _p$33 = "artwork-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$33]), "close", []);
      const _tmp$13 = v__dollar.val;
      const _p$34 = "disqualify-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$34]), "close", []);
      const _p$35 = "";
      v_disqualify_entry.val = _p$35;
      v_disqualify_entry.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_claim.val, "close", []);
      const _p$36 = "auto";
      v_wall.val = _p$36;
      v_wall.val;
      const _p$37 = "";
      v_own_wall_key.val = _p$37;
      v_own_wall_key.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sharing.val, "close", []);
      const _tmp$14 = v__dollar.val;
      const _p$38 = "artwork-image";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$38]);
      const _p$39 = "src";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "removeAttribute", [_p$39]);
      const _tmp$16 = v__dollar.val;
      const _p$40 = "result-image";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$40]);
      const _p$41 = "src";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "removeAttribute", [_p$41]);
      const _tmp$18 = v__dollar.val;
      const _p$42 = "result-image";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$42]);
      const _p$43 = "data-job";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "removeAttribute", [_p$43]);
      const _tmp$20 = v__dollar.val;
      const _p$44 = "result";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$44]), "hidden", true);
      const _tmp$21 = v__dollar.val;
      const _p$45 = "empty-preview";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$45]), "hidden", false);
      const _tmp$22 = v__dollar.val;
      const _p$46 = "result-panel";
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$46]), "classList");
      const _p$47 = "is-empty";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "add", [_p$47]);
      const _tmp$24 = v__dollar.val;
      const _p$48 = "moderation";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$48]), "hidden", true);
      const _tmp$25 = v__dollar.val;
      const _p$49 = "recap-lines";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$49]), "replaceChildren", []);
      const _tmp$26 = v__dollar.val;
      const _p$50 = "recap-lines";
      _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$50]), "dataset"), "version");
      const _tmp$27 = v__dollar.val;
      const _p$51 = "recap";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$51]), "hidden", true);
      const _tmp$28 = v__dollar.val;
      const _p$52 = "recap";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$52]), "open", false);
      const _p$53 = "";
      v_renewal_key.val = _p$53;
      v_renewal_key.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_renewal.val, []);
      const _tmp$29 = v__dollar.val;
      const _p$54 = "host-shortcut";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$54]), "hidden", true);
      const _tmp$30 = v__dollar.val;
      const _p$55 = "vote-feedback";
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$55]);
      const _p$56 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "textContent", _p$56);
      const _p$57 = "";
      v_ranking_key.val = _p$57;
      v_ranking_key.val;
      const _tmp$32 = v__dollar.val;
      const _p$58 = "my-entry";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$58]), "hidden", true);
      const _tmp$33 = v__dollar.val;
      const _p$59 = "follow-community";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$59]), "hidden", true);
      const _tmp$34 = v__dollar.val;
      const _p$60 = "follow-community";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$60]), "open", false);
      const _tmp$35 = v__dollar.val;
      const _p$61 = "history";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$61]), "replaceChildren", []);
      const _p$62 = "";
      v_history_key.val = _p$62;
      v_history_key.val;
      v_upload_draft.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_upload_draft.val;
      const _tmp$36 = v__dollar.val;
      const _p$63 = "replace-upload";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_p$63]), "hidden", true);
      const _tmp$37 = v__dollar.val;
      const _p$64 = "own-wall";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$64]), "replaceChildren", []);
      const _tmp$38 = v__dollar.val;
      const _p$65 = "review-queue";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$65]), "replaceChildren", []);
      const _tmp$39 = v__dollar.val;
      const _p$66 = "my-works-link";
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$66]);
      const _p$67 = "我的作品";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "textContent", _p$67);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "clear", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_review_returns.val, "clear", []);
      const _p$68 = "";
      v_review_key.val = _p$68;
      v_review_key.val;
      v_voting_dirty.val = false;
      v_voting_dirty.val;
      const _tmp$41 = v__dollar.val;
      const _p$69 = "voting-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$69]), "reset", []);
      const _tmp$42 = v__dollar.val;
      const _p$70 = "award-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$70]), "reset", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_clear_private.val = _p$20;
    const _p$21 = (v_path, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const v_options = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const v_response = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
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
        const object_17310 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _p$22 = "same-origin";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_17310, "credentials", _p$22);
        const _p$23 = "no-store";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_17310, "cache", _p$23);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("AbortSignal");
        let _tmp$6;
        const _p$24 = "uploads";
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$24);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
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
        _M0FP36vectie14moontown_2dweb6bridge3put(object_17310, "signal", _tmp$7);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_17310, v_options]);
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$4, object_17310]);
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
            const _bind$8 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9028State__0(_cont_param, v_response));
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
              _cont$3(_payload);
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9028State__0(_payload, v_response));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8988State__1(_cont_param, v_response, _cont$2, _err_cont$2));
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
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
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
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8988State__1(_payload, v_response, _cont$2, _err_cont$2));
      }
    });
    v_request.val = _p$21;
    const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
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
      const _p$23 = () => {
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_token, v_artwork_request.val);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$24, () => {
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
          return _p$25;
        }), () => {
          const _tmp$3 = v__dollar.val;
          const _p$25 = "artwork-dialog";
          return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$25]), "open");
        });
      };
      const v_current = _p$23;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_artwork_url.val)) {
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [v_artwork_url.val]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
      }
      const _p$24 = "";
      v_artwork_url.val = _p$24;
      v_artwork_url.val;
      const _tmp$3 = v__dollar.val;
      const _p$25 = "artwork-image";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$25]);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", true);
      const _tmp$5 = v__dollar.val;
      const _p$26 = "artwork-loading";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$26]);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "hidden", false);
      const _tmp$7 = v__dollar.val;
      const _p$27 = "artwork-loading";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$27]);
      let _tmp$8;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$8 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$9 = _tmp$8;
      const _p$28 = "正在加载原图…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _p$28);
      const _tmp$10 = v__dollar.val;
      const _p$29 = "retry-artwork";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$29]);
      let _tmp$11;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$11 = _ok._0;
      } else {
        return _bind$8;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", true);
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
        const _tmp$12 = v_original_image.val;
        const _tmp$13 = v_url.val;
        const _tmp$14 = v__dollar.val;
        const _p$30 = "artwork-image";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [_p$30]);
        let _tmp$15;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$15 = _ok._0;
        } else {
          return _bind$10;
        }
        const _p$31 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$15, "dataset"), "job"))}`;
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$31]);
        let _tmp$16;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$16 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$17 = _tmp$16;
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
        const _p$32 = () => {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_current, []))) {
            const _tmp$19 = v__dollar.val;
            const _p$33 = "artwork-loading";
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$33]);
            const _p$34 = "连接较慢，正在重新加载…";
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "textContent", _p$34);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_tmp$17, _tmp$18, _p$32, _M0FP36vectie14moontown_2dweb6bridge3get(v_controller, "signal")]);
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
            const _bind$14 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9448State__1(_cont_param, v__dollar, v_artwork_url, v_current, _cont$3, _err_cont$3));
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
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS936(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9448State__1(_payload, v__dollar, v_artwork_url, v_current, _cont$3, _err_cont$3));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9408State__0(_cont_param, v__dollar, v_current));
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
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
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
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9408State__0(_payload, v__dollar, v_current));
      }
    });
    v_load_artwork.val = _p$22;
    const _p$23 = (v_job_id, v_title) => {
      v_artwork_return.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement");
      v_artwork_return.val;
      const _tmp$2 = v__dollar.val;
      const _p$24 = "artwork-title";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$24]), "textContent", v_title);
      const _tmp$3 = v__dollar.val;
      const _p$25 = "artwork-image";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$25]), "dataset"), "job", v_job_id);
      const _tmp$4 = v__dollar.val;
      const _p$26 = "artwork-image";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$26]), "alt", v_title);
      const _tmp$5 = v__dollar.val;
      const _p$27 = "artwork-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$27]), "showModal", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_load_artwork.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_open_artwork.val = _p$23;
    const _p$24 = (v_job_id, v_title, arg_2) => {
      const v_variant = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
        const _p$25 = "thumb";
        return _p$25;
      });
      const _tmp$2 = v_node.val;
      const _p$25 = "button";
      const _p$26 = "image-wrap image-open";
      const v_wrap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$25, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$26]);
      const _p$27 = "button";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wrap, "type", _p$27);
      const _p$28 = "aria-label";
      const _p$29 = `放大查看：${_M0FP36vectie14moontown_2dweb6bridge4text(v_title)}`;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_wrap, "setAttribute", [_p$28, _p$29]);
      const _p$30 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_artwork.val, [v_job_id, v_title]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wrap, "onclick", _p$30);
      const _tmp$3 = v_node.val;
      const _p$31 = "img";
      const v_img = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$31]);
      const _p$32 = "thumb";
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_variant, _p$32);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        const _p$34 = "(max-width: 590px) calc((100vw - 44px) / 2), (max-width: 800px) calc((100vw - 92px) / 3), (max-width: 1180px) calc((100vw - 120px) / 3), 354px";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "sizes", _p$34);
        const _tmp$4 = v_url.val;
        const _p$35 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_job_id)}/thumb`;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$35]));
        const _tmp$6 = v_url.val;
        const _p$36 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_job_id)}/preview`;
        const _p$37 = `${_tmp$5} 384w, ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$36]))} 768w`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "srcset", _p$37);
      }
      const _tmp$4 = v_url.val;
      const _p$34 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_job_id)}/${_M0FP36vectie14moontown_2dweb6bridge4text(v_variant)}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "src", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$34]));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "alt", v_title);
      const _p$35 = "lazy";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "loading", _p$35);
      const _p$36 = "async";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "decoding", _p$36);
      let _tmp$5;
      const _p$37 = "preview";
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_variant, _p$37);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
        _tmp$5 = 768;
      } else {
        _tmp$5 = 384;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "width", _tmp$5);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "height", _M0FP36vectie14moontown_2dweb6bridge3get(v_img, "width"));
      const _p$39 = "error";
      const _p$40 = () => {
        const _p$41 = "预览暂不可用，点按查看原图。";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "alt", _p$41);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_img, "addEventListener", [_p$39, _p$40]);
      const _tmp$6 = v_node.val;
      const _p$41 = "span";
      const _p$42 = "AI 生成";
      const _p$43 = "ai-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_wrap, "append", [v_img, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$41, _p$42, _p$43])]);
      return v_wrap;
    };
    v_image.val = _p$24;
    const _p$25 = (v_value) => {
      const v_now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_gallery = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_stale_snapshot.val, [v_state.val, v_value, v_actor.val]))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_next_actor = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "account_id");
      const v_next_owner = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_next_actor, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "guest_id")), () => {
        const _p$26 = "visitor";
        return _p$26;
      });
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_draft_event_id.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event"), "id"));
      const v_switched = _p$26;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_switched)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
        v_identity_epoch.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_identity_epoch.val, 1);
        v_identity_epoch.val;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_draft_event_id.val)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_private.val, []);
          const _p$27 = "";
          v_after_auth.val = _p$27;
          v_after_auth.val;
          const _tmp$2 = v_notice.val;
          const _p$28 = "活动已换期，上一期的草稿已单独保留。";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$28]);
        }
        v_draft_event_id.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event"), "id");
        v_draft_event_id.val;
        v_draft_owner.val = v_next_owner;
        v_draft_owner.val;
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "scopedDraftStore");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_endpoint.val, "href");
        const _tmp$4 = v_draft_event_id.val;
        const _p$27 = (v_message) => {
          const _tmp$5 = v_notice.val;
          const _p$28 = "draft-notice";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_message, true, _p$28]);
        };
        v_drafts.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _tmp$4, _p$27]);
        v_drafts.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_draft.val, [v_next_owner]);
        const _p$28 = "";
        v_own_wall_key.val = _p$28;
        v_own_wall_key.val;
        const _p$29 = "";
        v_history_key.val = _p$29;
        v_history_key.val;
        const _p$30 = "";
        v_ranking_key.val = _p$30;
        v_ranking_key.val;
      }
      const v_gallery_changed = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_switched, () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val);
        return _p$27;
      }), () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "gallery")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery")]));
        return _p$27;
      });
      const v_changed = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_switched, () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val);
        return _p$27;
      }), () => {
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
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_value, v_state.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$27, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "server_ms")))) {
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "server_ms")])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []));
        v_clock_offset.val = _p$28;
        v_clock_offset.val;
      }
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_next_owner, v_draft_owner.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        const v_current = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_draft.val, []);
        const v_meaningful = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_current, "prompt"), "trim", []), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "selected")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "title")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "pendingIntent"));
        let v_inherited;
        const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$29, () => v_meaningful), () => _M0FP36vectie14moontown_2dweb6bridge11alternative(v_next_actor, () => {
          const _tmp$2 = v_draft_owner.val;
          const _p$30 = "visitor";
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$30);
          return _p$31;
        })))) {
          v_inherited = v_current;
        } else {
          v_inherited = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
        v_identity_epoch.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_identity_epoch.val, 1);
        v_identity_epoch.val;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_actor.val, () => {
          const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_actor.val, v_next_actor);
          return _p$30;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_private.val, []);
          const _tmp$2 = v_notice.val;
          const _p$30 = "已切换账户，原账户草稿仍保存在本机。";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$30]);
        }
        v_draft_owner.val = v_next_owner;
        v_draft_owner.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_draft.val, [v_next_owner, v_inherited]);
        const _p$30 = "";
        v_own_wall_key.val = _p$30;
        v_own_wall_key.val;
      }
      v_actor.val = v_next_actor;
      v_actor.val;
      v_state.val = v_value;
      v_state.val;
      v_now.val = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val);
      const v_ev = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event");
      const v_phase = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "creationPhase"), [v_ev, v_now.val]);
      const v_invitation = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "coffeeEntry"), [v_value, v_now.val]);
      const v_guide = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "creationGuide"), [v_ev]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$29 = ".prompt-chips";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$29]), "hidden", false);
      const _tmp$3 = v__dollar.val;
      const _p$30 = "previous-round";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$30]);
      const _tmp$5 = v_params.val;
      const _p$31 = "activity";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "has", [_p$31]), () => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "id");
        const _p$32 = "banxing-coffee-20261106";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$32);
        return _p$33;
      }));
      const _tmp$6 = v__dollar.val;
      const _p$32 = "previous-round";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$32]);
      let _tmp$8;
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
      const _p$33 = "snowfall";
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$33);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        const _p$35 = "/coffee-week04/coffee-contest.html";
        _tmp$8 = _p$35;
      } else {
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
        const _p$35 = "winter";
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$35);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
          const _p$37 = "/coffee-week03/coffee-contest.html";
          _tmp$8 = _p$37;
        } else {
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
          const _p$37 = "warm";
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$37);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
            const _p$39 = "/coffee-week02/coffee-contest.html";
            _tmp$8 = _p$39;
          } else {
            const _p$39 = "/coffee-week01/coffee-contest.html";
            _tmp$8 = _p$39;
          }
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "href", _tmp$8);
      const _tmp$10 = v__dollar.val;
      const _p$35 = "previous-round";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$35]);
      let _tmp$12;
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
      const _p$36 = "snowfall";
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$36);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        const _p$38 = "第四期作品";
        _tmp$12 = _p$38;
      } else {
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
        const _p$38 = "winter";
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$38);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
          const _p$40 = "第三期作品";
          _tmp$12 = _p$40;
        } else {
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_guide, "key");
          const _p$40 = "warm";
          const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$40);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
            const _p$42 = "第二期作品";
            _tmp$12 = _p$42;
          } else {
            const _p$42 = "第一期作品";
            _tmp$12 = _p$42;
          }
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
      const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_refresh_error.val);
      const v_activity_allowed = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
        const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "generation_allowed"), false);
        return _p$44;
      }), () => {
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_invitation, "phase");
        const _p$44 = "offline";
        const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$44);
        return _p$45;
      });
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
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "upload_max_bytes")]), 0, ">");
      const v_upload_allowed = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$61, () => v_activity_allowed), () => {
        const _p$62 = "open";
        const _p$63 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$62);
        return _p$63;
      });
      const _p$62 = "open";
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$62);
      const v_fallback = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$63, () => {
        const _p$64 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val);
        return _p$64;
      }), () => {
        const _p$64 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active.val, []));
        return _p$64;
      }), () => {
        const _tmp$39 = v__dollar.val;
        const _p$64 = "generate";
        return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$64]), "disabled");
      });
      const _tmp$39 = v__dollar.val;
      const _p$64 = "draft-toggle";
      const v_draft = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$64]);
      const _p$65 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_fallback);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$65, () => {
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement");
        const _tmp$41 = v__dollar.val;
        const _p$66 = "prompt";
        const _p$67 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$40, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$66]));
        return _p$67;
      }))) {
        const _p$66 = "aria-expanded";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_draft, "setAttribute", [_p$66, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_fallback])]);
      }
      const _tmp$40 = v__dollar.val;
      const _p$66 = "creation-fallback";
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$66]);
      const _p$67 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_fallback);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "hidden", _p$67);
      const _tmp$42 = v__dollar.val;
      const _p$68 = "creation-reason";
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$68]);
      let _tmp$44;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fallback)) {
        const _p$69 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_activity_allowed);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$69)) {
          const _p$70 = "本期暂不可投稿";
          _tmp$44 = _p$70;
        } else {
          const _p$70 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_create);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$70, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "provider_ready")))) {
            const _p$71 = "登录后可生成作品";
            _tmp$44 = _p$71;
          } else {
            const _tmp$45 = v__dollar.val;
            const _p$71 = "generate";
            _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$71]), "textContent");
          }
        }
      } else {
        const _p$69 = "";
        _tmp$44 = _p$69;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "textContent", _tmp$44);
      const _tmp$45 = v__dollar.val;
      const _p$69 = "view-gallery";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$69]), "hidden", v_upload_allowed);
      const _tmp$46 = v__dollar.val;
      const _p$70 = "retry-create";
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [_p$70]);
      const _p$71 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_refresh_error.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$47, "hidden", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$71, () => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "provider_ready"), () => {
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "remaining"), 0);
        return _p$72;
      }), () => {
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event_remaining"), 0);
        return _p$72;
      })));
      const _tmp$48 = v__dollar.val;
      const _p$72 = "create-form";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [_p$72]), "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_closed, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_fallback, () => {
        const _p$73 = "aria-expanded";
        const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge4call(v_draft, "getAttribute", [_p$73]);
        const _p$74 = "true";
        const _p$75 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$49, _p$74);
        return _p$75;
      })));
      const _tmp$49 = v__dollar.val;
      const _p$73 = "generate";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$73]), "hidden", v_fallback);
      const _tmp$50 = v__dollar.val;
      const _p$74 = "choose-upload";
      const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [_p$74]);
      let _tmp$52;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_fallback, () => v_upload_allowed))) {
        const _p$75 = "primary";
        _tmp$52 = _p$75;
      } else {
        const _p$75 = "secondary";
        _tmp$52 = _p$75;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "className", _tmp$52);
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$75 = ".creation-or";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "querySelector", [_p$75]), "hidden", v_fallback);
      const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$76 = ".create-section";
      const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "querySelector", [_p$76]), "classList");
      const _p$77 = "upload-first";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "toggle", [_p$77, v_fallback]);
      const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$78 = ".create-section";
      const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$56, "querySelector", [_p$78]), "classList");
      const _p$79 = "is-closed";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$57, "toggle", [_p$79, v_closed]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "name"))) {
        const _tmp$58 = v__dollar.val;
        const _p$80 = "event-name";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [_p$80]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "name"));
        const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$81 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "name"))}｜未来社区`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "title", _p$81);
      }
      const _tmp$58 = v__dollar.val;
      const _p$80 = "choose-upload";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [_p$80]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$81 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_upload_allowed);
        return _p$81;
      }));
      const _tmp$59 = v__dollar.val;
      const _p$81 = "replace-upload";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [_p$81]), "disabled", v_writing.val);
      const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$82 = ".upload-option";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$60, "querySelector", [_p$82]), "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_closed, () => {
        const _p$83 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_upload_allowed);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$83, () => {
          const _p$84 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_upload_draft.val);
          return _p$84;
        });
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "topic"))) {
        const _tmp$61 = v__dollar.val;
        const _p$83 = "event-topic";
        const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_p$83]);
        const _p$84 = `本期主题：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "topic"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$62, "textContent", _p$84);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "scope"))) {
        const _tmp$61 = v__dollar.val;
        const _p$83 = "event-scope";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_p$83]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "scope"));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "first_person_solution"))) {
        const _tmp$61 = v__dollar.val;
        const _p$83 = "first-person-solution";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_p$83]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "first_person_solution"));
      }
      const _tmp$61 = v_params.val;
      const _p$83 = "activity";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$61, "has", [_p$83]))) {
        const _tmp$62 = v__dollar.val;
        const _p$84 = "prize-description";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [_p$84]), "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "prize_plan"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "prize_plan")), () => {
          const _p$85 = "";
          return _p$85;
        }));
      }
      const _p$84 = (v_value$2, arg_1) => {
        const v_with_time = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
        const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Intl"), "DateTimeFormat");
        const _p$85 = "zh-CN";
        const object_26812 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _p$86 = "Asia/Shanghai";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_26812, "timeZone", _p$86);
        const _p$87 = "2-digit";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_26812, "month", _p$87);
        const _p$88 = "2-digit";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_26812, "day", _p$88);
        const _p$89 = "short";
        _M0FP36vectie14moontown_2dweb6bridge3put(object_26812, "weekday", _p$89);
        const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
        let _tmp$64;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_with_time)) {
          const _p$90 = "2-digit";
          const _tmp$65 = { _0: "hour", _1: _p$90 };
          const _p$91 = "2-digit";
          _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$65, { _0: "minute", _1: _p$91 }, { _0: "hour12", _1: false }], 3));
        } else {
          _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$63, "assign", [object_26812, _tmp$64]);
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$62, [_p$85, object_26812]), "format", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_value$2])]);
      };
      const v_date = _p$84;
      const _tmp$62 = v__dollar.val;
      const _p$85 = "start-time";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [_p$85]), "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "opens_ms")]));
      const _tmp$63 = v__dollar.val;
      const _p$86 = "deadline-time";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$86]), "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "deadline_ms"), true]));
      const _tmp$64 = v__dollar.val;
      const _p$87 = "deadline-note";
      const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [_p$87]);
      const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Intl"), "DateTimeFormat");
      const _p$88 = "zh-CN";
      const _p$89 = "Asia/Shanghai";
      const _tmp$67 = { _0: "timeZone", _1: _p$89 };
      const _p$90 = "2-digit";
      const _tmp$68 = { _0: "month", _1: _p$90 };
      const _p$91 = "2-digit";
      const _tmp$69 = { _0: "day", _1: _p$91 };
      const _p$92 = "2-digit";
      const _tmp$70 = { _0: "hour", _1: _p$92 };
      const _p$93 = "2-digit";
      const _p$94 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$66, [_p$88, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$67, _tmp$68, _tmp$69, _tmp$70, { _0: "minute", _1: _p$93 }, { _0: "hour12", _1: false }], 6))]), "format", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "deadline_ms")])]))} 截稿`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$65, "textContent", _p$94);
      const _tmp$71 = v__dollar.val;
      const _p$95 = "awards-time";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [_p$95]), "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "awards_ms"), true]));
      const _tmp$72 = v__dollar.val;
      const _p$96 = "voting-window";
      const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$72, [_p$96]);
      const _p$97 = `大众投票：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_opens_ms"), true]))} 至 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_date, [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_closes_ms"), true]))}（北京时间）`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$73, "textContent", _p$97);
      const _tmp$74 = v__dollar.val;
      const _p$98 = "phase";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$74, [_p$98]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_invitation, "status"));
      const _tmp$75 = v__dollar.val;
      const _p$99 = "deadline-note";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$75, [_p$99]), "hidden", v_closed);
      const _tmp$76 = v__dollar.val;
      const _p$100 = "exhibition";
      const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [_p$100]);
      const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge3get(v_invitation, "target");
      const _p$101 = "exhibit";
      const _p$102 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$78, _p$101);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$77, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$102, () => {
        const _tmp$79 = v_params.val;
        const _p$103 = "activity";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$79, "has", [_p$103]);
      }), () => {
        const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "pathname");
        const _p$103 = "coffee-week";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$79, "includes", [_p$103]);
      }));
      const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$103 = "a[href=\"#create-title\"]";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$79, "querySelector", [_p$103]), "hidden", v_closed);
      const v_jobs = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$104 = (v_j) => {
        const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge3get(v_j, "state");
        const _p$105 = "completed";
        const _p$106 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$80, _p$105);
        return _p$106;
      };
      const v_completed = _M0FP36vectie14moontown_2dweb6bridge4call(v_jobs, "filter", [_p$104]);
      const _tmp$80 = v__dollar.val;
      const _p$105 = "studio";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [_p$105]), "hidden", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_closed, () => {
        const _p$106 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_jobs, "length"));
        return _p$106;
      }));
      const _p$106 = (v_j) => {
        const _p$107 = "queued";
        const _p$108 = "running";
        const _p$109 = "needs_reconcile";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$107, _p$108, _p$109]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_j, "state")]);
      };
      const v_job = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_jobs, "find", [_p$106]), () => {
        const _p$107 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_jobs, "at", [_p$107]);
      });
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_follow_generation.val, () => {
        const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
        const _p$107 = "completed";
        const _p$108 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$81, _p$107);
        return _p$108;
      }))) {
        v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id");
        v_selected.val;
      }
      const _p$107 = (v_j) => {
        const _p$108 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_j, "id"), v_selected.val);
        return _p$108;
      };
      const _p$108 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "some", [_p$107]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$108)) {
        const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_selected.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "at", [_p$109]), "id"), () => {
          const _p$110 = "";
          return _p$110;
        });
        v_selected.val;
      }
      const _tmp$81 = v__dollar.val;
      const _p$109 = "result";
      const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [_p$109]);
      const _p$110 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$82, "hidden", _p$110);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected.val, () => {
        const _tmp$83 = v__dollar.val;
        const _p$111 = "result-image";
        const _p$112 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$111]), "dataset"), "job"), v_selected.val);
        return _p$112;
      }))) {
        const _tmp$83 = v__dollar.val;
        const _p$111 = "result-image";
        const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$111]);
        const _tmp$85 = v_url.val;
        const _p$112 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(v_selected.val)}/preview`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$84, "src", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [_p$112]));
        const _tmp$86 = v__dollar.val;
        const _p$113 = "result-image";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$113]), "dataset"), "job", v_selected.val);
      }
      const _tmp$83 = v__dollar.val;
      const _p$111 = "choose";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$111]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$112 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_open.val, []));
        return _p$112;
      }), () => {
        const _p$112 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_activity_allowed);
        return _p$112;
      }));
      const _tmp$84 = v__dollar.val;
      const _p$112 = "choose";
      const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$84, [_p$112]), "firstChild");
      let _tmp$86;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_closed)) {
        const _p$113 = "投稿已截止 ";
        _tmp$86 = _p$113;
      } else {
        const _p$113 = "waiting";
        const _p$114 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _p$113);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$114)) {
          const _p$115 = "投稿尚未开始 ";
          _tmp$86 = _p$115;
        } else {
          const _p$115 = "用这张参赛 ";
          _tmp$86 = _p$115;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$85, "textContent", _tmp$86);
      const _tmp$87 = v__dollar.val;
      const _p$113 = "result-note";
      const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$87, [_p$113]);
      let _tmp$89;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_closed)) {
        const _p$114 = "本期投稿已截止，仍可保存自己的图片。";
        _tmp$89 = _p$114;
      } else {
        const _p$114 = "先看看喜不喜欢，再决定是否公开参赛。";
        _tmp$89 = _p$114;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$88, "textContent", _tmp$89);
      const _tmp$90 = v__dollar.val;
      const _p$114 = "empty-preview";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [_p$114]), "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_selected.val, () => v_job)]));
      const _tmp$91 = v__dollar.val;
      const _p$115 = "result-panel";
      const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$91, [_p$115]), "classList");
      const _p$116 = "is-empty";
      const _p$117 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected.val);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$92, "toggle", [_p$116, _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$117, () => {
        const _p$118 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_job);
        return _p$118;
      })]);
      const _tmp$93 = v__dollar.val;
      const _p$118 = "job-status";
      const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$93, [_p$118]);
      const _p$119 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_job);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$94, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$119, () => {
        const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
        const _p$120 = "completed";
        const _p$121 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$95, _p$120);
        return _p$121;
      }));
      const _tmp$95 = v__dollar.val;
      const _p$120 = "job-status";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$95, [_p$120]), "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_generation_status.val, [v_job, v_now.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity")]));
      const _tmp$96 = v__dollar.val;
      const _p$121 = "job-status";
      const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$96, [_p$121]), "dataset");
      const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$122 = "queued";
      const _p$123 = "running";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$97, "active", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$98, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$122, _p$123]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")])]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_follow_generation.val, () => v_job), () => {
        const _p$124 = "queued";
        const _p$125 = "running";
        const _p$126 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$124, _p$125]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")]));
        return _p$126;
      }))) {
        v_follow_generation.val = false;
        v_follow_generation.val;
        const _tmp$99 = v_notice.val;
        let _tmp$100;
        const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
        const _p$124 = "completed";
        const _p$125 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$101, _p$124);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$125)) {
          const _p$126 = "图片已生成，喜欢就用这张参赛。";
          _tmp$100 = _p$126;
        } else {
          const _p$126 = "";
          _tmp$100 = _p$126;
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$99, [_tmp$100]);
        const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state");
        const _p$126 = "completed";
        const _p$127 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$102, _p$126);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$127, () => {
          const _tmp$103 = v_params.val;
          const _p$128 = "wall";
          const _tmp$104 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$103, "get", [_p$128]);
          const _p$129 = "mine";
          const _p$130 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$104, _p$129);
          return _p$130;
        }), () => {
          const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
          const _p$128 = "(max-width: 800px)";
          return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$103, "matchMedia", [_p$128]), "matches");
        }), () => {
          const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement");
          const _p$128 = "input, textarea, select";
          const _p$129 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$103, "matches", [_p$128]));
          return _p$129;
        }))) {
          const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame");
          const _p$128 = () => {
            const _tmp$104 = v__dollar.val;
            const _p$129 = "result";
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [_p$129]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
            const _tmp$105 = v__dollar.val;
            const _p$130 = "result";
            const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$105, [_p$130]);
            const _p$131 = "start";
            const _tmp$107 = { _0: "block", _1: _p$131 };
            let _tmp$108;
            const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
            const _p$132 = "(prefers-reduced-motion: reduce)";
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$109, "matchMedia", [_p$132]), "matches"))) {
              const _p$133 = "instant";
              _tmp$108 = _p$133;
            } else {
              const _p$133 = "smooth";
              _tmp$108 = _p$133;
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$106, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$107, { _0: "behavior", _1: _tmp$108 }], 2))]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$103, [_p$128]);
        }
      }
      const _p$124 = (v_job$2) => _M0FP36vectie14moontown_2dweb6bridge3get(v_job$2, "id");
      const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "map", [_p$124]);
      const _p$125 = ":";
      const v_next_history_key = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$99, "join", [_p$125]);
      const _p$126 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_history_key.val, v_next_history_key);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$126)) {
        const _tmp$100 = v__dollar.val;
        const _p$127 = "history";
        const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$100, [_p$127]);
        const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _p$128 = (v_job2) => {
          const _tmp$103 = v_node.val;
          const _p$129 = "button";
          const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$103, [_p$129]);
          const _p$130 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "type", _p$130);
          const _p$131 = "aria-label";
          const _p$132 = `查看第 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "indexOf", [v_job2]), 1))} 张生成图片`;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$131, _p$132]);
          const _p$133 = "aria-pressed";
          const _tmp$104 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
          const _p$134 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_job2, "id"), v_selected.val);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$133, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [_p$134])]);
          const _tmp$105 = v_node.val;
          const _p$135 = "img";
          const v_img = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$105, [_p$135]);
          const _tmp$106 = v_url.val;
          const _p$136 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_job2, "id"))}/thumb`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "src", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$106, [_p$136]));
          const _p$137 = "lazy";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "loading", _p$137);
          const _p$138 = "async";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "decoding", _p$138);
          const _p$139 = "";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "alt", _p$139);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "append", [v_img]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "job", _M0FP36vectie14moontown_2dweb6bridge3get(v_job2, "id"));
          const _p$140 = () => {
            v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_job2, "id");
            v_selected.val;
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, [v_state.val]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$140);
          return v_button;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$101, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$102, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_completed, "map", [_p$128])])]));
      }
      v_history_key.val = v_next_history_key;
      v_history_key.val;
      const _tmp$100 = v__dollar.val;
      const _p$127 = "history";
      const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$100, [_p$127]);
      const _p$128 = "button";
      const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$101, "querySelectorAll", [_p$128]);
      const _p$129 = (v_button) => {
        const _p$130 = "aria-pressed";
        const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
        const _p$131 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "job"), v_selected.val);
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$130, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$103, [_p$131])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$102, "forEach", [_p$129]);
      const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]))])])), "reverse", []);
      const _p$130 = (v_e) => {
        const _tmp$104 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "state");
        const _p$131 = "superseded";
        const _p$132 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$104, _p$131);
        return _p$132;
      };
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$103, "find", [_p$130]);
      const _tmp$104 = v__dollar.val;
      const _p$131 = "my-entry";
      const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [_p$131]);
      const _p$132 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$105, "hidden", _p$132);
      const _tmp$106 = v__dollar.val;
      const _p$133 = "follow-community";
      const v_follow = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$106, [_p$133]);
      const _p$134 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_follow, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$134, () => {
        const _p$135 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry);
        return _p$135;
      }), () => {
        const _p$135 = "withdrawn";
        const _p$136 = "rejected";
        const _p$137 = "disqualified";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$135, _p$136, _p$137]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state")]);
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_follow, "hidden"))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_follow, "open", false);
      }
      const _tmp$107 = v__dollar.val;
      const _p$135 = "my-entry";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$107, [_p$135]), "replaceChildren", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry)) {
        const _tmp$108 = v_node.val;
        const _p$136 = "div";
        const _p$137 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state")))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"))}`;
        const v_info = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$108, [_p$136, _p$137]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reason"))) {
          const _tmp$109 = v_node.val;
          const _p$138 = "small";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_info, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$109, [_p$138, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reason")])]);
        }
        const _tmp$109 = v__dollar.val;
        const _p$138 = "my-entry";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$109, [_p$138]), "append", [v_info]);
        const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state");
        const _p$139 = "rejected";
        const _p$140 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$110, _p$139);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$140)) {
          const _tmp$111 = v_node.val;
          const _p$141 = "button";
          const _p$142 = "修改后重新投稿";
          const _p$143 = "secondary";
          const v_revise = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$111, [_p$141, _p$142, _p$143]);
          const _p$144 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_revise, "type", _p$144);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_revise, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
            const _p$145 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_open.val, []));
            return _p$145;
          }));
          const _p$145 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_submission.val, [v_entry]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_revise, "onclick", _p$145);
          const _tmp$112 = v__dollar.val;
          const _p$146 = "my-entry";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$112, [_p$146]), "append", [v_revise]);
        }
        const _p$141 = "pending";
        const _p$142 = "approved";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$141, _p$142]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state")]))) {
          const _tmp$111 = v_node.val;
          const _p$143 = "button";
          const _p$144 = "撤回投稿";
          const _p$145 = "text-button";
          const v_withdraw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$111, [_p$143, _p$144, _p$145]);
          const _p$146 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "type", _p$146);
          const _p$147 = () => {
            const _tmp$112 = v_perform.val;
            const _p$148 = "withdraw";
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$112, [_p$148, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id") }], 1))]);
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "onclick", _p$147);
          const _tmp$112 = v__dollar.val;
          const _p$148 = "my-entry";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$112, [_p$148]), "append", [v_withdraw]);
        }
      }
      v_gallery.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _tmp$108 = v__dollar.val;
      const _p$136 = "artwork-dialog";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$108, [_p$136]), "open"), () => {
        const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$110 = v_gallery.val;
        const _p$137 = (v_e) => _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "generation_id");
        const _tmp$111 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$109, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$110, "map", [_p$137])]);
        const _tmp$112 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _p$138 = (v_j) => _M0FP36vectie14moontown_2dweb6bridge3get(v_j, "id");
        const _tmp$113 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$112, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_jobs, "map", [_p$138])]);
        const _tmp$114 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$115 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const _p$139 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "generation"), "id");
        const _tmp$116 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$111, _tmp$113, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$114, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$115, "map", [_p$139])])]));
        const _tmp$117 = v__dollar.val;
        const _p$140 = "artwork-image";
        const _p$141 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$116, "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$117, [_p$140]), "dataset"), "job")]));
        return _p$141;
      }))) {
        const _tmp$109 = v__dollar.val;
        const _p$137 = "artwork-dialog";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$109, [_p$137]), "close", []);
        const _tmp$110 = v__dollar.val;
        const _p$138 = "artwork-image";
        const _tmp$111 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$110, [_p$138]);
        const _p$139 = "src";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$111, "removeAttribute", [_p$139]);
      }
      const _tmp$109 = v__dollar.val;
      const _p$137 = "gallery-empty";
      const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$109, [_p$137]);
      const _p$138 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_gallery.val, "length"), 0, ">");
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$110, "hidden", _p$138);
      const _tmp$111 = v__dollar.val;
      const _p$139 = "vote-note";
      const _tmp$112 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$111, [_p$139]);
      const _p$140 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_gallery.val, "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$112, "hidden", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$140, () => {
        const _p$141 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_url"));
        return _p$141;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_gallery_changed)) {
        const _tmp$113 = v__dollar.val;
        const _p$141 = "gallery-grid";
        const _tmp$114 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$113, [_p$141]);
        const _tmp$115 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$116 = v_gallery.val;
        const _p$142 = (v_entry2) => {
          const _tmp$117 = v_node.val;
          const _p$143 = "article";
          const _p$144 = "gallery-card";
          const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$117, [_p$143, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$144]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "dataset"), "entryId", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id"));
          const _p$145 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_card, "tabIndex", _p$145);
          const _tmp$118 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_image.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "generation_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "title")]);
          const _tmp$119 = v_node.val;
          const _p$146 = "h3";
          const _tmp$120 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$119, [_p$146, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "title")]);
          const _tmp$121 = v_node.val;
          const _p$147 = "p";
          const _p$148 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "display_name"))} · 作品 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id"), "slice", [0, 8]))}`;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$118, _tmp$120, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$121, [_p$147, _p$148])]);
          const _tmp$122 = v_node.val;
          const _p$149 = "button";
          const _p$150 = "";
          const _p$151 = "secondary gallery-vote";
          const v_cast = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$122, [_p$149, _p$150, _p$151]);
          const _p$152 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_cast, "type", _p$152);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_cast, "dataset"), "voteEntry", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_cast, "hidden", true);
          const _p$153 = () => {
            const _tmp$123 = v_perform.val;
            const _p$154 = "vote";
            const _tmp$124 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id") }, { _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []) }], 2));
            const _p$155 = "vote-feedback";
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$123, [_p$154, _tmp$124, _p$155]);
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_cast, "onclick", _p$153);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_cast]);
          const _tmp$123 = v_node.val;
          const _p$154 = "button";
          const _p$155 = "分享作品";
          const _p$156 = "text-button";
          const v_share = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$123, [_p$154, _p$155, _p$156]);
          const _p$157 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_share, "type", _p$157);
          const _p$158 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_sharing.val, "open", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_share, "onclick", _p$158);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_share]);
          const _tmp$124 = v_node.val;
          const _p$159 = "button";
          const _p$160 = "撤下作品";
          const _p$161 = "text-button";
          const v_remove = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$124, [_p$159, _p$160, _p$161]);
          const _p$162 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_remove, "type", _p$162);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_remove, "dataset"), "disqualifyEntry", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_remove, "hidden", true);
          const _p$163 = () => {
            v_disqualify_entry.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "id");
            v_disqualify_entry.val;
            const _tmp$125 = v__dollar.val;
            const _p$164 = "disqualify-work";
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$125, [_p$164]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "title"));
            const _tmp$126 = v__dollar.val;
            const _p$165 = "disqualify-reason";
            const _tmp$127 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$126, [_p$165]);
            const _p$166 = "";
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$127, "value", _p$166);
            const _tmp$128 = v_notice.val;
            const _p$167 = "";
            const _p$168 = "disqualify-notice";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$128, [_p$167, false, _p$168]);
            const _tmp$129 = v__dollar.val;
            const _p$169 = "disqualify-dialog";
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$129, [_p$169]), "showModal", []);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog.val, []);
            const _tmp$130 = v__dollar.val;
            const _p$170 = "disqualify-reason";
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$130, [_p$170]), "focus", []);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_remove, "onclick", _p$163);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_remove]);
          return v_card;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$114, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$115, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$116, "map", [_p$142])])]));
      }
      const v_vote = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_url");
      const _tmp$113 = v__dollar.val;
      const _p$141 = "vote";
      const _tmp$114 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$113, [_p$141]);
      const _p$142 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_vote);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$114, "hidden", _p$142);
      const _tmp$115 = v__dollar.val;
      const _p$143 = "vote";
      const _tmp$116 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$115, [_p$143]);
      let _tmp$117;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_preview"))) {
        const _p$144 = "预览投票页（不计票） ↗";
        _tmp$117 = _p$144;
      } else {
        const _p$144 = "为喜欢的作品投一票 ↗";
        _tmp$117 = _p$144;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$116, "textContent", _tmp$117);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vote)) {
        const _tmp$118 = v__dollar.val;
        const _p$144 = "vote";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$118, [_p$144]), "href", v_vote);
      }
      const _tmp$118 = v__dollar.val;
      const _p$144 = "vote-note";
      const _tmp$119 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$118, [_p$144]);
      let _tmp$120;
      const _p$145 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_opens_ms")]), ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$145, () => {
        const _p$146 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_ev, "voting_closes_ms")]), "<");
        return _p$146;
      }))) {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vote)) {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_preview"))) {
            const _p$146 = "作品名单已锁定。当前为投票预览，不记录票数；正式投票入口稍后公布。";
            _tmp$120 = _p$146;
          } else {
            const _p$146 = "作品名单已锁定。到腾讯文档，为喜欢的灵感加油。";
            _tmp$120 = _p$146;
          }
        } else {
          const _p$146 = "投票入口正在准备，主办配置后会出现在这里。";
          _tmp$120 = _p$146;
        }
      } else {
        const _p$146 = "过审作品会出现在这里。投票开放后，可以为喜欢的作品加油。";
        _tmp$120 = _p$146;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$119, "textContent", _tmp$120);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_voting.val, []);
      const _tmp$121 = v__dollar.val;
      const _p$146 = "awards";
      const _tmp$122 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$121, [_p$146]);
      const _p$147 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "awards"), "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$122, "hidden", _p$147);
      const _tmp$123 = v__dollar.val;
      const _p$148 = "awards";
      const _tmp$124 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$123, [_p$148]);
      const _tmp$125 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$126 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "awards"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$149 = (v_award) => {
        const _tmp$127 = v_gallery.val;
        const _p$150 = (v_e) => {
          const _p$151 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_award, "entry_id"));
          return _p$151;
        };
        const v_entry2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$127, "find", [_p$150]);
        const _tmp$128 = v_node.val;
        const _p$151 = "article";
        const _p$152 = `award-card award-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "prize"))}`;
        const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$128, [_p$151, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$152]);
        const _tmp$129 = v_node.val;
        const _p$153 = "i";
        const _p$154 = "figure";
        const _tmp$130 = { _0: "creative", _1: _p$154 };
        const _p$155 = "tote";
        const _tmp$131 = { _0: "popular", _1: _p$155 };
        const _p$156 = "coffee";
        const _p$157 = `prize-mini prize-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$130, _tmp$131, { _0: "coffee", _1: _p$156 }], 3)), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "prize"))), () => {
          const _p$158 = "coffee";
          return _p$158;
        }))}`;
        const v_art = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$129, [_p$153, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$157]);
        const _p$158 = "aria-hidden";
        const _p$159 = "true";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_art, "setAttribute", [_p$158, _p$159]);
        const _tmp$132 = v_node.val;
        const _p$160 = "div";
        const v_text = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$132, [_p$160]);
        const _tmp$133 = v_node.val;
        const _p$161 = "span";
        const _tmp$134 = _M0FP36vectie14moontown_2dweb6bridge3get(v_prize_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "prize")));
        const _p$162 = "fine-print";
        const _tmp$135 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$133, [_p$161, _tmp$134, _p$162]);
        const _tmp$136 = v_node.val;
        const _p$163 = "h3";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "append", [_tmp$135, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$136, [_p$163, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "title"), () => {
          const _p$164 = "作品已撤回";
          return _p$164;
        })])]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry2)) {
          const _tmp$137 = v_node.val;
          const _p$164 = "p";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$137, [_p$164, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry2, "display_name")])]);
        }
        const _tmp$137 = v_node.val;
        const _p$164 = "p";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$137, [_p$164, _M0FP36vectie14moontown_2dweb6bridge3get(v_award, "reason")])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_art, v_text]);
        return v_card;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$124, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$125, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$126, "map", [_p$149])])]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_changed)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_host.val, []);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_host_controls.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_own_wall.val, []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sharing.val, "update", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_personal_progress.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_land.val, []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_shared_target.val, () => {
        const _p$150 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_shared_target_handled.val);
        return _p$150;
      }))) {
        v_shared_target_handled.val = true;
        v_shared_target_handled.val;
        const _tmp$127 = v_show_wall.val;
        const _p$150 = "public";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$127, [_p$150]);
        const _tmp$128 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$129 = v__dollar.val;
        const _p$151 = "gallery-grid";
        const _tmp$130 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$128, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$129, [_p$151]), "children")])]));
        const _p$152 = (v_card) => {
          const _p$153 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "dataset"), "entryId"), v_shared_target.val);
          return _p$153;
        };
        const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$130, "find", [_p$152]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_target)) {
          const _p$153 = "center";
          const _tmp$131 = { _0: "block", _1: _p$153 };
          const _p$154 = "instant";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$131, { _0: "behavior", _1: _p$154 }], 2))]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
        } else {
          const _tmp$131 = v_notice.val;
          const _p$153 = "这件作品暂不可公开展示，可以看看其他作品。";
          const _p$154 = "vote-feedback";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$131, [_p$153, false, _p$154]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render.val = _p$25;
    const _p$26 = (v_value) => {
      v_wall.val = v_value;
      v_wall.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_own_wall.val, []);
        const _tmp$2 = v_wall.val;
        const _p$27 = "mine";
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$27);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_personal_progress.val, [true]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show_wall.val = _p$26;
    const _p$27 = (v_mine, v_has_works) => {
      const v_activity = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_activity.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "id");
      const v_person = v_actor.val;
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_activity.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$28, () => {
        const _tmp$2 = v_activity.val;
        const _tmp$3 = v_params.val;
        const _p$29 = "activity";
        const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "get", [_p$29]));
        return _p$30;
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_history.val, []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$29 = "";
      const v_prior = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$29);
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_person);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "previousActivity");
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("sessionStorage");
          const _tmp$4 = v_scope.val;
          const _p$31 = "visitor";
          v_prior.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _tmp$4, _p$31, v_activity.val, _M0FP36vectie14moontown_2dweb6bridge9and__then(v_has_works, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "guest_id")]))]);
          v_prior.val;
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
        }
      }
      const _tmp$2 = v__dollar.val;
      const _p$31 = "older-works";
      const v_panel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$31]);
      const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_history.val, []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_history_request.val)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$33 = (v_rounds) => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _p$34 = (arg_0) => {
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "id");
          const v_title = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "title");
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
          const _p$35 = "coffee-contest.html";
          const v_url$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$35, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_scope.val)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_url$2, "searchParams"), "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_scope.val, "key"), _M0FP36vectie14moontown_2dweb6bridge3get(v_scope.val, "value")]);
          }
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url$2, "searchParams");
          const _p$36 = "activity";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "set", [_p$36, v_id]);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url$2, "searchParams");
          const _p$37 = "wall";
          const _p$38 = "mine";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "set", [_p$37, _p$38]);
          const _tmp$7 = v_origin.val;
          const _p$39 = "street-cafe";
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$39);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url$2, "searchParams");
            const _p$41 = "source";
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "set", [_p$41, v_origin.val]);
          }
          const _p$41 = "gallery";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_url$2, "hash", _p$41);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$42 = "a";
          const v_a = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "createElement", [_p$42]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "href", _M0FP36vectie14moontown_2dweb6bridge3get(v_url$2, "href"));
          let _tmp$9;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_title)) {
            const _p$43 = "往期 · ";
            _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$43, v_title);
          } else {
            const _p$43 = "上次创作";
            _tmp$9 = _p$43;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "textContent", _tmp$9);
          const _p$43 = "text-button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "className", _p$43);
          return v_a;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_panel, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_rounds, "map", [_p$34])])]));
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_rounds, "length"), 0);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "hidden", _p$35);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const v_draw = _p$33;
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_person);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw, [_M0FP36vectie14moontown_2dweb6bridge5truth(v_prior.val) ? _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_prior.val }], 1))]) : _M0FP36vectie14moontown_2dweb6bridge4list([])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_history_request.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("AbortController"), []);
      const v_request$2 = v_history_request.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
      const _p$35 = "./api/program/returns/";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [v_activity.val]));
      const _p$36 = "no-store";
      const _tmp$5 = { _0: "cache", _1: _p$36 };
      const _p$37 = "same-origin";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "credentials", _1: _p$37 }, { _0: "signal", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_request$2, "signal") }], 3))]);
      const _p$38 = (v_response) => {
        const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "ok"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$40 = "history";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_p$40]));
        }
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_response, "json", []);
      };
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "then", [_p$38]);
      const _p$39 = (v_value) => {
        const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_history_request.val, v_request$2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$40, () => {
          const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_person, v_actor.val);
          return _p$41;
        }), () => {
          const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "account_id"), v_person);
          return _p$41;
        }))) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "activities");
        const _p$41 = (v_a, v_b) => {
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "opens_ms")])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "opens_ms")]));
          return _p$42;
        };
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "sort", [_p$41])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "then", [_p$39]);
      const _p$40 = () => {
        const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_history_request.val, v_request$2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$41, () => {
          const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_person, v_actor.val);
          return _p$42;
        }))) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$42 = "button";
        const v_retry = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "createElement", [_p$42]);
        const _p$43 = "button";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "type", _p$43);
        const _p$44 = "text-button";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "className", _p$44);
        const _p$45 = "重新加载往期作品";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "textContent", _p$45);
        const _p$46 = () => {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_history.val, []);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_history.val, [true, v_has_works]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "onclick", _p$46);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_panel, "replaceChildren", [v_retry]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "hidden", false);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "catch", [_p$40]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_history.val = _p$27;
    const _p$28 = () => {
      const _tmp$2 = v_wall.val;
      const _p$29 = "mine";
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$29);
      const v_mine = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$30, () => {
        const _tmp$3 = v_wall.val;
        const _p$31 = "auto";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$31);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$32, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations"), "length")]));
      });
      const _tmp$3 = v__dollar.val;
      const _p$31 = "wall-public";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$31]);
      const _p$32 = "aria-pressed";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$32, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$33])]);
      const _tmp$6 = v__dollar.val;
      const _p$34 = "wall-mine";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$34]);
      const _p$35 = "aria-pressed";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "setAttribute", [_p$35, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_mine])]);
      const _tmp$8 = v__dollar.val;
      const _p$36 = "gallery-grid";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$36]), "hidden", v_mine);
      const _tmp$9 = v__dollar.val;
      const _p$37 = "gallery-empty";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$37]), "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_mine, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), "length")])));
      const _tmp$10 = v__dollar.val;
      const _p$38 = "own-wall";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$38]);
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", _p$39);
      const _tmp$12 = v__dollar.val;
      const _p$40 = "own-wall-tools";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$40]);
      const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$41, () => {
        const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        return _p$42;
      }), () => {
        const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries"), "length"));
        return _p$42;
      }), () => {
        const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "claimGroup"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val)]));
        return _p$42;
      }));
      const _tmp$14 = v__dollar.val;
      const _p$42 = "vote-note";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$42]), "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_mine, () => {
        const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), "length"));
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
          const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting_url"));
          return _p$44;
        });
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine)) {
        const _tmp$15 = v__dollar.val;
        const _p$43 = "my-entry";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$43]), "hidden", true);
      }
      const v_works = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_personal_works.val, [v_state.val]);
      const _p$43 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "job");
      const v_jobs = _M0FP36vectie14moontown_2dweb6bridge4call(v_works, "map", [_p$43]);
      const _tmp$15 = v_render_history.val;
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_jobs, "length"), 0, ">");
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_mine, _p$44]);
      const _tmp$16 = v__dollar.val;
      const _p$45 = "own-wall-empty";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$45]);
      const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_mine);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$46, () => {
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_jobs, "length"), 0, ">");
        return _p$47;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_mine, () => {
        const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_jobs, "length"));
        return _p$47;
      }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_active.val, [])))) {
        const _tmp$18 = v__dollar.val;
        const _p$47 = "own-wall";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$47]), "replaceChildren", []);
        const _p$48 = "";
        v_own_wall_key.val = _p$48;
        v_own_wall_key.val;
        const _tmp$19 = v__dollar.val;
        const _p$49 = "own-wall-empty";
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$49]);
        const _tmp$21 = v_generation_status.val;
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations");
        const _p$50 = (v_job) => {
          const _p$51 = "queued";
          const _p$52 = "running";
          const _p$53 = "needs_reconcile";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$51, _p$52, _p$53]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "state")]);
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "find", [_p$50]), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity")]));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$18 = v__dollar.val;
      const _p$47 = "own-wall-empty";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$47]);
      const _p$48 = "生成或上传的作品会保存在这里，投稿后可以查看审核状态。";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "textContent", _p$48);
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge4list([v_jobs, _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), v_writing.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open.val, []), v_actor.val])]);
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_own_wall_key.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_own_wall_key.val = v_key;
      v_own_wall_key.val;
      const _tmp$20 = v__dollar.val;
      const _p$50 = "own-wall";
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$50]);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$51 = (arg_0) => {
        const v_job = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "job");
        const v_entry = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "entry");
        const v_title = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$23 = v_node.val;
        const _p$52 = "article";
        const _p$53 = "gallery-card own-work";
        const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$52, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$53]);
        v_title.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"), () => {
          const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "source");
          const _p$54 = "upload";
          const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$24, _p$54);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
            const _p$56 = "上传的作品";
            return _p$56;
          } else {
            const _p$56 = "我的创作";
            return _p$56;
          }
        });
        let v_status;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry)) {
          v_status = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state"));
        } else {
          const _p$54 = "未投稿";
          v_status = _p$54;
        }
        const v_preview = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_image.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id"), v_title.val]);
        const _p$54 = "aria-label";
        const _p$55 = `查看${_M0FP36vectie14moontown_2dweb6bridge4text(v_title.val)}原图，状态：${_M0FP36vectie14moontown_2dweb6bridge4text(v_status)}`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_preview, "setAttribute", [_p$54, _p$55]);
        const _tmp$24 = v_node.val;
        const _p$56 = "span";
        const _p$57 = `entry-status state-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state"), () => {
          const _p$58 = "draft";
          return _p$58;
        }))}`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_preview, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$56, v_status, _p$57])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_preview]);
        const _tmp$25 = v_node.val;
        const _p$58 = "h3";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$58, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"), () => {
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "source");
          const _p$59 = "upload";
          const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$59);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
            const _p$61 = "上传的作品";
            return _p$61;
          } else {
            const _p$61 = "未命名作品";
            return _p$61;
          }
        })])]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reason"))) {
          const _tmp$26 = v_node.val;
          const _p$59 = "p";
          const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "reason");
          const _p$60 = "review-reason";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$59, _tmp$27, _p$60])]);
        }
        const _tmp$26 = v_node.val;
        const _p$59 = "div";
        const _p$60 = "own-work-actions";
        const v_controls = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$59, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$60]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_entry, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shareableEntry"), [v_state.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")])))) {
          const _tmp$27 = v_node.val;
          const _p$61 = "button";
          const _p$62 = "分享作品";
          const _p$63 = "secondary";
          const v_share = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$61, _p$62, _p$63]);
          const _p$64 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_share, "type", _p$64);
          const _p$65 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_sharing.val, "open", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_share, "onclick", _p$65);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "append", [v_share]);
        }
        const _p$61 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$61, () => {
          const _p$62 = "pending";
          const _p$63 = "approved";
          const _p$64 = "disqualified";
          const _p$65 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$62, _p$63, _p$64]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state")]));
          return _p$65;
        }))) {
          const _tmp$27 = v_node.val;
          const _p$62 = "button";
          let _tmp$28;
          const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state");
          const _p$63 = "rejected";
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$29, _p$63);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$64)) {
            const _p$65 = "修改后重新投稿";
            _tmp$28 = _p$65;
          } else {
            const _p$65 = "用这张参赛";
            _tmp$28 = _p$65;
          }
          const _tmp$30 = _tmp$28;
          const _p$65 = "secondary";
          const v_submit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$62, _tmp$30, _p$65]);
          const _p$66 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "type", _p$66);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
            const _p$67 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_open.val, []));
            return _p$67;
          }));
          const _p$67 = () => {
            v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id");
            v_selected.val;
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
            const _p$68 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$68)) {
              const _p$69 = "submit";
              v_after_auth.val = _p$69;
              v_after_auth.val;
              _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
            } else {
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_submission.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_entry, () => _M0FP36vectie14moontown_2dweb6bridge11null__value)]);
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "onclick", _p$67);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "append", [v_submit]);
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_entry, () => {
          const _p$62 = "pending";
          const _p$63 = "approved";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$62, _p$63]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "state")]);
        }))) {
          const _tmp$27 = v_node.val;
          const _p$62 = "button";
          const _p$63 = "撤回参赛";
          const _p$64 = "text-button";
          const v_withdraw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$62, _p$63, _p$64]);
          const _p$65 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "type", _p$65);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "disabled", v_writing.val);
          const _p$66 = () => {
            const _tmp$28 = v_perform.val;
            const _p$67 = "withdraw";
            const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id") }], 1));
            const _p$68 = "vote-feedback";
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$67, _tmp$29, _p$68]);
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_withdraw, "onclick", _p$66);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "append", [v_withdraw]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_controls]);
        return v_card;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_works, "map", [_p$51])])]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_own_wall.val = _p$28;
    const _p$29 = () => {
      const v_voting = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_counts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_voting.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "mode");
      const _p$30 = "builtin";
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$30);
      const v_builtin = _p$31;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
      const _p$32 = (v_e) => _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id");
      const v_eligible = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$32])]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Boolean");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "counts");
      const _p$33 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "eligible"), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_eligible, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id")]));
      const v_roster = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$6, "some", [_p$33])]);
      const _tmp$7 = v__dollar.val;
      const _p$34 = "leaderboard";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$34]);
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$35, () => {
        const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_roster);
        return _p$36;
      }), () => {
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$36 = "waiting";
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$36);
        return _p$37;
      }));
      const _tmp$9 = v__dollar.val;
      const _p$36 = "cancel-vote";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$36]);
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$37, () => {
        const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        return _p$38;
      }), () => {
        const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "my_entry_id"));
        return _p$38;
      }), () => {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$38 = "open";
        const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$38);
        return _p$39;
      }));
      const _tmp$11 = v__dollar.val;
      const _p$38 = "cancel-vote";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$38]), "disabled", v_writing.val);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "entries"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$39 = (v_entry) => _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id");
      const v_own = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$12, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "map", [_p$39])]);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "counts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$40 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id"), v_row]);
      v_counts.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "map", [_p$40])]);
      const _tmp$16 = v__dollar.val;
      const _p$41 = "gallery-grid";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$41]);
      const _p$42 = "[data-vote-entry]";
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "querySelectorAll", [_p$42]);
      const _p$43 = (v_button) => {
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "voteEntry");
        const v_count = _M0FP36vectie14moontown_2dweb6bridge4call(v_counts.val, "get", [v_id]);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "my_entry_id"), v_id);
        const v_chosen = _p$44;
        const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$45, () => {
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
          const _p$46 = "waiting";
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$19, _p$46);
          return _p$47;
        }));
        const _p$46 = "aria-pressed";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$46, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_chosen])]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
          const _p$47 = "open";
          const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$19, _p$47);
          return _p$48;
        }), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_own, "has", [v_id])), () => {
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_count, "eligible"), false);
          return _p$47;
        }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge9and__then(v_actor.val, () => {
          const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "can_vote"));
          return _p$47;
        })])));
        let _tmp$19;
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$47 = "closed";
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$20, _p$47);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
          const _p$49 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_count, "votes"), () => 0))} 票 · 已封榜`;
          _tmp$19 = _p$49;
        } else {
          let _tmp$21;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_own, "has", [v_id]))) {
            const _p$49 = "你的作品";
            _tmp$21 = _p$49;
          } else {
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_chosen)) {
              const _p$49 = "已投这张";
              _tmp$21 = _p$49;
            } else {
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val)) {
                const _p$49 = "投给这张";
                _tmp$21 = _p$49;
              } else {
                const _p$49 = "登录后投票";
                _tmp$21 = _p$49;
              }
            }
          }
          const _p$49 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$21)} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_count, "votes"), () => 0))} 票`;
          _tmp$19 = _p$49;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _tmp$19);
        const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$49, () => v_builtin), () => {
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
          const _p$50 = "open";
          const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$50);
          return _p$51;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
            const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_count, "eligible"));
            return _p$50;
          }));
        }
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "generation_allowed"), false);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$50, () => v_refresh_error.val))) {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", true);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "forEach", [_p$43]);
      const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$19 = v__dollar.val;
      const _p$45 = "vote";
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$45]);
      const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_roster);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$46, () => {
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$47 = "waiting";
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$47);
        return _p$48;
      }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_refresh_error.val])));
      const _tmp$21 = v__dollar.val;
      const _p$47 = "vote";
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$47]);
      let _tmp$23;
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
      const _p$48 = "closed";
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$24, _p$48);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
        const _p$50 = "#leaderboard";
        _tmp$23 = _p$50;
      } else {
        const _p$50 = "#gallery";
        _tmp$23 = _p$50;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "href", _tmp$23);
      const _tmp$25 = v__dollar.val;
      const _p$50 = "vote";
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$50]);
      const _p$51 = "target";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "removeAttribute", [_p$51]);
      const _tmp$27 = v__dollar.val;
      const _p$52 = "vote";
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$52]);
      let _tmp$29;
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
      const _p$53 = "closed";
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$30, _p$53);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
        const _p$55 = "查看封榜结果";
        _tmp$29 = _p$55;
      } else {
        const _p$55 = "为喜欢的作品投票";
        _tmp$29 = _p$55;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "textContent", _tmp$29);
      const _tmp$31 = v__dollar.val;
      const _p$55 = "vote-note";
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$55]);
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
      const _p$56 = "waiting";
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$33, _p$56);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "hidden", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$57, () => {
        const _p$58 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), "length"));
        return _p$58;
      }));
      const _tmp$34 = v__dollar.val;
      const _p$58 = "vote-note";
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$58]);
      let _tmp$36;
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
      const _p$59 = "waiting";
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$37, _p$59);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
        const _p$61 = "审核通过的作品将在投票开始时锁定名单。";
        _tmp$36 = _p$61;
      } else {
        const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$61 = "open";
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$38, _p$61);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
          _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "rules"), () => {
            const _p$63 = "每个账户一张选票，可以改投或撤回，不能投给自己。";
            return _p$63;
          });
        } else {
          let _tmp$39;
          const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "counts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
          const _p$63 = (v_row) => {
            const _p$64 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "eligible"));
            return _p$64;
          };
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "some", [_p$63]))) {
            const _p$64 = "已撤回或下架的作品不再展示，封榜总票数保留历史记录。";
            _tmp$39 = _p$64;
          } else {
            const _p$64 = "";
            _tmp$39 = _p$64;
          }
          const _p$64 = `投票已结束，结果已按截止时的有效选票封榜。${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$39)}`;
          _tmp$36 = _p$64;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "textContent", _tmp$36);
      const _tmp$38 = v__dollar.val;
      const _p$61 = "voting-rules";
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$61]);
      const _p$62 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "rules"), () => {
        const _p$63 = "每个账户一张选票，可以改投或撤回，不能投给自己。";
        return _p$63;
      }))} 活动时间均为北京时间。`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "textContent", _p$62);
      const _tmp$40 = v__dollar.val;
      const _p$63 = "tally-status";
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$63]);
      let _tmp$42;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "settled"))) {
        const _p$64 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "total_votes"))} 张截止时有效票 · 已封榜`;
        _tmp$42 = _p$64;
      } else {
        const _p$64 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "total_votes"))} 张有效票 · 每 4 秒更新`;
        _tmp$42 = _p$64;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "textContent", _tmp$42);
      const _tmp$43 = v__dollar.val;
      const _p$64 = "vote-version";
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$64]);
      const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "roster_version"), () => 0));
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "roster_digest"), () => {
        const _p$65 = "尚未锁定";
        return _p$65;
      }));
      let _tmp$47;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "settled"))) {
        const _p$65 = `\n结算版本 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "settlement_version"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "settlement_digest"))}`;
        _tmp$47 = _p$65;
      } else {
        const _p$65 = "";
        _tmp$47 = _p$65;
      }
      const _p$65 = `名单版本 ${_tmp$45} · ${_tmp$46}${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$47)}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "textContent", _p$65);
      const v_rows = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_voting_rows.val, [v_state.val]);
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_rows]);
      const _p$66 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_ranking_key.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$66)) {
        v_ranking_key.val = v_key;
        v_ranking_key.val;
        const _tmp$48 = v__dollar.val;
        const _p$67 = "leaderboard-list";
        const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [_p$67]);
        const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _p$68 = (v_row) => {
          const v_title = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_entry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$51 = v_node.val;
          const _p$69 = "li";
          const _p$70 = "ranking-row";
          const v_li = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$69, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$70]);
          const _tmp$52 = v_node.val;
          const _p$71 = "button";
          const _p$72 = "ranking-work";
          const v_work = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_p$71, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$72]);
          const _tmp$53 = v_node.val;
          const _p$73 = "span";
          v_title.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$73, _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "title")]);
          const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
          const _p$74 = (v_entry$2) => {
            const _p$75 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id"));
            return _p$75;
          };
          v_entry.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "find", [_p$74]);
          const _p$75 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_work, "type", _p$75);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_work, "dataset"), "rankingEntry", _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id"));
          const _p$76 = "aria-label";
          const _p$77 = `查看榜单作品：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "title"))}`;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_work, "setAttribute", [_p$76, _p$77]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry.val)) {
            const _tmp$55 = v_node.val;
            const _p$78 = "img";
            const _p$79 = "ranking-thumb";
            const v_thumb = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_p$78, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$79]);
            const _tmp$56 = v_url.val;
            const _p$80 = `images/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry.val, "generation_id"))}/thumb`;
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "src", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [_p$80]));
            const _p$81 = "";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "alt", _p$81);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "width", 48);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "height", 48);
            const _p$82 = "lazy";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "loading", _p$82);
            const _p$83 = "async";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_thumb, "decoding", _p$83);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_work, "append", [v_thumb]);
            const _p$84 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_artwork.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry.val, "generation_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "title")]);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_work, "onclick", _p$84);
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "display_name"))) {
            const _tmp$55 = v_title.val;
            const _tmp$56 = v_node.val;
            const _p$78 = "small";
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [_p$78, _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "display_name")])]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_work, "append", [v_title.val]);
          const _tmp$55 = v_node.val;
          const _p$78 = "strong";
          const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_p$78, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "rank")])]);
          const _tmp$57 = v_node.val;
          const _p$79 = "strong";
          const _p$80 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "votes"))} 票`;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_li, "append", [_tmp$56, v_work, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$79, _p$80])]);
          return v_li;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$49, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "map", [_p$68])])]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_voting.val = _p$29;
    const _p$30 = () => {
      const _tmp$2 = v__dollar.val;
      const _p$31 = "renew-round";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$31]), "hidden", true);
      const _tmp$3 = v__dollar.val;
      const _p$32 = "renew-round";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$32]);
      const _p$33 = "href";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "removeAttribute", [_p$33]);
      const _tmp$5 = v__dollar.val;
      const _p$34 = "round-lesson";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$34]), "hidden", true);
      const _tmp$6 = v__dollar.val;
      const _p$35 = "round-lesson";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$35]);
      const _p$36 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "textContent", _p$36);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_clear_renewal.val = _p$30;
    const _p$31 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _tmp$2 = v__dollar.val;
      const _p$32 = "renew-round";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$32]);
      let v_link;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_link = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = v__dollar.val;
      const _p$33 = "recap";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$33]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "open"), () => {
        const _tmp$5 = v__dollar.val;
        const _p$34 = "recap";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$34]);
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "hidden"));
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$35);
      });
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_tmp$5, () => v_actor.val), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "management_allowed")), () => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "status");
        const _p$34 = "published";
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$34);
        return _p$35;
      }), () => {
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "recap"), "pending"), 0);
        return _p$34;
      }), () => {
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "server_ms")]);
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$7 = _tmp$6;
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "voting_closes_ms")]);
        let _tmp$8;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$8 = _ok._0;
        } else {
          return _bind$8;
        }
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$7, _tmp$8, ">=");
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$34);
      });
      let v_eligible;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        v_eligible = _ok._0;
      } else {
        return _bind$6;
      }
      let v_key;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_eligible)) {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([v_actor.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision")]);
        const _p$34 = ":";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "join", [_p$34]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          v_key = _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        const _p$34 = "";
        v_key = _p$34;
      }
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_renewal_key.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      v_renewal_key.val = v_key;
      v_renewal_key.val;
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_clear_renewal.val, []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_eligible);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
        const _p$36 = "./api/program/mine";
        const _p$37 = "no-store";
        const _tmp$7 = { _0: "cache", _1: _p$37 };
        const _p$38 = "same-origin";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$36, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "credentials", _1: _p$38 }], 2))]);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
          let _err;
          _L: {
            const _bind$11 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS938(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9908State__1(_cont_param, bindings, v__dollar, v_state, v_actor, v_renewal_key, v_link, v_key, _cont$3, _err_cont$3));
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
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$9;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$9 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS938(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9908State__1(_payload, bindings, v__dollar, v_state, v_actor, v_renewal_key, v_link, v_key, _cont$3, _err_cont$3));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9868State__0(_cont_param));
          let _tmp$6;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$6 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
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
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS937(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS9868State__0(_payload));
      }
    });
    v_sync_renewal.val = _p$31;
    const _p$32 = () => {
      const v_manager = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "operator"), () => {
        const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activity"), "management_allowed"), false);
        return _p$33;
      });
      const _tmp$2 = v__dollar.val;
      const _p$33 = "moderation";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$33]);
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manager);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$34);
      const v_recap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "recapLines"), [v_state.val]);
      const _tmp$4 = v__dollar.val;
      const _p$35 = "recap";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$35]);
      const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_recap, "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "hidden", _p$36);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync_renewal.val, []);
      let v_recap_key;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_recap, "length"))) {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "id");
        const _p$37 = "-";
        v_recap_key = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$37), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision"));
      } else {
        const _p$37 = "";
        v_recap_key = _p$37;
      }
      const _tmp$6 = v__dollar.val;
      const _p$37 = "recap-lines";
      const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$37]), "dataset"), "version"), v_recap_key);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
        const _tmp$7 = v__dollar.val;
        const _p$39 = "recap-lines";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$39]), "dataset"), "version", v_recap_key);
        const _tmp$8 = v__dollar.val;
        const _p$40 = "recap-lines";
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$40]);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _p$41 = (v_line) => {
          const _tmp$11 = v_node.val;
          const _p$42 = "p";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$42, v_line]);
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_recap, "map", [_p$41])])]));
      }
      const _tmp$7 = v__dollar.val;
      const _p$39 = "host-shortcut";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$39]);
      const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manager);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "hidden", _p$40);
      const _tmp$9 = v__dollar.val;
      const _p$41 = "gallery-grid";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$41]);
      const _p$42 = "[data-disqualify-entry]";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "querySelectorAll", [_p$42]);
      const _p$43 = (v_button) => {
        const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manager);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "hidden", _p$44);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", v_writing.val);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "forEach", [_p$43]);
      const _tmp$12 = v__dollar.val;
      const _p$44 = "confirm-disqualify";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$44]), "disabled", v_writing.val);
      const _tmp$13 = v__dollar.val;
      const _p$45 = "close-disqualify";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$45]), "disabled", v_writing.val);
      const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manager);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
        const _tmp$14 = v__dollar.val;
        const _p$47 = "disqualify-dialog";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$47]), "open"))) {
          const _tmp$15 = v__dollar.val;
          const _p$48 = "disqualify-dialog";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$48]), "close", []);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$14 = v__dollar.val;
      const _p$47 = "host-shortcut";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$47]);
      let _tmp$16;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), "length"))) {
        const _p$48 = `审核投稿 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), "length"))} 条待审`;
        _tmp$16 = _p$48;
      } else {
        const _p$48 = "管理活动";
        _tmp$16 = _p$48;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "textContent", _tmp$16);
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "voting_opens_ms")]), ">=");
      const v_voting_locked = _p$48;
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting"), "mode");
      const _p$49 = "builtin";
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$49);
      const v_builtin = _p$50;
      const _tmp$18 = v__dollar.val;
      const _p$51 = "award-form";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$51]), "hidden", v_builtin);
      const _tmp$19 = v__dollar.val;
      const _p$52 = "ranked-awards";
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$52]);
      const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "hidden", _p$53);
      const _tmp$21 = v__dollar.val;
      const _p$54 = "ranked-awards-note";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$54]), "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "ranked_awards"), "message"), () => {
        const _p$55 = "投票截止后，按有效票数确定一、二、三等奖。";
        return _p$55;
      }));
      const _tmp$22 = v__dollar.val;
      const _p$55 = "publish-ranked-results";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$55]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$56 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "ranked_awards"), "ready"));
        return _p$56;
      }));
      const _tmp$23 = v__dollar.val;
      const _p$56 = "publish-ranked-results";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$56]), "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "awards"), "length")]));
      const _tmp$24 = v__dollar.val;
      const _p$57 = "ranked-awards-list";
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$57]);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "ranked_awards"), "candidates"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$58 = (v_award) => {
        const v_entry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
        const _p$59 = (v_entry$2) => {
          const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_award, "entry_id"));
          return _p$60;
        };
        v_entry.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "find", [_p$59]);
        const _tmp$29 = v_node.val;
        const _p$60 = "p";
        const _p$61 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_prize_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "prize"))))}：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry.val, "title"), () => {
          const _p$62 = "作品状态已变化";
          return _p$62;
        }))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_award, "reason"))}`;
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$60, _p$61]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "map", [_p$58])])]));
      const _tmp$28 = v__dollar.val;
      const _p$59 = "voting-form";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$59]), "hidden", v_builtin);
      const _tmp$29 = v__dollar.val;
      const _p$60 = "settlement-export";
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$60]);
      const _p$61 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "hidden", _p$61);
      const _tmp$31 = v__dollar.val;
      const _p$62 = "settlement-export";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$62]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "voting"), "phase");
        const _p$63 = "closed";
        const _p$64 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$32, _p$63);
        return _p$64;
      }));
      const _tmp$32 = v__dollar.val;
      const _p$63 = "voting-url";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$63]), "disabled", v_voting_locked);
      const _tmp$33 = v__dollar.val;
      const _p$64 = "voting-form";
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$64]);
      const _p$65 = "button[type=\"submit\"]";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "querySelector", [_p$65]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_voting_locked, () => v_writing.val));
      const _tmp$35 = v__dollar.val;
      const _p$66 = "voting-preview";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$66]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_voting_locked, () => v_writing.val));
      const _tmp$36 = v__dollar.val;
      const _p$67 = "voting-config-note";
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_p$67]);
      const _p$68 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_voting_locked);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "hidden", _p$68);
      const _tmp$38 = v__dollar.val;
      const _p$69 = "voting-config-note";
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$69]);
      let _tmp$40;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_builtin)) {
        const _p$70 = "投票名单已锁定，投票结束后可导出结算快照。";
        _tmp$40 = _p$70;
      } else {
        const _p$70 = "投票已开始，投票入口和批准名单已锁定。";
        _tmp$40 = _p$70;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "textContent", _tmp$40);
      const _tmp$41 = v__dollar.val;
      const _p$70 = "record-award";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$70]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$71 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "voting_closes_ms")]), "<");
        return _p$71;
      }), () => {
        const _p$71 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery"), "length"));
        return _p$71;
      }));
      const _tmp$42 = v__dollar.val;
      const _p$71 = "publish-results";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$71]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "awards_ms")]), "<");
        return _p$72;
      }), () => {
        const _p$72 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "award_drafts"), "length"), 3);
        return _p$72;
      }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "awards"), "length")])));
      const _tmp$43 = v__dollar.val;
      const _p$72 = "review-queue";
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$72]);
      const _p$73 = "[data-review-action]";
      const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "querySelectorAll", [_p$73]);
      const _p$74 = (v_button) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
          const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "reviewAction");
          const _p$75 = "approve";
          const _p$76 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$46, _p$75);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$76, () => {
            const _p$77 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "author"), v_actor.val);
            return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$77, () => v_voting_locked);
          });
        }));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "forEach", [_p$74]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_host_controls.val = _p$32;
    const _p$33 = () => {
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "operator"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_voting_dirty.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        const _tmp$2 = v__dollar.val;
        const _p$36 = "voting-url";
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$36]);
        let _tmp$4;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "configured_voting_url");
        const _p$37 = "preview";
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$37);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
          const _p$39 = "";
          _tmp$4 = _p$39;
        } else {
          _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "configured_voting_url"), () => {
            const _p$39 = "";
            return _p$39;
          });
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "value", _tmp$4);
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue");
      const _p$36 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "entry"), "id");
      const v_pending = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$36])]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "keys", []));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$4) {
          const item_48669 = _bind$5[_];
          const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_pending, "has", [item_48669]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "delete", [item_48669]);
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
          const item_48758 = _bind$8[_];
          const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_pending, "has", [item_48758]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_review_returns.val, "delete", [item_48758]);
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "reconcile_queue"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "award_drafts"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery")])]);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_review_key.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_review_key.val = v_key;
      v_review_key.val;
      const v_focused = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement");
      const _p$38 = "[data-review-entry]";
      const v_focused_card = _M0FP36vectie14moontown_2dweb6bridge10method__if(v_focused, "closest", [_p$38]);
      const v_focused_id = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_focused_card, "dataset"), "reviewEntry");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_focused, "tagName");
      const _p$39 = "TEXTAREA";
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$39);
      const v_focus_reason = _p$40;
      const v_caret = _M0FP36vectie14moontown_2dweb6bridge5truth(v_focus_reason) ? _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_focused, "selectionStart"), _M0FP36vectie14moontown_2dweb6bridge3get(v_focused, "selectionEnd")]) : _M0FP36vectie14moontown_2dweb6bridge11null__value;
      const _tmp$7 = v__dollar.val;
      const _p$41 = "review-queue";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$41]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue");
      const _p$42 = (arg_0) => {
        const v_entry = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "entry");
        const v_generation = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "generation");
        const _tmp$11 = v_node.val;
        const _p$43 = "article";
        const _p$44 = "review-card";
        const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$43, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$44]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "dataset"), "reviewEntry", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"));
        const _tmp$12 = v_image.val;
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_generation, "id");
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title");
        const _p$45 = "preview";
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _tmp$14, _p$45]);
        const _tmp$16 = v_node.val;
        const _p$46 = "h3";
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$46, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title")]);
        const _tmp$18 = v_node.val;
        const _p$47 = "p";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$15, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$47, _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "display_name")])]);
        const _tmp$19 = v_node.val;
        const _p$48 = "details";
        const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$48]);
        const _tmp$20 = v_node.val;
        const _p$49 = "summary";
        const _p$50 = "查看提示词";
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$49, _p$50]);
        const _tmp$22 = v_node.val;
        const _p$51 = "p";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_tmp$21, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$51, _M0FP36vectie14moontown_2dweb6bridge3get(v_generation, "prompt")])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_details]);
        const _tmp$23 = v_node.val;
        const _p$52 = "textarea";
        const v_reason = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$52]);
        const _p$53 = "退回时，请写一句可操作的修改建议";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "placeholder", _p$53);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "maxLength", 1000);
        const _p$54 = "aria-label";
        const _p$55 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"))} 的审核意见`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_reason, "setAttribute", [_p$54, _p$55]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]), () => {
          const _p$56 = "";
          return _p$56;
        }));
        const _p$56 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_review_drafts.val, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "value")]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "oninput", _p$56);
        const _tmp$24 = v_node.val;
        const _p$57 = "form";
        const _p$58 = "review-return";
        const v_return_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$57, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$58]);
        const _p$59 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_review_returns.val, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "hidden", _p$59);
        const _p$60 = `review-return-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "id", _p$60);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "required", true);
        const _tmp$25 = v_node.val;
        const _p$61 = "label";
        const _p$62 = "修改建议";
        const v_reason_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$61, _p$62]);
        const _p$63 = `review-reason-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason, "id", _p$63);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_reason_label, "htmlFor", _M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "id"));
        const _tmp$26 = v_node.val;
        const _p$64 = "p";
        const _p$65 = "notice";
        const v_local_notice = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$64, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$65]);
        const _p$66 = `review-notice-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_local_notice, "id", _p$66);
        const _p$67 = "role";
        const _p$68 = "status";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_local_notice, "setAttribute", [_p$67, _p$68]);
        const _tmp$27 = v_node.val;
        const _p$69 = "div";
        const _p$70 = "review-actions";
        const v_controls = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$69, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$70]);
        const _p$71 = "approve";
        const _p$72 = "批准展示";
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$71, _p$72]);
        const _p$73 = "reject";
        const _p$74 = "退回修改";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$28, _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, _p$74])]));
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$29 = 0;
        while (true) {
          const _ = _tmp$29;
          if (_ < _bind$10) {
            const item_50583 = _bind$11[_];
            const v_action = _M0FP36vectie14moontown_2dweb6bridge3get(item_50583, "0");
            const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_50583, "1");
            const _tmp$30 = v_node.val;
            const _p$75 = "button";
            let _tmp$31;
            const _p$76 = "approve";
            const _p$77 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$76);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$77)) {
              const _p$78 = "批准参赛";
              _tmp$31 = _p$78;
            } else {
              _tmp$31 = v_label;
            }
            const _tmp$32 = _tmp$31;
            let _tmp$33;
            const _p$78 = "approve";
            const _p$79 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$78);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$79)) {
              const _p$80 = "primary";
              _tmp$33 = _p$80;
            } else {
              const _p$80 = "secondary";
              _tmp$33 = _p$80;
            }
            const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$75, _tmp$32, _tmp$33]);
            const _p$80 = "button";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "type", _p$80);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "reviewAction", v_action);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "author", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "actor"));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
              const _p$81 = "approve";
              const _p$82 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$81);
              return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$82, () => {
                const _p$83 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "actor"), v_actor.val);
                return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$83, () => {
                  const _p$84 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_clock_offset.val), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event"), "voting_opens_ms")]), ">=");
                  return _p$84;
                });
              });
            }));
            const _p$81 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
              const _p$82 = "reject";
              const _p$83 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$82);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$83)) {
                const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review_returns.val, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]);
                if (_bind$12.$tag === 1) {
                  const _ok = _bind$12;
                  _ok._0;
                } else {
                  return _bind$12;
                }
                _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "hidden", false);
                const _p$84 = "aria-expanded";
                const _p$85 = "true";
                const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_button, "setAttribute", [_p$84, _p$85]);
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
              const _p$84 = "正在批准…";
              _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _p$84);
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
                  const _bind$14 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10398State__0(_cont_param, v_focus_next_review, v_button, v_next));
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
                    _cont$2(_payload);
                    return;
                  } else {
                    return;
                  }
                }
                _err_cont$2(_err);
              }, _err_cont$2);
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
                return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS939(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10398State__0(_payload, v_focus_next_review, v_button, v_next));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            });
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$81);
            const _p$82 = "reject";
            const _p$83 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$82);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$83)) {
              const _p$84 = "aria-expanded";
              const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
              const _p$85 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_return_form, "hidden"));
              _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$84, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$85])]);
              const _p$86 = "aria-controls";
              _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$86, _M0FP36vectie14moontown_2dweb6bridge3get(v_return_form, "id")]);
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "append", [v_button]);
            _tmp$29 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$30 = v_node.val;
        const _p$75 = "button";
        const _p$76 = "确认退回";
        const _p$77 = "secondary";
        const v_confirm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$75, _p$76, _p$77]);
        const _tmp$31 = v_node.val;
        const _p$78 = "button";
        const _p$79 = "取消";
        const _p$80 = "text-button";
        const v_cancel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$78, _p$79, _p$80]);
        const _p$81 = "submit";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_confirm, "type", _p$81);
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_confirm, "dataset");
        const _p$82 = "reject";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "reviewAction", _p$82);
        const _p$83 = "button";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_cancel, "type", _p$83);
        const _p$84 = () => {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_review_returns.val, "delete", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "hidden", true);
          const _p$85 = "[data-review-action=\"reject\"]";
          const v_toggle = _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "querySelector", [_p$85]);
          const _p$86 = "aria-expanded";
          const _p$87 = "false";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_toggle, "setAttribute", [_p$86, _p$87]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_toggle, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(v_cancel, "onclick", _p$84);
        const _p$85 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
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
          const _p$86 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$33);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$86)) {
            const _p$87 = "请写一句可操作的修改建议。";
            const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_reason, "setCustomValidity", [_p$87]);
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
          const _p$87 = "";
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_reason, "setCustomValidity", [_p$87]);
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _ok._0;
          } else {
            return _bind$14;
          }
          const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "nextElementSibling"), "dataset"), "reviewEntry");
          const _p$88 = "正在退回…";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_confirm, "textContent", _p$88);
          const _tmp$34 = v_perform.val;
          const _p$89 = "reject";
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$34, [_p$89, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id") }, { _0: "reason", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "value") }], 2)), _M0FP36vectie14moontown_2dweb6bridge3get(v_local_notice, "id")]);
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
              const _bind$17 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__0(_cont_param, v_focus_next_review, v_confirm, v_next));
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
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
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
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS940(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10568State__0(_payload, v_focus_next_review, v_confirm, v_next));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        _M0FP36vectie14moontown_2dweb6bridge3put(v_return_form, "onsubmit", _p$85);
        const _p$86 = "input";
        const _p$87 = () => {
          const _p$88 = "";
          return _M0FP36vectie14moontown_2dweb6bridge4call(v_reason, "setCustomValidity", [_p$88]);
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_reason, "addEventListener", [_p$86, _p$87]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_return_form, "append", [v_reason_label, v_reason, v_confirm, v_cancel]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_controls, v_return_form, v_local_notice]);
        return v_card;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$42])])]));
      const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "review_queue"), "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
        const _tmp$11 = v__dollar.val;
        const _p$44 = "review-queue";
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$44]);
        const _tmp$13 = v_node.val;
        const _p$45 = "p";
        const _p$46 = "暂时没有待审投稿。";
        const _p$47 = "fine-print";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$45, _p$46, _p$47])]);
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "reconcile_queue"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$10) {
          const item_53069 = _bind$11[_];
          const v_reason = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$12 = v_node.val;
          const _p$44 = "article";
          const _p$45 = "review-card";
          const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$44, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$45]);
          const _tmp$13 = v_node.val;
          const _p$46 = "h3";
          const _p$47 = "生成需要核对";
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$46, _p$47]);
          const _tmp$15 = v_node.val;
          const _p$48 = "p";
          const _p$49 = `任务 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_53069, "id"))}`;
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$48, _p$49]);
          const _tmp$17 = v_node.val;
          const _p$50 = "p";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$14, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$50, _M0FP36vectie14moontown_2dweb6bridge3get(item_53069, "reason")])]);
          const _tmp$18 = v_node.val;
          const _p$51 = "input";
          v_reason.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$51]);
          const _tmp$19 = v_reason.val;
          const _p$52 = "模型服务核对记录或结果";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "placeholder", _p$52);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_reason.val, "maxLength", 1000);
          const _tmp$20 = v_reason.val;
          const _p$53 = "aria-label";
          const _p$54 = "生成核对记录";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "setAttribute", [_p$53, _p$54]);
          const _tmp$21 = v_node.val;
          const _p$55 = "label";
          const _p$56 = "已在模型服务核实没有输出，且任务已结束";
          const v_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$55, _p$56]);
          const _tmp$22 = v_node.val;
          const _p$57 = "input";
          const v_check = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$57]);
          const _p$58 = "checkbox";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_check, "type", _p$58);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_label, "prepend", [v_check]);
          const _tmp$23 = v_node.val;
          const _p$59 = "button";
          const _p$60 = "确认未完成，退回次数";
          const _p$61 = "secondary";
          const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$59, _p$60, _p$61]);
          const _p$62 = "button";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "type", _p$62);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", true);
          const _p$63 = () => {
            const _p$64 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_check, "checked"));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", _p$64);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_check, "onchange", _p$63);
          const _p$64 = () => {
            const _tmp$24 = v_perform.val;
            const _p$65 = "resolve-failed";
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$65, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "generation_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_53069, "id") }, { _0: "confirmed_no_output", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_check, "checked") }, { _0: "reason", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_reason.val, "value") }], 3))]);
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$64);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_reason.val, v_label, v_button]);
          const _tmp$24 = v__dollar.val;
          const _p$65 = "review-queue";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$65]), "append", [v_card]);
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
          const item_54016 = _bind$14[_];
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
          const _p$44 = (v_e) => {
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_54016, "entry_id"));
            return _p$45;
          };
          const v_entry = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "find", [_p$44]);
          const _tmp$14 = v__dollar.val;
          const _p$45 = "review-queue";
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$45]);
          const _tmp$16 = v_node.val;
          const _p$46 = "p";
          const _p$47 = `已记录 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_prize_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_54016, "prize"))))}：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"), () => {
            const _p$48 = "作品已撤回";
            return _p$48;
          }))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_54016, "reason"))}`;
          const _p$48 = "fine-print";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$46, _p$47, _p$48])]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$13 = v__dollar.val;
      const _p$44 = "award-entry";
      const v_previous = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$44]), "value");
      const _tmp$14 = v__dollar.val;
      const _p$45 = "award-entry";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$45]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
      const _p$46 = (v_entry) => {
        const _tmp$18 = v_node.val;
        const _p$47 = "option";
        const _p$48 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"))} / ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "display_name"))}`;
        const v_option = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$47, _p$48]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id"));
        return v_option;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "map", [_p$46])])]));
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "gallery");
      const _p$47 = (v_e) => {
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), v_previous);
        return _p$48;
      };
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "some", [_p$47]))) {
        const _tmp$19 = v__dollar.val;
        const _p$48 = "award-entry";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$48]), "value", v_previous);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focused_id)) {
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$48 = `[data-review-entry=\"${_M0FP36vectie14moontown_2dweb6bridge4text(v_focused_id)}\"]`;
        const v_card = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "querySelector", [_p$48]);
        let _tmp$20;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focus_reason)) {
          const _p$49 = "textarea";
          _tmp$20 = _p$49;
        } else {
          const _p$49 = "[data-review-action=\"approve\"]";
          _tmp$20 = _p$49;
        }
        const v_target = _M0FP36vectie14moontown_2dweb6bridge10method__if(v_card, "querySelector", [_tmp$20]);
        _M0FP36vectie14moontown_2dweb6bridge10method__if(v_target, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_caret)) {
          _M0FP36vectie14moontown_2dweb6bridge10method__if(v_target, "setSelectionRange", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_caret])]));
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_host.val = _p$33;
    const _p$34 = (v_id) => {
      const v_card = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_id, () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$35 = `[data-review-entry=\"${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}\"]`;
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$35]);
      }), () => {
        const _tmp$2 = v__dollar.val;
        const _p$35 = "review-queue";
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$35]);
        const _p$36 = "[data-review-entry]";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "querySelector", [_p$36]);
      });
      const _p$35 = "[data-review-action=\"approve\"]";
      const v_next = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_card, "querySelector", [_p$35]), () => {
        const _tmp$2 = v__dollar.val;
        const _p$36 = "refresh";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$36]);
      });
      _M0FP36vectie14moontown_2dweb6bridge4call(v_next, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_card)) {
        const v_rect = _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "getBoundingClientRect", []);
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top"), 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$36, () => {
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top");
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6global("innerHeight")) - _M0FP36vectie14moontown_2dweb6bridge6number(100);
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$2, _p$37, ">");
          return _p$38;
        }))) {
          const _p$37 = "start";
          const _tmp$2 = { _0: "block", _1: _p$37 };
          const _p$38 = "instant";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "behavior", _1: _p$38 }], 2))]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_focus_next_review.val = _p$34;
    const _p$35 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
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
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const v_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$4, _err_cont$4) => {
            const _tmp$2 = v_request.val;
            const _p$36 = "mine";
            const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$36]);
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
                const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10828State__0(_cont_param, v_value));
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
                  _cont$4(_payload);
                  return;
                }
              }
              _err_cont$4(_err$2);
            }, _err_cont$4);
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
              return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS943(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10828State__0(_payload, v_value));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__2(_cont_param, v__dollar, v_identity_epoch, v_refresh_error, v_notice, v_request, v_render, v_epoch, v_value, _cont$3, _err_cont$3));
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
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err$2);
          }, _err_cont$3);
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
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS942(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10788State__2(_payload, v__dollar, v_identity_epoch, v_refresh_error, v_notice, v_request, v_render, v_epoch, v_value, _cont$3, _err_cont$3));
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS941(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10738State__2(_cont_param, v__dollar, v_refresh_error, v_params, v_notice, _defer));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS941(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_cont_param, _defer));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err$2);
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS941(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS10738State__2(_payload, v__dollar, v_refresh_error, v_params, v_notice, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS941(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS107319_2adefer__try_2f634(_err, _defer));
    });
    v_refresh.val = _p$35;
    const _p$36 = (v_action, v_payload, arg_2) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const v_target = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
        const _p$37 = "notice";
        return _p$37;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_refresh_error.val)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_refresh.val, []);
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
            const _bind$5 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS945(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__4(_cont_param));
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS945(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__4(_payload));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS945(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS11838State__3(undefined, v__dollar, v_state, v_actor, v_writing, v_voting_dirty, v_identity_epoch, v_draft_event_id, v_save_draft, v_origin, v_dialog, v_auth, v_notice, v_clear_private, v_request, v_render, v_render_own_wall, v_render_voting, v_render_host_controls, v_refresh, v_action, v_payload, v_target, _cont$2, _err_cont$2));
      }
    });
    v_perform.val = _p$36;
    const _p$37 = (arg_0) => {
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry)) {
        v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "generation_id");
        v_selected.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, [v_state.val]);
        const _tmp$2 = v__dollar.val;
        const _p$38 = "entry-title";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$38]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "title"));
        const _tmp$3 = v__dollar.val;
        const _p$39 = "display-name";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$39]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "display_name"));
        v_title_job.val = v_selected.val;
        v_title_job.val;
        v_title_auto.val = false;
        v_title_auto.val;
      }
      const _tmp$2 = v__dollar.val;
      const _p$38 = "entry-title";
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$38]), "value"), "trim", []));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$39, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_title_auto.val, () => {
        const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_title_job.val, v_selected.val);
        return _p$40;
      })))) {
        const _tmp$3 = v__dollar.val;
        const _p$40 = "entry-title";
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$40]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "suggestedTitle");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "generations");
        const _p$41 = (v_job) => {
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_job, "id"), v_selected.val);
          return _p$42;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "find", [_p$41]), "prompt"), () => {
          const _p$42 = "";
          return _p$42;
        }), 0, _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "event")]));
        v_title_auto.val = true;
        v_title_auto.val;
      }
      v_title_job.val = v_selected.val;
      v_title_job.val;
      const v_owner = v_actor.val;
      const v_epoch = v_identity_epoch.val;
      const _tmp$3 = v__dollar.val;
      const _p$40 = "display-name";
      const v_before = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$40]), "value");
      const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_before);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(v_drafts.val, "readNickname", [v_owner]);
        const _p$42 = (v_name) => {
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_owner, v_actor.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
            const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_epoch, v_identity_epoch.val);
            return _p$44;
          }), () => {
            const _tmp$5 = v__dollar.val;
            const _p$44 = "display-name";
            const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$44]), "value"));
            return _p$45;
          }), () => v_name))) {
            const _tmp$5 = v__dollar.val;
            const _p$44 = "display-name";
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$44]), "value", v_name);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "then", [_p$42]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_draft.val, []);
      const _tmp$4 = v__dollar.val;
      const _p$42 = "consent";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$42]), "checked", false);
      const _tmp$5 = v__dollar.val;
      const _p$43 = "showcase";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$43]), "checked", false);
      const _tmp$6 = v__dollar.val;
      const _p$44 = "showcase";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$44]), "onchange", []);
      const _tmp$7 = v_notice.val;
      const _p$45 = "";
      const _p$46 = "submit-notice";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$45, false, _p$46]);
      const _tmp$8 = v__dollar.val;
      const _p$47 = "submit-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$47]), "showModal", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog.val, []);
      const _tmp$9 = v__dollar.val;
      const _p$48 = "entry-title";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$48]), "focus", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_open_submission.val = _p$37;
    const _p$38 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_upload_draft.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$39, () => v_writing.val))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        const _p$41 = "upload";
        v_after_auth.val = _p$41;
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
      const _p$41 = "choose-upload";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$41]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      const _p$42 = "正在检查并上传…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$42);
      const _tmp$5 = v__dollar.val;
      const _p$43 = "choose-upload";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$43]);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "disabled", true);
      const _tmp$7 = v_notice.val;
      const _p$44 = "正在上传并检查图片，请稍等。";
      const _p$45 = "upload-notice";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$44, false, _p$45]);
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
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
          const _p$46 = (v_resolve, v_reject) => {
            const v_reader = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("FileReader"), []);
            const _p$47 = () => {
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_reader, "result");
              const _p$48 = ",";
              return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_resolve, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "split", [_p$48]), _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
            };
            _M0FP36vectie14moontown_2dweb6bridge3put(v_reader, "onload", _p$47);
            const _p$48 = () => {
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
              const _p$49 = "无法读取图片，请重新选择。";
              return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reject, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [_p$49])]);
            };
            _M0FP36vectie14moontown_2dweb6bridge3put(v_reader, "onerror", _p$48);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_reader, "readAsDataURL", [_M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "file")]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$8, [_p$46]);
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
              const _bind$9 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS947(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__2(_cont_param, v__dollar, v_state, v_selected, v_actor, v_writing, v_identity_epoch, v_draft_owner, v_upload_draft, v_draft_event_id, v_drafts, v_save_draft, v_origin, v_notice, v_request, v_render, v_show_wall, v_draft, v_owner, v_epoch, _cont$3, _err_cont$3));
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
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err$2);
          }, _err_cont$3);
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
            return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS947(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12858State__2(_payload, v__dollar, v_state, v_selected, v_actor, v_writing, v_identity_epoch, v_draft_owner, v_upload_draft, v_draft_event_id, v_drafts, v_save_draft, v_origin, v_notice, v_request, v_render, v_show_wall, v_draft, v_owner, v_epoch, _cont$3, _err_cont$3));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS946(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12808State__2(_cont_param, v__dollar, v_identity_epoch, v_draft_owner, v_notice, v_owner, v_epoch, _defer));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS946(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS128019_2adefer__try_2f673(_cont_param, _defer));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err$2);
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS946(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS12808State__2(_payload, v__dollar, v_identity_epoch, v_draft_owner, v_notice, v_owner, v_epoch, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS946(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS128019_2adefer__try_2f673(_err, _defer));
    });
    v_send_upload.val = _p$38;
    const _p$39 = () => {
      const _p$40 = "#about";
      const _p$41 = "#inspiration";
      const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, _p$41]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash")]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = v__dollar.val;
      const _p$43 = "about";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$43]), "open", true);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash");
      const _p$44 = "#inspiration";
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$44);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
        const _tmp$4 = v__dollar.val;
        const _p$46 = "inspiration";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$46]), "open", true);
      }
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "querySelector", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash")]);
      const _p$46 = "start";
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$4, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$46 }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_reveal_details_target.val = _p$39;
    const _p$40 = (v_blob, v_name) => {
      const _tmp$2 = v_node.val;
      const _p$41 = "a";
      const v_link = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$41]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "createObjectURL", [v_blob]));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "download", v_name);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_link, "click", []);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
      const _p$42 = () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [_M0FP36vectie14moontown_2dweb6bridge3get(v_link, "href")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$42, 1000]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_save_blob.val = _p$40;
    const _p$41 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timer.val]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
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
            const _bind$6 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS948(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13958State__1(_cont_param, v_state, v_timer, v_active, v_poll));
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
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS948(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13958State__1(_payload, v_state, v_timer, v_active, v_poll));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS948(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS13958State__0(undefined, v_state, v_timer, v_active, v_poll));
      }
    });
    v_poll.val = _p$41;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    let v_location_url;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_location_url = _ok._0;
    } else {
      return _bind$3;
    }
    const v_query = _M0FP36vectie14moontown_2dweb6bridge3get(v_location_url, "searchParams");
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shopScope"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    v_scope.val = _tmp$2;
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(v_scope.val, () => {
      const _p$42 = "activity";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_query, "has", [_p$42]);
      let _tmp$3;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$3 = _ok._0;
      } else {
        return _bind$6;
      }
      const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3);
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$43);
    });
    let _tmp$3;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$3 = _ok._0;
    } else {
      return _bind$5;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3)) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$42 = "main > :not(.hero),.hero-art,.site-header nav,footer";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "querySelectorAll", [_p$42]);
      let _tmp$5;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$5 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$5);
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$8) {
          const item_6730 = _bind$9[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(item_6730, "hidden", true);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$43 = "reconnect";
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "getElementById", [_p$43]);
      let v_retry;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        v_retry = _ok._0;
      } else {
        return _bind$10;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "hidden", true);
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "resolveRound");
        const _tmp$9 = v_scope.val;
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("AbortSignal"), "timeout", [8000]);
        let _tmp$10;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$10 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_tmp$9, v_location_url, _tmp$10]);
        let _tmp$11;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$11 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
          let _err;
          _L: {
            const _bind$15 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS949(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS16848State__0(_cont_param, v_location_url, v_query));
            let _bind$16;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _bind$16 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$16 === undefined) {
              return;
            } else {
              const _Some = _bind$16;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$12;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$12 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS949(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS16848State__0(_payload, v_location_url, v_query));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8618State__1(_cont_param, v_init, v_scope, v_retry));
          let _tmp$8;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$8 = _ok._0;
          } else {
            const _err$2 = _bind$12;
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
      let _bind$12;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _bind$12 = _ok._0;
      } else {
        return _bind$11;
      }
      if (_bind$12 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$12;
        const _payload = _Some;
        return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8618State__1(_payload, v_init, v_scope, v_retry));
      }
    } else {
      return _M0FP36vectie14moontown_2dweb19coffee__contest__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moontown_2dweb19coffee__contest__js61_24vectie_2fmoontown_2dweb_2fcoffee__contest__js_2einitializeL5StateS8618State__0(undefined, bindings, v_generation_prompt, v_creative_endpoint, v_original_image, v_csv_cell, v_label_png, v_scope, v__dollar, v_endpoint, v_url, v_state, v_selected, v_actor, v_pending_intent, v_writing, v_refreshing, v_timer, v_clock_offset, v_review_drafts, v_review_returns, v_review_key, v_voting_dirty, v_follow_generation, v_identity_epoch, v_ranking_key, v_history_key, v_refresh_error, v_artwork_request, v_artwork_url, v_artwork_controller, v_download_controller, v_artwork_return, v_disqualify_entry, v_draft_owner, v_after_auth, v_upload_draft, v_own_wall_key, v_wall, v_title_job, v_title_auto, v_presentation_key, v_draft_event_id, v_drafts, v_save_draft, v_params, v_origin, v_dialog, v_fit_dialog, v_claim, v_sharing, v_shared_target_handled, v_landing_handled, v_shared_target, v_auth, v_node, v_notice, v_active, v_open, v_history_request, v_request, v_load_artwork, v_open_artwork, v_render, v_show_wall, v_renewal_key, v_sync_renewal, v_render_host_controls, v_refresh, v_perform, v_open_submission, v_send_upload, v_reveal_details_target, v_save_blob, v_poll));
    }
  });
  v_init.val = _p$12;
  const v__d_e_f_a_u_l_t__p_r_o_m_p_t = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "creationGuide"), []), "prompts"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(1));
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _p$13 = "已经排好队，轮到你就开始画。";
  const _tmp$3 = { _0: "queued", _1: _p$13 };
  const _p$14 = "正在把想象画出来，请稍等。离开页面也不会丢失任务。";
  const _tmp$4 = { _0: "running", _1: _p$14 };
  const _p$15 = "这次生成需要主办核对。我们会保留记录，不会自动重复生成。";
  const _tmp$5 = { _0: "needs_reconcile", _1: _p$15 };
  const _p$16 = "这次没有完成，次数已退回。可以再试一次。";
  v_job_labels.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "failed", _1: _p$16 }], 4))]);
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _p$17 = "审核中";
  const _tmp$7 = { _0: "pending", _1: _p$17 };
  const _p$18 = "已展出";
  const _tmp$8 = { _0: "approved", _1: _p$18 };
  const _p$19 = "未过审";
  const _tmp$9 = { _0: "rejected", _1: _p$19 };
  const _p$20 = "已被新版替换";
  const _tmp$10 = { _0: "superseded", _1: _p$20 };
  const _p$21 = "已撤回";
  const _tmp$11 = { _0: "withdrawn", _1: _p$21 };
  const _p$22 = "已下架";
  v_entry_labels.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "disqualified", _1: _p$22 }], 6))]);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _p$23 = "一等奖 · 公仔";
  const _tmp$13 = { _0: "creative", _1: _p$23 };
  const _p$24 = "二等奖 · 帆布包";
  const _tmp$14 = { _0: "popular", _1: _p$24 };
  const _p$25 = "三等奖 · 咖啡券";
  v_prize_labels.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, { _0: "coffee", _1: _p$25 }], 3))]);
  const _p$26 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge6global("document"));
  const _p$27 = "undefined";
  const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$26, _p$27);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_init.val, []);
  }
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "DEFAULT_PROMPT", _1: v__d_e_f_a_u_l_t__p_r_o_m_p_t }, { _0: "generationPrompt", _1: v_generation_prompt.val }, { _0: "staleSnapshot", _1: v_stale_snapshot.val }, { _0: "personalWorks", _1: v_personal_works.val }, { _0: "creationPhase", _1: _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "creationPhase") }, { _0: "generationCredits", _1: v_generation_credits.val }, { _0: "generationStatus", _1: v_generation_status.val }, { _0: "originalImage", _1: v_original_image.val }, { _0: "creativeEndpoint", _1: v_creative_endpoint.val }, { _0: "votingRows", _1: v_voting_rows.val }, { _0: "csvCell", _1: v_csv_cell.val }, { _0: "jobLabels", _1: v_job_labels.val }, { _0: "labelPng", _1: v_label_png.val }], 13));
}

const townModule = _M0FP36vectie14moontown_2dweb19coffee__contest__js10initialize({"coffeeEntry": townImport0["coffeeEntry"], "creationPhase": townImport0["creationPhase"], "resolveRound": townImport0["resolveRound"], "recapLines": townImport0["recapLines"], "shopScope": townImport0["shopScope"], "previousActivity": townImport0["previousActivity"], "watchVenue": townImport0["watchVenue"], "showVisit": townImport0["showVisit"], "renewalSource": townImport0["renewalSource"], "coffeeAuth": townImport1["coffeeAuth"], "scopedDraftStore": townImport2["scopedDraftStore"], "coffeeClaim": townImport3["coffeeClaim"], "claimGroup": townImport3["claimGroup"], "coffeeShare": townImport4["coffeeShare"], "suggestedTitle": townImport4["suggestedTitle"], "shareableEntry": townImport4["shareableEntry"], "archivedShareHref": townImport4["archivedShareHref"], "creationGuide": townImport5["creationGuide"]});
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
