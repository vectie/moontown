// Generated from src/ui/town-web/region_map_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./viewer-ui.js"
import * as townImport1 from "./region-scene.js"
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
function _M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2098State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2098State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2098State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2098State__1.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2148State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2148State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS793(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS793(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS793(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS812(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS812(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS812(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS842(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS842(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS842(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS842(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS842(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
}
function _M0FP36vectie14moontown_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moontown_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moontown_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moontown_2dweb15region__map__js10initializeN16_2aasync__driverS875(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_callbacks = _State_0._6;
      const v_id = _State_0._5;
      const v_select_site = _State_0._4;
      const v_hooks = _State_0._3;
      const v_select = _State_0._2;
      const v_dialog = _State_0._1;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_hooks.val, v_callbacks);
        return _p$3;
      }))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_select.val, "disabled", false);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_select_site.val, [v_id]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "dataset");
      const _p$3 = "ready";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "state", _p$3);
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const v_callbacks = _State_1._8;
      const v_id = _State_1._7;
      const v_open_region = _State_1._6;
      const v_select_site = _State_1._5;
      const v_hooks = _State_1._4;
      const v_status = _State_1._3;
      const v_select = _State_1._2;
      const v_dialog = _State_1._1;
      const _cont_param = _State_1._0;
      if (_cont_param.$tag === 1) {
        const _Ok = _cont_param;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2098State__0(undefined, v_dialog, v_select, v_hooks, v_select_site, v_id, v_callbacks);
          continue;
        }
      } else {
        const _Err = _cont_param;
        const _failure = _Err._0;
        const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
          const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_hooks.val, v_callbacks);
          return _p$3;
        }))) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _tmp$3 = v_status.val;
        const _p$3 = "项目分布载入失败";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$3);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$4 = "button";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "createElement", [_p$4]);
        let v_retry;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_retry = _ok._0;
        } else {
          return _bind$3;
        }
        const _p$5 = "重试";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "textContent", _p$5);
        const _p$6 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_region.val, [v_id, v_callbacks]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "onclick", _p$6);
        const _tmp$5 = v_status.val;
        const _p$7 = " ";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "append", [_p$7, v_retry]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [_failure]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb15region__map__js10initializeN16_2aasync__driverS876(_state) {
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb15region__map__js10initialize(bindings) {
  const v_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_canvas = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ctx = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_select = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_study = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_street = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_scale = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pending = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_hits = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_hooks = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_resize = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_base = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_traffic_canvas = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ground_ctx = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_traffic_ctx = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_moving = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_motion_timer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paused = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_selection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_unit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspect = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_unit_list = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_unit_info = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_unit_sources = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_unit_title = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fitted = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_origin_focus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_camera = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_clamp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_animate_traffic = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_repaint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frame_site = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_position_names = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_facade_names = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_unit_name = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspect_unit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_select_site = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_zoom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_setup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_open_region = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = () => {
    v_frame.val = 0;
    v_frame.val;
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$3, () => {
      const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_scene.val);
      return _p$4;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "paintScene");
    const _tmp$3 = v_ground_ctx.val;
    const _tmp$4 = v_ctx.val;
    const _tmp$5 = v_scene.val;
    const object_783 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_783, v_camera.val]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_783, "selected", v_selection.val);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_783, "unit", v_unit.val);
    const v_result = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _tmp$4, _tmp$5, object_783]);
    v_hits.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_result, "hits");
    v_hits.val;
    v_moving.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_result, "moving");
    v_moving.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate_traffic.val, []);
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(70) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
    const v_dist = _p$4;
    const v_decade = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [10, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "log10", [v_dist])])]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([5, 2, 1]);
    const _p$5 = (v_n) => {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_n) * _M0FP36vectie14moontown_2dweb6bridge6number(v_decade);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$6, v_dist, "<=");
      return _p$7;
    };
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "find", [_p$5]), () => 1)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_decade);
    const v_m = _p$6;
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scale.val, "style");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_m) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
    const _p$8 = "px";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "width", _M0FP36vectie14moontown_2dweb6bridge3add(_p$7, _p$8));
    const _tmp$8 = v_scale.val;
    let _tmp$9;
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_m, 1000, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_m) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
      const _p$11 = " km";
      _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$10, _p$11);
    } else {
      const _p$10 = " m";
      _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(v_m, _p$10);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "textContent", _tmp$9);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "dataset"), "zoom", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"), "toFixed", [3]));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_paint.val = _p$2;
  const _p$3 = () => {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_motion_timer.val]);
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$4, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden")))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = ".town-studio-dialog[open]";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$5]))) {
      v_motion_timer.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setTimeout"), [v_animate_traffic.val, 450]);
      v_motion_timer.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "paintTraffic");
    const _tmp$4 = v_traffic_ctx.val;
    const _tmp$5 = v_moving.val;
    const _tmp$6 = v_camera.val;
    let _tmp$7;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val)) {
      _tmp$7 = 0;
    } else {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("performance"), "now", [])) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
      _tmp$7 = _p$6;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _tmp$5, _tmp$6, _tmp$7]);
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_moving.val, "length")))) {
      v_motion_timer.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setTimeout"), [v_animate_traffic.val, 80]);
      v_motion_timer.val;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_animate_traffic.val = _p$3;
  const _p$4 = () => {
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_frame.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open")))) {
      v_frame.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_paint.val]);
      v_frame.val;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_repaint.val = _p$4;
  const _p$5 = () => {
    const v_b = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_scene.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "clientWidth"));
      return _p$7;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    v_b.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "sites"), "get", [v_selection.val]), "b"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "boundsAll"));
    const group_1801 = v_camera.val;
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(group_1801, "w");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(group_1801, "h");
    const v_fraction = _M0FP36vectie14moontown_2dweb6bridge5truth(v_selection.val) ? 0.7 : 0.89;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b.val, "right")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b.val, "left"));
    const _p$9 = _tmp$4 / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [100, _p$8]));
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) - _M0FP36vectie14moontown_2dweb6bridge6number(142);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b.val, "bottom")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b.val, "top"));
    const _p$13 = _tmp$6 / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [85, _p$12]));
    const v_room = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [0.01, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [_p$9, _p$13])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_camera.val, "z", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clamp.val, [v_room, 0.008, 3.2]));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_camera.val, "x", _M0FP36vectie14moontown_2dweb6bridge3get(v_b.val, "x"));
    const _tmp$8 = v_camera.val;
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b.val, "y"));
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(12) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
    const _p$15 = _tmp$9 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "y", _p$15);
    v_fitted.val = true;
    v_fitted.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_repaint.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_frame_site.val = _p$5;
  const _p$6 = (v_o) => {
    const v_legal = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "info"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "id"))), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_legal)) {
      let _tmp$2;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$7 = "^\\d+$";
      const _p$8 = "";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$7, _p$8]), "test", [v_legal]))) {
        const _p$9 = " 号楼";
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_legal, _p$9);
      } else {
        _tmp$2 = v_legal;
      }
      return _tmp$2;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "tile"))) {
      let _tmp$2;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "id");
      const _p$7 = "center-";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "startsWith", [_p$7]))) {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "id");
        const _p$8 = "-";
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "split", [_p$8]), _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$9 = " 号楼";
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$9);
      } else {
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "site"), "name");
      }
      return _tmp$2;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "id");
    const _p$7 = "xingke/东组团/西南配套";
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$7);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
      const _p$9 = "东组团 · 西南楼体";
      return _p$9;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "id");
    const _p$9 = "xingke/西组团/东侧配套";
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$9);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      const _p$11 = "西组团 · 东侧楼体";
      return _p$11;
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "id");
    const _p$11 = "/";
    const v_bits = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "split", [_p$11]);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_bits, "length"), 1, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
      const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(v_bits, "slice", [_p$13]);
      const _p$14 = " · ";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "join", [_p$14]);
    } else {
      const _p$13 = "研究楼体 ";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "id");
      const _p$14 = "-";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "split", [_p$14]);
      const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$13, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "at", [_p$15]));
      const _p$16 = " · ";
      return _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$16), _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "block"));
    }
  };
  v_unit_name.val = _p$6;
  const _p$7 = (v_id) => {
    v_unit.val = v_id;
    v_unit.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_unit_list.val, "value", v_id);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "items");
    const _p$8 = (v_v) => {
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "id"), v_id);
      return _p$9;
    };
    const v_o = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$8]);
    const _tmp$3 = v_unit_info.val;
    const _p$9 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$9);
    const _tmp$4 = v_unit_title.val;
    let _tmp$5;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_o)) {
      _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_unit_name.val, [v_o]);
    } else {
      const _p$10 = "建筑资料";
      _tmp$5 = _p$10;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _tmp$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_o)) {
      const group_3267 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "info"), _M0FP36vectie14moontown_2dweb6bridge4text(v_id)), () => {
        const _p$10 = "";
        const _p$11 = "local";
        const _p$12 = "landmark-study";
        return _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _p$11, _p$12]);
      });
      const v_p = _M0FP36vectie14moontown_2dweb6bridge3get(group_3267, "1");
      const v_f = _M0FP36vectie14moontown_2dweb6bridge3get(group_3267, "2");
      const _tmp$6 = v_unit_info.val;
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_position_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_p));
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_facade_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_f));
      let _tmp$9;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "h"))) {
        const _p$10 = "模型高 ";
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$10, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "h"), "toFixed", [1])]));
        const _p$11 = " m";
        _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$11);
      } else {
        const _p$10 = "";
        _tmp$9 = _p$10;
      }
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _tmp$8, _tmp$9]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
      const _p$10 = " · ";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "textContent", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "join", [_p$10]));
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_repaint.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_inspect_unit.val = _p$7;
  const _p$8 = (v_id, arg_1) => {
    const group_3550 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_fit = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_3550, "fit"), () => true);
    const v_building = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_3550, "building"), () => {
      const _p$9 = "";
      return _p$9;
    });
    const v_site = _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "sites"), "get", [v_id]);
    v_selection.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "id"), () => {
      const _p$9 = "";
      return _p$9;
    });
    v_selection.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_select.val, "value", v_selection.val);
    const _tmp$2 = v_study.val;
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_site);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "hidden", _p$9);
    const _tmp$3 = v_street.val;
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_hooks.val, "canEnter", [v_selection.val]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$10);
    const _tmp$4 = v_inspect.val;
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_site);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", _p$11);
    const _tmp$5 = v_unit_list.val;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
    const _p$12 = "选择楼体";
    const _p$13 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$12, _p$13])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_unit_sources.val, "replaceChildren", []);
    let v_members;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "host"))) {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "hosts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "host")]));
      const _p$14 = (v_k) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "sites"), "get", [v_k]), "items");
      v_members = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "flatMap", [_p$14]);
    } else {
      v_members = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "items"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_members);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$4) {
        const item_3986 = _bind$5[_];
        _M0FP36vectie14moontown_2dweb6bridge4call(v_unit_list.val, "append", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_unit_name.val, [item_3986]), _M0FP36vectie14moontown_2dweb6bridge3get(item_3986, "id")])]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "refs"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])), "entries", []));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$7) {
        const item_4060 = _bind$8[_];
        const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_4060, "0");
        const v_k = _M0FP36vectie14moontown_2dweb6bridge3get(item_4060, "1");
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$14 = "a";
        const v_a = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "createElement", [_p$14]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "href", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "sources"), _M0FP36vectie14moontown_2dweb6bridge4text(v_k)));
        const _p$15 = "资料 ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_p$15, _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)));
        const _p$16 = "_blank";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "target", _p$16);
        const _p$17 = "noopener";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "rel", _p$17);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_unit_sources.val, "append", [v_a]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_site, () => {
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "refs"));
      return _p$14;
    }))) {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$14 = "button";
      const v_a = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "createElement", [_p$14]);
      const _p$15 = "建筑研究";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "textContent", _p$15);
      const _p$16 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_hooks.val, "study", [v_selection.val]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "onclick", _p$16);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_unit_sources.val, "append", [v_a]);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inspect_unit.val, [v_building]);
    const _tmp$9 = v_inspect.val;
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_building);
    const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "open", _p$15);
    let v_label;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "host"))) {
      const _p$16 = "入驻园区";
      v_label = _p$16;
    } else {
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "method");
      const _p$16 = "campus";
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$16);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        const _p$18 = "园区定位 · 方案楼位";
        v_label = _p$18;
      } else {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "method");
        const _p$18 = "parcels";
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$18);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
          const _p$20 = "按分区定位 · 方案楼位";
          v_label = _p$20;
        } else {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "method");
          const _p$20 = "numbered";
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$20);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
            const _p$22 = "按楼号定位 · 方案楼位";
            v_label = _p$22;
          } else {
            const _p$22 = "";
            v_label = _p$22;
          }
        }
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "textContent", v_label);
    const _tmp$10 = v_status.val;
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_label);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "hidden", _p$16);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "dataset"), "project", v_selection.val);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_hooks.val, "selected", [v_selection.val]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fit)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_frame_site.val, []);
    } else {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_repaint.val, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_select_site.val = _p$8;
  const _p$9 = (v_factor, arg_1, arg_2) => {
    const v_sx = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "w")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _p$10;
    });
    const v_sy = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "h")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _p$10;
    });
    const v_old = _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z");
    const _tmp$2 = v_camera.val;
    const _tmp$3 = v_clamp.val;
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_old) * _M0FP36vectie14moontown_2dweb6bridge6number(v_factor);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "z", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$10, 0.008, 5]));
    const _tmp$4 = v_camera.val;
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "x");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sx);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "w")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$12 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(1) / _M0FP36vectie14moontown_2dweb6bridge6number(v_old);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(1) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
    const _p$15 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
    const _p$16 = _tmp$7 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$16));
    const _tmp$9 = v_camera.val;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "y");
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sy);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "h")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$18 = _tmp$11 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(1) / _M0FP36vectie14moontown_2dweb6bridge6number(v_old);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(1) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
    const _p$21 = _tmp$13 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$20);
    const _p$22 = _tmp$12 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$22));
    v_fitted.val = false;
    v_fitted.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_repaint.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_zoom.val = _p$9;
  const _p$10 = () => {
    const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_motion = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_motion_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$11 = (v_parent, v_label, v_icon, v_run) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$12 = "button";
      const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$12]);
      const _p$13 = "button";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "type", _p$13);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "title", v_label);
      const _p$14 = "aria-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$14, v_label]);
      const _p$15 = "plus";
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_icon, _p$15);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
        const _p$17 = "minus";
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_icon, _p$17);
        return _p$18;
      }))) {
        let _tmp$3;
        const _p$17 = "plus";
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_icon, _p$17);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
          const _p$19 = "＋";
          _tmp$3 = _p$19;
        } else {
          const _p$19 = "−";
          _tmp$3 = _p$19;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "textContent", _tmp$3);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon"), [v_icon])]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "onclick", v_run);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "append", [v_b]);
      return v_b;
    };
    v_button.val = _p$11;
    const _p$12 = () => {
      let v_label;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val)) {
        const _p$13 = "继续车流";
        v_label = _p$13;
      } else {
        const _p$13 = "暂停车流";
        v_label = _p$13;
      }
      const _tmp$2 = v_motion.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon");
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val)) {
        const _p$13 = "play";
        _tmp$4 = _p$13;
      } else {
        const _p$13 = "pause";
        _tmp$4 = _p$13;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_motion.val, "title", v_label);
      const _tmp$5 = v_motion.val;
      const _p$13 = "aria-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$13, v_label]);
      const _tmp$6 = v_motion.val;
      const _p$14 = "aria-pressed";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "setAttribute", [_p$14, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_paused.val])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_motion_button.val = _p$12;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "link";
    const v_styles = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$13]);
    const _p$14 = "stylesheet";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_styles, "rel", _p$14);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$15 = "region-map.css";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_styles, "href", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$15, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "head"), "append", [v_styles]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "dialog";
    v_dialog.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$16]);
    v_dialog.val;
    const _tmp$5 = v_dialog.val;
    const _p$17 = "region-map";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "className", _p$17);
    const _tmp$6 = v_dialog.val;
    const _p$18 = "aria-label";
    const _p$19 = "未来科学城项目分布";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "setAttribute", [_p$18, _p$19]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$20 = "canvas";
    v_base.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "createElement", [_p$20]);
    v_base.val;
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$21 = "canvas";
    v_traffic_canvas.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "createElement", [_p$21]);
    v_traffic_canvas.val;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_base.val, v_traffic_canvas.val]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$4) {
        const item_5610 = _bind$5[_];
        const _p$22 = "aria-hidden";
        const _p$23 = "true";
        _M0FP36vectie14moontown_2dweb6bridge4call(item_5610, "setAttribute", [_p$22, _p$23]);
        const _p$24 = "region-plane";
        _M0FP36vectie14moontown_2dweb6bridge3put(item_5610, "className", _p$24);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = v_base.val;
    const _p$22 = "2d";
    v_ground_ctx.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "getContext", [_p$22, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "alpha", _1: false }], 1))]);
    v_ground_ctx.val;
    const _tmp$11 = v_traffic_canvas.val;
    const _p$23 = "2d";
    v_traffic_ctx.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "getContext", [_p$23]);
    v_traffic_ctx.val;
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "canvas";
    v_canvas.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "createElement", [_p$24]);
    v_canvas.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas.val, "tabIndex", 0);
    const _tmp$13 = v_canvas.val;
    const _p$25 = "aria-label";
    const _p$26 = "未来科学城项目分布，方向键移动，加减键缩放";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "setAttribute", [_p$25, _p$26]);
    const _tmp$14 = v_canvas.val;
    const _p$27 = "2d";
    v_ctx.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "getContext", [_p$27]);
    v_ctx.val;
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$28 = "header";
    const v_tools = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "createElement", [_p$28]);
    const _p$29 = "region-tools";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tools, "className", _p$29);
    const _tmp$16 = v_button.val;
    const _p$30 = "返回小镇";
    const _p$31 = "back";
    const _p$32 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "close", []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_tools, _p$30, _p$31, _p$32]);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$33 = "select";
    v_select.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "createElement", [_p$33]);
    v_select.val;
    const _tmp$18 = v_select.val;
    const _p$34 = "aria-label";
    const _p$35 = "定位项目";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "setAttribute", [_p$34, _p$35]);
    const _tmp$19 = v_select.val;
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
    const _p$36 = "未来科学城 · 全域";
    const _p$37 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "append", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$20, [_p$36, _p$37])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_tools, "append", [v_select.val]);
    const _tmp$21 = v_select.val;
    const _p$38 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_site.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_select.val, "value")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "onchange", _p$38);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$39 = "div";
    const v_actions = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "createElement", [_p$39]);
    const _p$40 = "region-actions";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_actions, "className", _p$40);
    const _tmp$23 = v_button.val;
    const _p$41 = "打开完整 3D";
    const _p$42 = "cube";
    const _p$43 = () => {
      const _tmp$24 = v_hooks.val;
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "items");
      const _p$44 = (v_o) => {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "id"), v_unit.val);
        return _p$45;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "study", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "find", [_p$44]), "site"), "id"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "sites"), "get", [v_selection.val]), "host")), () => v_selection.val), v_unit.val]);
    };
    v_study.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_actions, _p$41, _p$42, _p$43]);
    v_study.val;
    const _tmp$24 = v_button.val;
    const _p$44 = "进入街区";
    const _p$45 = "indoor";
    const _p$46 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_hooks.val, "enter", [v_selection.val]))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "close", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_street.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_actions, _p$44, _p$45, _p$46]);
    v_street.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_study.val, "hidden", _M0FP36vectie14moontown_2dweb6bridge3put(v_street.val, "hidden", true));
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$47 = "details";
    v_inspect.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "createElement", [_p$47]);
    v_inspect.val;
    const _tmp$26 = v_inspect.val;
    const _p$48 = "region-evidence";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "className", _p$48);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_inspect.val, "hidden", true);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$49 = "summary";
    const v_summary = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "createElement", [_p$49]);
    const _p$50 = "楼栋与资料";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_summary, "title", _p$50);
    const _p$51 = "aria-label";
    const _p$52 = "楼栋与资料";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_summary, "setAttribute", [_p$51, _p$52]);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon");
    const _p$53 = "sliders";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_summary, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$53])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_inspect.val, "append", [v_summary]);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$54 = "section";
    const v_panel = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "createElement", [_p$54]);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$55 = "strong";
    v_unit_title.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "createElement", [_p$55]);
    v_unit_title.val;
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$56 = "select";
    v_unit_list.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "createElement", [_p$56]);
    v_unit_list.val;
    const _tmp$32 = v_unit_list.val;
    const _p$57 = "aria-label";
    const _p$58 = "选择楼体";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "setAttribute", [_p$57, _p$58]);
    const _tmp$33 = v_unit_list.val;
    const _p$59 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inspect_unit.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_unit_list.val, "value")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "onchange", _p$59);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$60 = "p";
    v_unit_info.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "createElement", [_p$60]);
    v_unit_info.val;
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$61 = "nav";
    v_unit_sources.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "createElement", [_p$61]);
    v_unit_sources.val;
    const _tmp$36 = v_unit_sources.val;
    const _p$62 = "aria-label";
    const _p$63 = "项目依据";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "setAttribute", [_p$62, _p$63]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_panel, "append", [v_unit_title.val, v_unit_list.val, v_unit_info.val, v_unit_sources.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_inspect.val, "append", [v_panel]);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$64 = "small";
    v_status.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "createElement", [_p$64]);
    v_status.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "hidden", true);
    const _tmp$38 = v_status.val;
    const _p$65 = "region-status";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "className", _p$65);
    const _tmp$39 = v_status.val;
    const _p$66 = "role";
    const _p$67 = "status";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "setAttribute", [_p$66, _p$67]);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$68 = "nav";
    const v_zooms = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "createElement", [_p$68]);
    const _p$69 = "region-zoom";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_zooms, "className", _p$69);
    const _p$70 = "aria-label";
    const _p$71 = "地图视角";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_zooms, "setAttribute", [_p$70, _p$71]);
    const _tmp$41 = v_button.val;
    const _p$72 = "放大";
    const _p$73 = "plus";
    const _p$74 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_zoom.val, [1.6]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_zooms, _p$72, _p$73, _p$74]);
    const _tmp$42 = v_button.val;
    const _p$75 = "缩小";
    const _p$76 = "minus";
    const _p$77 = () => {
      const _tmp$43 = v_zoom.val;
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(1) / _M0FP36vectie14moontown_2dweb6bridge6number(1.6);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$78]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_zooms, _p$75, _p$76, _p$77]);
    const _tmp$43 = v_button.val;
    const _p$78 = "查看全域";
    const _p$79 = "fit";
    const _p$80 = () => {
      const _tmp$44 = v_select_site.val;
      const _p$81 = "";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [_p$81]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_zooms, _p$78, _p$79, _p$80]);
    const _tmp$44 = v_button.val;
    const _p$81 = "暂停车流";
    const _p$82 = "pause";
    const _p$83 = () => {
      const _p$84 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val);
      v_paused.val = _p$84;
      v_paused.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_motion_button.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate_traffic.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_motion.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_zooms, _p$81, _p$82, _p$83]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_motion_button.val, []);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$84 = "visibilitychange";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "addEventListener", [_p$84, v_animate_traffic.val]);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$85 = "footer";
    const v_footer = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "createElement", [_p$85]);
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$86 = "span";
    v_scale.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "createElement", [_p$86]);
    v_scale.val;
    const _tmp$48 = v_scale.val;
    const _p$87 = "region-scale";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "className", _p$87);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_footer, "append", [v_scale.val]);
    const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$88 = "span";
    const v_north = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$49, "createElement", [_p$88]);
    const _p$89 = "region-north";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_north, "className", _p$89);
    const _p$90 = "地理正北";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_north, "title", _p$90);
    const _p$91 = "aria-label";
    const _p$92 = "地理正北";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_north, "setAttribute", [_p$91, _p$92]);
    const _p$93 = "N";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_north, "textContent", _p$93);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_footer, "prepend", [v_north]);
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$94 = "a";
    const v_attribution = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "createElement", [_p$94]);
    const _p$95 = "© OpenStreetMap";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_attribution, "textContent", _p$95);
    const _p$96 = "https://www.openstreetmap.org/copyright";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_attribution, "href", _p$96);
    const _p$97 = "_blank";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_attribution, "target", _p$97);
    const _p$98 = "noopener";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_attribution, "rel", _p$98);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_footer, "append", [v_attribution]);
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$99 = "a";
    const v_sources = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "createElement", [_p$99]);
    const _p$100 = "建筑来源";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sources, "textContent", _p$100);
    const _p$101 = "https://docs.overturemaps.org/attribution/";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sources, "href", _p$101);
    const _p$102 = "_blank";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sources, "target", _p$102);
    const _p$103 = "noopener";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sources, "rel", _p$103);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_footer, "append", [v_sources]);
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$104 = "div";
    const v_hud = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "createElement", [_p$104]);
    const _p$105 = "region-head";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_hud, "className", _p$105);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_hud, "append", [v_tools, v_actions, v_inspect.val, v_status.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "append", [v_base.val, v_traffic_canvas.val, v_canvas.val, v_hud, v_zooms, v_footer]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "append", [v_dialog.val]);
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
    const _p$106 = "town-districts-ready";
    const _p$107 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"))) {
        const _tmp$54 = v_street.val;
        const _p$108 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_hooks.val, "canEnter", [v_selection.val]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$54, "hidden", _p$108);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$106, _p$107]);
    const _tmp$54 = v_dialog.val;
    const _p$108 = "close";
    const _p$109 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_frame.val)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("cancelAnimationFrame"), [v_frame.val]);
      }
      v_frame.val = 0;
      v_frame.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_motion_timer.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_resize.val, "disconnect", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_hooks.val, "closed", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_origin_focus.val, "isConnected"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_origin_focus.val, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "addEventListener", [_p$108, _p$109]);
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6global("ResizeObserver");
    const _p$110 = () => {
      const _p$111 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$111)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_camera.val, "w", _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "clientWidth"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_camera.val, "h", _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "clientHeight"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_camera.val, "ratio", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [2, _M0FP36vectie14moontown_2dweb6bridge6global("devicePixelRatio")]));
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_canvas.val, v_base.val, v_traffic_canvas.val]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$56 = 0;
      while (true) {
        const _ = _tmp$56;
        if (_ < _bind$7) {
          const item_10397 = _bind$8[_];
          const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$112 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "w")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "ratio"));
          _M0FP36vectie14moontown_2dweb6bridge3put(item_10397, "width", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$57, "round", [_p$112]));
          const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$113 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "h")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "ratio"));
          _M0FP36vectie14moontown_2dweb6bridge3put(item_10397, "height", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "round", [_p$113]));
          _tmp$56 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fitted.val)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_frame_site.val, []);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_repaint.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_resize.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$55, [_p$110]);
    v_resize.val;
    const _tmp$56 = v_canvas.val;
    const _p$111 = (v_e) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
      const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "getBoundingClientRect", []);
      const _tmp$57 = v_zoom.val;
      const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$59 = v_clamp.val;
      const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "deltaY"));
      let _tmp$61;
      const _p$112 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "deltaMode"), 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$112)) {
        _tmp$61 = 16;
      } else {
        _tmp$61 = 1;
      }
      const _p$113 = _tmp$60 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$61);
      const _p$114 = -_M0FP36vectie14moontown_2dweb6bridge6number(180);
      const _p$115 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [_p$113, _p$114, 180]));
      const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$115) * _M0FP36vectie14moontown_2dweb6bridge6number(0.004);
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "exp", [_p$116]);
      const _p$117 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "left"));
      const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "top"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_tmp$62, _p$117, _p$118]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$56, "onwheel", _p$111);
    const v_pointers = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_start = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_dragged = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _p$112 = (v_e) => {
      const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "getBoundingClientRect", []);
      const _p$113 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "left"));
      const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "top"));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$113, _p$114]);
    };
    const v_point = _p$112;
    const _p$113 = (v_ps) => {
      const _p$114 = (v_m, v_p) => {
        const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge3get(v_m, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$115 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0))) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ps, "length"));
        const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$57, _p$115);
        const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge3get(v_m, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ps, "length"));
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$58, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$59, _p$116)]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_ps, "reduce", [_p$114, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0])]);
    };
    const v_midpoint = _p$113;
    const _tmp$57 = v_canvas.val;
    const _p$114 = (v_e) => {
      const _p$115 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "button"), 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$115)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "setPointerCapture", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId")]);
      const v_p = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [v_e]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pointers, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId"), v_p]);
      const _p$116 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointers, "size"), 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$116)) {
        v_start.val = v_p;
        v_start.val;
        v_dragged.val = false;
        v_dragged.val;
      } else {
        v_dragged.val = true;
        v_dragged.val;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "onpointerdown", _p$114);
    const _tmp$58 = v_canvas.val;
    const _p$115 = (v_e) => {
      const _p$116 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_pointers, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId")]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$116)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_before = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_pointers, "values", [])])]));
      const v_p = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [v_e]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pointers, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId"), v_p]);
      const v_after = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_pointers, "values", [])])]));
      const _p$117 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_dragged.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$117, () => {
        const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_start.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _p$119 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_start.val, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const _p$120 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$59, "hypot", [_p$118, _p$119]), 4, "<");
        return _p$120;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_dragged.val = true;
      v_dragged.val;
      const v_a = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_midpoint, [v_before]);
      const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_midpoint, [v_after]);
      const _tmp$59 = v_camera.val;
      const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "x"));
      const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _p$119 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$118) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
      const _p$120 = _tmp$60 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$119);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "x", _p$120);
      const _tmp$61 = v_camera.val;
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "y"));
      const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _p$122 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$121) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
      const _p$123 = _tmp$62 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$122);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$61, "y", _p$123);
      v_fitted.val = false;
      v_fitted.val;
      const _p$124 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_after, "length"), 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$124)) {
        const _p$125 = (v_ps) => {
          const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$126 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_ps, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_ps, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge4text(0)));
          const _p$127 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_ps, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_ps, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$63, "hypot", [_p$126, _p$127]);
        };
        const v_span = _p$125;
        const _tmp$63 = v_zoom.val;
        const _p$126 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_span, [v_after])) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [1, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_span, [v_before])]));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_p$126]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_b])]));
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_repaint.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "onpointermove", _p$115);
    const _tmp$59 = v_canvas.val;
    const _p$116 = (v_e) => {
      const _p$117 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_pointers, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId")]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$117)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pointers, "delete", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId")]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_dragged.val, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_pointers, "size")), () => {
        const _p$118 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_scene.val);
        return _p$118;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const group_12262 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [v_e]);
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_12262, "0");
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_12262, "1");
      const _tmp$60 = v_hits.val;
      const _p$118 = (v_p) => {
        const _p$119 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "left"), ">=");
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$119, () => {
          const _p$120 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "right"), "<=");
          return _p$120;
        }), () => {
          const _p$120 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "top"), ">=");
          return _p$120;
        }), () => {
          const _p$120 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "bottom"), "<=");
          return _p$120;
        });
      };
      const v_label = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$60, "find", [_p$118]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_label)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_site.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_label, "id")]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "hitProject");
      const _tmp$62 = v_scene.val;
      const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$119 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "w")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$120 = _tmp$63 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$119);
      const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$120) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
      const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$121, _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "x"));
      const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
      const _p$122 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "h")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$123 = _tmp$65 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$122);
      const _p$124 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$123) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
      const v_hit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_tmp$62, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$64, _M0FP36vectie14moontown_2dweb6bridge3add(_p$124, _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "y"))])]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_hit)) {
        const _tmp$66 = v_select_site.val;
        const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge3get(v_hit, "id");
        const _p$125 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_selection.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_hit, "id"));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [_tmp$67, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fit", _1: _p$125 }, { _0: "building", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_hit, "unit") }], 2))]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "onpointerup", _p$116);
    const _tmp$60 = v_canvas.val;
    const _p$117 = (v_e) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pointers, "delete", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId")]);
      v_dragged.val = true;
      v_dragged.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$60, "onpointercancel", _p$117);
    const _tmp$61 = v_canvas.val;
    const _p$118 = (v_e) => {
      const _p$119 = _M0FP36vectie14moontown_2dweb6bridge6number(60) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "z"));
      const v_d = _p$119;
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
      const _p$120 = "+";
      const _p$121 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$62, _p$120);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$121, () => {
        const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
        const _p$122 = "=";
        const _p$123 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$63, _p$122);
        return _p$123;
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_zoom.val, [1.5]);
      } else {
        const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
        const _p$122 = "-";
        const _p$123 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$63, _p$122);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$123)) {
          const _tmp$64 = v_zoom.val;
          const _p$124 = _M0FP36vectie14moontown_2dweb6bridge6number(1) / _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [_p$124]);
        } else {
          const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
          const _p$124 = "Home";
          const _p$125 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$64, _p$124);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$125)) {
            const _tmp$65 = v_select_site.val;
            const _p$126 = "";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [_p$126]);
          } else {
            const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
            const _p$126 = "ArrowRight";
            const _p$127 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$65, _p$126);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$127)) {
              _M0FP36vectie14moontown_2dweb6bridge3put(v_camera.val, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "x"), v_d));
            } else {
              const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
              const _p$128 = "ArrowLeft";
              const _p$129 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$66, _p$128);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$129)) {
                const _tmp$67 = v_camera.val;
                const _p$130 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
                _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$67, "x", _p$130);
              } else {
                const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
                const _p$130 = "ArrowDown";
                const _p$131 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$67, _p$130);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$131)) {
                  _M0FP36vectie14moontown_2dweb6bridge3put(v_camera.val, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "y"), v_d));
                } else {
                  const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
                  const _p$132 = "ArrowUp";
                  const _p$133 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$68, _p$132);
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$133)) {
                    const _tmp$69 = v_camera.val;
                    const _p$134 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
                    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$69, "y", _p$134);
                  } else {
                    return _M0FP36vectie14moontown_2dweb6bridge7missing;
                  }
                }
              }
            }
          }
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
      const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
      const _p$122 = "Arrow";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$63, "startsWith", [_p$122]))) {
        v_fitted.val = false;
        v_fitted.val;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_repaint.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$61, "onkeydown", _p$118);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_setup.val = _p$10;
  const _p$11 = (v_id, v_callbacks) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    v_hooks.val = v_callbacks;
    v_hooks.val;
    const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_dialog.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_setup.val, []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
      v_origin_focus.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement");
      v_origin_focus.val;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dialog.val, "showModal", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_resize.val, "observe", [v_canvas.val]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_canvas.val, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
    }
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_scene.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "hidden", false);
      const _tmp$2 = v_status.val;
      const _p$15 = "正在载入项目分布…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "textContent", _p$15);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_select.val, "disabled", true);
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadScene"), [v_repaint.val]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        const _p$17 = (v_result) => {
          v_scene.val = v_result;
          v_scene.val;
          const _p$18 = "住宅";
          const _p$19 = "产业园";
          const _p$20 = "产业空间";
          const _p$21 = "地标";
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19, _p$20, _p$21]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$5 = 0;
          while (true) {
            const _ = _tmp$5;
            if (_ < _bind$5) {
              const item_13731 = _bind$6[_];
              const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
              const _p$22 = "optgroup";
              const v_group = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "createElement", [_p$22]);
              _M0FP36vectie14moontown_2dweb6bridge3put(v_group, "label", item_13731);
              const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "sites"), "values", []));
              const _bind$8 = _bind$7.len;
              const _bind$9 = _bind$7.buf;
              let _tmp$7 = 0;
              while (true) {
                const _$2 = _tmp$7;
                if (_$2 < _bind$8) {
                  const item_13893 = _bind$9[_$2];
                  const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_13893, "type"), item_13731);
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
                    _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "append", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_13893, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(item_13893, "id")])]);
                  }
                  _tmp$7 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _M0FP36vectie14moontown_2dweb6bridge4call(v_select.val, "append", [v_group]);
              _tmp$5 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "then", [_p$17]);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        const _p$18 = (v_error) => {
          v_pending.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
          v_pending.val;
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(v_error);
        };
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "catch", [_p$18]);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        v_pending.val = _tmp$7;
        v_pending.val;
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(v_pending.val, (_cont_param) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP36vectie14moontown_2dweb15region__map__js10initializeN16_2aasync__driverS876(new _M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2148State__0(_cont_param));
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
              _cont$2(_payload);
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
          return _M0FP36vectie14moontown_2dweb15region__map__js10initializeN16_2aasync__driverS876(new _M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2148State__0(_payload));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie14moontown_2dweb15region__map__js10initializeN16_2aasync__driverS875(new _M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2098State__1(_cont_param, v_dialog, v_select, v_status, v_hooks, v_select_site, v_open_region, v_id, v_callbacks));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
        return _M0FP36vectie14moontown_2dweb15region__map__js10initializeN16_2aasync__driverS875(new _M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2098State__1(_payload, v_dialog, v_select, v_status, v_hooks, v_select_site, v_open_region, v_id, v_callbacks));
      }
    } else {
      return _M0FP36vectie14moontown_2dweb15region__map__js10initializeN16_2aasync__driverS875(new _M0DTP36vectie14moontown_2dweb15region__map__js57_24vectie_2fmoontown_2dweb_2fregion__map__js_2einitializeL5StateS2098State__0(undefined, v_dialog, v_select, v_hooks, v_select_site, v_id, v_callbacks));
    }
  });
  v_open_region.val = _p$11;
  v_dialog.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_canvas.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_ctx.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_select.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_study.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_street.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_status.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_scale.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_scene.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_pending.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_frame.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_hits.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  v_hooks.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_resize.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_base.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_traffic_canvas.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_ground_ctx.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_traffic_ctx.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_moving.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  v_motion_timer.val = 0;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
  const _p$12 = "(prefers-reduced-motion: reduce)";
  v_paused.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$12]), "matches");
  const _p$13 = "";
  v_selection.val = _p$13;
  const _p$14 = "";
  v_unit.val = _p$14;
  v_inspect.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_unit_list.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_unit_info.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_unit_sources.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_unit_title.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_fitted.val = true;
  v_origin_focus.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_camera.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: 0 }, { _0: "y", _1: 0 }, { _0: "z", _1: 0.05 }, { _0: "w", _1: 1 }, { _0: "h", _1: 1 }, { _0: "ratio", _1: 1 }], 6));
  const _p$15 = (v_n, v_a, v_b) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_a, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_b, v_n])]);
  v_clamp.val = _p$15;
  const _p$16 = "按现状影像辨认轮廓";
  const _tmp$3 = { _0: "imagery-trace", _1: _p$16 };
  const _p$17 = "已按匹配轮廓修订";
  const _tmp$4 = { _0: "revised", _1: _p$17 };
  const _p$18 = "按影像重描外圈和中庭";
  const _tmp$5 = { _0: "court", _1: _p$18 };
  const _p$19 = "与参考轮廓较强重合";
  const _tmp$6 = { _0: "strong", _1: _p$19 };
  const _p$20 = "与参考轮廓部分重合";
  const _tmp$7 = { _0: "partial", _1: _p$20 };
  const _p$21 = "与参考轮廓吻合度低";
  const _tmp$8 = { _0: "weak", _1: _p$21 };
  const _p$22 = "未找到重合参考轮廓";
  const _tmp$9 = { _0: "none", _1: _p$22 };
  const _p$23 = "方案图配准";
  v_position_names.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "local", _1: _p$23 }], 8));
  const _p$24 = "研究推定";
  const _tmp$10 = { _0: "unidentified", _1: _p$24 };
  const _p$25 = "项目公布层数，窗墙推定";
  const _tmp$11 = { _0: "project-height", _1: _p$25 };
  const _p$26 = "有项目实景和设计资料";
  const _tmp$12 = { _0: "documented-family", _1: _p$26 };
  const _p$27 = "公开方案示意";
  const _tmp$13 = { _0: "design-study", _1: _p$27 };
  const _p$28 = "有该栋实景";
  const _tmp$14 = { _0: "identified-view", _1: _p$28 };
  const _p$29 = "专用建筑模型";
  v_facade_names.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, { _0: "landmark-study", _1: _p$29 }], 6));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "openRegion", _1: v_open_region.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb15region__map__js10initialize({meta: import.meta, "viewerIcon": townImport0["viewerIcon"], "loadScene": townImport1["loadScene"], "paintScene": townImport1["paintScene"], "hitProject": townImport1["hitProject"], "paintTraffic": townImport1["paintTraffic"]});
export const openRegion = townModule["openRegion"];
