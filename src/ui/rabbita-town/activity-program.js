// Generated from src/ui/town-web/activity_program_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./coffee-auth.js"
import * as townImport1 from "./coffee-entry.js"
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
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6508State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6508State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6508State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6508State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7348State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7348State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS73419_2adefer__try_2f497(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS73419_2adefer__try_2f497.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7348State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7348State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7778State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7778State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS77719_2adefer__try_2f534(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS77719_2adefer__try_2f534.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7778State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7778State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8348State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8348State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS83419_2adefer__try_2f548(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS83419_2adefer__try_2f548.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8348State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8348State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9818State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9818State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9818State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9818State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10628State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10628State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10628State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10628State__1.prototype.$tag = 1;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6768State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6768State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6928State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6928State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7088State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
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
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7088State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7398State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7398State__0.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7828State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7828State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8438State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8438State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9278State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9278State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9778State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9778State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10348State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10348State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10308State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10308State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10848State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10848State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11068State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11068State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11028State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11028State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11358State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11358State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11528State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11528State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS911(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Error"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "message"), () => {
          const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"), 401);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
            const _p$4 = "请先登录。";
            return _p$4;
          } else {
            const _p$4 = "活动服务暂时不可用，请稍后重试。";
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
        _M0FP36vectie14moontown_2dweb6bridge3put(v_error, "status", _M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"));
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
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "json", []);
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6508State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6508State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS912(_state) {
  const _State_0 = _state;
  const v_app = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = v__dollar.val;
    const _p$3 = "program-notice";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$3]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$4 = _tmp$3;
    const _p$4 = "nearest";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$4 }], 1))]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$3 = "channels-";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "getElementById", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$3, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"))]);
  let v_panel;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_panel = _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_panel)) {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "open", true);
    const _p$4 = "nearest";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$4 }], 1))]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS913(_state) {
  const _State_0 = _state;
  const v_panel = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = v__dollar.val;
    const _p$3 = "program-notice";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$3]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$4 = _tmp$3;
    const _p$4 = "nearest";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$4 }], 1))]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v__dollar.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_panel, "id")]);
  let v_updated;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_updated = _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_updated)) {
    const _p$3 = ".earlier";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_updated, "closest", [_p$3]);
    let v_archive;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_archive = _ok._0;
    } else {
      return _bind$4;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_archive)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_archive, "open", true);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_updated, "open", true);
    const _p$4 = "summary";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_updated, "querySelector", [_p$4]);
    let _tmp$2;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$2 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "focus", []);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS914(_state) {
  const _State_0 = _state;
  const v_remove = _State_0._12;
  const v_status = _State_0._11;
  const v_events = _State_0._10;
  const v_save = _State_0._9;
  const v_panel = _State_0._8;
  const v_kept = _State_0._7;
  const v_content = _State_0._6;
  const v_activity = _State_0._5;
  const v_venue = _State_0._4;
  const v_button = _State_0._3;
  const v_node = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const v_gallery = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "0");
  const v_street = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "1");
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_panel, "isConnected"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_gallery, "status");
  const _p$3 = "rejected";
  const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$3);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
    const _p$5 = "作品暂时无法加载。";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_status, "textContent", _p$5);
    const _tmp$3 = v_button.val;
    const _p$6 = "重试";
    const _p$7 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_content, "replaceChildren", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_panel, "ontoggle", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$6, _p$7]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_content, "append", [_tmp$4]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "exhibitedWorks"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_gallery, "value")]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _tmp$3;
  const _p$5 = (v_w) => {
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_w, "retain"), true);
    return _p$6;
  };
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "filter", [_p$5]);
  let v_works;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_works = _ok._0;
  } else {
    return _bind$4;
  }
  const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_works, "length"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
    const _p$7 = "本期暂无允许跨期展出的作品";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_status, "textContent", _p$7);
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_status, "remove", []);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$5 = v_node.val;
  const _p$7 = "form";
  const _p$8 = "venue-form";
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$7, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$8]);
  let v_form;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    v_form = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$6 = v_node.val;
  const _p$9 = "img";
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$9]);
  let v_photo;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    v_photo = _ok._0;
  } else {
    return _bind$7;
  }
  const _p$10 = "exhibit-preview";
  _M0FP36vectie14moontown_2dweb6bridge3put(v_photo, "className", _p$10);
  const _p$11 = "";
  _M0FP36vectie14moontown_2dweb6bridge3put(v_photo, "alt", _p$11);
  const _p$12 = (v_label) => {
    const _tmp$7 = v_node.val;
    const _p$13 = "label";
    const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$13, v_label]);
    const _tmp$8 = v_node.val;
    const _p$14 = "select";
    const v_select = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$14]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [v_select]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "append", [v_row]);
    return v_select;
  };
  const v_field = _p$12;
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "append", [v_photo]);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _p$13 = "作品";
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_field, [_p$13]);
  let v_choice;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    v_choice = _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_works);
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$11) {
      const item_16474 = _bind$12[_];
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(item_16474, "title");
      const _p$14 = " · ";
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$8, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$14), _M0FP36vectie14moontown_2dweb6bridge3get(item_16474, "display_name")), _M0FP36vectie14moontown_2dweb6bridge3get(item_16474, "id")]);
      let _tmp$10;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$10 = _ok._0;
      } else {
        return _bind$13;
      }
      const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_choice, "add", [_tmp$10]);
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _ok._0;
      } else {
        return _bind$14;
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(v_kept, () => {
    const _p$14 = (v_w) => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_w, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "exhibit"), "entry_id"));
      return _p$15;
    };
    return _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_works, "some", [_p$14]);
  });
  let _tmp$8;
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _tmp$8 = _ok._0;
  } else {
    return _bind$13;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$8)) {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_choice, "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "exhibit"), "entry_id"));
  }
  const v_agenda = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_street, "value"), "payload");
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_agenda, "events"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
  const _p$14 = (v_e) => {
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "state");
    const _p$15 = "published";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$15);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$16, () => {
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "ends_ms")]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_gallery, "value"), "server_ms")]), ">");
      return _p$17;
    }), () => {
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "state");
      const _p$17 = "ended";
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$17);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$18, () => {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_agenda, "stories");
        const _p$19 = (v_s) => {
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "event_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"));
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "state");
            const _p$21 = "published";
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$21);
            return _p$22;
          });
        };
        return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$12, "some", [_p$19]);
      });
    });
  };
  const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "filter", [_p$14]);
  let _tmp$10;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _tmp$10 = _ok._0;
  } else {
    return _bind$14;
  }
  v_events.val = _tmp$10;
  const _p$15 = "关联分享";
  const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_field, [_p$15]);
  let v_meeting;
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    v_meeting = _ok._0;
  } else {
    return _bind$15;
  }
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
  const _p$16 = "仅展示作品";
  const _p$17 = "";
  const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$11, [_p$16, _p$17]);
  let _tmp$12;
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _tmp$12 = _ok._0;
  } else {
    return _bind$16;
  }
  const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_meeting, "add", [_tmp$12]);
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _ok._0;
  } else {
    return _bind$17;
  }
  const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_events.val);
  const _bind$19 = _bind$18.len;
  const _bind$20 = _bind$18.buf;
  let _tmp$13 = 0;
  while (true) {
    const _ = _tmp$13;
    if (_ < _bind$19) {
      const item_17020 = _bind$20[_];
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(item_17020, "title");
      const _p$18 = " · ";
      const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$14, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$18), _M0FP36vectie14moontown_2dweb6bridge3get(item_17020, "location")), _M0FP36vectie14moontown_2dweb6bridge3get(item_17020, "id")]);
      let _tmp$16;
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _tmp$16 = _ok._0;
      } else {
        return _bind$21;
      }
      const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_meeting, "add", [_tmp$16]);
      if (_bind$22.$tag === 1) {
        const _ok = _bind$22;
        _ok._0;
      } else {
        return _bind$22;
      }
      _tmp$13 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(v_kept, () => {
    const _tmp$14 = v_events.val;
    const _p$18 = (v_e) => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "exhibit"), "event_id"));
      return _p$19;
    };
    return _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "some", [_p$18]);
  });
  let _tmp$14;
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _tmp$14 = _ok._0;
  } else {
    return _bind$21;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$14)) {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_meeting, "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "exhibit"), "event_id"));
  }
  const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_events.val, "length"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_meeting, "parentElement"), "hidden", true);
  }
  const _p$19 = () => {
    const _p$20 = (v_w) => {
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_w, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_choice, "value"));
      return _p$21;
    };
    const v_work = _M0FP36vectie14moontown_2dweb6bridge4call(v_works, "find", [_p$20]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_photo, "alt", _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title"));
    const _p$21 = "./api/activities/";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$21, _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "id"));
    const _p$22 = "/images/";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$22), _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "generation_id"));
    const _p$23 = "/thumb";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_photo, "src", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$16, _p$23));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_preview = _p$19;
  const _p$20 = () => {
    const _p$21 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_meeting, "value", _p$21);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_preview, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(v_choice, "onchange", _p$20);
  const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_preview, []);
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _ok._0;
  } else {
    return _bind$22;
  }
  const _tmp$15 = v_node.val;
  const _p$21 = "button";
  let _tmp$16;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_kept)) {
    const _p$22 = "更新留展";
    _tmp$16 = _p$22;
  } else {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "exhibit"))) {
      const _p$22 = "替换本店留展";
      _tmp$16 = _p$22;
    } else {
      const _p$22 = "留在本店";
      _tmp$16 = _p$22;
    }
  }
  const _tmp$17 = _tmp$16;
  const _p$22 = "secondary";
  const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_p$21, _tmp$17, _p$22]);
  let v_submit;
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    v_submit = _ok._0;
  } else {
    return _bind$23;
  }
  const _p$23 = "submit";
  _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "type", _p$23);
  const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "append", [v_submit]);
  if (_bind$24.$tag === 1) {
    const _ok = _bind$24;
    _ok._0;
  } else {
    return _bind$24;
  }
  const _p$24 = (v_e) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
    const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_agenda);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$25, () => v_kept), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "exhibit"), "event_id")))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$26 = "set-exhibit";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save, [_p$26, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "activity_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "id") }, { _0: "entry_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_choice, "value") }, { _0: "event_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_meeting, "value") }], 3))]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(v_form, "onsubmit", _p$24);
  const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_agenda);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
    const _tmp$18 = v_node.val;
    const _p$26 = "p";
    const _p$27 = "分享暂未连接，请重新打开后重试。";
    const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$18, [_p$26, _p$27]);
    let _tmp$19;
    if (_bind$25.$tag === 1) {
      const _ok = _bind$25;
      _tmp$19 = _ok._0;
    } else {
      return _bind$25;
    }
    const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_content, "append", [_tmp$19]);
    if (_bind$26.$tag === 1) {
      const _ok = _bind$26;
      _ok._0;
    } else {
      return _bind$26;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_kept, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "exhibit"), "event_id")))) {
      const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_submit, "remove", []);
      if (_bind$27.$tag === 1) {
        const _ok = _bind$27;
        _ok._0;
      } else {
        return _bind$27;
      }
    }
    const _tmp$20 = v_button.val;
    const _p$28 = "重试";
    const _p$29 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_content, "replaceChildren", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_panel, "ontoggle", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$20, [_p$28, _p$29]);
    let _tmp$21;
    if (_bind$27.$tag === 1) {
      const _ok = _bind$27;
      _tmp$21 = _ok._0;
    } else {
      return _bind$27;
    }
    const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_content, "append", [_tmp$21]);
    if (_bind$28.$tag === 1) {
      const _ok = _bind$28;
      _ok._0;
    } else {
      return _bind$28;
    }
  }
  const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_content, "append", [v_form]);
  if (_bind$25.$tag === 1) {
    const _ok = _bind$25;
    _ok._0;
  } else {
    return _bind$25;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_remove)) {
    const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_content, "append", [v_remove]);
    if (_bind$26.$tag === 1) {
      const _ok = _bind$26;
      _ok._0;
    } else {
      return _bind$26;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS915(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$497 = _state$2;
        const _defer = _$42$defer_try$47$497._1;
        const _err = _$42$defer_try$47$497._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._2;
        const v_download = _State_2._1;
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
          const _p$2 = "二维码未生成，请重新展开";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_download, "textContent", _p$2);
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7348State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS916(_state) {
  const _State_0 = _state;
  const v_download = _State_0._2;
  const v_node = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = "image/png";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "toDataURL", [_p$2]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(v_download, "href", _tmp$2);
  const _tmp$3 = v_node.val;
  const _p$3 = "span";
  const _p$4 = "下载店码";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$3, _p$4]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_download, "replaceChildren", [_cont_param, _tmp$4]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS917(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$534 = _state$2;
        const _defer = _$42$defer_try$47$534._1;
        const _err = _$42$defer_try$47$534._0;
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
        const _defer$2 = _State_2._8;
        const v_target = _State_2._7;
        const v_refresh = _State_2._6;
        const v_clear_private = _State_2._5;
        const v_epoch = _State_2._4;
        const v_actor = _State_2._3;
        const v_state = _State_2._2;
        const v_notify = _State_2._1;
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
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_notify.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true, v_target]);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS77719_2adefer__try_2f534(_err$2, _defer$2);
            continue _L;
          }
          const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), 401);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "code");
            const _p$3 = "identity_changed";
            const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$3);
            return _p$4;
          }))) {
            let _err$3;
            _L$3: {
              _L$4: {
                const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_clear_private.val, []);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS77719_2adefer__try_2f534(_err$3, _defer$2);
              continue _L;
            }
            const _p$3 = "";
            v_actor.val = _p$3;
            v_actor.val;
            v_state.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
            v_state.val;
            v_epoch.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_epoch.val, 1);
            v_epoch.val;
            let _err$4;
            _L$4: {
              _L$5: {
                const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setTimeout"), [v_refresh.val, 0]);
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
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS77719_2adefer__try_2f534(_err$4, _defer$2);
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
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge11null__value));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7778State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS918(_state) {
  const _State_0 = _state;
  const v_target = _State_0._4;
  const v_render = _State_0._3;
  const v_writing = _State_0._2;
  const v_notify = _State_0._1;
  const _cont_param = _State_0._0;
  v_writing.val = false;
  v_writing.val;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [_cont_param]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = v_notify.val;
  const _p$2 = "已保存。";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$2, false, v_target]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS919(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$548 = _state$2;
        const _defer = _$42$defer_try$47$548._1;
        const _err = _$42$defer_try$47$548._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._3;
        const v_notify = _State_2._2;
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
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_notify.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true]);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS83419_2adefer__try_2f548(_err$2, _defer$2);
            continue _L;
          }
          let _tmp$3;
          let _err$3;
          _L$3: {
            _L$4: {
              const _tmp$4 = v__dollar.val;
              const _p$2 = "program-notice";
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS83419_2adefer__try_2f548(_err$3, _defer$2);
            continue _L;
          }
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$3, "dataset");
          const _p$2 = "refresh";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "source", _p$2);
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8348State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS920(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_value = _State_0._6;
        const v_current_epoch = _State_0._5;
        const v_render = _State_0._4;
        const v_epoch = _State_0._3;
        const v_notify = _State_0._2;
        const v__dollar = _State_0._1;
        const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_current_epoch, v_epoch.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, [v_value.val]);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _tmp$3 = v__dollar.val;
          const _p$3 = "program-notice";
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$3]);
          let _tmp$4;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$4 = _ok._0;
          } else {
            return _bind$4;
          }
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "dataset"), "source");
          const _p$4 = "refresh";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$4);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
            const _tmp$6 = v_notify.val;
            const _p$6 = "";
            const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$6]);
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
          }
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const v_value$2 = _State_1._6;
        const v_current_epoch$2 = _State_1._5;
        const v_render$2 = _State_1._4;
        const v_epoch$2 = _State_1._3;
        const v_notify$2 = _State_1._2;
        const v__dollar$2 = _State_1._1;
        const _cont_param = _State_1._0;
        v_value$2.val = _cont_param;
        v_value$2.val;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__0(undefined, v__dollar$2, v_notify$2, v_epoch$2, v_render$2, v_current_epoch$2, v_value$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._9;
        const _cont = _State_2._8;
        const v_value$3 = _State_2._7;
        const v_current_epoch$3 = _State_2._6;
        const v_render$3 = _State_2._5;
        const v_request = _State_2._4;
        const v_epoch$3 = _State_2._3;
        const v_notify$3 = _State_2._2;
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__0(undefined, v__dollar$3, v_notify$3, v_epoch$3, v_render$3, v_current_epoch$3, v_value$3);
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
          const _p$4 = "public";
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
              const _bind$5 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__1(_cont_param$3, v__dollar$3, v_notify$3, v_epoch$3, v_render$3, v_current_epoch$3, v_value$3));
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__1(_payload, v__dollar$3, v_notify$3, v_epoch$3, v_render$3, v_current_epoch$3, v_value$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS921(_state) {
  const _State_0 = _state;
  const v_value = _State_0._1;
  const _cont_param = _State_0._0;
  v_value.val = _cont_param;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS922(_state) {
  const _State_0 = _state;
  const v_show_error = _State_0._1;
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
    const _tmp$2 = v_show_error.val;
    const _p$2 = "application-notice";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_failure, _p$2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS923(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const v_notify = _State_1._2;
        const v__dollar = _State_1._1;
        const _cont_param = _State_1._0;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
          const _tmp$3 = v__dollar.val;
          const _p$2 = "application-editor";
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$2]);
          let _tmp$4;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$4 = _ok._0;
          } else {
            return _bind$3;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", true);
          const _tmp$5 = v_notify.val;
          const _p$3 = "企划已提交，等待市长审核。";
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$3]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _tmp$6 = v__dollar.val;
          const _p$4 = "my-applications";
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$4]);
          let _tmp$7;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$7 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$8 = _tmp$7;
          const _p$5 = "start";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$5 }], 1))]);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__0(undefined);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._8;
        const _cont = _State_2._7;
        const v_submit = _State_2._6;
        const v_write = _State_2._5;
        const v_editor_dirty = _State_2._4;
        const v_editor = _State_2._3;
        const v_notify$2 = _State_2._2;
        const v__dollar$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param$2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$2, "applications");
        const _p$3 = (v_app) => {
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"), _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$2, "application_id"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_editor.val, "id")));
          return _p$4;
        };
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "find", [_p$3]);
        let v_saved;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_saved = _ok._0;
        } else {
          return _bind$3;
        }
        const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_saved);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$5 = "草稿已保存，请从企划列表重新打开。";
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$4, [_p$5]);
          let _tmp$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$5 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$5);
          let _tmp$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$6 = _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_editor.val, "id", _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "id"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_editor.val, "revision", _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "revision"));
        v_editor_dirty.val = false;
        v_editor_dirty.val;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_submit)) {
          const _tmp$4 = v_write.val;
          const _p$5 = "submit-application";
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "application_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "id") }, { _0: "expected_revision", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "revision") }], 2));
          const _p$6 = "application-notice";
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$5, _tmp$5, _p$6]);
          let _tmp$6;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$6 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__1(_cont_param$3, v__dollar$2, v_notify$2));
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
                return;
              } else {
                const _Some = _bind$7;
                const _payload = _Some;
                _cont(_payload);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__1(_payload, v__dollar$2, v_notify$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          const _tmp$4 = v_notify$2.val;
          const _p$5 = "草稿已保存。";
          const _p$6 = "application-notice";
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$5, false, _p$6]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__0(undefined);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS924(_state) {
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
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS925(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_request = _State_0._7;
      const v_person = _State_0._6;
      const v_line = _State_0._5;
      const v_previous = _State_0._4;
      const v_lesson_request = _State_0._3;
      const v_actor = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_request, v_lesson_request.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_person, v_actor.val);
        return _p$3;
      }), () => {
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "viewer"), "account_id"), v_actor.val);
        return _p$3;
      }), () => {
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "activity"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "id"));
        return _p$3;
      }), () => {
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "activity"), "management_allowed"));
        return _p$3;
      }))) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "recapSuggestion"), [_cont_param]);
      let v_suggestion;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_suggestion = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_suggestion);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _p$4 = "上期 · ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_line, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_p$4, v_suggestion));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_line, "hidden", false);
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._9;
      const _cont = _State_1._8;
      const v_request = _State_1._7;
      const v_person = _State_1._6;
      const v_line = _State_1._5;
      const v_previous = _State_1._4;
      const v_lesson_request = _State_1._3;
      const v_actor = _State_1._2;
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9818State__0(_cont_param$2, bindings, v_actor, v_lesson_request, v_previous, v_line, v_person, v_request));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9818State__0(_payload, bindings, v_actor, v_lesson_request, v_previous, v_line, v_person, v_request);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS926(_state) {
  const _State_0 = _state;
  const v_show_error = _State_0._1;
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
    const _tmp$2 = v_show_error.val;
    const _p$2 = "review-notice";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_failure, _p$2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS927(_state) {
  const _State_0 = _state;
  const v_decision = _State_0._3;
  const v_notify = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _tmp$2 = v__dollar.val;
    const _p$2 = "review-dialog";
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
    const _tmp$4 = v_notify.val;
    let _tmp$5;
    const _p$3 = "approve";
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_decision, _p$3);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      const _p$5 = "企划已批准，申请人可以填写活动落地书。";
      _tmp$5 = _p$5;
    } else {
      const _p$5 = "request-changes";
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_decision, _p$5);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
        const _p$7 = "已退回补充。";
        _tmp$5 = _p$7;
      } else {
        const _p$7 = "已记录不予批准。";
        _tmp$5 = _p$7;
      }
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_tmp$5]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS928(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_poll = _State_0._3;
      const v_timer = _State_0._2;
      const v_state = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
      const _tmp$4 = v_poll.val;
      let _tmp$5;
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activities");
      const _p$2 = (v_activity) => {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "status");
        const _p$3 = "preparing";
        const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$3);
        return _p$4;
      };
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$6, "some", [_p$2]);
      let _tmp$7;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$7 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$7)) {
        _tmp$5 = 4000;
      } else {
        _tmp$5 = 15000;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _tmp$5]);
      let _tmp$8;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$8 = _ok._0;
      } else {
        return _bind$4;
      }
      v_timer.val = _tmp$8;
      v_timer.val;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const v_poll = _State_1._3;
      const v_timer = _State_1._2;
      const v_state = _State_1._1;
      _tmp$2 = new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10628State__0(undefined, v_state, v_timer, v_poll);
      continue;
    }
  }
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS929(_state) {
  const _State_0 = _state;
  const _arg = _State_0._3;
  const v_actor = _State_0._2;
  const v_notify = _State_0._1;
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
  const _tmp$2 = v_notify.val;
  const _p$3 = "已登录，可以填写活动企划。";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS930(_state) {
  const _State_0 = _state;
  const v_show_error = _State_0._1;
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
    const _tmp$2 = v_show_error.val;
    const _p$2 = "launch-notice";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_failure, _p$2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS931(_state) {
  const _State_0 = _state;
  const v_set_busy = _State_0._4;
  const v_launch_intent = _State_0._3;
  const v_notify = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_set_busy.val, []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_launch_intent.val, "clear", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = v__dollar.val;
  const _p$3 = "launch-editor";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$3]);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", true);
  const _tmp$4 = v_notify.val;
  const _p$4 = "活动已建立，正在检查策展与算力资源。";
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$4]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$5 = v__dollar.val;
  const _p$5 = `activity-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "activity_id"))}`;
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$5]);
  let _tmp$6;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$6 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$7 = _tmp$6;
  const _p$6 = "start";
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$7, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$6 }], 1))]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS932(_state) {
  const _State_0 = _state;
  const v_publish_activity = _State_0._3;
  const v_notify = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _tmp$2 = v__dollar.val;
    const _p$2 = "publish-dialog";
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
    v_publish_activity.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_publish_activity.val;
    const _tmp$4 = v_notify.val;
    const _p$3 = "活动已发布。";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$3]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS933(_state) {
  const _State_0 = _state;
  const v_notify = _State_0._2;
  const v__dollar = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _tmp$2 = v__dollar.val;
    const _p$2 = "revoke-dialog";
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
    const _tmp$4 = v_notify.val;
    const _p$3 = "已撤销活动授权，已登录的会话也不能继续管理。";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$3]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb21activity__program__js10initialize(bindings) {
  const v_app_fields = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_application_states = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_activity_states = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_input_error = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_integer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cst_input = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cst_millis = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_application_payload = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_launch_payload = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_create_launch_intent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_launch_preview_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_init = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_message, v_field) => {
    const v_error = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Error"), [v_message]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_error, "field", v_field);
    return v_error;
  };
  v_input_error.val = _p$2;
  const _p$3 = (v_value, v_field, arg_2, arg_3) => {
    const v_min = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 1);
    const v_max = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 1000000);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$4 = "^\\d+$";
    const _p$5 = "";
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$4, _p$5]), "test", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_value])]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_value])]));
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_value]), v_min, "<");
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_value]), v_max, ">");
      return _p$7;
    }))) {
      const _tmp$3 = v_input_error.val;
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_min)) {
        const _p$7 = "请填写范围内的正整数。";
        _tmp$4 = _p$7;
      } else {
        const _p$7 = "请填写范围内的非负整数。";
        _tmp$4 = _p$7;
      }
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, v_field]));
    }
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_value]);
  };
  v_integer.val = _p$3;
  const _p$4 = (v_value, v_field, v_max, arg_3) => {
    const v_required = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => true);
    const v_result = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge8or__else(v_value, () => {
      const _p$5 = "";
      return _p$5;
    })]), "trim", []);
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_result, "length"), v_max, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$5, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_required, () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_result);
      return _p$6;
    })))) {
      const _tmp$2 = v_input_error.val;
      let _tmp$3;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_required)) {
        const _p$6 = "请完整填写这项内容。";
        _tmp$3 = _p$6;
      } else {
        const _p$6 = "这项内容过长，请缩短后重试。";
        _tmp$3 = _p$6;
      }
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, v_field]));
    }
    return v_result;
  };
  v_text.val = _p$4;
  const _p$5 = (v_value) => {
    const v_millis = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_value]);
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_millis]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_millis]), 8e+15, ">");
      return _p$7;
    }))) {
      const _p$7 = "";
      return _p$7;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Date");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(8) * _M0FP36vectie14moontown_2dweb6bridge6number(3600000);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge3add(v_millis, _p$7)]), "toISOString", []), "slice", [0, 16]);
  };
  v_cst_input.val = _p$5;
  const _p$6 = (v_value, arg_1) => {
    const v_field = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
      const _p$7 = "date";
      return _p$7;
    });
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$7 = "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}$";
    const _p$8 = "";
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$7, _p$8]), "test", [v_value]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _tmp$3 = v_input_error.val;
      const _p$10 = "请填写完整的北京时间。";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$10, v_field]));
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Date");
    const _p$10 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_value)}:00+08:00`;
    const v_millis = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "parse", [_p$10]);
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_millis]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$11, () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cst_input.val, [v_millis]), v_value);
      return _p$12;
    }))) {
      const _tmp$4 = v_input_error.val;
      const _p$12 = "日期无效，请重新选择。";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$12, v_field]));
    }
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_millis]);
  };
  v_cst_millis.val = _p$6;
  const _p$7 = (v_values, v_editor, arg_2) => {
    const v_submit = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => false);
    const v_result = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "application_id", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_editor, "id"), () => {
      const _p$8 = "";
      return _p$8;
    }) }, { _0: "expected_revision", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_editor, "revision"), () => 0) }, { _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_editor, "intent") }], 3));
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "title", _1: 120 }, { _0: "topic", _1: 200 }, { _0: "scope", _1: 2000 }, { _0: "audience", _1: 1000 }, { _0: "proposal", _1: 12000 }, { _0: "prize_plan", _1: 2000 }, { _0: "contact", _1: 500 }], 7))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_2011 = _bind$5[_];
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_2011, "0");
        const v_max = _M0FP36vectie14moontown_2dweb6bridge3get(item_2011, "1");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4text(v_key);
        const _tmp$4 = v_text.val;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, _M0FP36vectie14moontown_2dweb6bridge4text(v_key));
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_app_fields.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_key));
        const _p$8 = "title";
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$8);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_result, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_tmp$5, _tmp$6, v_max, _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => v_submit)]));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = v_integer.val;
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "cash_budget_cny");
    const _p$8 = "app-cash";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "cash_budget_cny", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$8, 0]));
    const _tmp$5 = v_integer.val;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "requested_instances");
    const _p$9 = "app-instances";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "requested_instances", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_tmp$6, _p$9]));
    const _tmp$7 = v_integer.val;
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "requested_total_quota");
    const _p$10 = "app-total";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "requested_total_quota", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_tmp$8, _p$10]));
    const _tmp$9 = v_integer.val;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "requested_participant_quota");
    const _p$11 = "app-person";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "requested_participant_quota", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$11]));
    return v_result;
  };
  v_application_payload.val = _p$7;
  const _p$8 = (v_values, v_app) => {
    const v_grant = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v_grant.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant");
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_grant.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "status");
      const _p$10 = "active";
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
      return _p$11;
    }))) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$10 = "活动授权不可用，请查看审核结果。";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$10]));
    }
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "remaining_instances")]), 0, "<=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$11 = "已用完获批期数，请申请新的活动计划。";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$11]));
    }
    const v_result = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "application_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id") }], 1));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_values, "lesson"), "trim", []))) {
      const _tmp$2 = v_text.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "lesson");
      const _p$11 = "launch-lesson";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "lesson", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$11, 240]));
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "title", _1: 120 }, { _0: "topic", _1: 200 }, { _0: "scope", _1: 2000 }, { _0: "first_person_solution", _1: 2000 }, { _0: "prize_plan", _1: 2000 }], 5))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_2919 = _bind$5[_];
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_2919, "0");
        const v_max = _M0FP36vectie14moontown_2dweb6bridge3get(item_2919, "1");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4text(v_key);
        const _tmp$4 = v_text.val;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, _M0FP36vectie14moontown_2dweb6bridge4text(v_key));
        const _p$11 = "name";
        const _tmp$6 = { _0: "title", _1: _p$11 };
        const _p$12 = "solution";
        const _tmp$7 = { _0: "first_person_solution", _1: _p$12 };
        const _p$13 = "prizes";
        const _p$14 = `launch-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "prize_plan", _1: _p$13 }], 3)), _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), () => v_key))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_result, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_tmp$5, _p$14, v_max]));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$11 = "launch-opens";
    const _tmp$3 = { _0: "opens_ms", _1: _p$11 };
    const _p$12 = "launch-deadline";
    const _tmp$4 = { _0: "deadline_ms", _1: _p$12 };
    const _p$13 = "launch-voting";
    const _tmp$5 = { _0: "voting_opens_ms", _1: _p$13 };
    const _p$14 = "launch-close";
    const _tmp$6 = { _0: "voting_closes_ms", _1: _p$14 };
    const _p$15 = "launch-awards";
    const v_date_fields = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "awards_ms", _1: _p$15 }], 5));
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_date_fields]));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$7) {
        const item_3333 = _bind$8[_];
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_3333, "0");
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_3333, "1");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_result, _M0FP36vectie14moontown_2dweb6bridge4text(v_key), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cst_millis.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_values, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), v_id]));
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "keys", [v_date_fields]);
    const _p$16 = (v_key) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_result, _M0FP36vectie14moontown_2dweb6bridge4text(v_key))]);
    const group_3431 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$16]);
    const v_opens = _M0FP36vectie14moontown_2dweb6bridge3get(group_3431, "0");
    const v_deadline = _M0FP36vectie14moontown_2dweb6bridge3get(group_3431, "1");
    const v_votes = _M0FP36vectie14moontown_2dweb6bridge3get(group_3431, "2");
    const v_close = _M0FP36vectie14moontown_2dweb6bridge3get(group_3431, "3");
    const v_awards = _M0FP36vectie14moontown_2dweb6bridge3get(group_3431, "4");
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_opens, v_deadline, "<");
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_deadline, v_votes, "<=");
      return _p$19;
    }), () => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_votes, v_close, "<");
      return _p$19;
    }), () => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_close, v_awards, "<=");
      return _p$19;
    }));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      const _tmp$9 = v_input_error.val;
      const _p$19 = "赛程应依次为征集开始、投稿截止、投票开始、投票截止、公布结果。";
      const _p$20 = "launch-opens";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$19, _p$20]));
    }
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_opens, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "starts_ms")]), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_awards, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "ends_ms")]), ">");
      return _p$20;
    }))) {
      const _tmp$9 = v_input_error.val;
      const _p$20 = "赛程超出授权有效期，请调整时间或申请延期。";
      const _p$21 = "launch-opens";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$20, _p$21]));
    }
    const _tmp$9 = v_integer.val;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "event_quota");
    const _p$20 = "launch-quota";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "event_quota", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$20, 1, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "per_event_quota")]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "remaining_generation_quota")])])]));
    const _tmp$11 = v_integer.val;
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "participant_quota");
    const _p$21 = "launch-person";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "participant_quota", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _p$21, 1, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "participant_quota")]), _M0FP36vectie14moontown_2dweb6bridge3get(v_result, "event_quota")])]));
    const _tmp$13 = v_integer.val;
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "cash_budget_cny");
    const _p$22 = "launch-cash";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "cash_budget_cny", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$22, 0, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "remaining_cash_budget_cny"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "cash_budget_cny"))])]));
    return v_result;
  };
  v_launch_payload.val = _p$8;
  const _p$9 = (arg_0) => {
    const v_new_id = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => {
      const _p$10 = () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []);
      return _p$10;
    });
    const v_saved = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
    const object_4335 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _p$10 = (v_payload) => {
      const v_content = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_payload]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_saved.val, () => {
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_saved.val, "content"), v_content);
        return _p$11;
      }))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$11 = "创建请求已经发出，请先重试原请求或查看活动列表。";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$11]));
      }
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_saved.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        const _tmp$2 = { _0: "content", _1: v_content };
        const object_4535 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_4535, v_payload]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_4535, "intent", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_new_id, []));
        v_saved.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "payload", _1: object_4535 }], 2));
        v_saved.val;
      }
      const object_4578 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_4578, _M0FP36vectie14moontown_2dweb6bridge3get(v_saved.val, "payload")]);
      return object_4578;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4335, "prepare", _p$10);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _p$11 = "pending";
    const _p$12 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_saved.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "defineProperty", [object_4335, _p$11, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$12 }, { _0: "configurable", _1: true }, { _0: "enumerable", _1: true }], 3))]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _p$13 = "request";
    const _p$14 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_saved.val)) {
        const object_4686 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_4686, _M0FP36vectie14moontown_2dweb6bridge3get(v_saved.val, "payload")]);
        return object_4686;
      } else {
        return _M0FP36vectie14moontown_2dweb6bridge11null__value;
      }
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "defineProperty", [object_4335, _p$13, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$14 }, { _0: "configurable", _1: true }, { _0: "enumerable", _1: true }], 3))]);
    const _p$15 = () => {
      v_saved.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_saved.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4335, "clear", _p$15);
    return object_4335;
  };
  v_create_launch_intent.val = _p$9;
  const _p$10 = (v_activity) => {
    const _p$11 = "作品要求";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "scope")]);
    const _p$12 = "怎么玩";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "first_person_solution")]);
    const _p$13 = "奖品";
    const v_rows = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "prize_plan")])]);
    const _p$14 = "征集开始";
    const _p$15 = "opens_ms";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15]);
    const _p$16 = "投稿截止";
    const _p$17 = "deadline_ms";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17]);
    const _p$18 = "投票开始";
    const _p$19 = "voting_opens_ms";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19]);
    const _p$20 = "投票截止";
    const _p$21 = "voting_closes_ms";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21]);
    const _p$22 = "公布结果";
    const _p$23 = "awards_ms";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _p$23])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$4) {
        const item_4905 = _bind$5[_];
        const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_4905, "0");
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_4905, "1");
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cst_input.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_activity, _M0FP36vectie14moontown_2dweb6bridge4text(v_key))]);
        const _p$24 = "T";
        const _p$25 = " ";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([v_label, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "replace", [_p$24, _p$25])])]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$24 = "生成额度";
    const _p$25 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "event_quota"))} 次，每人 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "participant_quota"))} 次`;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25])]);
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "cash_budget_cny"), _M0FP36vectie14moontown_2dweb6bridge7missing);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      const _p$27 = "现金预算";
      const _p$28 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "cash_budget_cny"))} 元`;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28])]);
    }
    return v_rows;
  };
  v_launch_preview_rows.val = _p$10;
  const _p$11 = () => {
    const v__dollar = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_endpoint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_notify = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_actor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_writing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_refreshing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_epoch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_timer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_app_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_launch_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_editor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_launch_app = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_review_app = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_revoke_app = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_publish_activity = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_editor_dirty = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_launch_intent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fit_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_auth = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clear_private = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_details = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_facts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_application_body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_applications = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_venue_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_exhibit_picker = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_channels_for = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_requested_round = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_activities = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_set_busy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_write = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_app_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_edit_application = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_app_values = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_error = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_save_application = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_latest_launch_app = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lesson_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_lesson = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open_launch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_launch_values = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_launch_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open_review = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_review = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_poll = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$12 = () => {
      const v_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_viewport = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "visualViewport");
      v_height.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport, "height"), () => _M0FP36vectie14moontown_2dweb6bridge6global("innerHeight"));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$13 = "dialog[open]";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelectorAll", [_p$13]);
      const _p$14 = (v_dialog) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "style");
        const _p$15 = "--dialog-height";
        const _p$16 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_height.val)}px`;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "setProperty", [_p$15, _p$16]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "style");
        const _p$17 = "--dialog-center";
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport, "offsetTop"), () => 0);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$19 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$18))}px`;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "setProperty", [_p$17, _p$19]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$14]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_fit_dialog.val = _p$12;
    const _p$13 = (v_path, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_options = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_path, v_endpoint.val]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      const object_6990 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _p$14 = "same-origin";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_6990, "credentials", _p$14);
      const _p$15 = "no-store";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_6990, "cache", _p$15);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_6990, v_options]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$4, object_6990]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6508State__1(_cont_param, _cont, _err_cont));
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
        return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6508State__1(_payload, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_request.val = _p$13;
    const _p$14 = () => {
      const _p$15 = "application-form";
      const _p$16 = "launch-form";
      const _p$17 = "review-form";
      const _p$18 = "revoke-form";
      const _p$19 = "publish-form";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18, _p$19]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item_7334 = _bind$5[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_7334]), "reset", []);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$20 = "review-dialog";
      const _p$21 = "revoke-dialog";
      const _p$22 = "publish-dialog";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21, _p$22]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$7) {
          const item_7447 = _bind$8[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_7447]), "close", []);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$23 = "application-editor";
      const _p$24 = "launch-editor";
      const _p$25 = "my-applications";
      const _p$26 = "owner-review";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, _p$25, _p$26]));
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$10) {
          const item_7533 = _bind$11[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_7533]), "hidden", true);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$27 = "application-list";
      const _p$28 = "review-list";
      const _p$29 = "grant-list";
      const _p$30 = "activity-list";
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, _p$29, _p$30]));
      const _bind$13 = _bind$12.len;
      const _bind$14 = _bind$12.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$13) {
          const item_7644 = _bind$14[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_7644]), "replaceChildren", []);
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_lesson_request.val, "abort", []);
      const _tmp$6 = v__dollar.val;
      const _p$31 = "launch-learning";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$31]), "hidden", true);
      const _tmp$7 = v__dollar.val;
      const _p$32 = "launch-learning";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$32]);
      const _p$33 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "textContent", _p$33);
      const _p$34 = "";
      v_editor.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$34 }, { _0: "revision", _1: 0 }, { _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []) }], 3));
      v_editor.val;
      v_editor_dirty.val = false;
      v_editor_dirty.val;
      v_publish_activity.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_revoke_app.val = v_publish_activity.val;
      v_review_app.val = v_revoke_app.val;
      v_launch_app.val = v_review_app.val;
      v_launch_app.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_launch_intent.val, "clear", []);
      const _tmp$9 = v__dollar.val;
      const _p$35 = "publish-preview";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$35]), "replaceChildren", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_clear_private.val = _p$14;
    const _p$15 = (v_value) => {
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
        const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "applications")]));
        return _p$17;
      }), () => {
        const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "activities")]));
        return _p$17;
      }))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$17 = "活动服务返回内容不完整，请刷新重试。";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$17]));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_state.val, () => {
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "account_id"), v_actor.val);
        return _p$17;
      }), () => {
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "revision"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision"), "<");
        return _p$17;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val);
      const v_changed = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$17, () => {
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "revision"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision"));
        return _p$18;
      }), () => {
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_actor.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "account_id"));
        return _p$18;
      }), () => {
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "owner"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "owner"));
        return _p$18;
      }), () => {
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "activities")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activities")]));
        return _p$18;
      });
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_actor.val, () => {
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_actor.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "account_id"));
        return _p$18;
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear_private.val, []);
        const _tmp$2 = v_notify.val;
        const _p$18 = "账户已切换，已清理上一账户的企划。";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$18]);
      }
      v_actor.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "viewer"), "account_id"), () => {
        const _p$18 = "";
        return _p$18;
      });
      v_actor.val;
      v_state.val = v_value;
      v_state.val;
      const _tmp$2 = v__dollar.val;
      const _p$18 = "login";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$18]);
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val)) {
        const _p$19 = "账户 ↗";
        _tmp$4 = _p$19;
      } else {
        const _p$19 = "登录 ↗";
        _tmp$4 = _p$19;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _tmp$4);
      const _tmp$5 = v__dollar.val;
      const _p$19 = "program-description";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$19]), "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "applications"), "length")]));
      const _tmp$6 = v__dollar.val;
      const _p$20 = "program-description";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$20]);
      let _tmp$8;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "template"), "name"))) {
        const _p$21 = `提交「${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "template"), "name"))}」企划，通过后填写活动落地书。`;
        _tmp$8 = _p$21;
      } else {
        const _p$21 = "提交企划，通过后填写活动落地书。";
        _tmp$8 = _p$21;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "textContent", _tmp$8);
      const _tmp$9 = v__dollar.val;
      const _p$21 = "start-application";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$21]);
      let _tmp$11;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val)) {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_editor_dirty.val)) {
          const _p$22 = "继续填写企划";
          _tmp$11 = _p$22;
        } else {
          const _p$22 = "新建企划";
          _tmp$11 = _p$22;
        }
      } else {
        const _p$22 = "登录后申请";
        _tmp$11 = _p$22;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "textContent", _tmp$11);
      const _tmp$12 = v__dollar.val;
      const _p$22 = "review-shortcut";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$22]);
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "owner"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "hidden", _p$23);
      const _tmp$14 = v__dollar.val;
      const _p$24 = "owner-review";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$24]);
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "owner"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "hidden", _p$25);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_changed)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_applications.val, []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_activities.val, []);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_busy.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render.val = _p$15;
    const _p$16 = (v_title, v_body) => {
      const _tmp$2 = v_node.val;
      const _p$17 = "details";
      const v_el = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$17]);
      const _tmp$3 = v_node.val;
      const _p$18 = "summary";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_el, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$18, v_title]), v_body]);
      return v_el;
    };
    v_details.val = _p$16;
    const _p$17 = (v_rows) => {
      const _tmp$2 = v_node.val;
      const _p$18 = "dl";
      const v_dl = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$18]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_rows);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$4) {
          const item_9301 = _bind$5[_];
          _L: {
            const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_9301, "0");
            const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(item_9301, "1");
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_value, _M0FP36vectie14moontown_2dweb6bridge7missing);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$19, () => {
              const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_value, _M0FP36vectie14moontown_2dweb6bridge11null__value);
              return _p$20;
            }), () => {
              const _p$20 = "";
              const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_value, _p$20);
              return _p$21;
            }))) {
              break _L;
            }
            const _tmp$4 = v_node.val;
            const _p$20 = "dt";
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$20, v_key]);
            const _tmp$6 = v_node.val;
            const _p$21 = "dd";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_dl, "append", [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$21, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_value])])]);
            break _L;
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_dl;
    };
    v_facts.val = _p$17;
    const _p$18 = (v_label, v_callback, arg_2) => {
      const v_primary = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => false);
      const _tmp$2 = v_node.val;
      const _p$19 = "button";
      let _tmp$3;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_primary)) {
        const _p$20 = "secondary";
        _tmp$3 = _p$20;
      } else {
        const _p$20 = "text-button";
        _tmp$3 = _p$20;
      }
      const v_el = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$19, v_label, _tmp$3]);
      const _p$20 = "button";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "type", _p$20);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "onclick", v_callback);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "disabled", v_writing.val);
      return v_el;
    };
    v_button.val = _p$18;
    const _p$19 = (v_app) => {
      const _tmp$2 = v_node.val;
      const _p$20 = "div";
      const v_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$20]);
      const _tmp$3 = v_facts.val;
      const _p$21 = "主题";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "topic")]);
      const _p$22 = "参与者";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "audience")]);
      const _p$23 = "作品范围";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "scope")]);
      const _p$24 = "奖品";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "prize_plan")]);
      const _p$25 = "联系方式";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "contact")])])]);
      const _tmp$9 = v_node.val;
      const _p$26 = "p";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_body, "append", [_tmp$8, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$26, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "proposal")])]);
      return v_body;
    };
    v_application_body.val = _p$19;
    const _p$20 = () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "applications");
      const _p$21 = (v_app) => {
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "actor"), v_actor.val);
        return _p$22;
      };
      const v_mine = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$21]);
      const _tmp$3 = v__dollar.val;
      const _p$22 = "my-applications";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$22]);
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_mine, "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", _p$23);
      const _tmp$5 = v__dollar.val;
      const _p$24 = "application-list";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$24]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$25 = (v_app) => {
        const _tmp$8 = v_node.val;
        const _p$26 = "article";
        const _p$27 = "program-card";
        const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$26, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$27]);
        const _tmp$9 = v_node.val;
        const _p$28 = "h3";
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$28, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "title")]);
        const _tmp$11 = v_node.val;
        const _p$29 = "span";
        let _tmp$12;
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "status");
        const _p$30 = "revoked";
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$30);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
          const _p$32 = "授权已撤销";
          _tmp$12 = _p$32;
        } else {
          _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_application_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "status"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "status"));
        }
        const _tmp$14 = _tmp$12;
        const _p$32 = "state";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$10, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$29, _tmp$14, _p$32])]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "review_note"))) {
          const _tmp$15 = v_node.val;
          const _p$33 = "p";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$33, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "review_note")])]);
        }
        const v_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_application_body.val, [v_app]);
        const _tmp$15 = v_node.val;
        const _p$33 = "div";
        const _p$34 = "actions";
        const v_actions = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$33, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$34]);
        const _p$35 = "draft";
        const _p$36 = "changes_requested";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "status")]))) {
          const _tmp$16 = v_button.val;
          const _p$37 = "继续填写";
          const _p$38 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_edit_application.val, [v_app]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$37, _p$38, true])]);
        }
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "status");
        const _p$37 = "rejected";
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _p$37);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
          const _tmp$17 = v_button.val;
          const _p$39 = "以此新建企划";
          const _p$40 = () => {
            const _tmp$18 = v_edit_application.val;
            const object_10616 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_10616, v_app]);
            const _p$41 = "";
            _M0FP36vectie14moontown_2dweb6bridge3put(object_10616, "id", _p$41);
            _M0FP36vectie14moontown_2dweb6bridge3put(object_10616, "revision", 0);
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [object_10616]);
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$39, _p$40, true])]);
        }
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "status");
        const _p$39 = "approved";
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$39);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$40, () => {
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "status");
          const _p$41 = "active";
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$41);
          return _p$42;
        }))) {
          const _tmp$18 = v_node.val;
          const _p$41 = "p";
          const _p$42 = `剩余 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "remaining_instances"))} 期 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "remaining_generation_quota"))} 次生成 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "remaining_cash_budget_cny"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "cash_budget_cny")))} 元`;
          const _p$43 = "fine-print";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$41, _p$42, _p$43])]);
          const _tmp$19 = v_button.val;
          const _p$44 = "填写活动落地书";
          const _p$45 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_launch.val, [v_app]);
          const v_launch = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$44, _p$45, true]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_launch, "dataset"), "launchApplication", _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"));
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activities");
          const _p$46 = (v_a) => {
            const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "application_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"));
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$47, () => {
              const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "status");
              const _p$48 = "revoked";
              const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$48);
              return _p$49;
            });
          };
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "some", [_p$46]))) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_body, "append", [v_launch]);
          } else {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [v_launch]);
          }
          const _tmp$21 = v_node.val;
          const _p$47 = "p";
          const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cst_input.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "ends_ms")]);
          const _p$48 = "T";
          const _p$49 = " ";
          const _p$50 = `授权至 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "replace", [_p$48, _p$49]))}（北京时间）`;
          const _p$51 = "fine-print";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_body, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$47, _p$50, _p$51])]);
        }
        const _tmp$18 = v_details.val;
        const _p$41 = "查看企划";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$41, v_body])]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_actions, "children"), "length"))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_actions]);
        }
        return v_card;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_mine, "map", [_p$25])])]));
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "owner"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "applications");
      const _p$27 = (v_app) => {
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "status");
        const _p$28 = "submitted";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$28);
        return _p$29;
      };
      const v_submitted = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "filter", [_p$27]);
      const _tmp$9 = v__dollar.val;
      const _p$28 = "review-shortcut";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$28]);
      let _tmp$11;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_submitted, "length"))) {
        const _p$29 = `审核企划 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_submitted, "length"))} 项`;
        _tmp$11 = _p$29;
      } else {
        const _p$29 = "活动审批";
        _tmp$11 = _p$29;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "textContent", _tmp$11);
      const _tmp$12 = v__dollar.val;
      const _p$29 = "review-list";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$29]);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$30 = (v_app) => {
        const _tmp$15 = v_node.val;
        const _p$31 = "article";
        const _p$32 = "program-card";
        const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$31, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$32]);
        const _tmp$16 = v_node.val;
        const _p$33 = "h3";
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$33, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "title")]);
        const _tmp$18 = v_node.val;
        const _p$34 = "p";
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$34, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "topic")]);
        const _tmp$20 = v_node.val;
        const _p$35 = "p";
        const _p$36 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_instances"))} 期 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_total_quota"))} 次生成 · 现金 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "cash_budget_cny"))} 元`;
        const _p$37 = "fine-print";
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$35, _p$36, _p$37]);
        const _tmp$22 = v_details.val;
        const _p$38 = "查看完整企划";
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$38, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_application_body.val, [v_app])]);
        const _tmp$24 = v_button.val;
        const _p$39 = "审核这份企划";
        const _p$40 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_review.val, [v_app]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$17, _tmp$19, _tmp$21, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$39, _p$40, true])]);
        return v_card;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_submitted, "map", [_p$30])])]));
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_submitted, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
        const _tmp$15 = v__dollar.val;
        const _p$32 = "review-list";
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$32]);
        const _tmp$17 = v_node.val;
        const _p$33 = "p";
        const _p$34 = "暂时没有待审企划。";
        const _p$35 = "fine-print";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$33, _p$34, _p$35])]);
      }
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "applications");
      const _p$32 = (v_app) => {
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "status");
        const _p$33 = "active";
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _p$33);
        return _p$34;
      };
      const v_grants = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "filter", [_p$32]);
      const _tmp$16 = v__dollar.val;
      const _p$33 = "owner-grants";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$33]);
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_grants, "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "hidden", _p$34);
      const _tmp$18 = v__dollar.val;
      const _p$35 = "grant-list";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$35]);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$36 = (v_app) => {
        const _tmp$21 = v_node.val;
        const _p$37 = "article";
        const _p$38 = "program-card";
        const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$37, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$38]);
        const _tmp$22 = v_node.val;
        const _p$39 = "h3";
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$39, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "title")]);
        const _tmp$24 = v_node.val;
        const _p$40 = "p";
        const _p$41 = `剩余 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "remaining_instances"))} 期 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "remaining_generation_quota"))} 次生成`;
        const _p$42 = "fine-print";
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$40, _p$41, _p$42]);
        const _tmp$26 = v_button.val;
        const _p$43 = "撤销活动授权";
        const _p$44 = () => {
          v_revoke_app.val = v_app;
          v_revoke_app.val;
          const _tmp$27 = v__dollar.val;
          const _p$45 = "revoke-summary";
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$45]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "title"));
          const _tmp$28 = v__dollar.val;
          const _p$46 = "revoke-reason";
          const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$46]);
          const _p$47 = "";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "value", _p$47);
          const _tmp$30 = v_notify.val;
          const _p$48 = "";
          const _p$49 = "revoke-notice";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$48, false, _p$49]);
          const _tmp$31 = v__dollar.val;
          const _p$50 = "revoke-dialog";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$50]), "showModal", []);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog.val, []);
          const _tmp$32 = v__dollar.val;
          const _p$51 = "revoke-reason";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$51]), "focus", []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$23, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$43, _p$44])]);
        return v_card;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_grants, "map", [_p$36])])]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_applications.val = _p$20;
    const _p$21 = (v_app) => {
      const v_name = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "venues"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$22 = (v_item) => {
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "revision"), 0, ">");
        return _p$23;
      };
      const v_stations = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$22]);
      const _tmp$3 = v_node.val;
      const _p$23 = "form";
      const _p$24 = "venue-form";
      const v_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$23, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$24]);
      const _tmp$4 = v_node.val;
      const _p$25 = "select";
      const v_select = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$25]);
      const _p$26 = "aria-label";
      const _p$27 = "常驻码";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "setAttribute", [_p$26, _p$27]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
      const _p$28 = "创建新店码";
      const _p$29 = "";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$28, _p$29])]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_stations);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$4) {
          const item_13086 = _bind$5[_];
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
          const _p$30 = "切换 · ";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$30, _M0FP36vectie14moontown_2dweb6bridge3get(item_13086, "name")), _M0FP36vectie14moontown_2dweb6bridge3get(item_13086, "id")])]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_stations, "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_select, "hidden", _p$30);
      const _tmp$7 = v_node.val;
      const _p$31 = "label";
      const _p$32 = "公开店名";
      const v_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$31, _p$32]);
      const _tmp$8 = v_node.val;
      const _p$33 = "input";
      v_name.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$33]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_name.val, "maxLength", 48);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_name.val, "required", true);
      const _tmp$9 = v_name.val;
      const _p$34 = "off";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "autocomplete", _p$34);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_label, "append", [v_name.val]);
      const _tmp$10 = v_node.val;
      const _p$35 = "button";
      const _p$36 = "生成店码";
      const _p$37 = "secondary";
      const v_save = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$35, _p$36, _p$37]);
      const _p$38 = "submit";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_save, "type", _p$38);
      const _p$39 = () => {
        const _tmp$11 = v_name.val;
        const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_select, "value"));
        const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "hidden", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "disabled", _p$41));
        let _tmp$12;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_select, "value"))) {
          const _p$42 = "确认切换企划";
          _tmp$12 = _p$42;
        } else {
          const _p$42 = "生成店码";
          _tmp$12 = _p$42;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_save, "textContent", _tmp$12);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(v_select, "onchange", _p$39);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "append", [v_select, v_label, v_save]);
      const _p$40 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _p$41 = (v_item) => {
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_select, "value"));
          return _p$42;
        };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_stations, "find", [_p$41]);
        let v_selected;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          v_selected = _ok._0;
        } else {
          return _bind$7;
        }
        const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$42, () => {
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_name.val, "value"), "trim", []);
          let _tmp$11;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$11 = _ok._0;
          } else {
            return _bind$9;
          }
          const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$11);
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$43);
        });
        let _tmp$11;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$11 = _ok._0;
        } else {
          return _bind$8;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$11)) {
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_name.val, "focus", []);
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(v_selected, () => {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("confirm");
          const _p$43 = "将「";
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$43, _M0FP36vectie14moontown_2dweb6bridge3get(v_selected, "name"));
          const _p$44 = "」的常驻码和大屏切换到「";
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$44), _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "title"));
          const _p$45 = "」？原系列链接保持不变。";
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$14, _p$45)]);
          let _tmp$15;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$15 = _ok._0;
          } else {
            return _bind$10;
          }
          const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$15);
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$46);
        });
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$12)) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        let v_binding;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
          v_binding = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "venue_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_selected, "id") }, { _0: "expected_revision", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_selected, "revision") }], 2));
        } else {
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_name.val, "value"), "trim", []);
          let _tmp$13;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$13 = _ok._0;
          } else {
            return _bind$10;
          }
          v_binding = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _tmp$13 }], 1));
        }
        const _tmp$13 = v_write.val;
        const _p$43 = "bind-venue";
        const object_14046 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge3put(object_14046, "application_id", _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_14046, v_binding]);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$43, object_14046]);
        let _tmp$14;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$14 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err;
          _L: {
            const _bind$12 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6768State__0(_cont_param, v__dollar, v_app));
            let _tmp$15;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$12;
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
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$15 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6768State__0(_payload, v__dollar, v_app));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(v_form, "onsubmit", _p$40);
      return v_form;
    };
    v_venue_controls.val = _p$21;
    const _p$22 = (v_venue, v_activity) => {
      const _tmp$2 = v_node.val;
      const _p$23 = "div";
      const v_content = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$23]);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "exhibit"), "activity_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "id"));
      const v_kept = _p$24;
      const _tmp$3 = v_details.val;
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_kept)) {
        const _p$25 = "本店留展 · ";
        _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "title"));
      } else {
        const _p$25 = "选一件留展";
        _tmp$4 = _p$25;
      }
      const v_panel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, v_content]);
      const _p$25 = "exhibit-";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "id", _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "id")));
      const v_stamp = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "application_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "application_id") }, { _0: "venue_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "id") }, { _0: "expected_revision", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "revision") }], 3));
      const _p$26 = (v_action, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        const v_fields = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        const _tmp$5 = v_write.val;
        const object_14810 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_14810, v_stamp]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_14810, v_fields]);
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [v_action, object_14810]);
        let _tmp$6;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$6 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6928State__0(_cont_param, v__dollar, v_panel));
            let _tmp$7;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$5;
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
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$7 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS6928State__0(_payload, v__dollar, v_panel));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      const v_save = _p$26;
      const _p$27 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        const v_events = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_panel, "open"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$28, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_content, "childElementCount")))) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _tmp$5 = v_node.val;
        const _p$29 = "p";
        const _p$30 = "正在查看作品…";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$29, _p$30]);
        let v_status;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_status = _ok._0;
        } else {
          return _bind$3;
        }
        const _p$31 = "role";
        const _p$32 = "status";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_status, "setAttribute", [_p$31, _p$32]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_content, "append", [v_status]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        let v_remove;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_kept)) {
          const _tmp$6 = v_button.val;
          const _p$33 = "撤下留展";
          const _p$34 = () => {
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("confirm");
            const _p$35 = "从「";
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, _M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "name"));
            const _p$36 = "」撤下这件作品和关联分享？原作仍会保留。";
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$36)]))) {
              const _p$37 = "clear-exhibit";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save, [_p$37]);
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$33, _p$34]);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            v_remove = _ok._0;
          } else {
            return _bind$6;
          }
        } else {
          v_remove = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_remove)) {
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_content, "append", [v_remove]);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
        }
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
        const _tmp$7 = v_request.val;
        const _p$33 = "../activities/";
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, _M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "id"));
        const _p$34 = "/public";
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$34);
        const _p$35 = "omit";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_tmp$9, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "credentials", _1: _p$35 }], 1))]);
        let _tmp$10;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$10 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$11 = _tmp$10;
        const _tmp$12 = v_request.val;
        const _p$36 = "../neighborhood/public";
        const _p$37 = "omit";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_p$36, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "credentials", _1: _p$37 }], 1))]);
        let _tmp$13;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$13 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "allSettled", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$11, _tmp$13])]);
        let _tmp$14;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$14 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err;
          _L: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7088State__0(_cont_param, bindings, v_node, v_button, v_venue, v_activity, v_content, v_kept, v_panel, v_save, v_events, v_status, v_remove));
            let _tmp$15;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$10;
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
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$15 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7088State__0(_payload, bindings, v_node, v_button, v_venue, v_activity, v_content, v_kept, v_panel, v_save, v_events, v_status, v_remove));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "ontoggle", _p$27);
      return v_panel;
    };
    v_exhibit_picker.val = _p$22;
    const _p$23 = (v_app) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "venues");
      const _p$24 = (v_item) => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "application_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"));
        return _p$25;
      };
      const v_venue = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "find", [_p$24]);
      const _p$25 = "series=";
      const v_series = _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id")]));
      let v_key;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_venue)) {
        const _p$26 = "venue=";
        v_key = _M0FP36vectie14moontown_2dweb6bridge3add(_p$26, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "id")]));
      } else {
        v_key = v_series;
      }
      const _tmp$3 = v_node.val;
      const _p$26 = "div";
      const v_content = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$26]);
      const _tmp$4 = v_node.val;
      const _p$27 = "div";
      const _p$28 = "actions";
      const v_links = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$27, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$28]);
      const _p$29 = (v_title, v_href) => {
        const _tmp$5 = v_node.val;
        const _p$30 = "a";
        const _p$31 = "text-button";
        const v_link = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$30, v_title, _p$31]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", v_href);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_links, "append", [v_link]);
        return v_link;
      };
      const v_anchor = _p$29;
      let _tmp$5;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_venue)) {
        const _p$30 = "常驻入口";
        _tmp$5 = _p$30;
      } else {
        const _p$30 = "系列入口";
        _tmp$5 = _p$30;
      }
      const _tmp$6 = _tmp$5;
      const _p$30 = "./coffee-contest.html?";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, v_key);
      const _p$31 = "&source=merchant";
      const v_shop = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_anchor, [_tmp$6, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$31)]);
      const _p$32 = "现场大屏";
      const _p$33 = "/disp/?";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_anchor, [_p$32, _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, v_key)]);
      const _p$34 = "咖啡亭";
      const _p$35 = "./?view=living-room&place=cafe&community=0&";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_anchor, [_p$34, _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, v_key)]);
      const _tmp$8 = v_details.val;
      let _tmp$9;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_venue)) {
        const _p$36 = "店码 · ";
        _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$36, _M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "name"));
      } else {
        const _p$36 = "现场入口";
        _tmp$9 = _p$36;
      }
      const v_panel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$9, v_content]);
      const _p$36 = "channels-";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "id", _M0FP36vectie14moontown_2dweb6bridge3add(_p$36, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id")));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_venue)) {
        const _p$37 = "原系列";
        const _p$38 = "./coffee-contest.html?";
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$38, v_series);
        const _p$39 = "&source=merchant";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_anchor, [_p$37, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$39)]);
        const _tmp$11 = v_node.val;
        const _p$40 = "a";
        const _p$41 = "venue-qr";
        const v_download = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$40, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$41]);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "name");
        const _p$42 = "-常驻码.png";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_download, "download", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$12, _p$42));
        const _p$43 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
          const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_panel, "open"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$44, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_download, "href")), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_download, "dataset"), "loading")))) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
          }
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_download, "dataset");
          const _p$45 = "1";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "loading", _p$45);
          const _defer = () => {
            _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(v_download, "dataset"), "loading");
          };
          let _err;
          _L: {
            const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shopCode"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_shop, "href")]);
              let _tmp$14;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$14 = _ok._0;
              } else {
                return _bind$4;
              }
              const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
                let _err$2;
                _L$2: {
                  const _bind$6 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7398State__0(_cont_param, v_node, v_download));
                  let _bind$7;
                  if (_bind$6.$tag === 1) {
                    const _ok = _bind$6;
                    _bind$7 = _ok._0;
                  } else {
                    const _err$3 = _bind$6;
                    _err$2 = _err$3._0;
                    break _L$2;
                  }
                  if (_bind$7 === undefined) {
                    return;
                  } else {
                    const _Some = _bind$7;
                    const _payload = _Some;
                    _cont$2(_payload);
                    return;
                  }
                }
                _err_cont$2(_err$2);
              }, _err_cont$2);
              let _tmp$15;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$15 = _ok._0;
              } else {
                return _bind$5;
              }
              const _tmp$16 = _tmp$15;
              if (_tmp$16.$tag === 1) {
                const _Some = _tmp$16;
                const _payload = _Some._0;
                return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7398State__0(_payload, v_node, v_download));
              } else {
                return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
              }
            }, (_cont_param) => {
              let _err$2;
              _L$2: {
                const _bind$4 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7348State__2(_cont_param, v_download, _defer));
                let _tmp$14;
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _tmp$14 = _ok._0;
                } else {
                  const _err$3 = _bind$4;
                  _err$2 = _err$3._0;
                  break _L$2;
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
              _err_cont(_err$2);
            }, (_cont_param) => {
              let _err$2;
              _L$2: {
                const _bind$4 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS73419_2adefer__try_2f497(_cont_param, _defer));
                let _tmp$14;
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _tmp$14 = _ok._0;
                } else {
                  const _err$3 = _bind$4;
                  _err$2 = _err$3._0;
                  break _L$2;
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
              return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7348State__2(_payload, v_download, _defer));
            }
          }
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS73419_2adefer__try_2f497(_err, _defer));
        });
        _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "ontoggle", _p$43);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_content, "append", [v_download]);
      } else {
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "actor"), v_actor.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$37, () => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activities");
          const _p$38 = (v_row) => {
            const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "application_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"));
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$39, () => {
              const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "status");
              const _p$40 = "published";
              const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$40);
              return _p$41;
            });
          };
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "some", [_p$38]);
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_content, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_venue_controls.val, [v_app])]);
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_content, "append", [v_links]);
      return v_panel;
    };
    v_channels_for.val = _p$23;
    const _p$24 = () => {
      const v_activities = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_venues = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_activities.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activities");
      const _tmp$2 = v__dollar.val;
      const _p$25 = "activities-section";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$25]);
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_activities.val, "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$26);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "venues"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$27 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "revision");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "filter", [_p$27]);
      const _p$28 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "application_id"), v_v]);
      v_venues.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$28])]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "applications");
      const _p$29 = (v_app) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "currentRound"), [v_state.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id")]), "id")]);
      const v_current = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$29])]);
      const v_pinned = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const v_pending = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const v_live = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const v_history = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _tmp$9 = v_node.val;
      const _p$30 = "div";
      const _p$31 = "program-cards";
      const v_archive = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$30, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$31]);
      const _tmp$10 = v_details.val;
      const _p$32 = "往期活动";
      const v_earlier = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$32, v_archive]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Boolean");
      const _tmp$12 = v__dollar.val;
      const _p$33 = "activity-list";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$33]);
      const _p$34 = ".earlier[open]";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_earlier, "open", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "querySelector", [_p$34])]));
      const _p$35 = "earlier";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_earlier, "className", _p$35);
      let v_renew = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_activities.val);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$14 = 0;
      while (true) {
        const _ = _tmp$14;
        if (_ < _bind$4) {
          const item_20600 = _bind$5[_];
          const v_venue = _M0FP36vectie14moontown_2dweb6bridge4call(v_venues.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "application_id")]);
          const v_kept = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "may_manage"), () => {
            const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "exhibit"), "activity_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id"));
            return _p$36;
          });
          const _tmp$15 = v_node.val;
          const _p$36 = "article";
          const _p$37 = "program-card";
          const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$36, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$37]);
          const _p$38 = `activity-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id"))}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_card, "id", _p$38);
          const _tmp$16 = v_node.val;
          const _p$39 = "h3";
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$39, _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "title")]);
          const _tmp$18 = v_node.val;
          const _p$40 = "span";
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_activity_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status"));
          const _p$41 = "state";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_tmp$17, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$40, _tmp$19, _p$41])]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "lesson"))) {
            const _tmp$20 = v_details.val;
            const _p$42 = "本期尝试";
            const _tmp$21 = v_node.val;
            const _p$43 = "p";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$42, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$43, _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "lesson")])])]);
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "reason"), () => {
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status");
            const _p$42 = "published";
            const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$20, _p$42);
            return _p$43;
          }))) {
            const _tmp$20 = v_node.val;
            const _p$42 = "p";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$42, _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "reason")])]);
          }
          const _tmp$20 = v_node.val;
          const _p$42 = "div";
          const _p$43 = "actions";
          const v_actions = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$42, _M0FP36vectie14moontown_2dweb6bridge7missing, _p$43]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_actions]);
          const _p$44 = "published";
          const _p$45 = "paused";
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$44, _p$45]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status")]))) {
            const _tmp$21 = v_node.val;
            const _p$46 = "a";
            const _p$47 = "打开活动";
            const _p$48 = "secondary";
            const v_link = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$46, _p$47, _p$48]);
            const _p$49 = `coffee-contest.html?activity=${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id")]))}&source=merchant`;
            _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _p$49);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [v_link]);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "may_manage"))) {
              const _tmp$22 = v_node.val;
              const _p$50 = "a";
              const _p$51 = "审核作品";
              const _p$52 = "text-button";
              const v_manage = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$50, _p$51, _p$52]);
              const _p$53 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_link, "href"))}#moderation`;
              _M0FP36vectie14moontown_2dweb6bridge3put(v_manage, "href", _p$53);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [v_manage]);
            }
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "may_manage"))) {
            const v_binding = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status");
            const _p$46 = "ready";
            const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$46);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
              const _tmp$22 = v_node.val;
              const _p$48 = "a";
              const _p$49 = "预览活动";
              const _p$50 = "secondary";
              const v_preview = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$48, _p$49, _p$50]);
              const _p$51 = "./coffee-contest.html?activity=";
              _M0FP36vectie14moontown_2dweb6bridge3put(v_preview, "href", _M0FP36vectie14moontown_2dweb6bridge3add(_p$51, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id")])));
              _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [v_preview]);
            }
            const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status");
            const _p$48 = "failed";
            const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$22, _p$48);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
              const _tmp$23 = v_button.val;
              const _p$50 = "重试准备";
              const _p$51 = () => {
                const _tmp$24 = v_write.val;
                const _p$52 = "retry-activity";
                return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$52, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "activity_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id") }], 1))]);
              };
              _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$50, _p$51, true])]);
            }
            const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "applications");
            const _p$50 = (v_app) => {
              const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "application_id"));
              return _p$51;
            };
            const v_source_application = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "find", [_p$50]);
            const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status");
            const _p$51 = "ready";
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$24, _p$51);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$52, () => _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "may_publish"), () => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "owner"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_source_application, "grant"), "allow_publish")))))) {
              const _tmp$25 = v_button.val;
              const _p$53 = "核对并发布";
              const _p$54 = () => {
                v_publish_activity.val = item_20600;
                v_publish_activity.val;
                const _tmp$26 = v__dollar.val;
                const _p$55 = "publish-preview";
                const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$55]);
                const _tmp$28 = v_node.val;
                const _p$56 = "h3";
                const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$56, _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "title")]);
                const _tmp$30 = v_node.val;
                const _p$57 = "p";
                _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "replaceChildren", [_tmp$29, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$57, _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "topic")]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_facts.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_launch_preview_rows.val, [item_20600])])]);
                const _tmp$31 = v_notify.val;
                const _p$58 = "";
                const _p$59 = "publish-notice";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$58, false, _p$59]);
                const _tmp$32 = v__dollar.val;
                const _p$60 = "publish-dialog";
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$60]), "showModal", []);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_busy.val, []);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog.val, []);
                return _M0FP36vectie14moontown_2dweb6bridge7missing;
              };
              _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$53, _p$54, true])]);
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "renewalSource"), [v_state.val, item_20600]))) {
              const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_requested_round.val, _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id"));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
                const _p$54 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_launch.val, [v_source_application, item_20600]);
                v_renew = _p$54;
                v_renew;
              }
              const _tmp$25 = v_button.val;
              const _p$54 = "筹备下一期";
              const _p$55 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_launch.val, [v_source_application, item_20600]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$54, _p$55])]);
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_venue, () => _M0FP36vectie14moontown_2dweb6bridge11alternative(v_kept, () => {
              const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status");
              const _p$53 = "published";
              const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$25, _p$53);
              return _p$54;
            })))) {
              const v_picker = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_exhibit_picker.val, [v_venue, item_20600]);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_kept)) {
                _M0FP36vectie14moontown_2dweb6bridge3put(v_picker, "open", true);
                const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_card, "classList");
                const _p$53 = "is-kept";
                _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "add", [_p$53]);
                const _p$54 = "h3";
                _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(v_card, "querySelector", [_p$54]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "name"));
                _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "before", [v_picker]);
              } else {
                _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_picker]);
              }
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_source_application, () => {
              const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_current, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "application_id")]), _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id"));
              return _p$53;
            }))) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_channels_for.val, [v_source_application])]);
            }
            const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status");
            const _p$53 = "paused";
            const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$25, _p$53);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
              const _tmp$26 = v_button.val;
              const _p$55 = "恢复活动";
              const _p$56 = () => {
                const _tmp$27 = v_write.val;
                const _p$57 = "resume-activity";
                return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$57, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "activity_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id") }], 1))]);
              };
              _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$55, _p$56, true])]);
            }
            const _tmp$26 = v_node.val;
            const _p$55 = "div";
            const v_settings = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$55]);
            const _tmp$27 = v_node.val;
            const _p$56 = "p";
            const _p$57 = `本期上限 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "event_quota"))} 次生成 · 每人 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "participant_quota"))} 次`;
            const _p$58 = "fine-print";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_settings, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$56, _p$57, _p$58])]);
            v_binding.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "binding"), () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
            const _p$59 = "策展书";
            const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, _M0FP36vectie14moontown_2dweb6bridge3get(v_binding.val, "book_id")]);
            const _p$60 = "策展 profile";
            const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$60, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_binding.val, "curator_profile"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_binding.val, "profile_id"))]);
            const _p$61 = "工作流";
            const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$61, _M0FP36vectie14moontown_2dweb6bridge3get(v_binding.val, "workflow_id")]);
            const _p$62 = "版本";
            const v_rows = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$28, _tmp$29, _tmp$30, _M0FP36vectie14moontown_2dweb6bridge4list([_p$62, _M0FP36vectie14moontown_2dweb6bridge3get(v_binding.val, "workflow_version")])]);
            const _p$63 = (arg_0) => _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "some", [_p$63]))) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_settings, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_facts.val, [v_rows])]);
            }
            const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status");
            const _p$64 = "published";
            const _p$65 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$31, _p$64);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$65)) {
              const _tmp$32 = v_button.val;
              const _p$66 = "暂停活动";
              const _p$67 = () => {
                const _tmp$33 = v_write.val;
                const _p$68 = "pause-activity";
                return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$68, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "activity_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id") }], 1))]);
              };
              _M0FP36vectie14moontown_2dweb6bridge4call(v_settings, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$66, _p$67])]);
            }
            const _tmp$32 = v_details.val;
            const _p$66 = "策展与资源";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$66, v_settings])]);
          }
          const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_actions, "children"), "length"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "remove", []);
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_kept)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_pinned, "push", [v_card]);
          } else {
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "may_manage"), () => {
              const _p$47 = "failed";
              const _p$48 = "ready";
              return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$47, _p$48]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status")]);
            }))) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_pending, "push", [v_card]);
            } else {
              const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_current, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "application_id")]), _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "id"));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$47, () => {
                const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status");
                const _p$48 = "revoked";
                const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$48);
                return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$49, () => {
                  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "status");
                  const _p$50 = "published";
                  const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$22, _p$50);
                  return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$51, () => {
                    const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_20600, "awards_ms"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "server_ms"), "<");
                    return _p$52;
                  });
                });
              }))) {
                _M0FP36vectie14moontown_2dweb6bridge4call(v_history, "push", [v_card]);
              } else {
                _M0FP36vectie14moontown_2dweb6bridge4call(v_live, "push", [v_card]);
              }
            }
          }
          _tmp$14 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_archive, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_history])]));
      const _tmp$15 = v__dollar.val;
      const _p$36 = "activity-list";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$36]), "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_pinned]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_pending]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_live]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_history, "length")) ? _M0FP36vectie14moontown_2dweb6bridge4list([v_earlier]) : _M0FP36vectie14moontown_2dweb6bridge4list([])])]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_requested_round.val, () => v_actor.val))) {
        const v_previous = v_requested_round.val;
        v_requested_round.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        v_requested_round.val;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_renew)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_renew, []);
        } else {
          const _tmp$16 = v_notify.val;
          const _p$37 = "当前无法续办，请核对企划授权和期次。";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$37, true]);
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$38 = "activity-";
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "getElementById", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$38, v_previous)]);
          const _p$39 = "center";
          _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$18, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$39 }], 1))]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_activities.val = _p$24;
    const _p$25 = () => {
      const _tmp$2 = v__dollar.val;
      const _p$26 = "start-application";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$26]);
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => v_writing.val));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$28 = ".program-cards button";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "querySelectorAll", [_p$28]);
      const _p$29 = (v_control) => _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "disabled", v_writing.val);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "forEach", [_p$29]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$30 = "[data-launch-application]";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "querySelectorAll", [_p$30]);
      const _p$31 = (v_control) => {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "applications");
        const _p$32 = (v_item) => {
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_control, "dataset"), "launchApplication"));
          return _p$33;
        };
        const v_app = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$8, "find", [_p$32]);
        const v_availability = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchAvailability"), [v_app, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "server_ms"), () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []))]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
          const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_availability, "allowed"));
          return _p$33;
        }));
        let _tmp$9;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_availability, "allowed"))) {
          const _p$33 = "填写活动落地书";
          _tmp$9 = _p$33;
        } else {
          _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_availability, "reason");
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "textContent", _tmp$9);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "forEach", [_p$31]);
      const _p$32 = "application-form";
      const _p$33 = "review-form";
      const _p$34 = "revoke-form";
      const _p$35 = "publish-form";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _p$33, _p$34, _p$35]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$4) {
          const item_25418 = _bind$5[_];
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_25418]);
          const _p$36 = "input,textarea,select,button";
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "querySelectorAll", [_p$36]);
          const _p$37 = (v_control) => _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "disabled", v_writing.val);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "forEach", [_p$37]);
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "activities");
      const _p$36 = (v_activity) => {
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_activity, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_publish_activity.val, "id"));
        return _p$37;
      };
      const v_current_publication = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$9, "find", [_p$36]);
      const _tmp$10 = v__dollar.val;
      const _p$37 = "confirm-publish";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$37]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => {
        const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_current_publication);
        return _p$38;
      }), () => {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_current_publication, "status");
        const _p$38 = "ready";
        const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$38);
        return _p$39;
      }), () => {
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_current_publication, "may_publish"), false);
        return _p$38;
      }));
      const _tmp$11 = v__dollar.val;
      const _p$38 = "launch-form";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$38]);
      const _p$39 = "input,textarea,select";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "querySelectorAll", [_p$39]);
      const _p$40 = (v_control) => _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_launch_intent.val, "pending")));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "forEach", [_p$40]);
      const _p$41 = "launch-next";
      const _p$42 = "launch-back";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$14 = 0;
      while (true) {
        const _ = _tmp$14;
        if (_ < _bind$7) {
          const item_25977 = _bind$8[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_25977]), "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_writing.val, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_launch_intent.val, "pending")));
          _tmp$14 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$15 = v__dollar.val;
      const _p$43 = "launch-create";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$43]), "disabled", v_writing.val);
      const _tmp$16 = v__dollar.val;
      const _p$44 = "launch-create";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$44]);
      let _tmp$18;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val)) {
        const _p$45 = "正在生成…";
        _tmp$18 = _p$45;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_launch_intent.val, "pending"))) {
          const _p$45 = "重试生成活动";
          _tmp$18 = _p$45;
        } else {
          const _p$45 = "确认生成活动";
          _tmp$18 = _p$45;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "textContent", _tmp$18);
      const _p$45 = "review-dialog";
      const _p$46 = "revoke-dialog";
      const _p$47 = "publish-dialog";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$45, _p$46, _p$47]));
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$19 = 0;
      while (true) {
        const _ = _tmp$19;
        if (_ < _bind$10) {
          const item_26207 = _bind$11[_];
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_26207]);
          const _p$48 = ".dialog-close";
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "querySelector", [_p$48]), "disabled", v_writing.val);
          _tmp$19 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_set_busy.val = _p$25;
    const _p$26 = (v_action, v_payload, arg_2) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_target = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
        const _p$27 = "program-notice";
        return _p$27;
      });
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge11null__value));
      }
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_auth.val, "open", []);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge11null__value));
      }
      v_writing.val = true;
      v_writing.val;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_set_busy.val, []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$2 = v_notify.val;
      const _p$28 = "";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$28, false, v_target]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _defer = () => {
        v_writing.val = false;
        v_writing.val;
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_set_busy.val, []);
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
          const _tmp$3 = v_request.val;
          const _p$29 = "actions";
          const _p$30 = "POST";
          const _tmp$4 = { _0: "method", _1: _p$30 };
          const _p$31 = "application/json";
          const _tmp$5 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$31 }], 1)) };
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: v_action }, { _0: "payload", _1: v_payload }, { _0: "expected_actor_id", _1: v_actor.val }], 3))]);
          let _tmp$6;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$6 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$29, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "body", _1: _tmp$6 }], 3))]);
          let _tmp$7;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$7 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7828State__0(_cont_param, v_notify, v_writing, v_render, v_target));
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
            return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7828State__0(_payload, v_notify, v_writing, v_render, v_target));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7778State__2(_cont_param, v_notify, v_state, v_actor, v_epoch, v_clear_private, v_refresh, v_target, _defer));
            let _tmp$3;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$3 = _ok._0;
            } else {
              const _err$3 = _bind$6;
              _err$2 = _err$3._0;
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
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS77719_2adefer__try_2f534(_cont_param, _defer));
            let _tmp$3;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$3 = _ok._0;
            } else {
              const _err$3 = _bind$6;
              _err$2 = _err$3._0;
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
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS7778State__2(_payload, v_notify, v_state, v_actor, v_epoch, v_clear_private, v_refresh, v_target, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS77719_2adefer__try_2f534(_err, _defer));
    });
    v_write.val = _p$26;
    const _p$27 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_refreshing.val, () => v_writing.val))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      v_refreshing.val = true;
      v_refreshing.val;
      const v_current_epoch = v_epoch.val;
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
            const _p$28 = "mine";
            const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$28]);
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
                const _bind$7 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8438State__0(_cont_param, v_value));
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
              return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8438State__0(_payload, v_value));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__2(_cont_param, v__dollar, v_notify, v_epoch, v_request, v_render, v_current_epoch, v_value, _cont$2, _err_cont$2));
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
            return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8398State__2(_payload, v__dollar, v_notify, v_epoch, v_request, v_render, v_current_epoch, v_value, _cont$2, _err_cont$2));
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8348State__2(_cont_param, v__dollar, v_notify, _defer));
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
            const _bind$4 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS83419_2adefer__try_2f548(_cont_param, _defer));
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
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS8348State__2(_payload, v__dollar, v_notify, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS83419_2adefer__try_2f548(_err, _defer));
    });
    v_refresh.val = _p$27;
    const _p$28 = (v_step) => {
      v_app_step.val = v_step;
      v_app_step.val;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$29 = "[data-app-step]";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelectorAll", [_p$29]);
      const _p$30 = (v_el) => {
        const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_el, "dataset"), "appStep")]), v_step);
        return _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "hidden", _p$31);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$30]);
      const _tmp$4 = v__dollar.val;
      const _p$31 = "application-editor-title";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$31]);
      const _p$32 = "活动想法";
      const _p$33 = "企划与奖品";
      const _p$34 = "资源与联络";
      const _p$35 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _p$33, _p$34]), _M0FP36vectie14moontown_2dweb6bridge4text(v_step)))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_step, 1))}/3`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "textContent", _p$35);
      const _tmp$6 = v__dollar.val;
      const _p$36 = "app-back";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$36]);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", _p$37);
      const _tmp$8 = v__dollar.val;
      const _p$38 = "app-next";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$38]);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "hidden", _p$39);
      const _tmp$10 = v__dollar.val;
      const _p$40 = "app-submit";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$40]);
      const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", _p$41);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show_app_step.val = _p$28;
    const _p$29 = (arg_0) => {
      const v_app = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_editor_dirty.val, () => {
        const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_editor.val, "id"));
        return _p$30;
      }), () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("confirm");
        const _p$30 = "当前企划尚未保存，放弃本次修改？";
        const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$30]));
        return _p$31;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_editor.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"), () => {
        const _p$30 = "";
        return _p$30;
      }) }, { _0: "revision", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "revision"), () => 0) }, { _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []) }], 3));
      v_editor.val;
      const _tmp$2 = v__dollar.val;
      const _p$30 = "application-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$30]), "reset", []);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_app_fields.val]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$4) {
          const item_28123 = _bind$5[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_28123, "0");
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_28123, "1");
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_id]), "value", _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), () => {
            const _p$31 = "";
            return _p$31;
          }));
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$4 = v__dollar.val;
      const _p$31 = "app-instances";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$31]), "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_instances"), () => 1));
      const _tmp$5 = v__dollar.val;
      const _p$32 = "app-total";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$32]), "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_total_quota"), () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [40, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "template"), "max_total_quota"), () => 40)])));
      const _tmp$6 = v__dollar.val;
      const _p$33 = "app-person";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$33]), "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_participant_quota"), () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [3, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "template"), "max_participant_quota"), () => 3)])));
      const _tmp$7 = v__dollar.val;
      const _p$34 = "app-cash";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$34]), "value", _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "cash_budget_cny"), () => 0));
      v_editor_dirty.val = false;
      v_editor_dirty.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_app_step.val, [0]);
      const _tmp$8 = v_notify.val;
      const _p$35 = "";
      const _p$36 = "application-notice";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$35, false, _p$36]);
      const _tmp$9 = v__dollar.val;
      const _p$37 = "application-editor";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$37]), "hidden", false);
      const _tmp$10 = v__dollar.val;
      const _p$38 = "launch-editor";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$38]), "hidden", true);
      const _tmp$11 = v__dollar.val;
      const _p$39 = "application-editor";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$39]);
      const _p$40 = "start";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$40 }], 1))]);
      const _tmp$13 = v__dollar.val;
      const _p$41 = "app-title";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$41]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_edit_application.val = _p$29;
    const _p$30 = () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_app_fields.val]);
      const _p$31 = (arg_0) => {
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge4list([v_key, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_id]), "value")]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$31])]);
    };
    v_app_values.val = _p$30;
    const _p$31 = (v_error, v_target) => {
      const v_field = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_notify.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_error, "message"), true, v_target]);
      const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_error, "field"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_field.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_error, "field")]);
      const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_field.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = v_field.val;
      const _p$34 = "[data-app-step]";
      const v_app = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "closest", [_p$34]);
      const _tmp$3 = v_field.val;
      const _p$35 = "[data-launch-step]";
      const v_launch = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "closest", [_p$35]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_app)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_app_step.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "dataset"), "appStep")])]);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_launch)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_launch_step.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_launch, "dataset"), "launchStep")])]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_field.val, "focus", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show_error.val = _p$31;
    const _p$32 = (v_submit) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$2 = v_application_payload.val;
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_app_values.val, []);
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, v_editor.val, v_submit]);
        let v_payload;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_payload = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$4 = v_write.val;
        const _p$33 = "save-application";
        const _p$34 = "application-notice";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$33, v_payload, _p$34]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__2(_cont_param, v__dollar, v_notify, v_editor, v_editor_dirty, v_write, v_submit, _cont$2, _err_cont$2));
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
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$7 = _tmp$6;
        if (_tmp$7.$tag === 1) {
          const _Some = _tmp$7;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9318State__2(_payload, v__dollar, v_notify, v_editor, v_editor_dirty, v_write, v_submit, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9278State__0(_cont_param, v_show_error));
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
        return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9278State__0(_payload, v_show_error));
      }
    });
    v_save_application.val = _p$32;
    const _p$33 = () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "applications");
      const _p$34 = (v_app) => {
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_launch_app.val, "id"));
        return _p$35;
      };
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$34]), () => v_launch_app.val);
    };
    v_latest_launch_app.val = _p$33;
    const _p$34 = (v_previous) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(v_lesson_request.val, "abort", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$2 = v__dollar.val;
      const _p$35 = "launch-learning";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$35]);
      let v_line;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_line = _ok._0;
      } else {
        return _bind$4;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_line, "hidden", true);
      const _p$36 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_line, "textContent", _p$36);
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_previous);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const v_person = v_actor.val;
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("AbortController"), []);
      let _tmp$3;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      v_lesson_request.val = _tmp$3;
      const v_request$2 = v_lesson_request.val;
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
        const _p$38 = "./api/activities/";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "id")]);
        let _tmp$5;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$5 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$38, _tmp$5);
        const _p$39 = "/mine";
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$39);
        const _p$40 = "no-store";
        const _tmp$8 = { _0: "cache", _1: _p$40 };
        const _p$41 = "same-origin";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_tmp$7, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "credentials", _1: _p$41 }, { _0: "signal", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_request$2, "signal") }], 3))]);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
          let _err;
          _L: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9818State__1(_cont_param, bindings, v_actor, v_lesson_request, v_previous, v_line, v_person, v_request$2, _cont$2, _err_cont$2));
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
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9818State__1(_payload, bindings, v_actor, v_lesson_request, v_previous, v_line, v_person, v_request$2, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9778State__0(_cont_param));
          let _tmp$4;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$4 = _ok._0;
          } else {
            const _err$2 = _bind$7;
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
        return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS9778State__0(_payload));
      }
    });
    v_show_lesson.val = _p$34;
    const _p$35 = (v_app, arg_1) => {
      const v_previous = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
      const v_grant = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_launch_app.val = v_app;
      v_launch_app.val;
      v_launch_intent.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_create_launch_intent.val, []);
      v_launch_intent.val;
      const _tmp$2 = v__dollar.val;
      const _p$36 = "launch-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$36]), "reset", []);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _p$37 = "title";
      const _tmp$4 = { _0: "launch-name", _1: _p$37 };
      const _p$38 = "topic";
      const _tmp$5 = { _0: "launch-topic", _1: _p$38 };
      const _p$39 = "scope";
      const _tmp$6 = { _0: "launch-scope", _1: _p$39 };
      const _p$40 = "prize_plan";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "entries", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "launch-prizes", _1: _p$40 }], 4))]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$4) {
          const item_32104 = _bind$5[_];
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_32104, "0");
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_32104, "1");
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_id]), "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_app, _M0FP36vectie14moontown_2dweb6bridge4text(v_key))), () => {
            const _p$41 = "";
            return _p$41;
          }));
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$8 = v__dollar.val;
      const _p$41 = "launch-solution";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$41]), "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "first_person_solution"), () => {
        const _p$42 = "我写提示词，生成一张图，再选一张正式参赛。";
        return _p$42;
      }));
      v_grant.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant");
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "server_ms"), () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []))]), 300000), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "awards_ms"), () => 0)]), 60000), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "starts_ms")])])) / _M0FP36vectie14moontown_2dweb6bridge6number(60000);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "ceil", [_p$42])) * _M0FP36vectie14moontown_2dweb6bridge6number(60000);
      const v_start = _p$43;
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(8) * _M0FP36vectie14moontown_2dweb6bridge6number(86400000);
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "ends_ms")])) - _M0FP36vectie14moontown_2dweb6bridge6number(v_start);
      const v_span = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "min", [_p$44, _p$45]);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_span, 1800000, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
        const _tmp$11 = v_notify.val;
        const _p$47 = "授权剩余时间不足，请先申请延长有效期。";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$47, true]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$11 = v__dollar.val;
      const _p$47 = "lesson-field";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$47]);
      const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_previous);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "hidden", _p$48);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_lesson.val, [v_previous]);
      const _tmp$13 = { _0: "launch-opens", _1: v_start };
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span) * _M0FP36vectie14moontown_2dweb6bridge6number(0.6);
      const _tmp$14 = { _0: "launch-deadline", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_start, _p$49) };
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
      const _tmp$15 = { _0: "launch-voting", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_start, _p$50) };
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span) * _M0FP36vectie14moontown_2dweb6bridge6number(0.9);
      const _tmp$16 = { _0: "launch-close", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_start, _p$51) };
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span) * _M0FP36vectie14moontown_2dweb6bridge6number(0.95);
      const v_moments = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, _tmp$15, _tmp$16, { _0: "launch-awards", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_start, _p$52) }], 5));
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_moments]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$17 = 0;
      while (true) {
        const _ = _tmp$17;
        if (_ < _bind$7) {
          const item_32917 = _bind$8[_];
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_32917, "0");
          const v_millis = _M0FP36vectie14moontown_2dweb6bridge3get(item_32917, "1");
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_id]), "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cst_input.val, [v_millis]));
          _tmp$17 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$18 = v__dollar.val;
      const _p$53 = "launch-quota";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$53]), "value", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "per_event_quota")]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "remaining_generation_quota")])]));
      const _tmp$19 = v__dollar.val;
      const _p$54 = "launch-person";
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$54]);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "participant_quota")]);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$24 = v__dollar.val;
      const _p$55 = "launch-quota";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "value", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "min", [_tmp$22, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$55]), "value")])]));
      const _tmp$25 = v__dollar.val;
      const _p$56 = "launch-cash";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$56]), "value", 0);
      const _tmp$26 = v__dollar.val;
      const _p$57 = "grant-summary";
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$57]);
      const _p$58 = `剩余 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "remaining_instances"))} 期 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "remaining_generation_quota"))} 次生成 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "remaining_cash_budget_cny"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "cash_budget_cny")))} 元`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "textContent", _p$58);
      const _tmp$28 = v_notify.val;
      const _p$59 = "";
      const _p$60 = "launch-notice";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$59, false, _p$60]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_launch_step.val, [0]);
      const _tmp$29 = v__dollar.val;
      const _p$61 = "launch-editor";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$61]), "hidden", false);
      const _tmp$30 = v__dollar.val;
      const _p$62 = "application-editor";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$62]), "hidden", true);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_busy.val, []);
      const _tmp$31 = v__dollar.val;
      const _p$63 = "launch-editor";
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$63]);
      const _p$64 = "start";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$64 }], 1))]);
      const _tmp$33 = v__dollar.val;
      const _p$65 = "launch-name";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$65]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_open_launch.val = _p$35;
    const _p$36 = () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _p$37 = "launch-lesson";
      const _tmp$4 = { _0: "lesson", _1: _p$37 };
      const _p$38 = "launch-name";
      const _tmp$5 = { _0: "title", _1: _p$38 };
      const _p$39 = "launch-topic";
      const _tmp$6 = { _0: "topic", _1: _p$39 };
      const _p$40 = "launch-scope";
      const _tmp$7 = { _0: "scope", _1: _p$40 };
      const _p$41 = "launch-solution";
      const _tmp$8 = { _0: "first_person_solution", _1: _p$41 };
      const _p$42 = "launch-prizes";
      const _tmp$9 = { _0: "prize_plan", _1: _p$42 };
      const _p$43 = "launch-opens";
      const _tmp$10 = { _0: "opens_ms", _1: _p$43 };
      const _p$44 = "launch-deadline";
      const _tmp$11 = { _0: "deadline_ms", _1: _p$44 };
      const _p$45 = "launch-voting";
      const _tmp$12 = { _0: "voting_opens_ms", _1: _p$45 };
      const _p$46 = "launch-close";
      const _tmp$13 = { _0: "voting_closes_ms", _1: _p$46 };
      const _p$47 = "launch-awards";
      const _tmp$14 = { _0: "awards_ms", _1: _p$47 };
      const _p$48 = "launch-quota";
      const _tmp$15 = { _0: "event_quota", _1: _p$48 };
      const _p$49 = "launch-person";
      const _tmp$16 = { _0: "participant_quota", _1: _p$49 };
      const _p$50 = "launch-cash";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "entries", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, { _0: "cash_budget_cny", _1: _p$50 }], 14))]);
      const _p$51 = (arg_0) => {
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge4list([v_key, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_id]), "value")]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "map", [_p$51])]);
    };
    v_launch_values.val = _p$36;
    const _p$37 = (v_step) => {
      v_launch_step.val = v_step;
      v_launch_step.val;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$38 = "[data-launch-step]";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelectorAll", [_p$38]);
      const _p$39 = (v_el) => {
        const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_el, "dataset"), "launchStep")]), v_step);
        return _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "hidden", _p$40);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$39]);
      const _tmp$4 = v__dollar.val;
      const _p$40 = "launch-title";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$40]);
      const _p$41 = "活动落地书";
      const _p$42 = "赛程与额度";
      const _p$43 = "发布前预览";
      const _p$44 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42, _p$43]), _M0FP36vectie14moontown_2dweb6bridge4text(v_step)))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_step, 1))}/3`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "textContent", _p$44);
      const _tmp$6 = v__dollar.val;
      const _p$45 = "launch-back";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$45]);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", _p$46);
      const _tmp$8 = v__dollar.val;
      const _p$47 = "launch-next";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$47]);
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "hidden", _p$48);
      const _tmp$10 = v__dollar.val;
      const _p$49 = "launch-create";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$49]);
      const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", _p$50);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show_launch_step.val = _p$37;
    const _p$38 = (v_app) => {
      const v_template = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_review_app.val = v_app;
      v_review_app.val;
      const _tmp$2 = v__dollar.val;
      const _p$39 = "review-form";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$39]), "reset", []);
      const _tmp$3 = v__dollar.val;
      const _p$40 = "review-dialog-title";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$40]);
      const _p$41 = `审核：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "title"))}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$41);
      const _tmp$5 = v__dollar.val;
      const _p$42 = "review-brief";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$42]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_application_body.val, [v_app]);
      const _tmp$8 = v_facts.val;
      const _p$43 = "申请期数";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_instances")]);
      const _p$44 = "申请总额度";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_total_quota")]);
      const _p$45 = "每人上限";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_participant_quota")]);
      const _p$46 = "现金预算";
      const _p$47 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "cash_budget_cny"))} 元`;
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "replaceChildren", [_tmp$7, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$10, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, _p$47])])])]);
      v_template.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "template");
      v_now.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "server_ms"), () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []))]);
      const _tmp$12 = v__dollar.val;
      const _p$48 = "grant-start";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$48]);
      const _tmp$14 = v_cst_input.val;
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now.val) - _M0FP36vectie14moontown_2dweb6bridge6number(60000);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$49]));
      const _tmp$15 = v__dollar.val;
      const _p$50 = "grant-end";
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$50]);
      const _tmp$17 = v_cst_input.val;
      const _tmp$18 = v_now.val;
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(30) * _M0FP36vectie14moontown_2dweb6bridge6number(86400000);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$18, _p$51)]));
      const _tmp$19 = v__dollar.val;
      const _p$52 = "grant-instances";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$52]), "value", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_instances"), _M0FP36vectie14moontown_2dweb6bridge3get(v_template.val, "max_instances")]));
      const _tmp$20 = v__dollar.val;
      const _p$53 = "grant-total";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$53]), "value", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_total_quota"), _M0FP36vectie14moontown_2dweb6bridge3get(v_template.val, "max_total_quota")]));
      const _tmp$21 = v__dollar.val;
      const _p$54 = "grant-event";
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$54]);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$25 = v__dollar.val;
      const _p$55 = "grant-total";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "value", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "min", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$55]), "value")]), _M0FP36vectie14moontown_2dweb6bridge3get(v_template.val, "max_event_quota")]));
      const _tmp$26 = v__dollar.val;
      const _p$56 = "grant-person";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$56]), "value", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "requested_participant_quota"), _M0FP36vectie14moontown_2dweb6bridge3get(v_template.val, "max_participant_quota")]));
      const _tmp$27 = v__dollar.val;
      const _p$57 = "grant-cash";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$57]), "value", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "cash_budget_cny"), _M0FP36vectie14moontown_2dweb6bridge3get(v_template.val, "max_cash_budget_cny")]));
      const _tmp$28 = v__dollar.val;
      const _p$58 = "grant-publish";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$58]), "checked", false);
      const _tmp$29 = v_notify.val;
      const _p$59 = "";
      const _p$60 = "review-notice";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$59, false, _p$60]);
      const _tmp$30 = v__dollar.val;
      const _p$61 = "review-dialog";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$61]), "showModal", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_open_review.val = _p$38;
    const _p$39 = (v_decision) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$2 = { _0: "application_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_review_app.val, "id") };
        const _tmp$3 = { _0: "expected_revision", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_review_app.val, "revision") };
        const _tmp$4 = { _0: "decision", _1: v_decision };
        const _tmp$5 = v__dollar.val;
        const _p$40 = "review-note";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$40]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "value"), "trim", []);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const v_payload = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "note", _1: _tmp$7 }], 4));
        const _p$41 = "approve";
        const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_decision, _p$41);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$42, () => {
          const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "note"));
          return _p$43;
        }))) {
          const _tmp$8 = v_input_error.val;
          const _p$43 = "请写明需要补充或不予批准的原因。";
          const _p$44 = "review-note";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$43, _p$44]);
          let _tmp$9;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$9 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$9);
          let _tmp$10;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$10 = _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
        }
        const _p$43 = "approve";
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_decision, _p$43);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
          const _tmp$8 = v_cst_millis.val;
          const _tmp$9 = v__dollar.val;
          const _p$45 = "grant-start";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$45]);
          let _tmp$10;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$10 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$10, "value");
          const _p$46 = "grant-start";
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_tmp$11, _p$46]);
          let _tmp$12;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$12 = _ok._0;
          } else {
            return _bind$7;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, "starts_ms", _tmp$12);
          const _tmp$13 = v_cst_millis.val;
          const _tmp$14 = v__dollar.val;
          const _p$47 = "grant-end";
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [_p$47]);
          let _tmp$15;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$15 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$15, "value");
          const _p$48 = "grant-end";
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_tmp$16, _p$48]);
          let _tmp$17;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$17 = _ok._0;
          } else {
            return _bind$9;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, "ends_ms", _tmp$17);
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "ends_ms")]);
          let _tmp$18;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$18 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$19 = _tmp$18;
          const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "starts_ms")]);
          let _tmp$20;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$20 = _ok._0;
          } else {
            return _bind$11;
          }
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$19, _tmp$20, "<=");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
            const _tmp$21 = v_input_error.val;
            const _p$50 = "授权结束时间必须晚于开始时间。";
            const _p$51 = "grant-end";
            const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$21, [_p$50, _p$51]);
            let _tmp$22;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$22 = _ok._0;
            } else {
              return _bind$12;
            }
            const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$22);
            let _tmp$23;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$23 = _ok._0;
            } else {
              return _bind$13;
            }
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$23));
          }
          const _p$50 = "max_instances";
          const _p$51 = "grant-instances";
          const _p$52 = "max_instances";
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _p$51, _p$52]);
          const _p$53 = "total_generation_quota";
          const _p$54 = "grant-total";
          const _p$55 = "max_total_quota";
          const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, _p$54, _p$55]);
          const _p$56 = "per_event_quota";
          const _p$57 = "grant-event";
          const _p$58 = "max_event_quota";
          const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, _p$57, _p$58]);
          const _p$59 = "participant_quota";
          const _p$60 = "grant-person";
          const _p$61 = "max_participant_quota";
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$21, _tmp$22, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, _p$60, _p$61])]));
          const _bind$13 = _bind$12.len;
          const _bind$14 = _bind$12.buf;
          let _tmp$24 = 0;
          while (true) {
            const _ = _tmp$24;
            if (_ < _bind$13) {
              const item_37429 = _bind$14[_];
              const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_37429, "0");
              const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_37429, "1");
              const v_cap = _M0FP36vectie14moontown_2dweb6bridge3get(item_37429, "2");
              const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4text(v_key);
              const _tmp$26 = v_integer.val;
              const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v__dollar.val, [v_id]);
              let _tmp$27;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$27 = _ok._0;
              } else {
                return _bind$15;
              }
              const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$26, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$27, "value"), v_id, 1, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "template"), _M0FP36vectie14moontown_2dweb6bridge4text(v_cap))]);
              let _tmp$28;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _tmp$28 = _ok._0;
              } else {
                return _bind$16;
              }
              _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, _tmp$25, _tmp$28);
              _tmp$24 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$25 = v_integer.val;
          const _tmp$26 = v__dollar.val;
          const _p$62 = "grant-cash";
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$26, [_p$62]);
          let _tmp$27;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$27 = _ok._0;
          } else {
            return _bind$15;
          }
          const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$27, "value");
          const _p$63 = "grant-cash";
          const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$25, [_tmp$28, _p$63, 0, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "template"), "max_cash_budget_cny")]);
          let _tmp$29;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$29 = _ok._0;
          } else {
            return _bind$16;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, "cash_budget_cny", _tmp$29);
          const _tmp$30 = v__dollar.val;
          const _p$64 = "grant-publish";
          const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$30, [_p$64]);
          let _tmp$31;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _tmp$31 = _ok._0;
          } else {
            return _bind$17;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, "allow_publish", _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$31, "checked"));
          const _p$65 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "per_event_quota"), _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "total_generation_quota"), ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$65, () => {
            const _p$66 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "participant_quota"), _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "per_event_quota"), ">");
            return _p$66;
          }))) {
            const _tmp$32 = v_input_error.val;
            const _p$66 = "单期和个人额度不能大于已批准总额。";
            const _p$67 = "grant-event";
            const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$32, [_p$66, _p$67]);
            let _tmp$33;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$33 = _ok._0;
            } else {
              return _bind$18;
            }
            const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$33);
            let _tmp$34;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$34 = _ok._0;
            } else {
              return _bind$19;
            }
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$34));
          }
        }
        const _tmp$8 = v_write.val;
        const _p$45 = "review-application";
        const _p$46 = "review-notice";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$45, v_payload, _p$46]);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10348State__0(_cont_param, v__dollar, v_notify, v_decision));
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
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$11 = _tmp$10;
        if (_tmp$11.$tag === 1) {
          const _Some = _tmp$11;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10348State__0(_payload, v__dollar, v_notify, v_decision));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10308State__0(_cont_param, v_show_error));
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
        return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10308State__0(_payload, v_show_error));
      }
    });
    v_review.val = _p$39;
    const _p$40 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timer.val]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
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
            const _bind$6 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10628State__1(_cont_param, v_state, v_timer, v_poll));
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
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10628State__1(_payload, v_state, v_timer, v_poll));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10628State__0(undefined, v_state, v_timer, v_poll));
      }
    });
    v_poll.val = _p$40;
    const _p$41 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
    v__dollar.val = _p$41;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$42 = "./api/program/";
    v_endpoint.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$42, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    const _p$43 = (v_tag, v_value, v_class_name) => {
      const v_el = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createElement", [v_tag]);
      const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_value, _M0FP36vectie14moontown_2dweb6bridge7missing);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "textContent", v_value);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_class_name)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "className", v_class_name);
      }
      return v_el;
    };
    v_node.val = _p$43;
    const _p$44 = (v_message, arg_1, arg_2) => {
      const v_error = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
      const v_target = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
        const _p$45 = "program-notice";
        return _p$45;
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_target]), "textContent", v_message);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_target]), "dataset"), "error", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_error]));
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_target]), "dataset");
      const _p$45 = "action";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "source", _p$45);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_notify.val = _p$44;
    v_state.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _p$45 = "";
    v_actor.val = _p$45;
    v_writing.val = false;
    v_refreshing.val = false;
    v_epoch.val = 0;
    v_timer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_app_step.val = 0;
    v_launch_step.val = 0;
    const _p$46 = "";
    v_editor.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$46 }, { _0: "revision", _1: 0 }, { _0: "intent", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []) }], 3));
    v_launch_app.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_review_app.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_revoke_app.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_publish_activity.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_editor_dirty.val = false;
    v_launch_intent.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_create_launch_intent.val, []);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "coffeeAuth");
    const _tmp$4 = v__dollar.val;
    const _p$47 = "login";
    const _tmp$5 = { _0: "loginUrl", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$47]), "href") };
    const _tmp$6 = { _0: "fitDialog", _1: v_fit_dialog.val };
    const _p$48 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      v_epoch.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_epoch.val, 1);
      v_epoch.val;
      const _arg = v_render.val;
      const _tmp$7 = v_request.val;
      const _p$49 = "mine";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$49]);
      let _tmp$8;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$8 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10848State__0(_cont_param, v_notify, v_actor, _arg));
          let _tmp$9;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$9 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$10 = _tmp$9;
          if (_tmp$10.$tag === 1) {
            const _Some = _tmp$10;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$9;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$9 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$10 = _tmp$9;
      if (_tmp$10.$tag === 1) {
        const _Some = _tmp$10;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS10848State__0(_payload, v_notify, v_actor, _arg));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_auth.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "onSignedIn", _1: _p$48 }], 3))]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "visualViewport");
    const _p$49 = "resize";
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$7, "addEventListener", [_p$49, v_fit_dialog.val]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "visualViewport");
    const _p$50 = "scroll";
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$8, "addEventListener", [_p$50, v_fit_dialog.val]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$51 = "resize";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "addEventListener", [_p$51, v_fit_dialog.val]);
    const _tmp$10 = v__dollar.val;
    const _p$52 = "login";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$52]);
    const _p$53 = (v_event) => {
      const _p$54 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "onclick", _p$53);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$54 = "renew";
    v_requested_round.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "get", [_p$54]);
    const _tmp$13 = v__dollar.val;
    const _p$55 = "start-application";
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$55]);
    const _p$56 = () => {
      const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_auth.val, "open", []);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_editor_dirty.val)) {
        const _tmp$15 = v__dollar.val;
        const _p$58 = "application-editor";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$58]), "hidden", false);
        const _tmp$16 = v__dollar.val;
        const _p$59 = "application-editor";
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$59]);
        const _p$60 = "start";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$60 }], 1))]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_edit_application.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "onclick", _p$56);
    const _tmp$15 = v__dollar.val;
    const _p$57 = "application-form";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$57]);
    const _p$58 = "input";
    const _p$59 = () => {
      v_editor_dirty.val = true;
      v_editor_dirty.val;
      const _tmp$17 = v__dollar.val;
      const _p$60 = "start-application";
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$60]);
      const _p$61 = "继续填写企划";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "textContent", _p$61);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "addEventListener", [_p$58, _p$59]);
    const _tmp$17 = v__dollar.val;
    const _p$60 = "close-application";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$60]);
    const _p$61 = () => {
      const _tmp$19 = v__dollar.val;
      const _p$62 = "application-editor";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$62]), "hidden", true);
      const _tmp$20 = v__dollar.val;
      const _p$63 = "start-application";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$63]), "focus", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "onclick", _p$61);
    const _tmp$19 = v__dollar.val;
    const _p$62 = "app-back";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$62]);
    const _p$63 = () => {
      const _tmp$21 = v_show_app_step.val;
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_app_step.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$64]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "onclick", _p$63);
    const _tmp$21 = v__dollar.val;
    const _p$64 = "app-next";
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$64]);
    const _p$65 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_app_step.val, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [2, _M0FP36vectie14moontown_2dweb6bridge3add(v_app_step.val, 1)])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "onclick", _p$65);
    const _tmp$23 = v__dollar.val;
    const _p$66 = "app-save";
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$66]);
    const _p$67 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_application.val, [false]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "onclick", _p$67);
    const _tmp$25 = v__dollar.val;
    const _p$68 = "application-form";
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$68]);
    const _p$69 = (v_event) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_application.val, [true]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "onsubmit", _p$69);
    v_lesson_request.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    const _tmp$27 = v__dollar.val;
    const _p$70 = "launch-next";
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$70]);
    const _p$71 = () => {
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_launch_step.val, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$72)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_launch_step.val, [1]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
        const v_payload = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_launch_payload.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_launch_values.val, []), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_latest_launch_app.val, [])]);
        const _tmp$29 = v__dollar.val;
        const _p$73 = "launch-preview";
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$73]);
        const _tmp$31 = v_node.val;
        const _p$74 = "h3";
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$74, _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "title")]);
        const _tmp$33 = v_node.val;
        const _p$75 = "p";
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$75, _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "topic")]);
        const _tmp$35 = v_facts.val;
        const _p$76 = "本期尝试";
        const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$76, _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "lesson")])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_launch_preview_rows.val, [v_payload])])]))]);
        const _tmp$37 = v_node.val;
        const _p$77 = "p";
        let _tmp$38;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_latest_launch_app.val, []), "grant"), "allow_publish"))) {
          const _p$78 = "资源就绪后自动发布。";
          _tmp$38 = _p$78;
        } else {
          const _p$78 = "生成活动后，由市长核对活动内容并发布。";
          _tmp$38 = _p$78;
        }
        const _tmp$39 = _tmp$38;
        const _p$78 = "fine-print";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "replaceChildren", [_tmp$32, _tmp$34, _tmp$36, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$77, _tmp$39, _p$78])]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_launch_step.val, [2]);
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
        const _tmp$29 = v_show_error.val;
        const _p$73 = "launch-notice";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_failure, _p$73]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "onclick", _p$71);
    const _tmp$29 = v__dollar.val;
    const _p$72 = "launch-back";
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$72]);
    const _p$73 = () => {
      const _tmp$31 = v_show_launch_step.val;
      const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_launch_step.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$74]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "onclick", _p$73);
    const _tmp$31 = v__dollar.val;
    const _p$74 = "close-launch";
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$74]);
    const _p$75 = () => {
      const _tmp$33 = v__dollar.val;
      const _p$76 = "launch-editor";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$76]), "hidden", true);
      const _tmp$34 = v__dollar.val;
      const _p$77 = "activities-section";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$77]), "hidden"))) {
        const _tmp$35 = v__dollar.val;
        const _p$78 = "start-application";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$78]), "focus", []);
      } else {
        const _tmp$35 = v__dollar.val;
        const _p$78 = "activities-section";
        const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$78]);
        const _p$79 = "start";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$79 }], 1))]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "onclick", _p$75);
    const _tmp$33 = v__dollar.val;
    const _p$76 = "launch-form";
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$76]);
    const _p$77 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(v_launch_intent.val, "request"), () => {
          const _tmp$35 = v_launch_intent.val;
          const _tmp$36 = v_launch_payload.val;
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_launch_values.val, []);
          let _tmp$37;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$37 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$38 = _tmp$37;
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_latest_launch_app.val, []);
          let _tmp$39;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$39 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$36, [_tmp$38, _tmp$39]);
          let _tmp$40;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$40 = _ok._0;
          } else {
            return _bind$8;
          }
          return _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$35, "prepare", [_tmp$40]);
        });
        let v_payload;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_payload = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$35 = v_write.val;
        const _p$78 = "create-activity";
        const _p$79 = "launch-notice";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$35, [_p$78, v_payload, _p$79]);
        let _tmp$36;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$36 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$36, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11068State__0(_cont_param, v__dollar, v_notify, v_launch_intent, v_set_busy));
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
        let _tmp$37;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$37 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$38 = _tmp$37;
        if (_tmp$38.$tag === 1) {
          const _Some = _tmp$38;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11068State__0(_payload, v__dollar, v_notify, v_launch_intent, v_set_busy));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11028State__0(_cont_param, v_show_error));
          let _tmp$35;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$35 = _ok._0;
          } else {
            const _err$2 = _bind$5;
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
        return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11028State__0(_payload, v_show_error));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "onsubmit", _p$77);
    const _tmp$35 = v__dollar.val;
    const _p$78 = "review-form";
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$78]);
    const _p$79 = (v_event) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      const _tmp$37 = v_review.val;
      const _p$80 = "approve";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$80]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$36, "onsubmit", _p$79);
    const _tmp$37 = v__dollar.val;
    const _p$80 = "request-changes";
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$80]);
    const _p$81 = () => {
      const _tmp$39 = v_review.val;
      const _p$82 = "request-changes";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$82]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "onclick", _p$81);
    const _tmp$39 = v__dollar.val;
    const _p$82 = "reject-plan";
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$82]);
    const _p$83 = () => {
      const _tmp$41 = v_review.val;
      const _p$84 = "reject";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$84]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "onclick", _p$83);
    const _tmp$41 = v__dollar.val;
    const _p$84 = "close-review";
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$84]);
    const _p$85 = () => {
      const _tmp$43 = v__dollar.val;
      const _p$86 = "review-dialog";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$86]), "close", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "onclick", _p$85);
    const _tmp$43 = v__dollar.val;
    const _p$86 = "close-revoke";
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$86]);
    const _p$87 = () => {
      const _tmp$45 = v__dollar.val;
      const _p$88 = "revoke-dialog";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$88]), "close", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "onclick", _p$87);
    const _tmp$45 = v__dollar.val;
    const _p$88 = "close-publish";
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$88]);
    const _p$89 = () => {
      const _tmp$47 = v__dollar.val;
      const _p$90 = "publish-dialog";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_p$90]), "close", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "onclick", _p$89);
    const _tmp$47 = v__dollar.val;
    const _p$90 = "publish-form";
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_p$90]);
    const _p$91 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$92 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_publish_activity.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$92)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$49 = v_write.val;
      const _p$93 = "publish-activity";
      const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "activity_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_publish_activity.val, "id") }], 1));
      const _p$94 = "publish-notice";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$49, [_p$93, _tmp$50, _p$94]);
      let _tmp$51;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$51 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$51, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11358State__0(_cont_param, v__dollar, v_notify, v_publish_activity));
          let _tmp$52;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$52 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$53 = _tmp$52;
          if (_tmp$53.$tag === 1) {
            const _Some = _tmp$53;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$52;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$52 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$53 = _tmp$52;
      if (_tmp$53.$tag === 1) {
        const _Some = _tmp$53;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11358State__0(_payload, v__dollar, v_notify, v_publish_activity));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "onsubmit", _p$91);
    const _tmp$49 = v__dollar.val;
    const _p$92 = "revoke-form";
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$92]);
    const _p$93 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$51 = v_write.val;
      const _p$94 = "revoke-grant";
      const _tmp$52 = { _0: "application_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_revoke_app.val, "id") };
      const _tmp$53 = v__dollar.val;
      const _p$95 = "revoke-reason";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$53, [_p$95]);
      let _tmp$54;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$54 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$54, "value"), "trim", []);
      let _tmp$55;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$55 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$52, { _0: "reason", _1: _tmp$55 }], 2));
      const _p$96 = "revoke-notice";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$51, [_p$94, _tmp$56, _p$96]);
      let _tmp$57;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$57 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$57, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11528State__0(_cont_param, v__dollar, v_notify));
          let _tmp$58;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$58 = _ok._0;
          } else {
            const _err$2 = _bind$8;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$59 = _tmp$58;
          if (_tmp$59.$tag === 1) {
            const _Some = _tmp$59;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$58;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$58 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$59 = _tmp$58;
      if (_tmp$59.$tag === 1) {
        const _Some = _tmp$59;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb21activity__program__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moontown_2dweb21activity__program__js63_24vectie_2fmoontown_2dweb_2factivity__program__js_2einitializeL5StateS11528State__0(_payload, v__dollar, v_notify));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$50, "onsubmit", _p$93);
    const _p$94 = "review-dialog";
    const _p$95 = "revoke-dialog";
    const _p$96 = "publish-dialog";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$94, _p$95, _p$96]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$51 = 0;
    while (true) {
      const _ = _tmp$51;
      if (_ < _bind$4) {
        const item_39239 = _bind$5[_];
        const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_39239]);
        const _p$97 = "cancel";
        const _p$98 = (v_event) => {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing.val)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "addEventListener", [_p$97, _p$98]);
        _tmp$51 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$52 = v__dollar.val;
    const _p$97 = "refresh-program";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_p$97]), "onclick", v_refresh.val);
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$98 = "visibilitychange";
    const _p$99 = () => {
      const _p$100 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$100)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_poll.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "addEventListener", [_p$98, _p$99]);
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$100 = "focus";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "addEventListener", [_p$100, v_refresh.val]);
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$101 = "pagehide";
    const _p$102 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timer.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "addEventListener", [_p$101, _p$102]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_poll.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_init.val = _p$11;
  const _p$12 = "app-title";
  const _tmp$2 = { _0: "title", _1: _p$12 };
  const _p$13 = "app-topic";
  const _tmp$3 = { _0: "topic", _1: _p$13 };
  const _p$14 = "app-scope";
  const _tmp$4 = { _0: "scope", _1: _p$14 };
  const _p$15 = "app-audience";
  const _tmp$5 = { _0: "audience", _1: _p$15 };
  const _p$16 = "app-proposal";
  const _tmp$6 = { _0: "proposal", _1: _p$16 };
  const _p$17 = "app-prizes";
  const _tmp$7 = { _0: "prize_plan", _1: _p$17 };
  const _p$18 = "app-contact";
  const _tmp$8 = { _0: "contact", _1: _p$18 };
  const _p$19 = "app-cash";
  const _tmp$9 = { _0: "cash_budget_cny", _1: _p$19 };
  const _p$20 = "app-instances";
  const _tmp$10 = { _0: "requested_instances", _1: _p$20 };
  const _p$21 = "app-total";
  const _tmp$11 = { _0: "requested_total_quota", _1: _p$21 };
  const _p$22 = "app-person";
  v_app_fields.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "requested_participant_quota", _1: _p$22 }], 11));
  const _p$23 = "草稿";
  const _tmp$12 = { _0: "draft", _1: _p$23 };
  const _p$24 = "等待市长审核";
  const _tmp$13 = { _0: "submitted", _1: _p$24 };
  const _p$25 = "需要补充";
  const _tmp$14 = { _0: "changes_requested", _1: _p$25 };
  const _p$26 = "企划已批准";
  const _tmp$15 = { _0: "approved", _1: _p$26 };
  const _p$27 = "未获批准";
  v_application_states.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, _tmp$15, { _0: "rejected", _1: _p$27 }], 5));
  const _p$28 = "准备资源中";
  const _tmp$16 = { _0: "preparing", _1: _p$28 };
  const _p$29 = "准备未完成";
  const _tmp$17 = { _0: "failed", _1: _p$29 };
  const _p$30 = "等待发布";
  const _tmp$18 = { _0: "ready", _1: _p$30 };
  const _p$31 = "已发布";
  const _tmp$19 = { _0: "published", _1: _p$31 };
  const _p$32 = "已暂停";
  const _tmp$20 = { _0: "paused", _1: _p$32 };
  const _p$33 = "授权已撤销";
  v_activity_states.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, { _0: "revoked", _1: _p$33 }], 6));
  const _p$34 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge6global("document"));
  const _p$35 = "undefined";
  const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$34, _p$35);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_init.val, []);
  }
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "launchAvailability", _1: _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchAvailability") }, { _0: "cstInput", _1: v_cst_input.val }, { _0: "cstMillis", _1: v_cst_millis.val }, { _0: "applicationPayload", _1: v_application_payload.val }, { _0: "launchPayload", _1: v_launch_payload.val }, { _0: "createLaunchIntent", _1: v_create_launch_intent.val }, { _0: "launchPreviewRows", _1: v_launch_preview_rows.val }], 7));
}

const townModule = _M0FP36vectie14moontown_2dweb21activity__program__js10initialize({"coffeeAuth": townImport0["coffeeAuth"], "currentRound": townImport1["currentRound"], "shopCode": townImport1["shopCode"], "exhibitedWorks": townImport1["exhibitedWorks"], "recapSuggestion": townImport1["recapSuggestion"], "launchAvailability": townImport1["launchAvailability"], "renewalSource": townImport1["renewalSource"]});
export const launchAvailability = townModule["launchAvailability"];
export const cstInput = townModule["cstInput"];
export const cstMillis = townModule["cstMillis"];
export const applicationPayload = townModule["applicationPayload"];
export const launchPayload = townModule["launchPayload"];
export const createLaunchIntent = townModule["createLaunchIntent"];
export const launchPreviewRows = townModule["launchPreviewRows"];
