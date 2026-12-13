// Generated from src/ui/town-web/runtime_snapshots_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./runtime_snapshot_manifest.js"
import * as townImport1 from "./runtime_snapshot_fetch.js"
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
function _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4378State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4378State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4378State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4378State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3508State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3508State__0.prototype.$tag = 0;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3648State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3648State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3798State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3798State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3938State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3938State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4088State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4088State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4238State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4238State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS807(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS807(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS807(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS826(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS826(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS826(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS866(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS867(_state) {
  const _State_0 = _state;
  const v_index_wenyu_reference_building_components = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_index_wenyu_reference_building_components.val, []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS868(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS869(_state) {
  const _State_0 = _state;
  const v_accept_energy_valley_osm_block_graph = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_accept_energy_valley_osm_block_graph.val, []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS870(_state) {
  const _State_0 = _state;
  const v_accept_wenyu_reference_intersections = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_accept_wenyu_reference_intersections.val, []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS871(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS872(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_digest = _State_0._1;
      const _cont_param = _State_0._0;
      v_digest.val = _cont_param;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Uint8Array"), [v_digest.val]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$5 = _tmp$4;
      const _p$2 = (v_byte) => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(v_byte, "toString", [16]);
        const _p$3 = "0";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "padStart", [2, _p$3]);
      };
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "from", [_tmp$5, _p$2]);
      let _tmp$6;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$6 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$7 = _tmp$6;
      const _p$3 = "";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "join", [_p$3]);
      let v_hex;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_hex = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
      const _p$4 = `sha256:${_M0FP36vectie14moontown_2dweb6bridge4text(v_hex)}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "__moontownKnowledgeDomainCatalogDigest", _p$4);
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const v_digest = _State_1._1;
      const v_text = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownKnowledgeDomainCatalogJson"), () => {
        const _p$2 = "";
        return _p$2;
      });
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_text);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
        const _p$3 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "__moontownKnowledgeDomainCatalogDigest", _p$3);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "encode", [v_text]);
      let v_bytes;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_bytes = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "crypto"), "subtle");
      const _p$3 = "SHA-256";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "digest", [_p$3, v_bytes]);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS872(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4378State__0(_cont_param, v_digest));
          let _tmp$6;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$6 = _ok._0;
          } else {
            const _err$2 = _bind$7;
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
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4378State__0(_payload, v_digest);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initialize(bindings) {
  const v_runtime_refresh_interval_ms = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_refresh_in_flight = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_refresh_runtime_snapshots = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_start_runtime_snapshot_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_wenyu_reference_labels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_index_wenyu_reference_building_components = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_wenyu_reference_buildings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_wenyu_reference_roads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__m_e_t_r_i_c_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_validate_energy_valley_osm_block_graph = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_accept_energy_valley_osm_block_graph = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_energy_valley_osm_block_graph = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_exact_intersection_metrics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_validate_wenyu_reference_intersection_points = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_exact_preview_graph_metrics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_validate_preview_graph = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_validate_wenyu_reference_intersections = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_accept_wenyu_reference_intersections = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_wenyu_reference_intersections = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_wenyu_town_modules = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_knowledge_domain_catalog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = () => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      const v_snapshot = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownSystemSettingsJson"), () => {
        const _p$3 = "{}";
        return _p$3;
      })]);
      const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "settings"), "frontend_snapshot_refresh_interval_ms");
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [v_value]), () => {
        const _p$3 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_value, 1000, ">=");
        return _p$3;
      })) ? v_value : 5000);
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
      return 5000;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_runtime_refresh_interval_ms.val = _p$2;
  const _p$3 = () => {
    v_refresh_in_flight.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(v_refresh_in_flight.val, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "all", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "RUNTIME_TEXT_SNAPSHOTS"), "map", [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "refreshTextSnapshot")])]);
      const _p$4 = () => {
        v_refresh_in_flight.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        v_refresh_in_flight.val;
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "finally", [_p$4]);
    });
    return v_refresh_in_flight.val;
  };
  v_refresh_runtime_snapshots.val = _p$3;
  const _p$4 = () => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownTownSnapshotRefreshTimer"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearInterval"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownTownSnapshotRefreshTimer")]);
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("setInterval");
    const _p$5 = () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh_runtime_snapshots.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "__moontownTownSnapshotRefreshTimer", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$5, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_runtime_refresh_interval_ms.val, [])]));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_start_runtime_snapshot_refresh.val = _p$4;
  const _p$5 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadJsonGlobal"), [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "WENYU_REFERENCE_LABELS_SNAPSHOT")]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3508State__0(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS866(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3508State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_load_wenyu_reference_labels.val = _p$5;
  const _p$6 = () => {
    const v_width = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_snapshot = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceBuildings");
    v_width.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "tileGrid"), "width");
    v_height.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "tileGrid"), "height");
    const v_rows = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "labelRows");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "schema");
    const _p$7 = "moontown.wenyu_reference_buildings.v4";
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$7);
    const v_supported_schema = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "schema");
      const _p$9 = "moontown.wenyu_reference_building_anchors.v1";
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$9);
      return _p$10;
    });
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_supported_schema);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_width.val, 256);
      return _p$10;
    }), () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_height.val, 144);
      return _p$10;
    }), () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_rows]));
      return _p$10;
    }), () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_rows, "length"), v_height.val);
      return _p$10;
    }), () => {
      const _p$10 = (v_row) => {
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_row);
        const _p$12 = "string";
        const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$11, _p$12);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$13, () => {
          const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "length"), v_width.val);
          return _p$14;
        });
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "some", [_p$10]);
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceBuildingComponentRows", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$10 = "l";
    const _tmp$3 = { _0: "lowrise", _1: _p$10 };
    const _p$11 = "r";
    const _tmp$4 = { _0: "row", _1: _p$11 };
    const _p$12 = "b";
    const _tmp$5 = { _0: "block", _1: _p$12 };
    const _p$13 = "t";
    const _tmp$6 = { _0: "tower", _1: _p$13 };
    const _p$14 = "q";
    const _tmp$7 = { _0: "courtyard", _1: _p$14 };
    const _p$15 = "c";
    const _tmp$8 = { _0: "campus", _1: _p$15 };
    const _p$16 = "v";
    const _tmp$9 = { _0: "civic", _1: _p$16 };
    const _p$17 = "i";
    const v_code_for_kind = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "industrial", _1: _p$17 }], 8));
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: v_height.val }], 1));
    const _p$18 = () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), [v_width.val]), "fill", [_M0FP36vectie14moontown_2dweb6bridge11null__value]);
    const v_component_rows = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "from", [_tmp$11, _p$18]);
    const v_typed_codes = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "values", [v_code_for_kind])]);
    let v_component_index = 0;
    const v_start_y = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    let first_2499 = true;
    while (true) {
      if (first_2499) {
        first_2499 = false;
      } else {
        v_start_y.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_start_y.val, 1);
        v_start_y.val;
      }
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_start_y.val, v_height.val, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
        break;
      }
      const v_start_x = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      let first_2556 = true;
      while (true) {
        if (first_2556) {
          first_2556 = false;
        } else {
          v_start_x.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_start_x.val, 1);
          v_start_x.val;
        }
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_start_x.val, v_width.val, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
          break;
        }
        const v_code = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rows, _M0FP36vectie14moontown_2dweb6bridge4text(v_start_y.val)), _M0FP36vectie14moontown_2dweb6bridge4text(v_start_x.val));
        const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_typed_codes, "has", [v_code]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => {
          const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge12loose__equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_component_rows, _M0FP36vectie14moontown_2dweb6bridge4text(v_start_y.val)), _M0FP36vectie14moontown_2dweb6bridge4text(v_start_x.val)), _M0FP36vectie14moontown_2dweb6bridge11null__value);
          return _p$22;
        }))) {
          continue;
        }
        const v_cells = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_start_x.val, v_start_y.val])]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_component_rows, _M0FP36vectie14moontown_2dweb6bridge4text(v_start_y.val)), _M0FP36vectie14moontown_2dweb6bridge4text(v_start_x.val), false);
        let v_min_x = v_start_x.val;
        let v_min_y = v_start_y.val;
        let v_cursor = 0;
        let first_2887 = true;
        while (true) {
          if (first_2887) {
            first_2887 = false;
          } else {
            v_cursor = _M0FP36vectie14moontown_2dweb6bridge3add(v_cursor, 1);
            v_cursor;
          }
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_cursor, _M0FP36vectie14moontown_2dweb6bridge3get(v_cells, "length"), "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
            break;
          }
          const group_2960 = _M0FP36vectie14moontown_2dweb6bridge3get(v_cells, _M0FP36vectie14moontown_2dweb6bridge4text(v_cursor));
          const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_2960, "0");
          const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_2960, "1");
          v_min_x = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_min_x, v_x]);
          v_min_x;
          v_min_y = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_min_y, v_y]);
          v_min_y;
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_x, 1), v_y]);
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, v_y]);
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 1)]);
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _tmp$13, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _p$24])]));
          const _bind$4 = _bind$3.len;
          const _bind$5 = _bind$3.buf;
          let _tmp$15 = 0;
          while (true) {
            const _ = _tmp$15;
            if (_ < _bind$4) {
              const item_3057 = _bind$5[_];
              const v_next_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_3057, "0");
              const v_next_y = _M0FP36vectie14moontown_2dweb6bridge3get(item_3057, "1");
              const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_next_x, 0, ">=");
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$25, () => {
                const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_next_x, v_width.val, "<");
                return _p$26;
              }), () => {
                const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_next_y, 0, ">=");
                return _p$26;
              }), () => {
                const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_next_y, v_height.val, "<");
                return _p$26;
              }), () => {
                const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rows, _M0FP36vectie14moontown_2dweb6bridge4text(v_next_y)), _M0FP36vectie14moontown_2dweb6bridge4text(v_next_x)), v_code);
                return _p$26;
              }), () => {
                const _p$26 = _M0FP36vectie14moontown_2dweb6bridge12loose__equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_component_rows, _M0FP36vectie14moontown_2dweb6bridge4text(v_next_y)), _M0FP36vectie14moontown_2dweb6bridge4text(v_next_x)), _M0FP36vectie14moontown_2dweb6bridge11null__value);
                return _p$26;
              }))) {
                _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_component_rows, _M0FP36vectie14moontown_2dweb6bridge4text(v_next_y)), _M0FP36vectie14moontown_2dweb6bridge4text(v_next_x), false);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_cells, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([v_next_x, v_next_y])]);
              }
              _tmp$15 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          continue;
        }
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_cells);
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$12 = 0;
        while (true) {
          const _ = _tmp$12;
          if (_ < _bind$4) {
            const item_3544 = _bind$5[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_3544, "0");
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(item_3544, "1");
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_component_rows, _M0FP36vectie14moontown_2dweb6bridge4text(v_y)), _M0FP36vectie14moontown_2dweb6bridge4text(v_x), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "index", _1: v_component_index }, { _0: "anchorX", _1: v_min_x }, { _0: "anchorY", _1: v_min_y }], 3)));
            _tmp$12 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        v_component_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_component_index, 1);
        v_component_index;
        continue;
      }
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceBuildingComponentRows", v_component_rows);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_index_wenyu_reference_building_components.val = _p$6;
  const _p$7 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadJsonGlobal"), [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "WENYU_REFERENCE_BUILDINGS_SNAPSHOT")]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3648State__0(_cont_param, v_index_wenyu_reference_building_components));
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
      return _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3648State__0(_payload, v_index_wenyu_reference_building_components));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_load_wenyu_reference_buildings.val = _p$7;
  const _p$8 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadJsonGlobal"), [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "WENYU_REFERENCE_ROADS_SNAPSHOT")]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3798State__0(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3798State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_load_wenyu_reference_roads.val = _p$8;
  const _p$9 = (v_snapshot) => {
    const v_metrics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_points = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_routing_nodes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_edges = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_bridge_span_vertices = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_components = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_expected = v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__m_e_t_r_i_c_s.val;
    v_metrics.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics");
    v_points.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "points");
    v_routing_nodes.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "graph"), "routingNodes");
    v_edges.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "graph"), "edges");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "schema");
    const _p$10 = "moontown.energy-valley.osm_block_graph.v1";
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$11, () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "runtimeEligible"), false);
      return _p$12;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "provenance"), "source");
      const _p$12 = "OpenStreetMap";
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$12);
      return _p$13;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "provenance"), "license");
      const _p$12 = "ODbL-1.0";
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$12);
      return _p$13;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "calibration"), "rotationDegrees"), 22.924436871);
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "calibration"), "scaleMetresPerTile"), 37.861863269081141);
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "calibration"), "rmsTiles"), 0.476397);
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "tileGrid"), "width"), 256);
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "tileGrid"), "height"), 144);
      return _p$12;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "tileGrid"), "coordinateUnit");
      const _p$12 = "millitile";
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$12);
      return _p$13;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "intersections"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "intersections"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "routingNodes"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "routingNodes"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "totalNodes"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "totalNodes"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "edges"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "edges"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "components"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "components"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "cycleRank"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "cycleRank"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "bridges"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "bridges"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "bridgeSpanVertices"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "bridgeSpanVertices"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "kinds"), "t"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "t"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "kinds"), "cross"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "cross"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "kinds"), "complex"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "complex"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "confidence"), "high"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "high"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "confidence"), "medium"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "medium"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics.val, "confidence"), "review"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "review"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_points.val]));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_points.val, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "intersections"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_routing_nodes.val]));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_routing_nodes.val, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "routingNodes"));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_edges.val]));
      return _p$12;
    }), () => {
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_edges.val, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "edges"));
      return _p$12;
    }))) {
      return false;
    }
    const v_endpoints = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_coordinates = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_point_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_kind_counts = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "t", _1: 0 }, { _0: "cross", _1: 0 }, { _0: "complex", _1: 0 }], 3));
    const v_confidence_counts = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "high", _1: 0 }, { _0: "medium", _1: 0 }, { _0: "review", _1: 0 }], 3));
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_points.val);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_6392 = _bind$5[_];
        const _p$12 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "xMillis"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "yMillis"))}`;
        const v_coordinate = _p$12;
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$13 = "^intersection-[0-9]{3}$";
        const _p$14 = "";
        const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$13, _p$14]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "id"), () => {
          const _p$16 = "";
          return _p$16;
        })]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$15, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_point_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "id")])), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_coordinates, "has", [v_coordinate])), () => {
          const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "xMillis")]));
          return _p$16;
        }), () => {
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "xMillis"), 0, "<");
          return _p$16;
        }), () => {
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "xMillis"), 256000, ">");
          return _p$16;
        }), () => {
          const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "yMillis")]));
          return _p$16;
        }), () => {
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "yMillis"), 0, "<");
          return _p$16;
        }), () => {
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "yMillis"), 144000, ">");
          return _p$16;
        }), () => {
          const _p$16 = "t";
          const _p$17 = "cross";
          const _p$18 = "complex";
          const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17, _p$18]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "kind")]));
          return _p$19;
        }), () => {
          const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "degree")]));
          return _p$16;
        }), () => {
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "degree"), 1, "<");
          return _p$16;
        }), () => {
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "degree"), 12, ">");
          return _p$16;
        }), () => {
          const _p$16 = "high";
          const _p$17 = "medium";
          const _p$18 = "review";
          const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17, _p$18]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "semanticEvidence"), "confidence")]));
          return _p$19;
        }))) {
          return false;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_point_ids, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "id")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_coordinates, "add", [v_coordinate]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "id"), item_6392]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_kind_counts, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "kind")), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_kind_counts, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "kind"))), 1));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_confidence_counts, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "semanticEvidence"), "confidence")), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_confidence_counts, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_6392, "semanticEvidence"), "confidence"))), 1));
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_kind_counts, "t"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "t"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$12, () => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_kind_counts, "cross"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "cross"));
      return _p$13;
    }), () => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_kind_counts, "complex"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "complex"));
      return _p$13;
    }), () => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_confidence_counts, "high"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "high"));
      return _p$13;
    }), () => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_confidence_counts, "medium"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "medium"));
      return _p$13;
    }), () => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_confidence_counts, "review"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "review"));
      return _p$13;
    }))) {
      return false;
    }
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_routing_nodes.val);
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$7) {
        const item_7579 = _bind$8[_];
        const _p$13 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "xMillis"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "yMillis"))}`;
        const v_coordinate = _p$13;
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "id"));
        const _p$15 = "string";
        const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$14, _p$15);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
          const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "id"));
          return _p$17;
        }), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "id")])), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_coordinates, "has", [v_coordinate])), () => {
          const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "xMillis")]));
          return _p$17;
        }), () => {
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "xMillis"), 0, "<");
          return _p$17;
        }), () => {
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "xMillis"), 256000, ">");
          return _p$17;
        }), () => {
          const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "yMillis")]));
          return _p$17;
        }), () => {
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "yMillis"), 0, "<");
          return _p$17;
        }), () => {
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "yMillis"), 144000, ">");
          return _p$17;
        }), () => {
          const _p$17 = "map-boundary";
          const _p$18 = "road-terminal";
          const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "reason")]));
          return _p$19;
        }))) {
          return false;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_coordinates, "add", [v_coordinate]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_7579, "id"), item_7579]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_edge_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_graph_nodes = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_adjacency = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_edge_degrees = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_bridge_count = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    v_bridge_span_vertices.val = 0;
    const _p$13 = (v_from, v_to) => {
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "has", [v_from]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "set", [v_from, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [])]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "get", [v_from]), "add", [v_to]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_connect = _p$13;
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_edges.val);
    const _bind$10 = _bind$9.len;
    const _bind$11 = _bind$9.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$10) {
        const item_8453 = _bind$11[_];
        const v_from = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_to = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_path = _M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "pathMillis");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$14 = "^edge-[0-9]{4}$";
        const _p$15 = "";
        const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$14, _p$15]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "id"), () => {
          const _p$17 = "";
          return _p$17;
        })]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_edge_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "id")])), () => {
          const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "from")]));
          return _p$17;
        }), () => {
          const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "to")]));
          return _p$17;
        }), () => {
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "from"), _M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "to"));
          return _p$17;
        }), () => {
          const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_path]));
          return _p$17;
        }), () => {
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length"), 2, "<");
          return _p$17;
        }), () => {
          const _p$17 = "high";
          const _p$18 = "medium";
          const _p$19 = "review";
          const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18, _p$19]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "confidence")]));
          return _p$20;
        }), () => {
          const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "bridgeSpans")]));
          return _p$17;
        }))) {
          return false;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_path);
        const _bind$13 = _bind$12.len;
        const _bind$14 = _bind$12.buf;
        let _tmp$7 = 0;
        while (true) {
          const _$2 = _tmp$7;
          if (_$2 < _bind$13) {
            const item_8878 = _bind$14[_$2];
            const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [item_8878]));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$17, () => {
              const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_8878, "length"), 2);
              return _p$18;
            }), () => {
              const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8878, _M0FP36vectie14moontown_2dweb6bridge4text(0))]));
              return _p$18;
            }), () => {
              const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_8878, _M0FP36vectie14moontown_2dweb6bridge4text(0)), 0, "<");
              return _p$18;
            }), () => {
              const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_8878, _M0FP36vectie14moontown_2dweb6bridge4text(0)), 256000, ">");
              return _p$18;
            }), () => {
              const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8878, _M0FP36vectie14moontown_2dweb6bridge4text(1))]));
              return _p$18;
            }), () => {
              const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_8878, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 0, "<");
              return _p$18;
            }), () => {
              const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_8878, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 144000, ">");
              return _p$18;
            }))) {
              return false;
            }
            _tmp$7 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        v_from.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "from")]);
        v_to.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "to")]);
        const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_from.val, "xMillis"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$17, () => {
          const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_from.val, "yMillis"));
          return _p$18;
        }), () => {
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_p$18)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_to.val, "xMillis"));
          return _p$19;
        }), () => {
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_p$18)), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_to.val, "yMillis"));
          return _p$19;
        }))) {
          return false;
        }
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_previous_to = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$18);
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "bridgeSpans"));
        const _bind$16 = _bind$15.len;
        const _bind$17 = _bind$15.buf;
        let _tmp$8 = 0;
        while (true) {
          const _$2 = _tmp$8;
          if (_$2 < _bind$16) {
            const item_9479 = _bind$17[_$2];
            const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "fromIndex")]));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$19, () => {
              const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "toIndex")]));
              return _p$20;
            }), () => {
              const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "fromIndex"), 0, "<");
              return _p$20;
            }), () => {
              const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "fromIndex"), _M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "toIndex"), ">=");
              return _p$20;
            }), () => {
              const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "toIndex"), _M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length"), ">=");
              return _p$20;
            }), () => {
              const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "fromIndex"), v_previous_to.val, "<=");
              return _p$20;
            }))) {
              return false;
            }
            v_previous_to.val = _M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "toIndex");
            v_previous_to.val;
            v_bridge_count.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_bridge_count.val, 1);
            v_bridge_count.val;
            const _tmp$9 = v_bridge_span_vertices.val;
            const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "toIndex")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_9479, "fromIndex"));
            v_bridge_span_vertices.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _M0FP36vectie14moontown_2dweb6bridge3add(_p$20, 1));
            v_bridge_span_vertices.val;
            _tmp$8 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_edge_ids, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "id")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_graph_nodes, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "from")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_graph_nodes, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "to")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_edge_degrees, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "from"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_edge_degrees, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "from")]), () => 0), 1)]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_edge_degrees, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "to"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_edge_degrees, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "to")]), () => 0), 1)]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connect, [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "from"), _M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "to")]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connect, [_M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "to"), _M0FP36vectie14moontown_2dweb6bridge3get(item_8453, "from")]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_edge_ids, "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "edges"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$14, () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_graph_nodes, "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "totalNodes"));
      return _p$15;
    }), () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_bridge_count.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "bridges"));
      return _p$15;
    }), () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_bridge_span_vertices.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "bridgeSpanVertices"));
      return _p$15;
    }), () => {
      const _tmp$6 = v_points.val;
      const _p$15 = (v_point) => {
        const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_graph_nodes, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "id")]));
        return _p$16;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "some", [_p$15]);
    }), () => {
      const _tmp$6 = v_routing_nodes.val;
      const _p$15 = (v_node) => {
        const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_graph_nodes, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_node, "id")]));
        return _p$16;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "some", [_p$15]);
    }))) {
      return false;
    }
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_points.val);
    const _bind$13 = _bind$12.len;
    const _bind$14 = _bind$12.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$13) {
        const item_10527 = _bind$14[_];
        const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_edge_degrees, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_10527, "id")]), () => 0), _M0FP36vectie14moontown_2dweb6bridge3get(item_10527, "degree"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
          return false;
        }
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    v_components.val = 0;
    const v_visited = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_graph_nodes);
    const _bind$16 = _bind$15.len;
    const _bind$17 = _bind$15.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$16) {
        const item_10684 = _bind$17[_];
        _L: {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_visited, "has", [item_10684]))) {
            break _L;
          }
          v_components.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_components.val, 1);
          v_components.val;
          const v_pending = _M0FP36vectie14moontown_2dweb6bridge4list([item_10684]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_visited, "add", [item_10684]);
          let v_index = 0;
          let first_10830 = true;
          while (true) {
            if (first_10830) {
              first_10830 = false;
            } else {
              v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
              v_index;
            }
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, _M0FP36vectie14moontown_2dweb6bridge3get(v_pending, "length"), "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
              break;
            }
            const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_pending, _M0FP36vectie14moontown_2dweb6bridge4text(v_index))]), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
            const _bind$19 = _bind$18.len;
            const _bind$20 = _bind$18.buf;
            let _tmp$8 = 0;
            while (true) {
              const _$2 = _tmp$8;
              if (_$2 < _bind$19) {
                const item_10894 = _bind$20[_$2];
                const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_visited, "has", [item_10894]));
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_visited, "add", [item_10894]);
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_pending, "push", [item_10894]);
                }
                _tmp$8 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            continue;
          }
          break _L;
        }
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_components.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "components"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "cycleRank");
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "edges")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "totalNodes"));
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, v_components.val));
      return _p$17;
    });
  };
  v_validate_energy_valley_osm_block_graph.val = _p$9;
  const _p$10 = () => {
    const v_valid = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_energy_valley_osm_block_graph.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownEnergyValleyOsmBlockGraph")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownEnergyValleyOsmBlockGraphValidated", v_valid);
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_valid);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownEnergyValleyOsmBlockGraph", _M0FP36vectie14moontown_2dweb6bridge11null__value);
    }
    return v_valid;
  };
  v_accept_energy_valley_osm_block_graph.val = _p$10;
  const _p$11 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadJsonGlobal"), [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "ENERGY_VALLEY_OSM_BLOCK_GRAPH_SNAPSHOT")]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3938State__0(_cont_param, v_accept_energy_valley_osm_block_graph));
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
      return _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS869(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS3938State__0(_payload, v_accept_energy_valley_osm_block_graph));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_load_energy_valley_osm_block_graph.val = _p$11;
  const _p$12 = (v_metrics) => {
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "points"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val, "points"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$13, () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "tJunctions"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val, "tJunctions"));
      return _p$14;
    }), () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "crossIntersections"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val, "crossIntersections"));
      return _p$14;
    }), () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "complexIntersections"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val, "complexIntersections"));
      return _p$14;
    }), () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "roofBlobsDiscarded"), 2);
      return _p$14;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "externalArmCounts");
      const _p$14 = "3";
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4text(_p$14)), 84);
      return _p$15;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "externalArmCounts");
      const _p$14 = "4";
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4text(_p$14)), 55);
      return _p$15;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "externalArmCounts");
      const _p$14 = "5";
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4text(_p$14)), 3);
      return _p$15;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "externalArmCounts");
      const _p$14 = "6";
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4text(_p$14)), 1);
      return _p$15;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "externalArmCounts");
      const _p$14 = "8";
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4text(_p$14)), 2);
      return _p$15;
    }), () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "semanticConfidence"), "high"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val, "high"));
      return _p$14;
    }), () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "semanticConfidence"), "medium"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val, "medium"));
      return _p$14;
    }), () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "semanticConfidence"), "review"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val, "review"));
      return _p$14;
    });
  };
  v_exact_intersection_metrics.val = _p$12;
  const _p$13 = (v_snapshot) => {
    const _p$14 = "moontown.wenyu_reference_intersections.v1";
    const _p$15 = "moontown.wenyu_reference_intersections.v2";
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "schema")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "tileGrid"), "width"), 256);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "tileGrid"), "height"), 144);
      return _p$17;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "tileGrid"), "coordinateUnit");
      const _p$17 = "millitile";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "runtimeEligible"), false);
      return _p$17;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "source"), "image"), "path");
      const _p$17 = "asset://tilemap/wenyu_topdown_semantic.png";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "source"), "image"), "sha256");
      const _p$17 = "sha256:10d09f3fb45da0e6dbcfb89dee19051df23d8be4b6b5e28aafbd51817c64d93b";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "source"), "image"), "width"), 1672);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "source"), "image"), "height"), 941);
      return _p$17;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "source"), "semanticLabels"), "path");
      const _p$17 = "asset://tilemap/wenyu_reference_labels.json";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "source"), "semanticLabels"), "sha256");
      const _p$17 = "sha256:9b93cc1b9c55aa26ec5e2e21b177aea4cba97940e2a78fea06d36d04d84f6d89";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "source"), "semanticLabels"), "schema");
      const _p$17 = "moontown.wenyu_reference_labels.v3";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "source"), "semanticLabels"), "role");
      const _p$17 = "independent confidence only; never a point filter";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "source"), "semanticLabels"), "roadCodes")]);
      const _p$17 = "[\"M\",\"R\",\"b\"]";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "authoringCalibration"), "source");
      const _p$17 = "asset://tilemap/georeference/wenyu-town-georef-v1.json";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "authoringCalibration"), "model");
      const _p$17 = "similarity";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "authoringCalibration"), "rotationDegrees"), 22.924436871);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "authoringCalibration"), "metersPerTile"), 37.861863269081141);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "authoringCalibration"), "fitRmsTiles"), 0.476397);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "authoringCalibration"), "runtimeEligible"), false);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "authoringCalibration"), "appliedToPoints"), false);
      return _p$17;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "authoringCalibration"), "scope");
      const _p$17 = "authoring calibration only; no point transform or transport activation";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
      return _p$18;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "detector"), "roofBlobHalfWidthMinimumPixels"), 12);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "detector"), "semanticConfidenceThresholdsMillis"), "highMaximum"), 750);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "detector"), "semanticConfidenceThresholdsMillis"), "mediumMaximum"), 2000);
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_exact_intersection_metrics.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics")]));
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "points")]));
      return _p$17;
    }), () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "points"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val, "points"));
      return _p$17;
    }))) {
      return false;
    }
    const v_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_coordinates = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_kinds = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "t", _1: 0 }, { _0: "cross", _1: 0 }, { _0: "complex", _1: 0 }], 3));
    const v_arm_counts = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "3", _1: 0 }, { _0: "4", _1: 0 }, { _0: "5", _1: 0 }, { _0: "6", _1: 0 }, { _0: "7", _1: 0 }, { _0: "8", _1: 0 }], 6));
    const v_confidence = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "high", _1: 0 }, { _0: "medium", _1: 0 }, { _0: "review", _1: 0 }], 3));
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "points"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_15783 = _bind$5[_];
        const v_nearest_cell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "kind");
        const _p$17 = "t";
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$17);
        const v_kind_arms_valid = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$18, () => {
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "externalArms"), 3);
          return _p$19;
        }), () => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "kind");
          const _p$19 = "cross";
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$19);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "externalArms"), 4);
            return _p$21;
          });
        }), () => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "kind");
          const _p$19 = "complex";
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$19);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "externalArms"), 5, ">=");
            return _p$21;
          }), () => {
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "externalArms"), 8, "<=");
            return _p$21;
          });
        });
        const v_distance = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "semanticEvidence"), "nearestDistanceMillis");
        let v_expected_confidence;
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_distance, 750, "<=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
          const _p$20 = "high";
          v_expected_confidence = _p$20;
        } else {
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_distance, 2000, "<=");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
            const _p$21 = "medium";
            v_expected_confidence = _p$21;
          } else {
            const _p$21 = "review";
            v_expected_confidence = _p$21;
          }
        }
        v_nearest_cell.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "semanticEvidence"), "nearestCell");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$20 = "^junction-[0-9]{3}$";
        const _p$21 = "";
        const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$20, _p$21]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "id"), () => {
          const _p$23 = "";
          return _p$23;
        })]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "xMillis")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "xMillis"), 0, "<");
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "xMillis"), 256000, ">=");
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "yMillis")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "yMillis"), 0, "<");
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "yMillis"), 144000, ">=");
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "sourcePixel"), "x")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "sourcePixel"), "x"), 0, "<");
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "sourcePixel"), "x"), 1672, ">=");
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "sourcePixel"), "y")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "sourcePixel"), "y"), 0, "<");
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "sourcePixel"), "y"), 941, ">=");
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "externalArms")]));
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_kind_arms_valid);
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "sourceHalfWidthPixels")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "sourceHalfWidthPixels"), 1, "<");
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "sourceHalfWidthPixels"), 12, ">=");
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "junctionCorePixels")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "junctionCorePixels"), 1, "<");
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [v_distance]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_distance, 0, "<");
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "semanticEvidence"), "confidence"), v_expected_confidence);
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(v_nearest_cell.val, "x")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_nearest_cell.val, "x"), 0, "<");
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_nearest_cell.val, "x"), 256, ">=");
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(v_nearest_cell.val, "y")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_nearest_cell.val, "y"), 0, "<");
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_nearest_cell.val, "y"), 144, ">=");
          return _p$23;
        }), () => {
          const _p$23 = "M";
          const _p$24 = "R";
          const _p$25 = "b";
          const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, _p$25]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_nearest_cell.val, "code")]));
          return _p$26;
        }))) {
          return false;
        }
        const _p$23 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "xMillis"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "yMillis"))}`;
        const v_coordinate = _p$23;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "id")]), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_coordinates, "has", [v_coordinate])))) {
          return false;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ids, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "id")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_coordinates, "add", [v_coordinate]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_kinds, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "kind")), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_kinds, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "kind"))), 1));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_arm_counts, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "externalArms")), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_arm_counts, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "externalArms"))), 1));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_confidence, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "semanticEvidence"), "confidence")), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_confidence, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_15783, "semanticEvidence"), "confidence"))), 1));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_kinds, "t"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "tJunctions"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_kinds, "cross"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "crossIntersections"));
      return _p$18;
    }), () => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_kinds, "complex"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "complexIntersections"));
      return _p$18;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm_counts, _M0FP36vectie14moontown_2dweb6bridge4text(3));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "externalArmCounts");
      const _p$18 = "3";
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4text(_p$18)));
      return _p$19;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm_counts, _M0FP36vectie14moontown_2dweb6bridge4text(4));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "externalArmCounts");
      const _p$18 = "4";
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4text(_p$18)));
      return _p$19;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm_counts, _M0FP36vectie14moontown_2dweb6bridge4text(5));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "externalArmCounts");
      const _p$18 = "5";
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4text(_p$18)));
      return _p$19;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm_counts, _M0FP36vectie14moontown_2dweb6bridge4text(6));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "externalArmCounts");
      const _p$18 = "6";
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4text(_p$18)));
      return _p$19;
    }), () => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_arm_counts, _M0FP36vectie14moontown_2dweb6bridge4text(7)), 0);
      return _p$18;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm_counts, _M0FP36vectie14moontown_2dweb6bridge4text(8));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "externalArmCounts");
      const _p$18 = "8";
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4text(_p$18)));
      return _p$19;
    }), () => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_confidence, "high"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "semanticConfidence"), "high"));
      return _p$18;
    }), () => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_confidence, "medium"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "semanticConfidence"), "medium"));
      return _p$18;
    }), () => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_confidence, "review"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "metrics"), "semanticConfidence"), "review"));
      return _p$18;
    });
  };
  v_validate_wenyu_reference_intersection_points.val = _p$13;
  const _p$14 = (v_metrics, v_graph_node_count, v_components) => {
    const v_expected = v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val;
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "nodes"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "nodes"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "routingNodes"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "routingNodes"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "totalGraphNodes"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "totalGraphNodes"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "edges"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "edges"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "components"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "components"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "cycleRank"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "cycleRank"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "terminalsOmitted"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "terminalsOmitted"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "unrepresentedVerifiedArms"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "unrepresentedVerifiedArms"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "bridges"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "bridges"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "bridgeEvidenceVertices"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "bridgeEvidenceVertices"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "bridgeSpanVertices"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "bridgeSpanVertices"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "sourceSegments"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "sourceSegments"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "enclosedBlocks"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "enclosedBlocks"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "waterConflicts"), _M0FP36vectie14moontown_2dweb6bridge3get(v_expected, "waterConflicts"));
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "totalGraphNodes"), v_graph_node_count);
      return _p$16;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "components"), v_components);
      return _p$16;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "cycleRank");
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "edges")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "totalGraphNodes"));
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, _M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "components")));
      return _p$17;
    }), () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "enclosedBlocks"), _M0FP36vectie14moontown_2dweb6bridge3get(v_metrics, "cycleRank"));
      return _p$16;
    });
  };
  v_exact_preview_graph_metrics.val = _p$14;
  const _p$15 = (v_snapshot) => {
    const v_routing_nodes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_points = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v_routing_nodes.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "previewGraph"), "routingNodes");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "schema");
    const _p$16 = "moontown.wenyu_reference_intersections.v2";
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$16);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$17, () => {
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "previewGraph"), "method"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val, "method"));
      return _p$18;
    }), () => {
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_routing_nodes.val]));
      return _p$18;
    }), () => {
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_routing_nodes.val, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val, "routingNodes"));
      return _p$18;
    }), () => {
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "previewGraph"), "edges")]));
      return _p$18;
    }), () => {
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "previewGraph"), "edges"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val, "edges"));
      return _p$18;
    }))) {
      return false;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "points");
    const _p$18 = (v_point) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "id"), v_point]);
    v_points.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$18])]);
    const v_endpoints = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), [v_points.val]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "points");
    const _p$19 = (v_point) => {
      const _p$20 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "xMillis"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "yMillis"))}`;
      return _p$20;
    };
    const v_endpoint_coordinates = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$19])]);
    const v_declared_routing_nodes = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_routing_nodes.val, () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$4) {
        const item_20581 = _bind$5[_];
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "id"));
        const _p$21 = "string";
        const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$20, _p$21);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$23 = "^routing-[0-9]{3}$";
          const _p$24 = "";
          const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$23, _p$24]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "id")]));
          return _p$25;
        }), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "id")])), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "xMillis")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "xMillis"), 0, "<");
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "xMillis"), 256000, ">=");
          return _p$23;
        }), () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "yMillis")]));
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "yMillis"), 0, "<");
          return _p$23;
        }), () => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "yMillis"), 144000, ">=");
          return _p$23;
        }), () => {
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "reason");
          const _p$23 = "source-branch";
          const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$23);
          return _p$24;
        }))) {
          return false;
        }
        const _p$23 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "xMillis"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "yMillis"))}`;
        const v_coordinate = _p$23;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_endpoint_coordinates, "has", [v_coordinate]))) {
          return false;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "id"), item_20581]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoint_coordinates, "add", [v_coordinate]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_declared_routing_nodes, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_20581, "id")]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_index = 0;
    let first_21238 = true;
    while (true) {
      if (first_21238) {
        first_21238 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val, "routingNodes"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        break;
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_index]);
      const _p$21 = "0";
      const _p$22 = `routing-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "padStart", [3, _p$21]))}`;
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_declared_routing_nodes, "has", [_p$22]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        return false;
      }
      continue;
    }
    const v_edge_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_endpoint_pairs = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_graph_nodes = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_adjacency = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_physical_segments = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_physical_vertices = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_bridge_span_vertex_count = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_bridge_count = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_confidence_rank = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "high", _1: 0 }, { _0: "medium", _1: 1 }, { _0: "review", _1: 2 }], 3));
    const _p$20 = (v_from, v_to) => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "has", [v_from]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "set", [v_from, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [])]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "get", [v_from]), "add", [v_to]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_connect = _p$20;
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "previewGraph"), "edges"));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$7) {
        const item_21886 = _bind$8[_];
        const v_from = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_to = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        v_from.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from")]);
        v_to.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoints, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to")]);
        const v_path = _M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "pathMillis");
        let v_endpoint_pair;
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from"), _M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to"), "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
          const _p$22 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to"))}`;
          v_endpoint_pair = _p$22;
        } else {
          const _p$22 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from"))}`;
          v_endpoint_pair = _p$22;
        }
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "id"));
        const _p$23 = "string";
        const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$22, _p$23);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$24, () => {
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$25 = "^edge-[0-9]{3}$";
          const _p$26 = "";
          const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [_p$25, _p$26]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "id")]));
          return _p$27;
        }), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_edge_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "id")])), () => {
          const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_from.val);
          return _p$25;
        }), () => {
          const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_to.val);
          return _p$25;
        }), () => {
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from"), _M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to"), ">=");
          return _p$25;
        }), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoint_pairs, "has", [v_endpoint_pair])), () => {
          const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_path]));
          return _p$25;
        }), () => {
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length"), 2, "<");
          return _p$25;
        }), () => {
          const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "sourceLengthPixels")]));
          return _p$25;
        }), () => {
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "sourceLengthPixels");
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$25);
          return _p$26;
        }), () => {
          const _p$25 = "high";
          const _p$26 = "medium";
          const _p$27 = "review";
          const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$25, _p$26, _p$27]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "confidence")]));
          return _p$28;
        }), () => {
          const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "bridgeSpans")]));
          return _p$25;
        }))) {
          return false;
        }
        const v_path_vertices = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
        const v_index$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        let first_22702 = true;
        while (true) {
          if (first_22702) {
            first_22702 = false;
          } else {
            v_index$2.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_index$2.val, 1);
            v_index$2.val;
          }
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index$2.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length"), "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
            break;
          }
          const v_point = _M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(v_index$2.val));
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index$2.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const v_previous = _M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_p$26));
          let v_delta_x;
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index$2.val, 0, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
            v_delta_x = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "abs", [_p$28]);
          } else {
            v_delta_x = 0;
          }
          let v_delta_y;
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index$2.val, 0, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
            v_delta_y = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "abs", [_p$29]);
          } else {
            v_delta_y = 0;
          }
          const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_point]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$29, () => {
            const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "length"), 2);
            return _p$30;
          }), () => {
            const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0))]));
            return _p$30;
          }), () => {
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0)), 0, "<");
            return _p$30;
          }), () => {
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0)), 256000, ">=");
            return _p$30;
          }), () => {
            const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(1))]));
            return _p$30;
          }), () => {
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 0, "<");
            return _p$30;
          }), () => {
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 144000, ">=");
            return _p$30;
          }), () => {
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index$2.val, 0, ">");
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$30, () => {
              const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([0, 153, 154]), "includes", [v_delta_x]));
              return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => {
                const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([0, 153, 154]), "includes", [v_delta_y]));
                return _p$32;
              }), () => {
                const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_delta_x, 0);
                return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$32, () => {
                  const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_delta_y, 0);
                  return _p$33;
                });
              });
            });
          }))) {
            return false;
          }
          const _p$30 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0)))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(1)))}`;
          const v_vertex = _p$30;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_path_vertices, "has", [v_vertex]))) {
            return false;
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_path_vertices, "add", [v_vertex]);
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index$2.val, 0);
          const v_is_endpoint = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => {
            const _tmp$9 = v_index$2.val;
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$32);
            return _p$33;
          });
          let v_endpoint_id;
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index$2.val, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
            v_endpoint_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from");
          } else {
            const _tmp$9 = v_index$2.val;
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$33);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
              v_endpoint_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to");
            } else {
              v_endpoint_id = _M0FP36vectie14moontown_2dweb6bridge11null__value;
            }
          }
          const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_physical_vertices, "has", [v_vertex]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_physical_vertices, "set", [v_vertex, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_physical_vertices, "get", [v_vertex]), "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "isEndpoint", _1: v_is_endpoint }, { _0: "endpointId", _1: v_endpoint_id }], 2))]);
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index$2.val, 0, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
            const _p$35 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, _M0FP36vectie14moontown_2dweb6bridge4text(0)))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, _M0FP36vectie14moontown_2dweb6bridge4text(1)))}`;
            const v_previous_vertex = _p$35;
            let v_segment;
            const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_previous_vertex, v_vertex, "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
              const _p$37 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_previous_vertex)}|${_M0FP36vectie14moontown_2dweb6bridge4text(v_vertex)}`;
              v_segment = _p$37;
            } else {
              const _p$37 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_vertex)}|${_M0FP36vectie14moontown_2dweb6bridge4text(v_previous_vertex)}`;
              v_segment = _p$37;
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_physical_segments, "has", [v_segment]))) {
              return false;
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_physical_segments, "add", [v_segment]);
          }
          continue;
        }
        const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_from.val, "xMillis"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
          const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_from.val, "yMillis"));
          return _p$26;
        }), () => {
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_p$26)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_to.val, "xMillis"));
          return _p$27;
        }), () => {
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_p$26)), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_to.val, "yMillis"));
          return _p$27;
        }))) {
          return false;
        }
        const v_from_point = _M0FP36vectie14moontown_2dweb6bridge4call(v_points.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from")]);
        const v_to_point = _M0FP36vectie14moontown_2dweb6bridge4call(v_points.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to")]);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([v_from_point, v_to_point]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
        const _p$26 = (v_rank, v_point) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_rank, _M0FP36vectie14moontown_2dweb6bridge3get(v_confidence_rank, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "semanticEvidence"), "confidence")))]);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_known_endpoint_confidence = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "reduce", [_p$26, _p$27]);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_known_endpoint_confidence, 0, ">=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => {
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_confidence_rank, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "confidence"))), v_known_endpoint_confidence, "<");
          return _p$29;
        }))) {
          return false;
        }
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_previous_to = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$29);
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "bridgeSpans"));
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$10) {
            const item_24871 = _bind$11[_$2];
            const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "fromIndex")]));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$30, () => {
              const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "toIndex")]));
              return _p$31;
            }), () => {
              const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "fromIndex"), 0, "<");
              return _p$31;
            }), () => {
              const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "fromIndex"), _M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "toIndex"), ">=");
              return _p$31;
            }), () => {
              const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "toIndex"), _M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length"), ">=");
              return _p$31;
            }), () => {
              const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "fromIndex"), v_previous_to.val, "<=");
              return _p$31;
            }))) {
              return false;
            }
            v_previous_to.val = _M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "toIndex");
            v_previous_to.val;
            v_bridge_count.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_bridge_count.val, 1);
            v_bridge_count.val;
            const _tmp$11 = v_bridge_span_vertex_count.val;
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "toIndex")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_24871, "fromIndex"));
            v_bridge_span_vertex_count.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _M0FP36vectie14moontown_2dweb6bridge3add(_p$31, 1));
            v_bridge_span_vertex_count.val;
            _tmp$10 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_edge_ids, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "id")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_endpoint_pairs, "add", [v_endpoint_pair]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_graph_nodes, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_graph_nodes, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to")]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connect, [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from"), _M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to")]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connect, [_M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "to"), _M0FP36vectie14moontown_2dweb6bridge3get(item_21886, "from")]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_declared_routing_nodes);
    const _bind$10 = _bind$9.len;
    const _bind$11 = _bind$9.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$10) {
        const item_25506 = _bind$11[_];
        const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_graph_nodes, "has", [item_25506]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
          return false;
        }
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_index$2 = 0;
    let first_25613 = true;
    while (true) {
      if (first_25613) {
        first_25613 = false;
      } else {
        v_index$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_index$2, 1);
        v_index$2;
      }
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index$2, _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val, "edges"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        break;
      }
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_index$2]);
      const _p$22 = "0";
      const _p$23 = `edge-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "padStart", [3, _p$22]))}`;
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_edge_ids, "has", [_p$23]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
        return false;
      }
      continue;
    }
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_physical_vertices, "values", []));
    const _bind$13 = _bind$12.len;
    const _bind$14 = _bind$12.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$13) {
        const item_25782 = _bind$14[_];
        _L: {
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_25782, "length"), 1, "<=");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
            break _L;
          }
          const _p$22 = (v_use) => {
            const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_use, "isEndpoint"));
            return _p$23;
          };
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(item_25782, "some", [_p$22]))) {
            return false;
          }
          const _p$23 = (v_use) => {
            const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_use, "endpointId"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_25782, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "endpointId"));
            return _p$24;
          };
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(item_25782, "some", [_p$23]))) {
            return false;
          }
          break _L;
        }
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_point_degree_counts = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "1", _1: 0 }, { _0: "2", _1: 0 }, { _0: "3", _1: 0 }, { _0: "4", _1: 0 }], 4));
    const v_unrepresented_verified_arms = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "points"));
    const _bind$16 = _bind$15.len;
    const _bind$17 = _bind$15.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$16) {
        const item_26096 = _bind$17[_];
        const v_degree = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_26096, "id")]), "size"), () => 0);
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_degree, 1, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => {
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_degree, _M0FP36vectie14moontown_2dweb6bridge3get(item_26096, "externalArms"), ">");
          return _p$22;
        }), () => {
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_degree, 4, ">");
          return _p$22;
        }))) {
          return false;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_point_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(v_degree), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_point_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(v_degree)), 1));
        const _tmp$12 = v_unrepresented_verified_arms.val;
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_26096, "externalArms")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_degree);
        v_unrepresented_verified_arms.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$12, _p$22);
        v_unrepresented_verified_arms.val;
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_point_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 22);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_point_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(2)), 76);
      return _p$22;
    }), () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_point_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(3)), 46);
      return _p$22;
    }), () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_point_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(4)), 1);
      return _p$22;
    }), () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_unrepresented_verified_arms.val, _M0FP36vectie14moontown_2dweb6bridge3get(v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val, "unrepresentedVerifiedArms"));
      return _p$22;
    }))) {
      return false;
    }
    const v_routing_degree_counts = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "3", _1: 0 }, { _0: "4", _1: 0 }], 2));
    const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_routing_nodes.val);
    const _bind$19 = _bind$18.len;
    const _bind$20 = _bind$18.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$19) {
        const item_26678 = _bind$20[_];
        const v_degree = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_26678, "id")]), "size"), () => 0);
        const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_degree, 3);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$22, () => {
          const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_degree, 4);
          return _p$23;
        }))) {
          return false;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_routing_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(v_degree), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_routing_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(v_degree)), 1));
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_routing_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(3)), 36);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_routing_degree_counts, _M0FP36vectie14moontown_2dweb6bridge4text(4)), 2);
      return _p$23;
    }))) {
      return false;
    }
    let v_components = 0;
    const v_visited = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_graph_nodes);
    const _bind$22 = _bind$21.len;
    const _bind$23 = _bind$21.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$22) {
        const item_27002 = _bind$23[_];
        _L: {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_visited, "has", [item_27002]))) {
            break _L;
          }
          v_components = _M0FP36vectie14moontown_2dweb6bridge3add(v_components, 1);
          v_components;
          const v_pending = _M0FP36vectie14moontown_2dweb6bridge4list([item_27002]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_visited, "add", [item_27002]);
          let v_index$3 = 0;
          let first_27148 = true;
          while (true) {
            if (first_27148) {
              first_27148 = false;
            } else {
              v_index$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_index$3, 1);
              v_index$3;
            }
            const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index$3, _M0FP36vectie14moontown_2dweb6bridge3get(v_pending, "length"), "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
              break;
            }
            const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_adjacency, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_pending, _M0FP36vectie14moontown_2dweb6bridge4text(v_index$3))]), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
            const _bind$25 = _bind$24.len;
            const _bind$26 = _bind$24.buf;
            let _tmp$14 = 0;
            while (true) {
              const _$2 = _tmp$14;
              if (_$2 < _bind$25) {
                const item_27212 = _bind$26[_$2];
                const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_visited, "has", [item_27212]));
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_visited, "add", [item_27212]);
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_pending, "push", [item_27212]);
                }
                _tmp$14 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            continue;
          }
          break _L;
        }
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_exact_preview_graph_metrics.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "previewGraph"), "metrics"), _M0FP36vectie14moontown_2dweb6bridge3get(v_graph_nodes, "size"), v_components]), () => {
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "previewGraph"), "metrics"), "bridges"), v_bridge_count.val);
      return _p$23;
    }), () => {
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "previewGraph"), "metrics"), "bridgeSpanVertices"), v_bridge_span_vertex_count.val);
      return _p$23;
    }), () => {
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "previewGraph"), "metrics"), "sourceSegments"), _M0FP36vectie14moontown_2dweb6bridge3get(v_physical_segments, "size"));
      return _p$23;
    });
  };
  v_validate_preview_graph.val = _p$15;
  const _p$16 = (v_snapshot) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_wenyu_reference_intersection_points.val, [v_snapshot]), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_preview_graph.val, [v_snapshot]));
  v_validate_wenyu_reference_intersections.val = _p$16;
  const _p$17 = () => {
    const v_snapshot = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersections");
    const v_points_valid = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_wenyu_reference_intersection_points.val, [v_snapshot]);
    const v_graph_valid = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_points_valid, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_preview_graph.val, [v_snapshot]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionsValidated", v_points_valid);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersectionPreviewGraphValidated", v_graph_valid);
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_points_valid);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__wenyuReferenceIntersections", _M0FP36vectie14moontown_2dweb6bridge11null__value);
    }
    return v_graph_valid;
  };
  v_accept_wenyu_reference_intersections.val = _p$17;
  const _p$18 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadJsonGlobal"), [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "WENYU_REFERENCE_INTERSECTIONS_SNAPSHOT")]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4088State__0(_cont_param, v_accept_wenyu_reference_intersections));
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
      return _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4088State__0(_payload, v_accept_wenyu_reference_intersections));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_load_wenyu_reference_intersections.val = _p$18;
  const _p$19 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "refreshTextSnapshot"), [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "WENYU_TOWN_MODULES_SNAPSHOT")]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4238State__0(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4238State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_load_wenyu_town_modules.val = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_digest = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "refreshTextSnapshot"), [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "KNOWLEDGE_DOMAIN_CATALOG_SNAPSHOT")]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS872(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4378State__1(_cont_param, v_digest, _cont, _err_cont));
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
      return _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initializeN16_2aasync__driverS872(new _M0DTP36vectie14moontown_2dweb22runtime__snapshots__js64_24vectie_2fmoontown_2dweb_2fruntime__snapshots__js_2einitializeL5StateS4378State__1(_payload, v_digest, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_load_knowledge_domain_catalog.val = _p$20;
  v_refresh_in_flight.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__m_e_t_r_i_c_s.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "intersections", _1: 338 }, { _0: "routingNodes", _1: 157 }, { _0: "totalNodes", _1: 495 }, { _0: "edges", _1: 775 }, { _0: "components", _1: 11 }, { _0: "cycleRank", _1: 291 }, { _0: "bridges", _1: 22 }, { _0: "bridgeSpanVertices", _1: 59 }, { _0: "t", _1: 181 }, { _0: "cross", _1: 57 }, { _0: "complex", _1: 100 }, { _0: "high", _1: 153 }, { _0: "medium", _1: 121 }, { _0: "review", _1: 64 }], 14))]);
  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "points", _1: 145 }, { _0: "tJunctions", _1: 84 }, { _0: "crossIntersections", _1: 55 }, { _0: "complexIntersections", _1: 6 }, { _0: "high", _1: 31 }, { _0: "medium", _1: 62 }, { _0: "review", _1: 52 }], 7))]);
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _p$21 = "exact-seed 8-neighbor source-skeleton geodesics, unique-segment union, degree-not-two routing-node compression";
  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "method", _1: _p$21 }, { _0: "nodes", _1: 145 }, { _0: "routingNodes", _1: 38 }, { _0: "totalGraphNodes", _1: 183 }, { _0: "edges", _1: 216 }, { _0: "components", _1: 1 }, { _0: "cycleRank", _1: 34 }, { _0: "terminalsOmitted", _1: 160 }, { _0: "unrepresentedVerifiedArms", _1: 193 }, { _0: "bridges", _1: 5 }, { _0: "bridgeEvidenceVertices", _1: 66 }, { _0: "bridgeSpanVertices", _1: 68 }, { _0: "sourceSegments", _1: 14141 }, { _0: "enclosedBlocks", _1: 34 }, { _0: "waterConflicts", _1: 0 }], 15))]);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownRefreshRuntimeSnapshots", v_refresh_runtime_snapshots.val);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "runtimeRefreshIntervalMs", _1: v_runtime_refresh_interval_ms.val }, { _0: "refreshRuntimeSnapshots", _1: v_refresh_runtime_snapshots.val }, { _0: "startRuntimeSnapshotRefresh", _1: v_start_runtime_snapshot_refresh.val }, { _0: "loadWenyuReferenceLabels", _1: v_load_wenyu_reference_labels.val }, { _0: "indexWenyuReferenceBuildingComponents", _1: v_index_wenyu_reference_building_components.val }, { _0: "loadWenyuReferenceBuildings", _1: v_load_wenyu_reference_buildings.val }, { _0: "loadWenyuReferenceRoads", _1: v_load_wenyu_reference_roads.val }, { _0: "validateEnergyValleyOsmBlockGraph", _1: v_validate_energy_valley_osm_block_graph.val }, { _0: "acceptEnergyValleyOsmBlockGraph", _1: v_accept_energy_valley_osm_block_graph.val }, { _0: "loadEnergyValleyOsmBlockGraph", _1: v_load_energy_valley_osm_block_graph.val }, { _0: "validateWenyuReferenceIntersectionPoints", _1: v_validate_wenyu_reference_intersection_points.val }, { _0: "validateWenyuReferenceIntersections", _1: v_validate_wenyu_reference_intersections.val }, { _0: "acceptWenyuReferenceIntersections", _1: v_accept_wenyu_reference_intersections.val }, { _0: "loadWenyuReferenceIntersections", _1: v_load_wenyu_reference_intersections.val }, { _0: "loadWenyuTownModules", _1: v_load_wenyu_town_modules.val }, { _0: "loadKnowledgeDomainCatalog", _1: v_load_knowledge_domain_catalog.val }], 16));
}

