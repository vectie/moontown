// Generated from src/ui/town-web/hackathon_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./competition-ui.js"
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
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3678State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3678State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3678State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3678State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3938State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3938State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3938State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3938State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4198State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4198State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS41919_2adefer__try_2f307(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS41919_2adefer__try_2f307.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4198State__2(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4198State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4658State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4658State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS46519_2adefer__try_2f333(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS46519_2adefer__try_2f333.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4658State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4658State__2.prototype.$tag = 2;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4248State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4248State__0.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4708State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4708State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5218State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5218State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5178State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5178State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5508State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5508State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5688State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5688State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5868State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5868State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6028State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6028State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6218State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6218State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6178State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6178State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS867(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
}
function _M0FP36vectie14moontown_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moontown_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moontown_2dweb6bridge8variadic(f) {
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Proxy");
  const _p$2 = (_discard_, _discard_$2, args) => _M0FP36vectie14moontown_2dweb6bridge6invoke(f, [args]);
  return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [f, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p$2 }], 1))]);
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
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS909(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Error"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "error"), () => {
          const _p$3 = `Request failed (${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"))})`;
          return _p$3;
        })]);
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
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3678State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3678State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS910(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Error"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "error"), () => {
          const _p$3 = `Request failed (${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"))})`;
          return _p$3;
        })]);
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
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3938State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3938State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS911(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$307 = _state$2;
        const _defer = _$42$defer_try$47$307._1;
        const _err = _$42$defer_try$47$307._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._2;
        const v_status = _State_2._1;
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
          const _tmp$3 = v_status.val;
          const _p$2 = `Could not connect: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"))}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$2);
          let _err$2;
          _L$2: {
            _L$3: {
              const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_status.val, "parentElement"), "classList");
              const _p$3 = "is-offline";
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "add", [_p$3]);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS41919_2adefer__try_2f307(_err$2, _defer$2);
            continue _L;
          }
        }
        _defer$2();
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4198State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS912(_state) {
  const _State_0 = _state;
  const v_render = _State_0._3;
  const v_status = _State_0._2;
  const v_state = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state.val);
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision"), _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "revision"));
    return _p$3;
  }), () => {
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer")]);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$3 = _tmp$2;
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "viewer")]);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _tmp$4);
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
  });
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$2)) {
    v_state.val = _cont_param;
    v_state.val;
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, []);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  const _tmp$3 = v_status.val;
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision"));
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), []);
  let _tmp$5;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$5 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "toLocaleTimeString", []);
  let _tmp$6;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$6 = _ok._0;
  } else {
    return _bind$5;
  }
  const _p$3 = `Live · revision ${_tmp$4} · checked ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$6)}`;
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$3);
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_status.val, "parentElement"), "classList");
  const _p$4 = "is-offline";
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "remove", [_p$4]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS913(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$333 = _state$2;
        const _defer = _$42$defer_try$47$333._1;
        const _err = _$42$defer_try$47$333._0;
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
        const _defer$2 = _State_2._4;
        const v_feedback_id = _State_2._3;
        const v_show_feedback = _State_2._2;
        const v_status = _State_2._1;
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
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_show_feedback.val, [v_feedback_id, _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true]);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS46519_2adefer__try_2f333(_err$2, _defer$2);
            continue _L;
          }
          const _tmp$3 = v_status.val;
          const _p$2 = `Request failed: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"))}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$2);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4658State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS914(_state) {
  const _State_0 = _state;
  const v_succeeded = _State_0._7;
  const v_success = _State_0._6;
  const v_feedback_id = _State_0._5;
  const v_render = _State_0._4;
  const v_show_feedback = _State_0._3;
  const v_status = _State_0._2;
  const v_state = _State_0._1;
  const _cont_param = _State_0._0;
  v_state.val = _cont_param;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_show_feedback.val, [v_feedback_id, v_success]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$2 = v_status.val;
  const _p$2 = `Live · revision ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision"))} · just updated`;
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "textContent", _p$2);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_status.val, "parentElement"), "classList");
  const _p$3 = "is-offline";
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "remove", [_p$3]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  v_succeeded.val = true;
  v_succeeded.val;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS915(_state) {
  const _State_0 = _state;
  const v_show_feedback = _State_0._1;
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
    const _tmp$2 = v_show_feedback.val;
    const _p$2 = "publish";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$2, _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS916(_state) {
  const _State_0 = _state;
  const v_payload = _State_0._4;
  const v_form = _State_0._3;
  const v_render = _State_0._2;
  const v_challenge_id = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    v_challenge_id.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "id");
    v_challenge_id.val;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reset", []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, []);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS917(_state) {
  const _State_0 = _state;
  const v_payload = _State_0._4;
  const v_form = _State_0._3;
  const v_by_id = _State_0._2;
  const v_state = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reset", []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "members"), "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"));
    }
    const _tmp$2 = v_by_id.val;
    const _p$2 = "submission-team";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$2]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "id"));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS918(_state) {
  const _State_0 = _state;
  const v_payload = _State_0._4;
  const v_form = _State_0._3;
  const v_by_id = _State_0._2;
  const v_state = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reset", []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "member_id"), "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"));
    }
    const _tmp$2 = v_by_id.val;
    const _p$2 = "submission-team";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$2]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "team_id"));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS919(_state) {
  const _State_0 = _state;
  const v_form = _State_0._2;
  const v_competition_u_i = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reset", []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_competition_u_i.val, "resetMaterials", []);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS920(_state) {
  const _State_0 = _state;
  const v_form = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reset", []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS921(_state) {
  const _State_0 = _state;
  const v_show_feedback = _State_0._1;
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
    const _tmp$2 = v_show_feedback.val;
    const _p$2 = "benchmark";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$2, _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS922(_state) {
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb13hackathon__js10initialize(bindings) {
  const v__a_p_i__u_r_l = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__p_o_l_l__i_n_t_e_r_v_a_l__m_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_derive_leaderboard = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_parse_rubric = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lines = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rubric_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_append = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_material_list = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_labeled_block = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pretty_time = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_api_get = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_api_post = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_init = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_state, v_challenge_id) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "challenges");
    const _p$3 = (v_item) => {
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_challenge_id);
      return _p$4;
    };
    const v_challenge = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$3]);
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      return _M0FP36vectie14moontown_2dweb6bridge4list([]);
    }
    const v_entries = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "teams");
    const _p$5 = (v_item) => {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), v_challenge_id);
      return _p$6;
    };
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$5]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$4) {
        const item_321 = _bind$5[_];
        const v_best = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "submissions");
        const _p$6 = (v_item) => {
          const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), v_challenge_id);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => {
            const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "team_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_321, "id"));
            return _p$8;
          });
        };
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "filter", [_p$6]));
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$7) {
            const item_429 = _bind$8[_$2];
            const v_latest = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "evaluations"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
            const _p$7 = (v_item) => {
              const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_429, "id"));
              return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$8, () => {
                const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "benchmark_version"), _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_version"));
                return _p$9;
              });
            };
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "filter", [_p$7]));
            const _bind$10 = _bind$9.len;
            const _bind$11 = _bind$9.buf;
            let _tmp$8 = 0;
            while (true) {
              const _$3 = _tmp$8;
              if (_$3 < _bind$10) {
                const item_589 = _bind$11[_$3];
                const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_latest.val);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
                  const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_589, "evaluated_ms")]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_latest.val, "evaluated_ms")]), ">=");
                  return _p$9;
                }))) {
                  v_latest.val = item_589;
                  v_latest.val;
                }
                _tmp$8 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_latest.val, () => {
              const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_best.val);
              return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
                const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_latest.val, "total"), _M0FP36vectie14moontown_2dweb6bridge3get(v_best.val, "total"), ">");
                return _p$9;
              }), () => {
                const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_latest.val, "total"), _M0FP36vectie14moontown_2dweb6bridge3get(v_best.val, "total"));
                return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$9, () => {
                  const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_latest.val, "evaluated_ms")]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_best.val, "evaluated_ms")]), "<");
                  return _p$10;
                });
              });
            }))) {
              v_best.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "team_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_321, "id") }, { _0: "team_name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_321, "name") }, { _0: "submission_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_429, "id") }, { _0: "total", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_latest.val, "total") }, { _0: "evaluated_ms", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_latest.val, "evaluated_ms") }], 5));
              v_best.val;
            }
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_best.val)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_entries, "push", [v_best.val]);
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$6 = (v_left, v_right) => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_right, "total")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_left, "total"));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_left, "evaluated_ms")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_right, "evaluated_ms"));
        return _p$8;
      }), () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_left, "team_id"), "localeCompare", [_M0FP36vectie14moontown_2dweb6bridge3get(v_right, "team_id")]));
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_entries, "sort", [_p$6]);
    const _p$7 = (v_entry, v_index) => {
      const object_1489 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1489, v_entry]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_1489, "rank", _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1));
      return object_1489;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_entries, "map", [_p$7]);
  };
  v_derive_leaderboard.val = _p$2;
  const _p$3 = (v_text) => {
    const _p$4 = "\n";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "split", [_p$4]);
    const _p$5 = (v_line) => _M0FP36vectie14moontown_2dweb6bridge4call(v_line, "trim", []);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$5]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
    const _p$6 = (v_line) => {
      const _p$7 = "|";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(v_line, "split", [_p$7]);
      const _p$8 = (v_part) => _M0FP36vectie14moontown_2dweb6bridge4call(v_part, "trim", []);
      const group_1668 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$8]);
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(group_1668, "0");
      const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(group_1668, "1");
      const v_points = _M0FP36vectie14moontown_2dweb6bridge3get(group_1668, "2");
      const v_extra = _M0FP36vectie14moontown_2dweb6bridge4call(group_1668, "slice", [3]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_extra, "length"), () => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$9 = "^[a-z0-9-]{1,64}$";
        const _p$10 = "";
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$9, _p$10]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_id, () => {
          const _p$12 = "";
          return _p$12;
        })]));
        return _p$11;
      }), () => {
        const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_label);
        return _p$9;
      }), () => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$9 = "^[1-9]\\d*$";
        const _p$10 = "";
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$9, _p$10]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_points, () => {
          const _p$12 = "";
          return _p$12;
        })]));
        return _p$11;
      }))) {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$9 = "Use “id | Label | Max points” for every rubric line.";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$9]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "label", _1: v_label }, { _0: "max_points", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_points]) }], 3));
    };
    const v_criteria = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$6]);
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_criteria, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _p$8 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id");
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge4call(v_criteria, "map", [_p$8])]), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_criteria, "length"));
      return _p$9;
    }))) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$8 = "Add at least one criterion with a unique ID.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$8]));
    }
    return v_criteria;
  };
  v_parse_rubric.val = _p$3;
  const _p$4 = (v_value) => {
    const _p$5 = "\n";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_value, "split", [_p$5]);
    const _p$6 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_item, "trim", []);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$6]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
  };
  v_lines.val = _p$4;
  const _p$5 = (v_rubric) => {
    const _p$6 = (v_item) => {
      const _p$7 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"))} | ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "label"))} | ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "max_points"))}`;
      return _p$7;
    };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_rubric, "map", [_p$6]);
    const _p$7 = "\n";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "join", [_p$7]);
  };
  v_rubric_text.val = _p$5;
  const _p$6 = (v_tag, v_class_name, v_text) => {
    const v_element = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createElement", [v_tag]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_class_name)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "className", v_class_name);
    }
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_text, _M0FP36vectie14moontown_2dweb6bridge7missing);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "textContent", v_text);
    }
    return v_element;
  };
  v_node.val = _p$6;
  const _p$7 = (all_args) => {
    const v_parent = _M0FP36vectie14moontown_2dweb6bridge3get(all_args, "0");
    const v_children = _M0FP36vectie14moontown_2dweb6bridge4call(all_args, "slice", [1]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_children])]));
    return v_parent;
  };
  v_append.val = _M0FP36vectie14moontown_2dweb6bridge8variadic(_p$7);
  const _p$8 = (v_items) => {
    const _tmp$2 = v_node.val;
    const _p$9 = "ul";
    const _p$10 = "material-list";
    const v_list = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$9, _p$10]);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_items);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_2783 = _bind$5[_];
        const _tmp$4 = v_node.val;
        const _p$11 = "li";
        const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$11]);
        const v_url = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
          v_url.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [item_2783]);
          v_url.val;
          return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
        });
        if (_bind$6.$tag === 1) {
          const _Ok = _bind$6;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return _result;
          }
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_url.val, () => {
          const _p$12 = "http:";
          const _p$13 = "https:";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_url.val, "protocol")]);
        }))) {
          const _tmp$5 = v_node.val;
          const _p$12 = "a";
          const _p$13 = "";
          const v_link = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$12, _p$13, item_2783]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moontown_2dweb6bridge3get(v_url.val, "href"));
          const _p$14 = "_blank";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "target", _p$14);
          const _p$15 = "noopener noreferrer";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "rel", _p$15);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [v_link]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_row, "textContent", item_2783);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [v_row]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_list;
  };
  v_material_list.val = _p$8;
  const _p$9 = (v_label, v_value) => {
    const _tmp$2 = v_append.val;
    const _tmp$3 = v_node.val;
    const _p$10 = "div";
    const _p$11 = "brief-block";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$10, _p$11]);
    const _tmp$5 = v_node.val;
    const _p$12 = "h4";
    const _p$13 = "";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$12, _p$13, v_label]);
    const _tmp$7 = v_node.val;
    const _p$14 = "p";
    const _p$15 = "";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$4, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$14, _p$15, v_value])]);
  };
  v_labeled_block.val = _p$9;
  const _p$10 = (v_milliseconds) => {
    const v_date = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_milliseconds])]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isNaN", [_M0FP36vectie14moontown_2dweb6bridge4call(v_date, "valueOf", [])]))) {
      const _p$11 = "Date unavailable";
      return _p$11;
    } else {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Intl"), "DateTimeFormat");
      const _p$11 = "medium";
      const _tmp$3 = { _0: "dateStyle", _1: _p$11 };
      const _p$12 = "short";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "timeStyle", _1: _p$12 }], 2))]), "format", [v_date]);
    }
  };
  v_pretty_time.val = _p$10;
  const _p$11 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
    const _tmp$3 = v__a_p_i__u_r_l.val;
    const _p$12 = "no-store";
    const _tmp$4 = { _0: "cache", _1: _p$12 };
    const _p$13 = "same-origin";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "credentials", _1: _p$13 }], 2))]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3678State__1(_cont_param, _cont, _err_cont));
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
      return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3678State__1(_payload, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_api_get.val = _p$11;
  const _p$12 = (v_action, v_payload) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
    const _tmp$3 = v__a_p_i__u_r_l.val;
    const _p$13 = "POST";
    const _tmp$4 = { _0: "method", _1: _p$13 };
    const _p$14 = "same-origin";
    const _tmp$5 = { _0: "credentials", _1: _p$14 };
    const _p$15 = "application/json";
    const _tmp$6 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$15 }], 1)) };
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: v_action }, { _0: "payload", _1: v_payload }], 2))]);
    let _tmp$7;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$7 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "body", _1: _tmp$7 }], 4))]);
    let _tmp$8;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$8 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3938State__1(_cont_param, _cont, _err_cont));
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$9 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$10 = _tmp$9;
    if (_tmp$10.$tag === 1) {
      const _Some = _tmp$10;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS3938State__1(_payload, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_api_post.val = _p$12;
  const _p$13 = () => {
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_challenge_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_rendered_rubric_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_benchmark_form_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_loading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_mutation_busy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_by_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_competition_u_i = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_selected_challenge = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_feedback = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_set_options = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_challenge = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_leaderboard = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_teams = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_reviews = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_benchmark_form = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_submit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$14 = () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "challenges");
      const _p$15 = (v_item) => {
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_challenge_id.val);
        return _p$16;
      };
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "find", [_p$15]);
    };
    v_selected_challenge.val = _p$14;
    const _p$15 = (v_id, v_message, arg_2) => {
      const v_error = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => false);
      const _tmp$2 = v_by_id.val;
      const _p$16 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}-feedback`;
      const v_element = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$16]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "textContent", v_message);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_element, "classList");
      const _p$17 = "is-error";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "toggle", [_p$17, v_error]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show_feedback.val = _p$15;
    const _p$16 = (v_select, v_options, v_placeholder) => {
      const v_previous = _M0FP36vectie14moontown_2dweb6bridge3get(v_select, "value");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
      const _p$17 = "";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [v_placeholder, _p$17])]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_options);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$4) {
          const item_5259 = _bind$5[_];
          const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(item_5259, "0");
          const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_5259, "1");
          _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [v_label, v_value])]);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$18 = (arg_0) => {
        const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_value, v_previous);
        return _p$19;
      };
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_options, "some", [_p$18]))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_select, "value", v_previous);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_set_options.val = _p$16;
    const _p$17 = (v_challenge) => {
      const _tmp$2 = v_by_id.val;
      const _p$18 = "challenge-detail";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$18]);
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
        const _p$20 = "card empty-state";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "className", _p$20);
        const _p$21 = "The Mayor has not published a challenge yet. Visit the Mayor desk to open one.";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "textContent", _p$21);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$20 = "card brief-card";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "className", _p$20);
      const _tmp$3 = v_append.val;
      const _tmp$4 = v_node.val;
      const _p$21 = "div";
      const _p$22 = "brief-header";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$21, _p$22]);
      const _tmp$6 = v_append.val;
      const _tmp$7 = v_node.val;
      const _p$23 = "div";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$23]);
      const _tmp$9 = v_node.val;
      const _p$24 = "p";
      const _p$25 = "eyebrow";
      let _tmp$10;
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "published"), false);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        const _p$27 = "Draft";
        _tmp$10 = _p$27;
      } else {
        const _p$27 = "Published";
        _tmp$10 = _p$27;
      }
      const _p$27 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$10)} · Benchmark v${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_version"))}`;
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$24, _p$25, _p$27]);
      const _tmp$12 = v_node.val;
      const _p$28 = "h3";
      const _p$29 = "";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$8, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$28, _p$29, _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "name")])]);
      const _tmp$14 = v_node.val;
      const _p$30 = "span";
      const _p$31 = "deadline";
      const _p$32 = `Deadline · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "deadline_ms")]))}`;
      const v_header = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$5, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$30, _p$31, _p$32])]);
      const _tmp$15 = v_append.val;
      const _tmp$16 = v_node.val;
      const _p$33 = "div";
      const _p$34 = "brief-grid";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$33, _p$34]);
      const _tmp$18 = v_labeled_block.val;
      const _p$35 = "Mayor’s topic";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$35, _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "topic")]);
      const _tmp$20 = v_labeled_block.val;
      const _p$36 = "Scope";
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$36, _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "scope")]);
      const _tmp$22 = v_labeled_block.val;
      const _p$37 = "Possibility wiki";
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$37, _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "possibility_wiki")]);
      const _tmp$24 = v_labeled_block.val;
      const _p$38 = "First person solution";
      const v_grid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_tmp$17, _tmp$19, _tmp$21, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$38, _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "first_person_solution")])]);
      const _tmp$25 = v_append.val;
      const _tmp$26 = v_node.val;
      const _p$39 = "div";
      const _p$40 = "brief-materials";
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$39, _p$40]);
      const _tmp$28 = v_append.val;
      const _tmp$29 = v_node.val;
      const _p$41 = "div";
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$41]);
      const _tmp$31 = v_node.val;
      const _p$42 = "h4";
      const _p$43 = "";
      const _p$44 = "Benchmark materials";
      const v_materials = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_tmp$27, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_tmp$30, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$42, _p$43, _p$44]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_material_list.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_materials"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]))])])]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "evaluation_materials"))) {
        const _tmp$32 = v_append.val;
        const _tmp$33 = v_node.val;
        const _p$45 = "div";
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$45]);
        const _tmp$35 = v_node.val;
        const _p$46 = "h4";
        const _p$47 = "";
        const _p$48 = "Evaluation materials";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_materials, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_tmp$34, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$46, _p$47, _p$48]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_material_list.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "evaluation_materials")])])]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", [v_header, v_grid, v_materials]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_challenge.val = _p$17;
    const _p$18 = (v_challenge) => {
      const _tmp$2 = v_by_id.val;
      const _p$19 = "leaderboard-content";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$19]);
      const _tmp$3 = v_by_id.val;
      const _p$20 = "leaderboard-version";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$20]);
      let _tmp$5;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge)) {
        const _p$21 = `Benchmark v${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_version"))} · revision ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "revision"))}`;
        _tmp$5 = _p$21;
      } else {
        const _p$21 = "";
        _tmp$5 = _p$21;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _tmp$5);
      const v_entries = _M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge) ? _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "leaderboards"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "id"))), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_derive_leaderboard.val, [v_state.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "id")])) : _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entries, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        const _p$22 = "card empty-state";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "className", _p$22);
        let _tmp$6;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge)) {
          const _p$23 = "No current benchmark scores yet. Reviews will appear here as soon as they are recorded.";
          _tmp$6 = _p$23;
        } else {
          const _p$23 = "The Champion Wall opens with the first published challenge.";
          _tmp$6 = _p$23;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "textContent", _tmp$6);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$22 = "card leaderboard-card";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "className", _p$22);
      const _tmp$6 = v_node.val;
      const _p$23 = "table";
      const v_table = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$23]);
      const _tmp$7 = v_node.val;
      const _p$24 = "caption";
      const _p$25 = "visually-hidden";
      const _p$26 = `Leaderboard for ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "name"))}`;
      const v_caption = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$24, _p$25, _p$26]);
      const _tmp$8 = v_node.val;
      const _p$27 = "thead";
      const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$27]);
      const _tmp$9 = v_node.val;
      const _p$28 = "tr";
      const v_head_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$28]);
      const _p$29 = "Rank";
      const _p$30 = "Team";
      const _p$31 = "Score";
      const _p$32 = "Reviewed";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _p$30, _p$31, _p$32]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$10 = 0;
      while (true) {
        const _ = _tmp$10;
        if (_ < _bind$4) {
          const item_7674 = _bind$5[_];
          const _tmp$11 = v_node.val;
          const _p$33 = "th";
          const _p$34 = "";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_head_row, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$33, _p$34, item_7674])]);
          _tmp$10 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_head, "append", [v_head_row]);
      const _tmp$11 = v_node.val;
      const _p$33 = "tbody";
      const v_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$33]);
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_entries);
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$7) {
          const item_7831 = _bind$8[_];
          const _tmp$13 = v_node.val;
          const _p$34 = "tr";
          const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$34]);
          const _tmp$14 = v_append.val;
          const _tmp$15 = v_node.val;
          const _p$35 = "td";
          const _p$36 = "rank-cell";
          const _p$37 = `#${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_7831, "rank"))}`;
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$35, _p$36, _p$37]);
          const _tmp$17 = v_node.val;
          const _p$38 = "td";
          const _p$39 = "team-cell";
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$38, _p$39, _M0FP36vectie14moontown_2dweb6bridge3get(item_7831, "team_name")]);
          const _tmp$19 = v_node.val;
          const _p$40 = "td";
          const _p$41 = "score-cell";
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$40, _p$41, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_7831, "total")])]);
          const _tmp$21 = v_node.val;
          const _p$42 = "td";
          const _p$43 = "";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_row, _tmp$16, _tmp$18, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$42, _p$43, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_7831, "evaluated_ms")])])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_body, "append", [v_row]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_table, "append", [v_caption, v_head, v_body]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", [v_table]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_leaderboard.val = _p$18;
    const _p$19 = (v_challenge) => {
      const v_teams = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      let _tmp$2;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "teams");
        const _p$20 = (v_item) => {
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "id"));
          return _p$21;
        };
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$20]);
      } else {
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      }
      v_teams.val = _tmp$2;
      const _tmp$3 = v_by_id.val;
      const _p$20 = "submission-team";
      const v_team_select = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$20]);
      const _tmp$4 = v_set_options.val;
      const _tmp$5 = v_teams.val;
      const _p$21 = (v_team) => {
        const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "is_member"), false);
        return _p$22;
      };
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "filter", [_p$21]);
      const _p$22 = (v_team) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_team, "name")]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$22]);
      const _p$23 = "Choose one of your registered teams";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_team_select, _tmp$7, _p$23]);
      const _tmp$8 = v_set_options.val;
      const _tmp$9 = v_by_id.val;
      const _p$24 = "join-team";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$24]);
      const _tmp$11 = v_teams.val;
      const _p$25 = (v_team) => {
        const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "is_member"), true);
        return _p$26;
      };
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "filter", [_p$25]);
      const _p$26 = (v_team) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_team, "name")]);
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "map", [_p$26]);
      const _p$27 = "Choose a team to join";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$10, _tmp$13, _p$27]);
      const _tmp$14 = v_by_id.val;
      const _p$28 = "team-list";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$28]);
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_teams.val, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
        const _tmp$15 = v_node.val;
        const _p$30 = "p";
        const _p$31 = "muted-note";
        const _p$32 = "No teams have gathered for this challenge yet.";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$30, _p$31, _p$32])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$16 = v_teams.val;
      const _p$30 = (v_team) => {
        const v_submissions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "submissions");
        const _p$31 = (v_item) => {
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "team_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_team, "id"));
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$32, () => {
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "id"));
            return _p$33;
          });
        };
        v_submissions.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "filter", [_p$31]);
        const _tmp$18 = v_append.val;
        const _tmp$19 = v_node.val;
        const _p$32 = "article";
        const _p$33 = "team-chip";
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$32, _p$33]);
        const _tmp$21 = v_node.val;
        const _p$34 = "strong";
        const _p$35 = "";
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$34, _p$35, _M0FP36vectie14moontown_2dweb6bridge3get(v_team, "name")]);
        const _tmp$23 = v_node.val;
        const _p$36 = "span";
        const _p$37 = "";
        let _tmp$24;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "members"))) {
          const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_team, "members");
          const _p$38 = " · ";
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "join", [_p$38]));
          const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_submissions.val, "length"));
          let _tmp$28;
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_submissions.val, "length"), 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
            const _p$40 = "";
            _tmp$28 = _p$40;
          } else {
            const _p$40 = "s";
            _tmp$28 = _p$40;
          }
          const _p$40 = `${_tmp$26} · ${_tmp$27} submission${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$28)}`;
          _tmp$24 = _p$40;
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "is_member"))) {
            const _p$38 = "Your team";
            _tmp$24 = _p$38;
          } else {
            const _p$38 = "Competing team";
            _tmp$24 = _p$38;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$20, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$36, _p$37, _tmp$24])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "map", [_p$30])])]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_teams.val = _p$19;
    const _p$20 = (v_challenge) => {
      const v_submissions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "programs");
      const _p$21 = (v_item) => {
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "id"));
        return _p$22;
      };
      const v_program = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "find", [_p$21]);
      let _tmp$3;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge)) {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "submissions");
        const _p$22 = (v_item) => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "id"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
            return false;
          }
          const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_program);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
            return true;
          }
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "submission_packages");
          const _p$25 = (v_record) => {
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"));
            return _p$26;
          };
          const v_package_record = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$5, "find", [_p$25]);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_program, "tracks");
          const _p$26 = (v_track) => {
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_track, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_package_record, "track_id"));
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$27, () => {
              const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "scoring_mode");
              const _p$28 = "rubric";
              const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$28);
              return _p$29;
            });
          };
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "some", [_p$26]);
        };
        _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "filter", [_p$22]);
      } else {
        _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      }
      v_submissions.val = _tmp$3;
      const _tmp$4 = v_set_options.val;
      const _tmp$5 = v_by_id.val;
      const _p$22 = "evaluation-submission";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$22]);
      const _tmp$7 = v_submissions.val;
      const _p$23 = (v_submission) => {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "teams");
        const _p$24 = (v_item) => {
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_submission, "team_id"));
          return _p$25;
        };
        const v_team = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "find", [_p$24]);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_submission, "id");
        const _p$25 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "name"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_submission, "team_id")))} · version ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_submission, "version"))}`;
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _p$25]);
      };
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$23]);
      const _p$24 = "Choose a submission";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_tmp$6, _tmp$8, _p$24]);
      const _tmp$9 = v_by_id.val;
      const _p$25 = "review-materials";
      const v_materials = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$25]);
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        const _p$27 = "empty-state";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_materials, "className", _p$27);
        const _p$28 = "Select a challenge to see its materials and scoring guide.";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_materials, "textContent", _p$28);
      } else {
        const _p$27 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_materials, "className", _p$27);
        const _tmp$10 = v_node.val;
        const _p$28 = "dl";
        const _p$29 = "rubric-guide";
        const v_guide = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$28, _p$29]);
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "rubric"));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$11 = 0;
        while (true) {
          const _ = _tmp$11;
          if (_ < _bind$4) {
            const item_10488 = _bind$5[_];
            const _tmp$12 = v_node.val;
            const _p$30 = "dt";
            const _p$31 = "";
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$30, _p$31, _M0FP36vectie14moontown_2dweb6bridge3get(item_10488, "label")]);
            const _tmp$14 = v_node.val;
            const _p$32 = "dd";
            const _p$33 = "";
            const _p$34 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_10488, "max_points"))} points`;
            _M0FP36vectie14moontown_2dweb6bridge4call(v_guide, "append", [_tmp$13, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$32, _p$33, _p$34])]);
            _tmp$11 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$12 = v_node.val;
        const _p$30 = "p";
        const _p$31 = "eyebrow";
        const _p$32 = `Benchmark v${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_version"))}`;
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$30, _p$31, _p$32]);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_material_list.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "evaluation_materials"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]))]);
        const _tmp$15 = v_node.val;
        const _p$33 = "h4";
        const _p$34 = "";
        const _p$35 = "Scoring guide";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_materials, "replaceChildren", [_tmp$13, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$33, _p$34, _p$35]), v_guide]);
      }
      let v_rubric_key;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge)) {
        const _p$27 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "id"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_version"))}`;
        v_rubric_key = _p$27;
      } else {
        const _p$27 = "";
        v_rubric_key = _p$27;
      }
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_rubric_key, v_rendered_rubric_key.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_rendered_rubric_key.val = v_rubric_key;
      v_rendered_rubric_key.val;
      const _tmp$10 = v_by_id.val;
      const _p$28 = "score-fields";
      const v_fields = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$28]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_fields, "replaceChildren", []);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "rubric"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$4) {
          const item_11092 = _bind$5[_];
          const _tmp$12 = v_node.val;
          const _p$29 = "fieldset";
          const _p$30 = "score-group";
          const v_group = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$29, _p$30]);
          const _tmp$13 = v_node.val;
          const _p$31 = "legend";
          const _p$32 = "";
          const _p$33 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_11092, "label"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_11092, "max_points"))} points`;
          const v_legend = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$31, _p$32, _p$33]);
          const _tmp$14 = v_node.val;
          const _p$34 = "label";
          const _p$35 = "";
          const _p$36 = "Points";
          const v_points_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$34, _p$35, _p$36]);
          const _tmp$15 = v_node.val;
          const _p$37 = "input";
          const v_points = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$37]);
          const _p$38 = "number";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_points, "type", _p$38);
          const _p$39 = "0";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_points, "min", _p$39);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_points, "max", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_11092, "max_points")]));
          const _p$40 = "1";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_points, "step", _p$40);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_points, "required", true);
          const _p$41 = `points-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_11092, "id"))}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_points, "name", _p$41);
          const _tmp$16 = v_node.val;
          const _p$42 = "label";
          const _p$43 = "";
          const _p$44 = "Evidence";
          const v_evidence_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$42, _p$43, _p$44]);
          const _tmp$17 = v_node.val;
          const _p$45 = "textarea";
          const v_evidence = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$45]);
          const _p$46 = `evidence-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_11092, "id"))}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_evidence, "name", _p$46);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_evidence, "rows", 2);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_evidence, "required", true);
          const _p$47 = "What in the artifact supports this score?";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_evidence, "placeholder", _p$47);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_append.val, [v_group, v_legend, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_append.val, [v_points_label, v_points]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_append.val, [v_evidence_label, v_evidence])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_fields, "append", [v_group]);
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_reviews.val = _p$20;
    const _p$21 = (v_challenge) => {
      let v_key;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge)) {
        const _p$22 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "id"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_version"))}`;
        v_key = _p$22;
      } else {
        const _p$22 = "";
        v_key = _p$22;
      }
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_benchmark_form_key.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_benchmark_form_key.val = v_key;
      v_benchmark_form_key.val;
      const _tmp$2 = v_by_id.val;
      const _p$23 = "benchmark-form";
      const v_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$23]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "benchmark_materials");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_materials");
      const _p$24 = "\n";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$4, "join", [_p$24]), () => {
        const _p$25 = "";
        return _p$25;
      }));
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "evaluation_materials");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "evaluation_materials");
      const _p$25 = "\n";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$6, "join", [_p$25]), () => {
        const _p$26 = "";
        return _p$26;
      }));
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "rubric");
      let _tmp$8;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge)) {
        _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rubric_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "rubric")]);
      } else {
        const _p$26 = "";
        _tmp$8 = _p$26;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "value", _tmp$8);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_benchmark_form.val = _p$21;
    const _p$22 = () => {
      const v_viewer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_challenges = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_viewer.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "can_publish", _1: true }, { _0: "can_register_team", _1: true }, { _0: "can_join_team", _1: true }, { _0: "can_submit", _1: true }, { _0: "can_evaluate", _1: true }], 5)));
      const _tmp$2 = v_by_id.val;
      const _p$23 = "team-form";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$23]), "parentElement");
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewer.val, "can_register_team"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$24);
      const _tmp$4 = v_by_id.val;
      const _p$25 = "join-form";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$25]), "parentElement");
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewer.val, "can_join_team"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "hidden", _p$26);
      const _tmp$6 = v_by_id.val;
      const _p$27 = "submission-form";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$27]), "parentElement");
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewer.val, "can_submit"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", _p$28);
      const _tmp$8 = v_by_id.val;
      const _p$29 = "team-form";
      const v_member_field = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$29]), "elements"), "members");
      const _p$30 = "label";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(v_member_field, "closest", [_p$30]), "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id")]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_member_field, "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"));
      }
      const _tmp$9 = v_by_id.val;
      const _p$31 = "join-form";
      const v_join_member_field = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$31]), "elements"), "member_id");
      const _p$32 = "label";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(v_join_member_field, "closest", [_p$32]), "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id")]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_join_member_field, "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"));
      }
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "challenges");
      const _p$33 = (v_item) => {
        const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "published"), false);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$34, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_viewer.val, "can_publish"));
      };
      v_challenges.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "filter", [_p$33]);
      const _tmp$11 = v_challenges.val;
      const _p$34 = (v_item) => {
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_challenge_id.val);
        return _p$35;
      };
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "some", [_p$34]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        v_challenge_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenges.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "id"), () => {
          const _p$36 = "";
          return _p$36;
        });
        v_challenge_id.val;
      }
      const _tmp$12 = v_by_id.val;
      const _p$36 = "challenge-select";
      const v_picker = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$36]);
      const _tmp$13 = v_set_options.val;
      const _tmp$14 = v_challenges.val;
      const _p$37 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "name")]);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "map", [_p$37]);
      const _p$38 = "No published challenges";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_picker, _tmp$15, _p$38]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_picker, "value", v_challenge_id.val);
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenges.val, "length"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_picker, "disabled", _p$39);
      const v_challenge = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_selected_challenge.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_challenge.val, [v_challenge]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_leaderboard.val, [v_challenge]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_teams.val, [v_challenge]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_reviews.val, [v_challenge]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_benchmark_form.val, [v_challenge]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_competition_u_i.val, "render", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render.val = _p$22;
    const _p$23 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_loading.val, () => v_mutation_busy.val))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      v_loading.val = true;
      v_loading.val;
      const _defer = () => {
        v_loading.val = false;
        v_loading.val;
      };
      let _err;
      _L: {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_api_get.val, []);
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$6 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4248State__0(_cont_param, v_state, v_status, v_render));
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
            return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4248State__0(_payload, v_state, v_status, v_render));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4198State__2(_cont_param, v_status, _defer));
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
            const _bind$4 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS41919_2adefer__try_2f307(_cont_param, _defer));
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
          return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4198State__2(_payload, v_status, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS41919_2adefer__try_2f307(_err, _defer));
    });
    v_refresh.val = _p$23;
    const _p$24 = (v_action, v_payload, v_feedback_id, v_success) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_mutation_busy.val)) {
        const _tmp$2 = v_show_feedback.val;
        const _p$25 = "A request is still running. Wait for its receipt before continuing.";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [v_feedback_id, _p$25, true]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      v_mutation_busy.val = true;
      v_mutation_busy.val;
      const v_succeeded = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$25 = ".workspace-section button";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "querySelectorAll", [_p$25]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_tmp$4])]));
      const _p$26 = (v_button) => _M0FP36vectie14moontown_2dweb6bridge4list([v_button, _M0FP36vectie14moontown_2dweb6bridge3get(v_button, "disabled")]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "map", [_p$26]);
      let v_buttons;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_buttons = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_buttons);
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$6) {
          const item_14964 = _bind$7[_];
          const v_button = _M0FP36vectie14moontown_2dweb6bridge3get(item_14964, "0");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", true);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let v_wait_message;
      const _p$27 = "execute-benchmark";
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_action, _p$27);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        const _p$29 = "Scheduling the registered benchmark worker…";
        v_wait_message = _p$29;
      } else {
        const _p$29 = "Saving to Contest Express…";
        v_wait_message = _p$29;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_show_feedback.val, [v_feedback_id, v_wait_message]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "textContent", v_wait_message);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$29 = "main";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "querySelector", [_p$29]);
      let _tmp$8;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$8 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$9 = _tmp$8;
      const _p$30 = "aria-busy";
      const _p$31 = "true";
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "setAttribute", [_p$30, _p$31]);
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _ok._0;
      } else {
        return _bind$10;
      }
      const _defer = () => {
        v_mutation_busy.val = false;
        v_mutation_busy.val;
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_buttons);
        const _bind$12 = _bind$11.len;
        const _bind$13 = _bind$11.buf;
        let _tmp$10 = 0;
        while (true) {
          const _ = _tmp$10;
          if (_ < _bind$12) {
            const item_15792 = _bind$13[_];
            const v_button = _M0FP36vectie14moontown_2dweb6bridge3get(item_15792, "0");
            const v_disabled = _M0FP36vectie14moontown_2dweb6bridge3get(item_15792, "1");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "disabled", v_disabled);
            _tmp$10 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$32 = "main";
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "querySelector", [_p$32]);
        let _tmp$12;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$12 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$13 = _tmp$12;
        const _p$33 = "aria-busy";
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "removeAttribute", [_p$33]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_state.val, () => v_succeeded.val))) {
          const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_competition_u_i.val, "render", []);
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_api_post.val, [v_action, v_payload]);
          let _tmp$10;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$10 = _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$14 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4708State__0(_cont_param, v_state, v_status, v_show_feedback, v_render, v_feedback_id, v_success, v_succeeded));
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
            return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4708State__0(_payload, v_state, v_status, v_show_feedback, v_render, v_feedback_id, v_success, v_succeeded));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4658State__2(_cont_param, v_status, v_show_feedback, v_feedback_id, _defer));
            let _tmp$10;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$10 = _ok._0;
            } else {
              const _err$3 = _bind$12;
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
            const _bind$12 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS46519_2adefer__try_2f333(_cont_param, _defer));
            let _tmp$10;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$10 = _ok._0;
            } else {
              const _err$3 = _bind$12;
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
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$12;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS4658State__2(_payload, v_status, v_show_feedback, v_feedback_id, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS46519_2adefer__try_2f333(_err, _defer));
    });
    v_submit.val = _p$24;
    v_state.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
    const _p$25 = "event";
    v_challenge_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "get", [_p$25]), () => {
      const _p$26 = "";
      return _p$26;
    });
    const _p$26 = "";
    v_rendered_rubric_key.val = _p$26;
    const _p$27 = "";
    v_benchmark_form_key.val = _p$27;
    v_loading.val = false;
    v_mutation_busy.val = false;
    const _p$28 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
    v_by_id.val = _p$28;
    const _tmp$3 = v_by_id.val;
    const _p$29 = "sync-status";
    v_status.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$29]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createCompetitionUI");
    const _p$30 = () => v_state.val;
    const _tmp$5 = { _0: "getState", _1: _p$30 };
    const _tmp$6 = { _0: "getChallenge", _1: v_selected_challenge.val };
    const _p$31 = () => v_challenge_id.val;
    const _tmp$7 = { _0: "getChallengeId", _1: _p$31 };
    const _tmp$8 = { _0: "submit", _1: v_submit.val };
    const _tmp$9 = { _0: "showFeedback", _1: v_show_feedback.val };
    const _tmp$10 = { _0: "setOptions", _1: v_set_options.val };
    const _tmp$11 = { _0: "materialList", _1: v_material_list.val };
    const _tmp$12 = { _0: "prettyTime", _1: v_pretty_time.val };
    const _tmp$13 = { _0: "node", _1: v_node.val };
    const _tmp$14 = { _0: "append", _1: v_append.val };
    const _p$32 = (v_id) => {
      v_challenge_id.val = v_id;
      v_challenge_id.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_competition_u_i.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, { _0: "selectChallenge", _1: _p$32 }], 11))]);
    const _tmp$15 = v_by_id.val;
    const _p$33 = "challenge-select";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$33]);
    const _p$34 = "change";
    const _p$35 = (v_event) => {
      v_challenge_id.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target"), "value");
      v_challenge_id.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "addEventListener", [_p$34, _p$35]);
    const _tmp$17 = v_by_id.val;
    const _p$36 = "refresh-button";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$36]);
    const _p$37 = "click";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "addEventListener", [_p$37, v_refresh.val]);
    const _tmp$19 = v_by_id.val;
    const _p$38 = "publish-form";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$38]);
    const _p$39 = "submit";
    const _p$40 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const v_form = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const v_deadline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "deadline"), "value")]);
        let _tmp$21;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$21 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "getTime", []);
        let _tmp$22;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$22 = _ok._0;
        } else {
          return _bind$6;
        }
        v_deadline.val = _tmp$22;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_deadline.val]);
        let _tmp$23;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$23 = _ok._0;
        } else {
          return _bind$7;
        }
        const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$23);
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_p$41, () => {
          const _tmp$24 = v_deadline.val;
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []);
          let _tmp$25;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$25 = _ok._0;
          } else {
            return _bind$9;
          }
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$24, _tmp$25, "<=");
          return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$42);
        });
        let _tmp$24;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$24 = _ok._0;
        } else {
          return _bind$8;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$24)) {
          const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$42 = "Choose a future submission deadline.";
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$25, [_p$42]);
          let _tmp$26;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$26 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$26);
          let _tmp$27;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$27 = _ok._0;
          } else {
            return _bind$10;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$27));
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "id"), "value"), "trim", []);
        let _tmp$25;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$25 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$26 = { _0: "id", _1: _tmp$25 };
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "name"), "value"), "trim", []);
        let _tmp$27;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$27 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$28 = { _0: "name", _1: _tmp$27 };
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "topic"), "value"), "trim", []);
        let _tmp$29;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$29 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$30 = { _0: "topic", _1: _tmp$29 };
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "scope"), "value"), "trim", []);
        let _tmp$31;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$31 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$32 = { _0: "scope", _1: _tmp$31 };
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "possibility_wiki"), "value"), "trim", []);
        let _tmp$33;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$33 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$34 = { _0: "possibility_wiki", _1: _tmp$33 };
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "first_person_solution"), "value"), "trim", []);
        let _tmp$35;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$35 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$36 = { _0: "first_person_solution", _1: _tmp$35 };
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_deadline.val]);
        let _tmp$37;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$37 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$38 = { _0: "deadline_ms", _1: _tmp$37 };
        const _tmp$39 = { _0: "benchmark_version", _1: 1 };
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_lines.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "benchmark_materials"), "value")]);
        let _tmp$40;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$40 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$41 = { _0: "benchmark_materials", _1: _tmp$40 };
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_lines.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "evaluation_materials"), "value")]);
        let _tmp$42;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$42 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$43 = { _0: "evaluation_materials", _1: _tmp$42 };
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_parse_rubric.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "rubric"), "value")]);
        let _tmp$44;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$44 = _ok._0;
        } else {
          return _bind$18;
        }
        const v_payload = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$28, _tmp$30, _tmp$32, _tmp$34, _tmp$36, _tmp$38, _tmp$39, _tmp$41, _tmp$43, { _0: "rubric", _1: _tmp$44 }, { _0: "published", _1: true }], 12));
        const _tmp$45 = v_submit.val;
        const _p$42 = "publish";
        const _p$43 = "publish";
        const _p$44 = "Challenge published. Teams can now join.";
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$45, [_p$42, v_payload, _p$43, _p$44]);
        let _tmp$46;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$46 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$46, (_cont_param) => {
          let _err;
          _L: {
            const _bind$21 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5218State__0(_cont_param, v_challenge_id, v_render, v_form, v_payload));
            let _bind$22;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _bind$22 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$22 === undefined) {
              return;
            } else {
              const _Some = _bind$22;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$47;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$47 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5218State__0(_payload, v_challenge_id, v_render, v_form, v_payload));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5178State__0(_cont_param, v_show_feedback));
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
        return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5178State__0(_payload, v_show_feedback));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "addEventListener", [_p$39, _p$40]);
    const _tmp$21 = v_by_id.val;
    const _p$41 = "team-form";
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$41]);
    const _p$42 = "submit";
    const _p$43 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_members = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const v_form = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_selected_challenge.val, []);
      let _tmp$23;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$23 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$23);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
        const _tmp$24 = v_show_feedback.val;
        const _p$45 = "team";
        const _p$46 = "Choose a published challenge first.";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$24, [_p$45, _p$46, true]);
        let _tmp$25;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$25 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$25));
      }
      let _tmp$24;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"))) {
        _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id")]);
      } else {
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_lines.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "members"), "value")]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$24 = _ok._0;
        } else {
          return _bind$5;
        }
      }
      v_members.val = _tmp$24;
      const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_members.val, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
        const _tmp$25 = v_show_feedback.val;
        const _p$46 = "team";
        const _p$47 = "List at least one team member.";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$25, [_p$46, _p$47, true]);
        let _tmp$26;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$26 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$26));
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "id"), "value"), "trim", []);
      let _tmp$25;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$25 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$26 = { _0: "id", _1: _tmp$25 };
      const _tmp$27 = { _0: "challenge_id", _1: v_challenge_id.val };
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "name"), "value"), "trim", []);
      let _tmp$28;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$28 = _ok._0;
      } else {
        return _bind$6;
      }
      const v_payload = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, { _0: "name", _1: _tmp$28 }, { _0: "members", _1: v_members.val }], 4));
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "programs");
      const _p$46 = (v_item) => {
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), v_challenge_id.val);
        return _p$47;
      };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$29, "find", [_p$46]);
      let v_program;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        v_program = _ok._0;
      } else {
        return _bind$7;
      }
      let v_action;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_program)) {
        const _p$47 = "register-competition-team";
        v_action = _p$47;
      } else {
        const _p$47 = "register-team";
        v_action = _p$47;
      }
      let v_request;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_program)) {
        const _tmp$30 = { _0: "team", _1: v_payload };
        const _tmp$31 = { _0: "team_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "id") };
        const _tmp$32 = { _0: "captain_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_members.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)) };
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "affiliation"), "value"), "trim", []);
        let _tmp$33;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$33 = _ok._0;
        } else {
          return _bind$8;
        }
        v_request = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, { _0: "profile", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$31, _tmp$32, { _0: "affiliation", _1: _tmp$33 }, { _0: "track_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "track_id"), "value") }], 4)) }], 2));
      } else {
        v_request = v_payload;
      }
      const _tmp$30 = v_submit.val;
      const _p$47 = "team";
      let _tmp$31;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_program)) {
        const _p$48 = "Team registered. Invite your crew and prepare your materials.";
        _tmp$31 = _p$48;
      } else {
        const _p$48 = "Team registered. You can submit a solution now.";
        _tmp$31 = _p$48;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$30, [v_action, v_request, _p$47, _tmp$31]);
      let _tmp$32;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$32 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$32, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5508State__0(_cont_param, v_state, v_by_id, v_form, v_payload));
          let _tmp$33;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$33 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$34 = _tmp$33;
          if (_tmp$34.$tag === 1) {
            const _Some = _tmp$34;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$33;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$33 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$34 = _tmp$33;
      if (_tmp$34.$tag === 1) {
        const _Some = _tmp$34;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5508State__0(_payload, v_state, v_by_id, v_form, v_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "addEventListener", [_p$42, _p$43]);
    const _tmp$23 = v_by_id.val;
    const _p$44 = "join-form";
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$44]);
    const _p$45 = "submit";
    const _p$46 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const v_form = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_selected_challenge.val, []);
      let _tmp$25;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$25 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$25);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
        const _tmp$26 = v_show_feedback.val;
        const _p$48 = "join";
        const _p$49 = "Choose a published challenge first.";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$26, [_p$48, _p$49, true]);
        let _tmp$27;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$27 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$27));
      }
      const _tmp$26 = { _0: "team_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "team_id"), "value") };
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "viewer"), "account_id"), () => _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "member_id"), "value"), "trim", []));
      let _tmp$27;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$27 = _ok._0;
      } else {
        return _bind$5;
      }
      const v_payload = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, { _0: "member_id", _1: _tmp$27 }], 2));
      const _tmp$28 = v_submit.val;
      const _p$48 = "join-team";
      const _p$49 = "join";
      const _p$50 = "You joined the team. You can now submit with them.";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$28, [_p$48, v_payload, _p$49, _p$50]);
      let _tmp$29;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$29 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$29, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5688State__0(_cont_param, v_state, v_by_id, v_form, v_payload));
          let _tmp$30;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$30 = _ok._0;
          } else {
            const _err$2 = _bind$8;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$31 = _tmp$30;
          if (_tmp$31.$tag === 1) {
            const _Some = _tmp$31;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$30;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$30 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$31 = _tmp$30;
      if (_tmp$31.$tag === 1) {
        const _Some = _tmp$31;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5688State__0(_payload, v_state, v_by_id, v_form, v_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "addEventListener", [_p$45, _p$46]);
    const _tmp$25 = v_by_id.val;
    const _p$47 = "submission-form";
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$47]);
    const _p$48 = "submit";
    const _p$49 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const v_form = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_selected_challenge.val, []);
      let _tmp$27;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$27 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$27);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
        const _tmp$28 = v_show_feedback.val;
        const _p$51 = "submission";
        const _p$52 = "Choose a published challenge first.";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$28, [_p$51, _p$52, true]);
        let _tmp$29;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$29 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$29));
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []);
      let _tmp$28;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$28 = _ok._0;
      } else {
        return _bind$5;
      }
      const _p$51 = `submission-${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$28)}`;
      const _tmp$29 = { _0: "id", _1: _p$51 };
      const _tmp$30 = { _0: "challenge_id", _1: v_challenge_id.val };
      const _tmp$31 = { _0: "team_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "team_id"), "value") };
      const _tmp$32 = { _0: "version", _1: 0 };
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "artifact_url"), "value"), "trim", []);
      let _tmp$33;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$33 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$34 = { _0: "artifact_url", _1: _tmp$33 };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "first_person_solution"), "value"), "trim", []);
      let _tmp$35;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$35 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$36 = { _0: "first_person_solution", _1: _tmp$35 };
      const _p$52 = "0";
      const v_payload = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$34, _tmp$36, { _0: "submitted_ms", _1: _p$52 }], 7));
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "programs");
      const _p$53 = (v_item) => {
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), v_challenge_id.val);
        return _p$54;
      };
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$37, "find", [_p$53]);
      let v_program;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        v_program = _ok._0;
      } else {
        return _bind$8;
      }
      let v_request;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_program)) {
        const _tmp$38 = { _0: "submission", _1: v_payload };
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_competition_u_i.val, "submissionPackage", [v_payload]);
        let _tmp$39;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$39 = _ok._0;
        } else {
          return _bind$9;
        }
        v_request = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$38, { _0: "package", _1: _tmp$39 }], 2));
      } else {
        v_request = v_payload;
      }
      const _tmp$38 = v_submit.val;
      let _tmp$39;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_program)) {
        const _p$54 = "submit-package";
        _tmp$39 = _p$54;
      } else {
        const _p$54 = "submit";
        _tmp$39 = _p$54;
      }
      const _tmp$40 = _tmp$39;
      const _p$54 = "submission";
      const _p$55 = "Solution submitted. Your version receipt appears below.";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$38, [_tmp$40, v_request, _p$54, _p$55]);
      let _tmp$41;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$41 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$41, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5868State__0(_cont_param, v_competition_u_i, v_form));
          let _tmp$42;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$42 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$43 = _tmp$42;
          if (_tmp$43.$tag === 1) {
            const _Some = _tmp$43;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$42;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$42 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$43 = _tmp$42;
      if (_tmp$43.$tag === 1) {
        const _Some = _tmp$43;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS5868State__0(_payload, v_competition_u_i, v_form));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "addEventListener", [_p$48, _p$49]);
    const _tmp$27 = v_by_id.val;
    const _p$50 = "evaluation-form";
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$50]);
    const _p$51 = "submit";
    const _p$52 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_selected_challenge.val, []);
      let v_challenge;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_challenge = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
        const _tmp$29 = v_show_feedback.val;
        const _p$54 = "evaluation";
        const _p$55 = "Choose a published challenge first.";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$29, [_p$54, _p$55, true]);
        let _tmp$30;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$30 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$30));
      }
      const v_form = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget");
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "rubric");
      const _p$54 = (v_criterion) => {
        const _tmp$30 = { _0: "criterion_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_criterion, "id") };
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements");
        const _p$55 = `points-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_criterion, "id"))}`;
        const _tmp$33 = { _0: "points", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$32, _M0FP36vectie14moontown_2dweb6bridge4text(_p$55)), "value")]) };
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements");
        const _p$56 = `evidence-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_criterion, "id"))}`;
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, _tmp$33, { _0: "evidence", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$34, _M0FP36vectie14moontown_2dweb6bridge4text(_p$56)), "value"), "trim", []) }], 3));
      };
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$29, "map", [_p$54]);
      let v_scores;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_scores = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$30 = { _0: "submission_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "submission_id"), "value") };
      const _tmp$31 = { _0: "benchmark_version", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_version") };
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "reviewer"), "value"), "trim", []);
      let _tmp$32;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$32 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$33 = { _0: "reviewer", _1: _tmp$32 };
      const _tmp$34 = { _0: "scores", _1: v_scores };
      const _tmp$35 = { _0: "total", _1: 0 };
      const _p$55 = "0";
      const v_payload = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, _tmp$31, _tmp$33, _tmp$34, _tmp$35, { _0: "evaluated_ms", _1: _p$55 }], 6));
      const _tmp$36 = v_submit.val;
      const _p$56 = "evaluate";
      const _p$57 = "evaluation";
      const _p$58 = "Review recorded. The Champion Wall has updated.";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$36, [_p$56, v_payload, _p$57, _p$58]);
      let _tmp$37;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$37 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$37, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6028State__0(_cont_param, v_form));
          let _tmp$38;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$38 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$39 = _tmp$38;
          if (_tmp$39.$tag === 1) {
            const _Some = _tmp$39;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$38;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$38 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$39 = _tmp$38;
      if (_tmp$39.$tag === 1) {
        const _Some = _tmp$39;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6028State__0(_payload, v_form));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "addEventListener", [_p$51, _p$52]);
    const _tmp$29 = v_by_id.val;
    const _p$53 = "benchmark-form";
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$53]);
    const _p$54 = "submit";
    const _p$55 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_selected_challenge.val, []);
      let v_challenge;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_challenge = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$56 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_challenge);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
        const _tmp$31 = v_show_feedback.val;
        const _p$57 = "benchmark";
        const _p$58 = "Choose a published challenge first.";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$31, [_p$57, _p$58, true]);
        let _tmp$32;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$32 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$32));
      }
      const v_form = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget");
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$31 = { _0: "challenge_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "id") };
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_lines.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "benchmark_materials"), "value")]);
        let _tmp$32;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$32 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$33 = { _0: "benchmark_materials", _1: _tmp$32 };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_lines.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "evaluation_materials"), "value")]);
        let _tmp$34;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$34 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$35 = { _0: "evaluation_materials", _1: _tmp$34 };
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_parse_rubric.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form, "elements"), "rubric"), "value")]);
        let _tmp$36;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$36 = _ok._0;
        } else {
          return _bind$8;
        }
        const v_payload = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$31, _tmp$33, _tmp$35, { _0: "rubric", _1: _tmp$36 }], 4));
        const _tmp$37 = v_submit.val;
        const _p$57 = "revise-benchmark";
        const _p$58 = "benchmark";
        const _p$59 = `Benchmark v${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_version"), 1))} published. The Champion Wall now uses this version.`;
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$37, [_p$57, v_payload, _p$58, _p$59]);
        let _tmp$38;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$38 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$38, (_cont_param) => {
          let _err;
          _L: {
            const _bind$11 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6218State__0(_cont_param));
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
        let _tmp$39;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$39 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$40 = _tmp$39;
        if (_tmp$40.$tag === 1) {
          const _Some = _tmp$40;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6218State__0(_payload));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6178State__0(_cont_param, v_show_feedback));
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
        return _M0FP36vectie14moontown_2dweb13hackathon__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb13hackathon__js55_24vectie_2fmoontown_2dweb_2fhackathon__js_2einitializeL5StateS6178State__0(_payload, v_show_feedback));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "addEventListener", [_p$54, _p$55]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, []);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$56 = () => {
      const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "setInterval", [_p$56, v__p_o_l_l__i_n_t_e_r_v_a_l__m_s.val]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$57 = "visibilitychange";
    const _p$58 = () => {
      const _p$59 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "addEventListener", [_p$57, _p$58]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_init.val = _p$13;
  const _p$14 = "/api/contest-express/hackathons";
  v__a_p_i__u_r_l.val = _p$14;
  v__p_o_l_l__i_n_t_e_r_v_a_l__m_s.val = 5000;
  const _p$15 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge6global("document"));
  const _p$16 = "undefined";
  const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$15, _p$16);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_init.val, []);
  }
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "deriveLeaderboard", _1: v_derive_leaderboard.val }, { _0: "parseRubric", _1: v_parse_rubric.val }], 2));
}

const townModule = _M0FP36vectie14moontown_2dweb13hackathon__js10initialize({"createCompetitionUI": townImport0["createCompetitionUI"]});
export const deriveLeaderboard = townModule["deriveLeaderboard"];
export const parseRubric = townModule["parseRubric"];