const townModule = _M0FP36vectie14moontown_2dweb22runtime__snapshots__js10initialize({"ENERGY_VALLEY_OSM_BLOCK_GRAPH_SNAPSHOT": townImport0["ENERGY_VALLEY_OSM_BLOCK_GRAPH_SNAPSHOT"], "WENYU_REFERENCE_BUILDINGS_SNAPSHOT": townImport0["WENYU_REFERENCE_BUILDINGS_SNAPSHOT"], "RUNTIME_TEXT_SNAPSHOTS": townImport0["RUNTIME_TEXT_SNAPSHOTS"], "WENYU_REFERENCE_INTERSECTIONS_SNAPSHOT": townImport0["WENYU_REFERENCE_INTERSECTIONS_SNAPSHOT"], "WENYU_REFERENCE_LABELS_SNAPSHOT": townImport0["WENYU_REFERENCE_LABELS_SNAPSHOT"], "WENYU_REFERENCE_ROADS_SNAPSHOT": townImport0["WENYU_REFERENCE_ROADS_SNAPSHOT"], "WENYU_TOWN_MODULES_SNAPSHOT": townImport0["WENYU_TOWN_MODULES_SNAPSHOT"], "KNOWLEDGE_DOMAIN_CATALOG_SNAPSHOT": townImport0["KNOWLEDGE_DOMAIN_CATALOG_SNAPSHOT"], "loadJsonGlobal": townImport1["loadJsonGlobal"], "refreshTextSnapshot": townImport1["refreshTextSnapshot"]});
export const runtimeRefreshIntervalMs = townModule["runtimeRefreshIntervalMs"];
export const refreshRuntimeSnapshots = townModule["refreshRuntimeSnapshots"];
export const startRuntimeSnapshotRefresh = townModule["startRuntimeSnapshotRefresh"];
export const loadWenyuReferenceLabels = townModule["loadWenyuReferenceLabels"];
export const indexWenyuReferenceBuildingComponents = townModule["indexWenyuReferenceBuildingComponents"];
export const loadWenyuReferenceBuildings = townModule["loadWenyuReferenceBuildings"];
export const loadWenyuReferenceRoads = townModule["loadWenyuReferenceRoads"];
export const validateEnergyValleyOsmBlockGraph = townModule["validateEnergyValleyOsmBlockGraph"];
export const acceptEnergyValleyOsmBlockGraph = townModule["acceptEnergyValleyOsmBlockGraph"];
export const loadEnergyValleyOsmBlockGraph = townModule["loadEnergyValleyOsmBlockGraph"];
export const validateWenyuReferenceIntersectionPoints = townModule["validateWenyuReferenceIntersectionPoints"];
export const validateWenyuReferenceIntersections = townModule["validateWenyuReferenceIntersections"];
export const acceptWenyuReferenceIntersections = townModule["acceptWenyuReferenceIntersections"];
export const loadWenyuReferenceIntersections = townModule["loadWenyuReferenceIntersections"];
export const loadWenyuTownModules = townModule["loadWenyuTownModules"];
export const loadKnowledgeDomainCatalog = townModule["loadKnowledgeDomainCatalog"];
