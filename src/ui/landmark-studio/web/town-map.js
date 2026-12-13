// Generated from src/ui/town-web/town_map_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./town-camera.js?v=20"
import * as townImport1 from "./town-region.js"
import * as townImport2 from "./town-tiles.js"
import * as townImport3 from "./town-traffic.js"
import * as townImport4 from "./district-ground.js"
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
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5629_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
}
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5629_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__6.prototype.$tag = 6;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5588State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5588State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7208State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7208State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7358State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7358State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7538State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7538State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(item) ? item : f();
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS798(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS798(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS798(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS817(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS817(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS817(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS847(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS847(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS847(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS847(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS847(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS887(_state) {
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
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
    const _p$2 = "Landmark projection unavailable";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "error", [_p$2, _failure]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset");
    const _p$3 = "error";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "landmarkModels", _p$3);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$4 = "p";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "createElement", [_p$4]);
    let v_notice;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_notice = _ok._0;
    } else {
      return _bind$4;
    }
    const _p$5 = "town-landmark-error";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_notice, "className", _p$5);
    const _p$6 = "3D 地标未载入；原地图保留。刷新可重试。";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_notice, "textContent", _p$6);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "append", [v_notice]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS888(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_apply_map_route = _State_0._8;
        const v_directory_ready = _State_0._7;
        const v_setup_u_i = _State_0._6;
        const v_install_building_picking = _State_0._5;
        const v_focus = _State_0._4;
        const v_render = _State_0._3;
        const v_api = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_setup_u_i.val, []);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_install_building_picking.val, []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarkPainter"), "ready", true);
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "traffic"), "loadTraffic", []);
        let _tmp$3;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$3 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "then", [v_render.val]);
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_e) => {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
          const _p$3 = "Street activity unavailable:";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "warn", [_p$3, v_e]);
        };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "catch", [_p$2]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "districts"), "loadDistricts", []);
        let _tmp$6;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$6 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$7 = _tmp$6;
        const _p$3 = () => {
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "surroundings");
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
          const _p$4 = (v_p) => {
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
            const _p$5 = "vision";
            const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$5);
            return _p$6;
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "registerTown", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "find", [_p$4])]);
          v_directory_ready.val = true;
          v_directory_ready.val;
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_apply_map_route.val, []);
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("dispatchEvent");
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Event");
          const _p$5 = "town-districts-ready";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$11, [_p$5])]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "then", [_p$3]);
        let _tmp$8;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$8 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$9 = _tmp$8;
        const _p$4 = (v_error) => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
          const _p$5 = "District geometry unavailable:";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "warn", [_p$5, v_error]);
        };
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "catch", [_p$4]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset");
        const _p$5 = "ready";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "landmarkModels", _p$5);
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
        let _tmp$11;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$11 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$12 = _tmp$11;
        const _p$6 = "landmarks";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "get", [_p$6]);
        let v_requested;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          v_requested = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
        const _p$7 = (v_p) => {
          const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id"), v_requested);
          return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
            const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "buildings");
            const _p$9 = (v_b) => {
              const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "id"), v_requested);
              return _p$10;
            };
            return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "some", [_p$9]);
          });
        };
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "find", [_p$7]);
        let v_place;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_place = _ok._0;
        } else {
          return _bind$13;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_place, () => {
          const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state"), "townCamera"));
          return _p$8;
        }))) {
          const _tmp$14 = v_focus.val;
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_place, "buildings");
          const _p$8 = (v_b) => {
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "id"), v_requested);
            return _p$9;
          };
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "find", [_p$8]);
          let _tmp$16;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$16 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [v_place, _tmp$16]);
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, []);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._14;
        const _bind$15 = _$42$for_1._13;
        const _bind$16 = _$42$for_1._12;
        const v_records = _$42$for_1._11;
        const v_apply_map_route$2 = _$42$for_1._10;
        const v_directory_ready$2 = _$42$for_1._9;
        const v_setup_u_i$2 = _$42$for_1._8;
        const v_install_building_picking$2 = _$42$for_1._7;
        const v_focus$2 = _$42$for_1._6;
        const v_render$2 = _$42$for_1._5;
        const v_volumes_by_depth = _$42$for_1._4;
        const v_api$2 = _$42$for_1._3;
        const v_tiles = _$42$for_1._2;
        const bindings$2 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$16) {
          const item_17090 = _bind$15[_];
          const v_front = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _p$8 = (v_r) => {
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_17090, "id"));
            return _p$9;
          };
          const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_records, "find", [_p$8]);
          let v_record;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            v_record = _ok._0;
          } else {
            return _bind$17;
          }
          const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "decodeTile"), [v_record]);
          let _tmp$14;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _tmp$14 = _ok._0;
          } else {
            return _bind$18;
          }
          const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$20 = _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS888(_cont, new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__5(_cont_param, bindings$2, v_tiles, v_api$2, v_volumes_by_depth, v_render$2, v_focus$2, v_install_building_picking$2, v_setup_u_i$2, v_directory_ready$2, v_apply_map_route$2, v_records, item_17090, v_front, v_record, _, _bind$16, _bind$15, _cont, _err_cont));
              let _bind$21;
              if (_bind$20.$tag === 1) {
                const _ok = _bind$20;
                _bind$21 = _ok._0;
              } else {
                const _err$2 = _bind$20;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$21 === undefined) {
                return;
              } else {
                const _Some = _bind$21;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$15;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _tmp$15 = _ok._0;
          } else {
            return _bind$19;
          }
          const _tmp$16 = _tmp$15;
          if (_tmp$16.$tag === 1) {
            const _Some = _tmp$16;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__5(_payload, bindings$2, v_tiles, v_api$2, v_volumes_by_depth, v_render$2, v_focus$2, v_install_building_picking$2, v_setup_u_i$2, v_directory_ready$2, v_apply_map_route$2, v_records, item_17090, v_front, v_record, _, _bind$16, _bind$15, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__0(undefined, bindings$2, v_api$2, v_render$2, v_focus$2, v_install_building_picking$2, v_setup_u_i$2, v_directory_ready$2, v_apply_map_route$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._15;
        const _bind$17 = _State_2._14;
        const _bind$18 = _State_2._13;
        const _$2 = _State_2._12;
        const v_records$2 = _State_2._11;
        const v_apply_map_route$3 = _State_2._10;
        const v_directory_ready$3 = _State_2._9;
        const v_setup_u_i$3 = _State_2._8;
        const v_install_building_picking$3 = _State_2._7;
        const v_focus$3 = _State_2._6;
        const v_render$3 = _State_2._5;
        const v_volumes_by_depth$2 = _State_2._4;
        const v_api$3 = _State_2._3;
        const v_tiles$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5629_2afor__1(_$2 + 1 | 0, bindings$3, v_tiles$2, v_api$3, v_volumes_by_depth$2, v_render$3, v_focus$3, v_install_building_picking$3, v_setup_u_i$3, v_directory_ready$3, v_apply_map_route$3, v_records$2, _bind$18, _bind$17, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._15;
        const _bind$19 = _State_3._14;
        const _bind$20 = _State_3._13;
        const _$3 = _State_3._12;
        const v_records$3 = _State_3._11;
        const v_apply_map_route$4 = _State_3._10;
        const v_directory_ready$4 = _State_3._9;
        const v_setup_u_i$4 = _State_3._8;
        const v_install_building_picking$4 = _State_3._7;
        const v_focus$4 = _State_3._6;
        const v_render$4 = _State_3._5;
        const v_volumes_by_depth$3 = _State_3._4;
        const v_api$4 = _State_3._3;
        const v_tiles$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__2(undefined, bindings$4, v_tiles$3, v_api$4, v_volumes_by_depth$3, v_render$4, v_focus$4, v_install_building_picking$4, v_setup_u_i$4, v_directory_ready$4, v_apply_map_route$4, v_records$3, _$3, _bind$20, _bind$19, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._19;
        const _cont$2 = _State_4._18;
        const _bind$21 = _State_4._17;
        const _bind$22 = _State_4._16;
        const _$4 = _State_4._15;
        const v_tile = _State_4._14;
        const v_front = _State_4._13;
        const v_p = _State_4._12;
        const v_records$4 = _State_4._11;
        const v_apply_map_route$5 = _State_4._10;
        const v_directory_ready$5 = _State_4._9;
        const v_setup_u_i$5 = _State_4._8;
        const v_install_building_picking$5 = _State_4._7;
        const v_focus$5 = _State_4._6;
        const v_render$5 = _State_4._5;
        const v_volumes_by_depth$4 = _State_4._4;
        const v_api$5 = _State_4._3;
        const v_tiles$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _cont_param = _State_4._0;
        v_front.val = _cont_param;
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "y"))]);
        let v_depth;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          v_depth = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$14 = v_tiles$4.val;
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
        const object_17323 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_17323, v_tile]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_17323, "front", v_front.val);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_17323, "depth", v_depth);
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "set", [_tmp$15, object_17323]);
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_volumes_by_depth$4.val, "has", [v_depth]);
        let _tmp$16;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$16 = _ok._0;
        } else {
          return _bind$25;
        }
        const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$16);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
          const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_volumes_by_depth$4.val, "set", [v_depth, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _ok._0;
          } else {
            return _bind$26;
          }
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_volumes_by_depth$4.val, "get", [v_depth]);
        let _tmp$17;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$17 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "push", [v_p]);
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "landmarkTileSource");
        const _p$9 = "baking";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$9);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
          const _p$11 = (v_resolve) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_resolve]);
          const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$19, [_p$11]);
          let _tmp$20;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$20 = _ok._0;
          } else {
            return _bind$28;
          }
          const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$30 = _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS888(_cont, new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__3(_cont_param$2, bindings$5, v_tiles$4, v_api$5, v_volumes_by_depth$4, v_render$5, v_focus$5, v_install_building_picking$5, v_setup_u_i$5, v_directory_ready$5, v_apply_map_route$5, v_records$4, _$4, _bind$22, _bind$21, _err_cont$4));
              let _bind$31;
              if (_bind$30.$tag === 1) {
                const _ok = _bind$30;
                _bind$31 = _ok._0;
              } else {
                const _err$2 = _bind$30;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$31 === undefined) {
                return;
              } else {
                const _Some = _bind$31;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$21;
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            _tmp$21 = _ok._0;
          } else {
            return _bind$29;
          }
          const _tmp$22 = _tmp$21;
          if (_tmp$22.$tag === 1) {
            const _Some = _tmp$22;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__3(_payload, bindings$5, v_tiles$4, v_api$5, v_volumes_by_depth$4, v_render$5, v_focus$5, v_install_building_picking$5, v_setup_u_i$5, v_directory_ready$5, v_apply_map_route$5, v_records$4, _$4, _bind$22, _bind$21, _err_cont$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__2(undefined, bindings$5, v_tiles$4, v_api$5, v_volumes_by_depth$4, v_render$5, v_focus$5, v_install_building_picking$5, v_setup_u_i$5, v_directory_ready$5, v_apply_map_route$5, v_records$4, _$4, _bind$22, _bind$21, _err_cont$4);
          continue _L;
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._19;
        const _cont$3 = _State_5._18;
        const _bind$28 = _State_5._17;
        const _bind$29 = _State_5._16;
        const _$5 = _State_5._15;
        const v_record = _State_5._14;
        const v_front$2 = _State_5._13;
        const v_p$2 = _State_5._12;
        const v_records$5 = _State_5._11;
        const v_apply_map_route$6 = _State_5._10;
        const v_directory_ready$6 = _State_5._9;
        const v_setup_u_i$6 = _State_5._8;
        const v_install_building_picking$6 = _State_5._7;
        const v_focus$6 = _State_5._6;
        const v_render$6 = _State_5._5;
        const v_volumes_by_depth$5 = _State_5._4;
        const v_api$6 = _State_5._3;
        const v_tiles$5 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _cont_param$2 = _State_5._0;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "front"))) {
          const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$6, "decodeTile"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "front")]);
          let _tmp$19;
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _tmp$19 = _ok._0;
          } else {
            return _bind$30;
          }
          const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$19, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$32 = _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS888(_cont, new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__4(_cont_param$3, bindings$6, v_tiles$5, v_api$6, v_volumes_by_depth$5, v_render$6, v_focus$6, v_install_building_picking$6, v_setup_u_i$6, v_directory_ready$6, v_apply_map_route$6, v_records$5, v_p$2, v_front$2, _cont_param$2, _$5, _bind$29, _bind$28, _cont$3, _err_cont$5));
              let _bind$33;
              if (_bind$32.$tag === 1) {
                const _ok = _bind$32;
                _bind$33 = _ok._0;
              } else {
                const _err$2 = _bind$32;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$33 === undefined) {
                return;
              } else {
                const _Some = _bind$33;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
          let _tmp$20;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _tmp$20 = _ok._0;
          } else {
            return _bind$31;
          }
          const _tmp$21 = _tmp$20;
          if (_tmp$21.$tag === 1) {
            const _Some = _tmp$21;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__4(_payload, bindings$6, v_tiles$5, v_api$6, v_volumes_by_depth$5, v_render$6, v_focus$6, v_install_building_picking$6, v_setup_u_i$6, v_directory_ready$6, v_apply_map_route$6, v_records$5, v_p$2, v_front$2, _cont_param$2, _$5, _bind$29, _bind$28, _cont$3, _err_cont$5);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__4(_M0FP36vectie14moontown_2dweb6bridge11null__value, bindings$6, v_tiles$5, v_api$6, v_volumes_by_depth$5, v_render$6, v_focus$6, v_install_building_picking$6, v_setup_u_i$6, v_directory_ready$6, v_apply_map_route$6, v_records$5, v_p$2, v_front$2, _cont_param$2, _$5, _bind$29, _bind$28, _cont$3, _err_cont$5);
          continue _L;
        }
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._12;
        const v_apply_map_route$7 = _State_6._11;
        const v_directory_ready$7 = _State_6._10;
        const v_setup_u_i$7 = _State_6._9;
        const v_install_building_picking$7 = _State_6._8;
        const v_focus$7 = _State_6._7;
        const v_render$7 = _State_6._6;
        const v_volumes_by_depth$6 = _State_6._5;
        const v_volumes = _State_6._4;
        const v_api$7 = _State_6._3;
        const v_tiles$6 = _State_6._2;
        const bindings$7 = _State_6._1;
        const _cont_param$3 = _State_6._0;
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_volumes.val);
        const _bind$31 = _bind$30.len;
        const _bind$32 = _bind$30.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5629_2afor__1(0, bindings$7, v_tiles$6, v_api$7, v_volumes_by_depth$6, v_render$7, v_focus$7, v_install_building_picking$7, v_setup_u_i$7, v_directory_ready$7, v_apply_map_route$7, _cont_param$3, _bind$31, _bind$32, _err_cont$6);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS889(_state) {
  const _State_0 = _state;
  const v_project_list = _State_0._1;
  const _cont_param = _State_0._0;
  v_project_list.val = _cont_param;
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_project_list.val));
}
function _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS890(_state) {
  const _State_0 = _state;
  const v_project_error = _State_0._4;
  const v_visit_district = _State_0._3;
  const v_regional_landmarks = _State_0._2;
  const v_directory_picker = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_directory_picker.val);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = "select";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "createElement", [_p$3]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    v_directory_picker.val = _tmp$3;
    v_directory_picker.val;
    const _tmp$4 = v_directory_picker.val;
    const _p$4 = "aria-label";
    const _p$5 = "定位项目";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "setAttribute", [_p$4, _p$5]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$5 = v_directory_picker.val;
    const _p$6 = "street-button town-project-picker";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "className", _p$6);
    const _tmp$6 = v_directory_picker.val;
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
    const _p$7 = "选择项目";
    const _p$8 = "";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$7, [_p$7, _p$8]);
    let _tmp$8;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$8 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "add", [_tmp$8]);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_regional_landmarks.val]);
    let _tmp$9;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$9 = _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$9);
    const _bind$9 = _bind$8.len;
    const _bind$10 = _bind$8.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$9) {
        const item_24442 = _bind$10[_];
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_24442, "0");
        const v_name = _M0FP36vectie14moontown_2dweb6bridge3get(item_24442, "1");
        const _tmp$11 = v_directory_picker.val;
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [v_name, v_id]);
        let _tmp$12;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$12 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "add", [_tmp$12]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7entries(_cont_param);
    const _bind$12 = _bind$11.len;
    const _bind$13 = _bind$11.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$12) {
        const item_24545 = _bind$13[_];
        const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_regional_landmarks.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_24545, "id"))));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
          const _tmp$12 = v_directory_picker.val;
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_24545, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(item_24545, "id")]);
          let _tmp$13;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$13 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "add", [_tmp$13]);
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
        }
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = v_directory_picker.val;
    const _p$9 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_directory_picker.val, "value"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_visit_district.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_directory_picker.val, "value")]), "catch", [v_project_error.val]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "onchange", _p$9);
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$3 = ".street-walk-hud";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "querySelector", [_p$3]);
  let v_mount;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_mount = _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_mount)) {
    const _p$4 = ".street-menu";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mount, "closest", [_p$4]);
    let v_menu;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_menu = _ok._0;
    } else {
      return _bind$4;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_menu)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_menu, "open", true);
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_mount, "append", [v_directory_picker.val]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_directory_picker.val, "hidden", false);
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_directory_picker.val, "focus", []);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS891(_state) {
  const _State_0 = _state;
  const v_n = _State_0._7;
  const v_key = _State_0._6;
  const v_set_map_destination = _State_0._5;
  const v_focus_in_town = _State_0._4;
  const v_route_generation = _State_0._3;
  const v_directory_picker = _State_0._2;
  const v_inspector = _State_0._1;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_n, v_route_generation.val);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_set_map_destination.val, [v_key]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_directory_picker.val)) {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_directory_picker.val, "hidden", true);
    const _tmp$2 = v_directory_picker.val;
    const _p$3 = ".street-menu";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "closest", [_p$3]);
    let v_menu;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_menu = _ok._0;
    } else {
      return _bind$4;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_menu)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_menu, "open", false);
      const _p$4 = "summary";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_menu, "querySelector", [_p$4]);
      let _tmp$3;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
    }
  }
  const _tmp$2 = v_inspector.val;
  const _p$3 = "data-district";
  const _p$4 = "";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$2, "setAttribute", [_p$3, _p$4]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_focus_in_town.val, [v_key]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb13town__map__js10initialize(bindings) {
  const v_tiles = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_selected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_api = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspector = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pins = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_progress = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_viewer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_building_picker = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_volumes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_volumes_by_depth = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_reviewing_site = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_site_toggle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_district_selection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_district_names = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frame_actor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_baked = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paused = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pause_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stop_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bridge = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_screen = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_icon = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paint_approaches = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_focus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_open_study = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_walk = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_install_building_picking = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_setup_u_i = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_install = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shore_review = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shore_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shore_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_shore_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_review_roads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_draw_road_review = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_directory_ready = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_directory_picker = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_route_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_regional_landmarks = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_focus_in_town = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_project_list = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_projects = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_set_map_destination = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_show_projects = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_visit_district = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_apply_map_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_project_error = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inside_bridge = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_ctx, v_p, v_t, v_f) => {
    const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_image = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const group_1924 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "y")]), v_f]);
    v_x.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_1924, "0");
    v_y.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_1924, "1");
    const v_transform = _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "getTransform", []);
    const v_pixel_ratio = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moontown_2dweb6bridge3get(v_transform, "a"), _M0FP36vectie14moontown_2dweb6bridge3get(v_transform, "b")]), () => 1);
    const _tmp$2 = v_x.val;
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "left"), _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "width"))) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$3), 0, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$4, () => {
      const _tmp$3 = v_x.val;
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "left")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$5), _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "w"), ">");
      return _p$6;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val);
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "top")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
      const _p$6 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$5);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$6, _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "h"), ">");
      return _p$7;
    }), () => {
      const _tmp$3 = v_y.val;
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "height")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "top"));
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$5) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$6), 0, "<");
      return _p$7;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "width")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$5) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pixel_ratio);
    const v_target = _p$6;
    v_image.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "image");
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "levels"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_2200 = _bind$5[_];
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_2200, "width"), v_target, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
          break;
        }
        v_image.val = item_2200;
        v_image.val;
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "save", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "imageSmoothingEnabled", true);
    const _p$7 = "high";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "imageSmoothingQuality", _p$7);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_reviewing_site.val, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "component")))) {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ctx, "globalAlpha")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "globalAlpha", _p$8);
    }
    const _tmp$4 = v_image.val;
    const _tmp$5 = v_x.val;
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "left")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$8);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "top")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
    const _p$10 = _tmp$7 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "width")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "height")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "drawImage", [_tmp$4, _tmp$6, _p$10, _p$11, _p$12]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "restore", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_paint.val = _p$2;
  const _p$3 = (v_ctx, v_p, v_f) => {
    const _p$4 = (v_u, v_v) => {
      const _tmp$2 = v_screen.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x");
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "east"), _M0FP36vectie14moontown_2dweb6bridge4text(0))) * _M0FP36vectie14moontown_2dweb6bridge6number(v_u);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$5);
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "south"), _M0FP36vectie14moontown_2dweb6bridge4text(0))) * _M0FP36vectie14moontown_2dweb6bridge6number(v_v);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$6);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "y");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "east"), _M0FP36vectie14moontown_2dweb6bridge4text(1))) * _M0FP36vectie14moontown_2dweb6bridge6number(v_u);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$7);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "south"), _M0FP36vectie14moontown_2dweb6bridge4text(1))) * _M0FP36vectie14moontown_2dweb6bridge6number(v_v);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$8)]), v_f]);
    };
    const v_at = _p$4;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "save", []);
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$5, 1]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_2793 = _bind$5[_];
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2793) * _M0FP36vectie14moontown_2dweb6bridge6number(168);
        const v_inner = _p$6;
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2793) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "halfWidth"));
        const v_outer = _p$7;
        const v_a = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_inner, 0]);
        const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_outer, 0]);
        const v_fill = _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "createLinearGradient", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_a]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_b])]));
        const _p$8 = "rgba(171,185,173,.96)";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_fill, "addColorStop", [0, _p$8]);
        const _p$9 = "rgba(180,190,169,.8)";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_fill, "addColorStop", [0.5, _p$9]);
        const _p$10 = "rgba(180,190,169,0)";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_fill, "addColorStop", [1, _p$10]);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "halfDepth")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_half = _p$11;
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_inner, _p$12]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_inner, v_half]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_outer, 7]);
        const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(7);
        const v_corners = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _tmp$5, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_outer, _p$13])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "beginPath", []);
        const _p$14 = (v_v, v_i) => _M0FP36vectie14moontown_2dweb6bridge5truth(v_i) ? _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "lineTo", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_v])])) : _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "moveTo", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_v])]));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_corners, "forEach", [_p$14]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "closePath", []);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", v_fill);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fill", []);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "restore", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_paint_approaches.val = _p$3;
  const _p$4 = (v_p, arg_1) => {
    const v_building = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
    v_district_selection.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_district_selection.val;
    const _tmp$2 = v_inspector.val;
    const _p$5 = "[data-action=\"wlxk\"]";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$5]), "hidden", true);
    v_selected.val = v_p;
    v_selected.val;
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$6 = "[aria-label=\"关闭建筑详情\"]";
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "querySelector", [_p$6]), "click", []);
    const _tmp$4 = v_inspector.val;
    const _p$7 = "summary";
    const v_summary = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "querySelector", [_p$7]);
    const _p$8 = "b";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(v_summary, "querySelector", [_p$8]);
    let _tmp$6;
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
    const _p$9 = "vision";
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$9);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      const _p$11 = "视界";
      _tmp$6 = _p$11;
    } else {
      const _p$11 = "地标";
      _tmp$6 = _p$11;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "textContent", _tmp$6);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_summary, "title", _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "title"));
    const _p$11 = "aria-label";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "title");
    const _p$12 = " · 地标与三层空间";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_summary, "setAttribute", [_p$11, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$12)]);
    const _tmp$9 = v_inspector.val;
    const _p$13 = "details";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "querySelector", [_p$13]);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6global("innerWidth"), 700, ">=");
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "open", _p$14);
    const v_members = _M0FP36vectie14moontown_2dweb6bridge5truth(v_building) ? _M0FP36vectie14moontown_2dweb6bridge4list([v_building]) : _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "buildings"), "length")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "buildings") : _M0FP36vectie14moontown_2dweb6bridge4list([v_p]);
    const _p$15 = (v_m) => {
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(32);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_m, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_m, "y"));
      const _p$17 = _tmp$11 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
      return _p$17;
    };
    const v_xs = _M0FP36vectie14moontown_2dweb6bridge4call(v_members, "map", [_p$15]);
    const _p$16 = (v_m) => {
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(16) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_m, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_m, "y")));
      return _p$17;
    };
    const v_ys = _M0FP36vectie14moontown_2dweb6bridge4call(v_members, "map", [_p$16]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_c)) {
      _M0FP36vectie14moontown_2dweb6bridge6remove(v_c, "streetTransition");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "streetFollow", false);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs])])), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs])])))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "x", _p$17);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_ys])])), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_ys])])))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) - _M0FP36vectie14moontown_2dweb6bridge6number(25);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "y", _p$19);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$20 = "#energy-valley-canvas";
      const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "querySelector", [_p$20]);
      let v_group_fit;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_canvas)) {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientWidth")) - _M0FP36vectie14moontown_2dweb6bridge6number(48);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs])]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_xs])])));
        const _p$23 = _tmp$13 / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$22, 90));
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight")) - _M0FP36vectie14moontown_2dweb6bridge6number(100);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_ys])]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_ys])])));
        const _p$26 = _tmp$14 / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$25, 115));
        v_group_fit = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "min", [_p$23, _p$26]);
      } else {
        v_group_fit = 1;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "z", _M0FP36vectie14moontown_2dweb6bridge5truth(v_building) ? 1.8 : _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "buildings"), "length")) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0.35, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [1.65, v_group_fit])]) : 0.95);
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_building);
      const v_tile = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_tiles.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id")]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_tile, () => {
        const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_bridge.val, [v_p]));
        return _p$22;
      }), () => v_canvas))) {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientWidth"));
        let _tmp$13;
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientWidth"), 700, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
          _tmp$13 = 0.72;
        } else {
          _tmp$13 = 0.9;
        }
        const _p$23 = _tmp$12 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$13);
        const v_usable_width = _p$23;
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_usable_width) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "width"));
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight")) - _M0FP36vectie14moontown_2dweb6bridge6number(120);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "height"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "z", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "max", [0.35, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "min", [2.3, _p$24, _p$26])]));
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x");
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "left");
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$16, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$27)));
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ys, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "top"));
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$28, _p$29));
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "gentleTrialFramed", true);
    }
    const _tmp$11 = v_inspector.val;
    const _p$17 = ".landmark-advanced";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "querySelector", [_p$17]), "hidden", false);
    const _tmp$12 = v_building_picker.val;
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "buildings"), "length"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "hidden", _p$18);
    const _tmp$13 = v_site_toggle.val;
    const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "buildings"), "length"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "hidden", _p$19);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_building_picker.val, "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_building, "id"), () => {
      const _p$20 = "center";
      return _p$20;
    }));
    const _tmp$14 = v_inspector.val;
    const _p$20 = "select[aria-label=\"步行终点\"]";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "querySelector", [_p$20]), "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_building, "id"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id")));
    const _tmp$15 = v_inspector.val;
    const _p$21 = "h2";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "querySelector", [_p$21]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "title"));
    const _tmp$16 = v_inspector.val;
    const _p$22 = ".landmark-note";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "querySelector", [_p$22]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "note"));
    const _tmp$17 = v_inspector.val;
    const _p$23 = "[data-action=\"cross\"]";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "querySelector", [_p$23]);
    const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_bridge.val, [v_p]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "hidden", _p$24);
    const _tmp$19 = v_inspector.val;
    const _p$25 = "[data-action=\"indoor\"]";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "querySelector", [_p$25]);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
    const _p$26 = "center";
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$26);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "hidden", _p$27);
    const _tmp$22 = v_inspector.val;
    const _p$28 = "[data-action=\"compute\"]";
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "querySelector", [_p$28]);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
    const _p$29 = "center";
    const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$24, _p$29);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "hidden", _p$30);
    const _tmp$25 = v_inspector.val;
    const _p$31 = "[data-place]";
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "querySelectorAll", [_p$31]);
    const _p$32 = (v_b) => {
      const _p$33 = "aria-pressed";
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "place"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$33, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$34])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "forEach", [_p$32]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_focus.val = _p$4;
  const _p$5 = (v_kind, arg_1, arg_2, arg_3, arg_4) => {
    const v_district = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
      const _p$6 = "";
      return _p$6;
    });
    const v_landmark = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => v_selected.val);
    const v_unit = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => {
      const _p$6 = "";
      return _p$6;
    });
    const v_from_history = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => false);
    const v_close = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$6 = "indoor";
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$6);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = "compute";
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$8);
      return _p$9;
    }))) {
      const v_deliver = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moonTownSpaceDeliver");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_deliver)) {
        const _p$8 = "open-center";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_deliver, [_p$8]);
        const _p$9 = "compute";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$9);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          const _p$11 = "open-compute";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_deliver, [_p$11]);
        }
      } else {
        const v_route = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_route, "searchParams");
        const _p$8 = "layer";
        let _tmp$3;
        const _p$9 = "compute";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$9);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          const _p$11 = "compute";
          _tmp$3 = _p$11;
        } else {
          const _p$11 = "indoor";
          _tmp$3 = _p$11;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_p$8, _tmp$3]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_route, "searchParams");
        const _p$11 = "building";
        const _p$12 = "future-center-g3";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", [_p$11, _p$12]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "assign", [v_route]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$8 = "wlxk";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$8);
    const v_tour = _p$9;
    const _p$10 = "fab";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$10);
    const v_fab = _p$11;
    let v_study_id;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fab)) {
      const _p$12 = "fab";
      v_study_id = _p$12;
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_tour)) {
        const _p$12 = "wlxk";
        v_study_id = _p$12;
      } else {
        const _p$12 = "district";
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$12);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
          const _p$14 = "district/";
          v_study_id = _M0FP36vectie14moontown_2dweb6bridge3add(_p$14, _M0FP36vectie14moontown_2dweb6bridge11alternative(v_district, () => {
            const _p$15 = "huiyuan";
            return _p$15;
          }));
        } else {
          const _p$14 = "landmark/";
          v_study_id = _M0FP36vectie14moontown_2dweb6bridge3add(_p$14, _M0FP36vectie14moontown_2dweb6bridge3get(v_landmark, "id"));
        }
      }
    }
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewer.val, "dataset"), "study"), v_study_id);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_viewer.val)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_viewer.val, "close", []);
    }
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_from_history);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
      const v_next = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "searchParams");
      const _p$14 = "study";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_p$14, v_study_id]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_unit)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "searchParams");
        const _p$15 = "unit";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "set", [_p$15, v_unit]);
      } else {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "searchParams");
        const _p$15 = "unit";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "delete", [_p$15]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "pushMap"), [v_next]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
      const object_6675 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_6675, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state")]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_6675, "townViewerFrom", true);
      const _p$15 = "";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "replaceState", [object_6675, _p$15]);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownStudioOpen", true);
    let v_url;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fab)) {
      const _p$14 = "fab.html?v=19";
      v_url = _p$14;
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_tour)) {
        const _p$14 = "wlxk.html";
        v_url = _p$14;
      } else {
        const _p$14 = "district";
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$14);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
          const _p$16 = "districts.html";
          let _tmp$2;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_unit)) {
            const _p$17 = "?unit=";
            _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$17, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [v_unit]));
          } else {
            const _p$17 = "";
            _tmp$2 = _p$17;
          }
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, _tmp$2);
          const _p$17 = "#";
          v_url = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$17), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_district, () => {
            const _p$18 = "huiyuan";
            return _p$18;
          })]));
        } else {
          const _p$16 = `index.html#${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_landmark, "id"))}`;
          v_url = _p$16;
        }
      }
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$14 = "dialog";
    const v_dialog = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$14]);
    v_viewer.val = v_dialog;
    v_viewer.val;
    const _p$15 = "town-studio-dialog";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_dialog, "className", _p$15);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "dataset"), "study", v_study_id);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "header";
    const v_header = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$16]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$17 = "strong";
    const v_title = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$17]);
    let _tmp$5;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fab)) {
      const _p$18 = "晶圆厂";
      _tmp$5 = _p$18;
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_tour)) {
        const _p$18 = "能源谷漫游";
        _tmp$5 = _p$18;
      } else {
        const _p$18 = "district";
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$18);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
          const _p$20 = "住宅与园区";
          _tmp$5 = _p$20;
        } else {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_landmark, "title");
          const _p$20 = " · 3D";
          _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$20);
        }
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_title, "textContent", _tmp$5);
    const _p$18 = "aria-label";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "setAttribute", [_p$18, _M0FP36vectie14moontown_2dweb6bridge3get(v_title, "textContent")]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$19 = "button";
    v_close.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "createElement", [_p$19]);
    const _tmp$7 = v_close.val;
    const _tmp$8 = v_icon.val;
    const _p$20 = "back";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$20]);
    const _p$21 = "<span>小镇</span>";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "innerHTML", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$21));
    const _tmp$10 = v_close.val;
    const _p$22 = "返回小镇";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "title", _p$22);
    const _tmp$11 = v_close.val;
    const _p$23 = "aria-label";
    const _p$24 = "返回小镇";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "setAttribute", [_p$23, _p$24]);
    const _p$25 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state"), "townViewerFrom"), () => {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$26 = "street-overview";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "getElementById", [_p$26]);
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "back", []);
      } else {
        const v_u = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_u, "searchParams");
        const _p$26 = "study";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "delete", [_p$26]);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_u, "searchParams");
        const _p$27 = "unit";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "delete", [_p$27]);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state");
        const _p$28 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "replaceState", [_tmp$15, _p$28, v_u]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "close", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_leave = _p$25;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_close.val, "onclick", v_leave);
    const _p$26 = "cancel";
    const _p$27 = (v_event) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_leave, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "addEventListener", [_p$26, _p$27]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_header, "append", [v_title, v_close.val]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$28 = "iframe";
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "createElement", [_p$28]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_frame, "title", _M0FP36vectie14moontown_2dweb6bridge3get(v_title, "textContent"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_frame, "src", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_url, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]), "href"));
    const _p$29 = (v_event) => {
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "origin"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "origin"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$30, () => {
        const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "source"), _M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "contentWindow"));
        return _p$31;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "data");
      const _p$31 = "moontown:close-fab";
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$31);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_leave, []);
      }
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "data");
      const _p$33 = "moontown:fab-controls-ready";
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$33);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement"), v_close.val);
        const v_was_focused = _p$35;
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "dataset");
        const _p$36 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "fabReady", _p$36);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_was_focused)) {
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "contentDocument");
          const _p$37 = "fab-canvas";
          _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$16, "getElementById", [_p$37]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_on_message = _p$29;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fab)) {
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
      const _p$30 = "message";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$30, v_on_message]);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_viewer.val, "append", [v_header, v_frame]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "append", [v_viewer.val]);
    const _p$30 = "close";
    const _p$31 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fab)) {
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("removeEventListener");
        const _p$32 = "message";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$32, v_on_message]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "remove", []);
      const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_viewer.val, v_dialog);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_viewer.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_viewer.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownStudioOpen", false);
      let v_return_target;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_fab)) {
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$33 = "street-location";
        v_return_target = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "getElementById", [_p$33]), () => {
          const _tmp$14 = v_inspector.val;
          const _p$34 = "[data-action=\"fab\"]";
          return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$14, "querySelector", [_p$34]);
        });
      } else {
        const _tmp$13 = v_inspector.val;
        let _tmp$14;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_tour, () => {
          const _tmp$15 = v_district_selection.val;
          const _p$33 = "xingke";
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$33);
          return _p$34;
        }))) {
          const _p$33 = "[data-action=\"wlxk\"]";
          _tmp$14 = _p$33;
        } else {
          const _p$33 = "[data-action=\"study\"]";
          _tmp$14 = _p$33;
        }
        v_return_target = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$13, "querySelector", [_tmp$14]);
      }
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_return_target, "focus", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "addEventListener", [_p$30, _p$31, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "once", _1: true }], 1))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "showModal", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_close.val, "focus", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_open_study.val = _p$5;
  const _p$6 = (v_a, v_b) => {
    const v_result = _M0FP36vectie14moontown_2dweb6bridge4call(v_api.val, "walk", [v_a, v_b]);
    v_frame_actor.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_frame_actor.val;
    v_paused.val = false;
    v_paused.val;
    const _tmp$2 = v_pause_button.val;
    const _p$7 = "暂停";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "textContent", _p$7);
    const _tmp$3 = v_pause_button.val;
    const _tmp$4 = v_stop_button.val;
    const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_result, "ok"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", _p$8));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "hidden", false);
    const _tmp$5 = v_status.val;
    let _tmp$6;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_result, "ok"))) {
      const _p$9 = "演示角色行走中";
      _tmp$6 = _p$9;
    } else {
      const _p$9 = "没有可通行路线，请更换起点或终点。";
      _tmp$6 = _p$9;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "textContent", _tmp$6);
    const _tmp$7 = v_progress.val;
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_result, "ok"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", _p$9);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset");
    let _tmp$9;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_result, "ok"))) {
      const _p$10 = "walking";
      _tmp$9 = _p$10;
    } else {
      const _p$10 = "disconnected";
      _tmp$9 = _p$10;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "landmarkRoute", _tmp$9);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_walk.val = _p$6;
  const _p$7 = () => {
    const v_start = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
    const _p$8 = "pointerdown";
    const _p$9 = (v_e) => {
      v_start.val = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "isPrimary"), () => {
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "button"), 0);
        return _p$10;
      }), () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "target"), "id");
        const _p$10 = "energy-valley-canvas";
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$10);
        return _p$11;
      })) ? _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId") }, { _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX") }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY") }], 3)) : _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_start.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$8, _p$9, true]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
    const _p$10 = "pointermove";
    const _p$11 = (v_e) => {
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_start.val, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_start.val, "x"));
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_start.val, "y"));
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "hypot", [_p$13, _p$14]), 4, ">");
        return _p$15;
      }))) {
        v_start.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        v_start.val;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$10, _p$11, true]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
    const _p$12 = "pointercancel";
    const _p$13 = () => {
      v_start.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_start.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$12, _p$13, true]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
    const _p$14 = "click";
    const _p$15 = (v_e) => {
      const v_tap = v_start.val;
      v_start.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_start.val;
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_tap);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "target"), "id");
        const _p$17 = "energy-valley-canvas";
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$17);
        return _p$18;
      }), () => {
        const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "isTrusted"));
        return _p$17;
      }), () => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "target"), "dataset"), "townGesture");
        const _p$17 = "drag";
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$17);
        return _p$18;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$17 = "map-lab-panel";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "getElementById", [_p$17]))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "target"), "dataset"), "townTool"), () => {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "target"), "dataset"), "townTool");
        const _p$18 = "inspect";
        const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$18);
        return _p$19;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_camera = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_camera, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarkPainter"), "pick", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX"), _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY"), _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "target"), v_camera])))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "stopImmediatePropagation", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$14, _p$15, true]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_install_building_picking.val = _p$7;
  const _p$8 = () => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$9 = "section";
    v_inspector.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$9]);
    v_inspector.val;
    const _tmp$3 = v_inspector.val;
    const _p$10 = "town-landmark-inspector";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "className", _p$10);
    const _tmp$4 = v_inspector.val;
    const _p$11 = "aria-label";
    const _p$12 = "地标与三层空间";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$11, _p$12]);
    const _tmp$5 = v_inspector.val;
    const _tmp$6 = v_icon.val;
    const _p$13 = "layers";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$13]));
    const _tmp$8 = v_icon.val;
    const _p$14 = "fit";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$14]));
    const _tmp$10 = v_icon.val;
    const _p$15 = "cube";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$15]));
    const _tmp$12 = v_icon.val;
    const _p$16 = "indoor";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$16]));
    const _tmp$14 = v_icon.val;
    const _p$17 = "server";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$17]));
    const _tmp$16 = v_icon.val;
    const _p$18 = "sliders";
    const _p$19 = `<details name=\"moontown-hud-disclosure\"><summary title=\"地标与三层空间\" aria-label=\"地标与三层空间\">${_tmp$7}<b>地标</b></summary><div class=\"landmark-body\"><nav aria-label=\"地标选择\"></nav><div class=\"landmark-heading\"><div><span class=\"landmark-design-badge\">设计模型</span><h2>未来中心</h2></div><button data-action=\"fit\" title=\"查看全镇\" aria-label=\"查看全镇\">${_tmp$9}</button></div><div class=\"landmark-actions\"><button data-action=\"study\" title=\"查看完整 3D 模型，自由旋转\" aria-label=\"查看完整 3D 模型\">${_tmp$11}<span>3D</span></button><button data-action=\"indoor\" title=\"室内设计模型\" aria-label=\"室内设计模型\">${_tmp$13}<span>室内</span></button><button data-action=\"compute\" title=\"数据中心设计模型\" aria-label=\"数据中心设计模型\">${_tmp$15}<span>地下</span></button></div><progress max=\"1\" value=\"0\" hidden aria-label=\"步行进度\"></progress><p class=\"landmark-status\" role=\"status\" hidden></p><details class=\"landmark-advanced\"><summary title=\"步行演示与模型说明\" aria-label=\"Advanced · 步行演示与模型说明\">${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$18]))}<span>高级</span></summary><div class=\"landmark-journey\"><label>从 <select aria-label=\"步行起点\"></select></label><label>到 <select aria-label=\"步行终点\"></select></label><button data-action=\"walk\">演示步行</button><button data-action=\"cross\" hidden>演示过桥</button></div><p class=\"landmark-note\"></p><small>本地步行演示，不执行远程任务。室内与数据中心为设计模型，不代表实际楼层或机器位置。</small></details></div></details>`;
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "innerHTML", _p$19);
    const _tmp$17 = v_inspector.val;
    const _p$20 = "details";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "querySelector", [_p$20]);
    const _p$21 = "toggle";
    const _p$22 = () => {
      const _tmp$19 = v_inspector.val;
      const _p$23 = "details";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "querySelector", [_p$23]), "open"))) {
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$24 = "[aria-label=\"关闭建筑详情\"]";
        _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "querySelector", [_p$24]), "click", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "addEventListener", [_p$21, _p$22]);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$23 = "button";
    const v_tour = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "createElement", [_p$23]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_tour, "dataset");
    const _p$24 = "wlxk";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "action", _p$24);
    const _p$25 = "能源谷漫游";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tour, "textContent", _p$25);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tour, "hidden", true);
    const _tmp$21 = v_inspector.val;
    const _p$26 = "[data-action=\"study\"]";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "querySelector", [_p$26]), "after", [v_tour]);
    const _tmp$22 = v_inspector.val;
    const _p$27 = "nav";
    const v_nav = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "querySelector", [_p$27]);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$4) {
        const item_12513 = _bind$5[_];
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$28 = "button";
        const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "createElement", [_p$28]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "place", _M0FP36vectie14moontown_2dweb6bridge3get(item_12513, "id"));
        const _p$29 = "中心";
        const _tmp$25 = { _0: "center", _1: _p$29 };
        const _p$30 = "视界";
        const _tmp$26 = { _0: "vision", _1: _p$30 };
        const _p$31 = "东路桥";
        const _tmp$27 = { _0: "east-bridge", _1: _p$31 };
        const _p$32 = "路桥";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, _tmp$27, { _0: "arch-bridge", _1: _p$32 }], 4)), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_12513, "id"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(item_12513, "title")));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "title", _M0FP36vectie14moontown_2dweb6bridge3get(item_12513, "title"));
        const _p$33 = "aria-label";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$33, _M0FP36vectie14moontown_2dweb6bridge3get(item_12513, "title")]);
        const _p$34 = () => {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_map_destination.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_12513, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_focus.val, [item_12513]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "onclick", _p$34);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_nav, "append", [v_b]);
        const _tmp$28 = v_inspector.val;
        const _p$35 = ".landmark-journey select";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "querySelectorAll", [_p$35]));
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$29 = 0;
        while (true) {
          const _$2 = _tmp$29;
          if (_$2 < _bind$7) {
            const item_12824 = _bind$8[_$2];
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([item_12513]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(item_12513, "buildings")])])));
            const _bind$10 = _bind$9.len;
            const _bind$11 = _bind$9.buf;
            let _tmp$30 = 0;
            while (true) {
              const _$3 = _tmp$30;
              if (_$3 < _bind$10) {
                const item_12907 = _bind$11[_$3];
                _M0FP36vectie14moontown_2dweb6bridge4call(item_12824, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_12907, "title"), _M0FP36vectie14moontown_2dweb6bridge3get(item_12907, "id")])]);
                _tmp$30 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$29 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$28 = "button";
    const v_directory = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "createElement", [_p$28]);
    const _p$29 = "住宅与园区";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_directory, "textContent", _p$29);
    const _p$30 = () => {
      const _tmp$25 = v_open_study.val;
      const _p$31 = "district";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$31]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(v_directory, "onclick", _p$30);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_nav, "after", [v_directory]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$31 = "button";
    const v_fab = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "createElement", [_p$31]);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fab, "dataset");
    const _p$32 = "fab";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "action", _p$32);
    const _p$33 = "晶圆厂";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_fab, "textContent", _p$33);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_directory, "after", [v_fab]);
    const _tmp$27 = v_inspector.val;
    const _p$34 = ".landmark-journey select";
    const group_13288 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "querySelectorAll", [_p$34]);
    const v_from = _M0FP36vectie14moontown_2dweb6bridge3get(group_13288, "0");
    const v_to = _M0FP36vectie14moontown_2dweb6bridge3get(group_13288, "1");
    const _p$35 = "vision";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_to, "value", _p$35);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
    const _p$36 = (v_p) => {
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
      const _p$37 = "center";
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$29, _p$37);
      return _p$38;
    };
    const v_campus = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "find", [_p$36]);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$37 = "button";
    v_site_toggle.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "createElement", [_p$37]);
    v_site_toggle.val;
    const _tmp$30 = v_site_toggle.val;
    const _p$38 = "街坊与楼栋占地";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "textContent", _p$38);
    const _tmp$31 = v_site_toggle.val;
    const _p$39 = "按街道和影像复核，边界为道路中心线";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "title", _p$39);
    const _tmp$32 = v_site_toggle.val;
    const _p$40 = "aria-pressed";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "setAttribute", [_p$40, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_reviewing_site.val])]);
    const _tmp$33 = v_site_toggle.val;
    const _p$41 = () => {
      const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_reviewing_site.val);
      v_reviewing_site.val = _p$42;
      v_reviewing_site.val;
      const _tmp$34 = v_site_toggle.val;
      const _p$43 = "aria-pressed";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "setAttribute", [_p$43, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_reviewing_site.val])]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "onclick", _p$41);
    const _tmp$34 = v_inspector.val;
    const _p$42 = ".landmark-journey";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "querySelector", [_p$42]), "before", [v_site_toggle.val]);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$43 = "select";
    v_building_picker.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "createElement", [_p$43]);
    v_building_picker.val;
    const _tmp$36 = v_building_picker.val;
    const _p$44 = "aria-label";
    const _p$45 = "未来中心楼栋";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "setAttribute", [_p$44, _p$45]);
    const _tmp$37 = v_building_picker.val;
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
    const _p$46 = "全园";
    const _p$47 = "center";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$38, [_p$46, _p$47])]);
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_campus, "buildings"));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$39 = 0;
    while (true) {
      const _ = _tmp$39;
      if (_ < _bind$7) {
        const item_13964 = _bind$8[_];
        _M0FP36vectie14moontown_2dweb6bridge4call(v_building_picker.val, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_13964, "title"), _M0FP36vectie14moontown_2dweb6bridge3get(item_13964, "id")])]);
        _tmp$39 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$40 = v_building_picker.val;
    const _p$48 = () => {
      const v_b = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3get(v_campus, "buildings");
      const _p$49 = (v_b$2) => {
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_b$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_building_picker.val, "value"));
        return _p$50;
      };
      v_b.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "find", [_p$49]);
      const _tmp$42 = v_set_map_destination.val;
      const _p$50 = "center";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$50, false, _M0FP36vectie14moontown_2dweb6bridge3get(v_b.val, "id")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_focus.val, [v_campus, v_b.val]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "onchange", _p$48);
    const _tmp$41 = v_inspector.val;
    const _p$49 = ".landmark-heading";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "querySelector", [_p$49]), "after", [v_building_picker.val]);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$50 = "button";
    v_pause_button.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "createElement", [_p$50]);
    v_pause_button.val;
    const _tmp$43 = v_pause_button.val;
    const _p$51 = "暂停";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "textContent", _p$51);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pause_button.val, "hidden", true);
    const _tmp$44 = v_pause_button.val;
    const _p$52 = () => {
      const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val);
      v_paused.val = _p$53;
      v_paused.val;
      const _tmp$45 = v_api.val;
      let _tmp$46;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val)) {
        const _p$54 = "pause";
        _tmp$46 = _p$54;
      } else {
        const _p$54 = "resume";
        _tmp$46 = _p$54;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "playback", [_tmp$46]);
      const _tmp$47 = v_pause_button.val;
      let _tmp$48;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val)) {
        const _p$54 = "继续";
        _tmp$48 = _p$54;
      } else {
        const _p$54 = "暂停";
        _tmp$48 = _p$54;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$47, "textContent", _tmp$48);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "onclick", _p$52);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$53 = "button";
    v_stop_button.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "createElement", [_p$53]);
    v_stop_button.val;
    const _tmp$46 = v_stop_button.val;
    const _p$54 = "结束步行";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "textContent", _p$54);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_stop_button.val, "hidden", true);
    const _tmp$47 = v_stop_button.val;
    const _p$55 = () => {
      const _tmp$48 = v_api.val;
      const _p$56 = "stop";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "playback", [_p$56]);
      v_frame_actor.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_frame_actor.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pause_button.val, "hidden", _M0FP36vectie14moontown_2dweb6bridge3put(v_stop_button.val, "hidden", true));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_progress.val, "hidden", true);
      const _tmp$49 = v_status.val;
      const _p$57 = "本地导航演示已结束";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "textContent", _p$57);
      const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset");
      const _p$58 = "stopped";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$50, "landmarkRoute", _p$58);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$47, "onclick", _p$55);
    const _tmp$48 = v_inspector.val;
    const _p$56 = ".landmark-journey";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "querySelector", [_p$56]), "append", [v_pause_button.val, v_stop_button.val]);
    const _tmp$49 = v_inspector.val;
    const _p$57 = "[data-action]";
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$49, "querySelectorAll", [_p$57]));
    const _bind$10 = _bind$9.len;
    const _bind$11 = _bind$9.buf;
    let _tmp$50 = 0;
    while (true) {
      const _ = _tmp$50;
      if (_ < _bind$10) {
        const item_14904 = _bind$11[_];
        const _p$58 = () => {
          const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_14904, "dataset"), "action");
          const _p$59 = "wlxk";
          const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_a, _p$59);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$60, () => {
            const _p$61 = "fab";
            const _p$62 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_a, _p$61);
            return _p$62;
          }))) {
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_study.val, [v_a]);
          } else {
            const _p$61 = "study";
            const _p$62 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_a, _p$61);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$62, () => v_district_selection.val))) {
              const _tmp$51 = v_open_study.val;
              const _p$63 = "district";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$63, v_district_selection.val]);
            } else {
              const _p$63 = "study";
              const _p$64 = "indoor";
              const _p$65 = "compute";
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$63, _p$64, _p$65]), "includes", [v_a]))) {
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_study.val, [v_a]);
              }
            }
          }
          const _p$61 = "walk";
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_a, _p$61);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_walk.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_from, "value"), _M0FP36vectie14moontown_2dweb6bridge3get(v_to, "value")]);
          }
          const _p$63 = "cross";
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_a, _p$63);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$64)) {
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_walk.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id")]);
          }
          const _p$65 = "fit";
          const _p$66 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_a, _p$65);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$66)) {
            const _tmp$51 = v_inspector.val;
            const _p$67 = "details";
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "querySelector", [_p$67]), "open", false);
            const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
            const _p$68 = "street-overview";
            const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "getElementById", [_p$68]);
            const v_camera = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera");
            const _p$69 = "aria-pressed";
            const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge10method__if(v_button, "getAttribute", [_p$69]);
            const _p$70 = "false";
            const _p$71 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$53, _p$70);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$71)) {
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_camera)) {
                _M0FP36vectie14moontown_2dweb6bridge3put(v_camera, "streetRefit", true);
              }
              _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "click", []);
            } else {
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_camera)) {
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_button)) {
                  const _tmp$54 = v_set_map_destination.val;
                  const _p$72 = "";
                  const _p$73 = "";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_p$72, false, _p$73, true]);
                  _M0FP36vectie14moontown_2dweb6bridge3put(v_camera, "streetRefit", true);
                } else {
                  _M0FP36vectie14moontown_2dweb6bridge3put(v_camera, "gentleTrialFramed", false);
                }
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
              }
            }
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(item_14904, "onclick", _p$58);
        _tmp$50 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$51 = v_inspector.val;
    const _p$58 = ".landmark-status";
    v_status.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "querySelector", [_p$58]);
    v_status.val;
    const _tmp$52 = v_inspector.val;
    const _p$59 = "progress";
    v_progress.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "querySelector", [_p$59]);
    v_progress.val;
    v_selected.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    v_selected.val;
    const _tmp$53 = v_inspector.val;
    const _p$60 = ".landmark-note";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "querySelector", [_p$60]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "note"));
    const _tmp$54 = v_inspector.val;
    const _p$61 = "[data-place=\"center\"]";
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "querySelector", [_p$61]);
    const _p$62 = "aria-pressed";
    const _p$63 = "true";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "setAttribute", [_p$62, _p$63]);
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$64 = "div";
    v_pins.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$56, "createElement", [_p$64]);
    v_pins.val;
    const _tmp$57 = v_pins.val;
    const _p$65 = "town-landmark-pins";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "className", _p$65);
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places"));
    const _bind$13 = _bind$12.len;
    const _bind$14 = _bind$12.buf;
    let _tmp$58 = 0;
    while (true) {
      const _ = _tmp$58;
      if (_ < _bind$13) {
        const item_16143 = _bind$14[_];
        const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$66 = "button";
        const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$59, "createElement", [_p$66]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(item_16143, "title"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "place", _M0FP36vectie14moontown_2dweb6bridge3get(item_16143, "id"));
        const _p$67 = () => {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_map_destination.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_16143, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_focus.val, [item_16143]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(v_b, "onclick", _p$67);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_pins.val, "append", [v_b]);
        _tmp$58 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "append", [v_inspector.val, v_pins.val]);
    const _p$66 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6global("innerWidth"), 700, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$66)) {
      const _tmp$59 = v_inspector.val;
      const _p$67 = "details";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$59, "querySelector", [_p$67]), "open", false);
    }
    const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$67 = "app";
    const v_town_root = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$59, "getElementById", [_p$67]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_town_root)) {
      const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge6global("MutationObserver");
      const _p$68 = () => {
        const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$69 = "energy-valley-canvas";
        const v_map = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$61, "getElementById", [_p$69]);
        const _tmp$62 = v_inspector.val;
        const _tmp$63 = v_pins.val;
        const _p$70 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_map);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$62, "hidden", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$63, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$70, () => {
          const _p$71 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_map, "offsetParent"), _M0FP36vectie14moontown_2dweb6bridge11null__value);
          return _p$71;
        })));
        const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$71 = ".knowledge-library-inspector";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$64, "querySelector", [_p$71]))) {
          const _tmp$65 = v_inspector.val;
          const _p$72 = "details";
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$65, "querySelector", [_p$72]), "open", false);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$60, [_p$68]), "observe", [v_town_root, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_setup_u_i.val = _p$8;
  const _p$9 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_baked.val, () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarks"));
      return _p$10;
    }))) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    }
    v_baked.val = true;
    v_baked.val;
    v_api.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarks");
    v_api.val;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
      const _p$10 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "buildings"), "length")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "buildings") : _M0FP36vectie14moontown_2dweb6bridge4list([v_p]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "flatMap", [_p$10]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _tmp$3;
      const _p$11 = (v_a, v_b) => {
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "y"))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "x"));
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "y"));
        return _p$13;
      };
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "sort", [_p$11]);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      v_volumes.val = _tmp$5;
      v_volumes.val;
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadTownTiles"), [v_volumes.val]);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS888(_cont$2, new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__6(_cont_param, bindings, v_tiles, v_api, v_volumes, v_volumes_by_depth, v_render, v_focus, v_install_building_picking, v_setup_u_i, v_directory_ready, v_apply_map_route, _err_cont$2));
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
      let _tmp$7;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$7 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS888(_cont$2, new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5628State__6(_payload, bindings, v_tiles, v_api, v_volumes, v_volumes_by_depth, v_render, v_focus, v_install_building_picking, v_setup_u_i, v_directory_ready, v_apply_map_route, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5588State__0(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS887(new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS5588State__0(_payload));
    }
  });
  v_install.val = _p$9;
  const _p$10 = () => {
    v_shore_request.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(v_shore_request.val, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$11 = "./town-road-review.json";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$11, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")])]);
      const _p$12 = (v_response) => {
        const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "ok"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$14 = "Road geometry unavailable";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$14]));
        }
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_response, "json", []);
      };
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "then", [_p$12]);
      const _p$13 = (v_data) => {
        v_shore_geometry.val = v_data;
        v_shore_geometry.val;
        return v_data;
      };
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "then", [_p$13]);
      const _p$14 = (v_error) => {
        v_shore_request.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        v_shore_request.val;
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(v_error);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "catch", [_p$14]);
    });
    return v_shore_request.val;
  };
  v_load_shore_geometry.val = _p$10;
  const _p$11 = (v_way) => {
    const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_shore_review.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_way);
      return _p$13;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_load_shore_geometry.val, []);
    const _p$13 = (v_data) => {
      const v_focus$2 = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_focus$2.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_way, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "focus"), _M0FP36vectie14moontown_2dweb6bridge4text(v_way)));
      const v_camera = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_focus$2.val, () => v_camera), () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
        const _p$14 = "road";
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "get", [_p$14]), v_way);
        return _p$15;
      }), () => {
        const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state"), "townCamera"));
        return _p$14;
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge6remove(v_camera, "streetTransition");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_camera, "streetFollow", false);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_camera, "gentleTrialFramed", true);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(32);
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_focus$2.val, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_focus$2.val, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const _p$15 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_camera, "x", _p$15);
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(16) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_focus$2.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_focus$2.val, _M0FP36vectie14moontown_2dweb6bridge4text(1))));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_camera, "y", _p$16);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_camera, "z", 1.05);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspector.val)) {
          const _tmp$4 = v_inspector.val;
          const _p$17 = "details";
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "querySelector", [_p$17]), "open", false);
        }
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset");
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_shore_review.val)) {
        const _p$14 = "on";
        _tmp$4 = _p$14;
      } else {
        const _p$14 = "off";
        _tmp$4 = _p$14;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "shoreReview", _tmp$4);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "then", [_p$13]);
    const _p$14 = () => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$15 = "street-walk-status";
      const v_status$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "getElementById", [_p$15]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_status$2)) {
        const _p$16 = "路网复核未载入，请重试";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_status$2, "textContent", _p$16);
      }
      v_shore_review.val = false;
      v_shore_review.val;
      const v_url = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams");
      const _p$16 = "shore-review";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "delete", [_p$16]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state");
      const _p$17 = "";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "replaceState", [_tmp$7, _p$17, v_url]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$18 = "street-shore-review";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "getElementById", [_p$18]);
      const _p$19 = "aria-pressed";
      const _p$20 = "false";
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$9, "setAttribute", [_p$19, _p$20]);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset");
      const _p$21 = "error";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "shoreReview", _p$21);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "catch", [_p$14]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_review_roads.val = _p$11;
  const _p$12 = (v_ctx, v_f) => {
    const _p$13 = (v_x, v_y) => {
      const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _p$14, ">=");
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => {
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "w"), 8), "<=");
        return _p$16;
      }), () => {
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y, _p$16, ">=");
        return _p$17;
      }), () => {
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "h"), 8), "<=");
        return _p$16;
      });
    };
    const v_visible = _p$13;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "save", []);
    const _p$14 = "round";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "lineCap", _p$14);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "lineWidth", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [2, _p$15]));
    const _p$16 = "#c64f3d";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "strokeStyle", _p$16);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "beginPath", []);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_shore_geometry.val, "contacts"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_21140 = _bind$5[_];
        _L: {
          const v_ax = _M0FP36vectie14moontown_2dweb6bridge3get(item_21140, "0");
          const v_ay = _M0FP36vectie14moontown_2dweb6bridge3get(item_21140, "1");
          const v_bx = _M0FP36vectie14moontown_2dweb6bridge3get(item_21140, "2");
          const v_by = _M0FP36vectie14moontown_2dweb6bridge3get(item_21140, "3");
          const group_21202 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [_M0FP36vectie14moontown_2dweb6bridge4list([v_ax, v_ay]), v_f]);
          const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_21202, "0");
          const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_21202, "1");
          const group_21226 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [_M0FP36vectie14moontown_2dweb6bridge4list([v_bx, v_by]), v_f]);
          const v_u = _M0FP36vectie14moontown_2dweb6bridge3get(group_21226, "0");
          const v_v = _M0FP36vectie14moontown_2dweb6bridge3get(group_21226, "1");
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_x, v_u]);
          const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$4, _p$17, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_y, v_v]);
            const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
            const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$5, _p$19, "<");
            return _p$20;
          }), () => {
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_x, v_u]), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "w"), 8), ">");
            return _p$19;
          }), () => {
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_y, v_v]), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "h"), 8), ">");
            return _p$19;
          }))) {
            break _L;
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "moveTo", [v_x, v_y]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "lineTo", [v_u, v_v]);
          break _L;
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "stroke", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "lineWidth", 2);
    const _p$17 = "#673e72";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "strokeStyle", _p$17);
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_shore_geometry.val, "crossings"));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$7) {
        const item_21452 = _bind$8[_];
        _L: {
          const v_gx = _M0FP36vectie14moontown_2dweb6bridge3get(item_21452, "0");
          const v_gy = _M0FP36vectie14moontown_2dweb6bridge3get(item_21452, "1");
          const v_lost = _M0FP36vectie14moontown_2dweb6bridge3get(item_21452, "2");
          const group_21514 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [_M0FP36vectie14moontown_2dweb6bridge4list([v_gx, v_gy]), v_f]);
          const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_21514, "0");
          const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_21514, "1");
          const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_visible, [v_x, v_y]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
            break _L;
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "beginPath", []);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_lost)) {
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(4);
            const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(4);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "moveTo", [_p$19, _p$20]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "lineTo", [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, 4), _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 4)]);
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 4);
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(4);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "moveTo", [_tmp$5, _p$21]);
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(4);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "lineTo", [_p$22, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 4)]);
          } else {
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "arc", [v_x, v_y, 4, 0, _p$19]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "stroke", []);
          break _L;
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "restore", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_draw_road_review.val = _p$12;
  const _p$13 = (v_id, v_component) => {
    const v_host = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
    const _p$14 = (v_p) => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id"), v_id);
      return _p$15;
    };
    const v_place = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "find", [_p$14]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_place, () => v_inspector.val))) {
      const _tmp$3 = v_focus.val;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_place, "buildings");
      const _p$15 = (v_b) => {
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "id"), v_component);
        return _p$16;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_place, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "find", [_p$15])]);
      return true;
    }
    const _tmp$3 = v_project_list.val;
    const _p$15 = (v_p) => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id"), v_id);
      return _p$16;
    };
    v_host.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "find", [_p$15]), "host");
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "districts"), "focusDistrict", [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_host.val, () => v_id)]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$16, () => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "surroundings");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$17 = "energy-valley-canvas";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "locate", [v_id, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "getElementById", [_p$17]), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera")]));
      return _p$18;
    }))) {
      return false;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
    v_district_selection.val = v_id;
    v_district_selection.val;
    const _tmp$4 = v_inspector.val;
    const _p$17 = "[data-action=\"wlxk\"]";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "querySelector", [_p$17]);
    const _p$18 = "xingke";
    const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$18);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "hidden", _p$19);
    const _tmp$6 = v_inspector.val;
    const _p$20 = "summary";
    const v_summary = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "querySelector", [_p$20]);
    const _p$21 = "b";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4call(v_summary, "querySelector", [_p$21]);
    let _tmp$8;
    const _p$22 = "xingke";
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$22);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      const _p$24 = "星科";
      _tmp$8 = _p$24;
    } else {
      const _p$24 = "园区";
      _tmp$8 = _p$24;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "textContent", _tmp$8);
    const _p$24 = "住宅与园区";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_summary, "title", _p$24);
    const _p$25 = "aria-label";
    const _p$26 = "住宅与园区";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_summary, "setAttribute", [_p$25, _p$26]);
    const _tmp$9 = v_inspector.val;
    const _p$27 = "details";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "querySelector", [_p$27]);
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6global("innerWidth"), 700, ">=");
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "open", _p$28);
    const _tmp$11 = v_inspector.val;
    const _p$29 = "h2";
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "querySelector", [_p$29]);
    const _p$30 = "住宅与园区";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "textContent", _p$30);
    const _tmp$13 = v_inspector.val;
    const _p$31 = "[data-action=\"indoor\"],[data-action=\"compute\"],.landmark-advanced";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "querySelectorAll", [_p$31]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$4) {
        const item_22728 = _bind$5[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(item_22728, "hidden", true);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_building_picker.val, "hidden", _M0FP36vectie14moontown_2dweb6bridge3put(v_site_toggle.val, "hidden", true));
    const _tmp$15 = v_inspector.val;
    const _p$32 = "[data-place]";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "querySelectorAll", [_p$32]);
    const _p$33 = (v_b) => {
      const _p$34 = "aria-pressed";
      const _p$35 = "false";
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$34, _p$35]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "forEach", [_p$33]);
    v_district_names.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(v_district_names.val, () => {
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$34 = "district-studies.json";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$18, [_p$34, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")])]);
      const _p$35 = (v_r) => _M0FP36vectie14moontown_2dweb6bridge4call(v_r, "json", []);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "then", [_p$35]);
      const _p$36 = (v_db) => {
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_db, "catalog"), "projects");
        const _p$37 = (v_s) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "name")]);
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$21, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "map", [_p$37])]);
      };
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "then", [_p$36]);
      const _p$37 = () => {
        v_district_names.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
        v_district_names.val;
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "catch", [_p$37]);
    });
    v_district_names.val;
    const _tmp$17 = v_district_names.val;
    const _p$34 = (v_names) => {
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_district_selection.val, v_id);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$35, () => {
        const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_names, "has", [v_id]));
        return _p$36;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_title = _M0FP36vectie14moontown_2dweb6bridge4call(v_names, "get", [v_id]);
      const _tmp$18 = v_inspector.val;
      const _p$36 = "h2";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "querySelector", [_p$36]), "textContent", v_title);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_summary, "title", v_title);
      const _p$37 = "aria-label";
      const _p$38 = " · 地标";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_summary, "setAttribute", [_p$37, _M0FP36vectie14moontown_2dweb6bridge3add(v_title, _p$38)]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "then", [_p$34]);
    return true;
  };
  v_focus_in_town.val = _p$13;
  const _p$14 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "surroundings"), "directory", []);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7208State__0(_cont_param, v_project_list));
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
      return _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS889(new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7208State__0(_payload, v_project_list));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_projects.val = _p$14;
  const _p$15 = (v_id, arg_1, arg_2, arg_3) => {
    const v_picker = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
    const v_component = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
      const _p$16 = "";
      return _p$16;
    });
    const v_refit = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => false);
    const v_u = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getElementById", [_p$16]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_button)) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_u, "searchParams");
      const _p$17 = "view";
      let _tmp$4;
      const _p$18 = "aria-pressed";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "getAttribute", [_p$18]);
      const _p$19 = "true";
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$19);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _p$21 = "overview";
        _tmp$4 = _p$21;
      } else {
        const _p$21 = "living-room";
        _tmp$4 = _p$21;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "set", [_p$17, _tmp$4]);
    }
    const _p$17 = "projects";
    const _p$18 = "district";
    const _p$19 = "road";
    const _p$20 = "landmarks";
    const _p$21 = "study";
    const _p$22 = "unit";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18, _p$19, _p$20, _p$21, _p$22]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_23861 = _bind$5[_];
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "searchParams"), "delete", [item_23861]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_id)) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_u, "searchParams");
      const _p$23 = "district";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", [_p$23, v_id]);
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_picker)) {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_u, "searchParams");
        const _p$23 = "projects";
        const _p$24 = "1";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", [_p$23, _p$24]);
      }
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_component)) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_u, "searchParams");
      const _p$23 = "landmarks";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", [_p$23, v_component]);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "pushMap"), [v_u, v_refit]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_set_map_destination.val = _p$15;
  const _p$16 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_projects.val, []);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7358State__0(_cont_param, v_directory_picker, v_regional_landmarks, v_visit_district, v_project_error));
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
      return _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS890(new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7358State__0(_payload, v_directory_picker, v_regional_landmarks, v_visit_district, v_project_error));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_show_projects.val = _p$16;
  const _p$17 = (v_key) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(v_viewer.val, "close", []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    v_route_generation.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_route_generation.val, 1);
    const v_n = v_route_generation.val;
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_projects.val, []);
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
        const _bind$6 = _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7538State__0(_cont_param, v_inspector, v_directory_picker, v_route_generation, v_focus_in_town, v_set_map_destination, v_key, v_n));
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
      return _M0FP36vectie14moontown_2dweb13town__map__js10initializeN16_2aasync__driverS891(new _M0DTP36vectie14moontown_2dweb13town__map__js55_24vectie_2fmoontown_2dweb_2ftown__map__js_2einitializeL5StateS7538State__0(_payload, v_inspector, v_directory_picker, v_route_generation, v_focus_in_town, v_set_map_destination, v_key, v_n));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_visit_district.val = _p$17;
  const _p$18 = () => {
    v_route_generation.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_route_generation.val, 1);
    const v_n = v_route_generation.val;
    const v_q = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
    const _p$19 = "study";
    const v_study = _M0FP36vectie14moontown_2dweb6bridge4call(v_q, "get", [_p$19]);
    const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_study);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_viewer.val, "close", []);
    } else {
      const _p$21 = "fab";
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_study, _p$21);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        const _tmp$2 = v_open_study.val;
        const _p$23 = "fab";
        const _p$24 = "";
        const _p$25 = "";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$23, _p$24, _M0FP36vectie14moontown_2dweb6bridge11null__value, _p$25, true]);
      }
    }
    const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_directory_ready.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$22 = "wlxk";
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_study, _p$22);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      const _tmp$2 = v_open_study.val;
      const _p$24 = "wlxk";
      const _p$25 = "";
      const _tmp$3 = v_selected.val;
      const _p$26 = "";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$24, _p$25, _tmp$3, _p$26, true]);
    } else {
      const _p$24 = "district/";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_study, "startsWith", [_p$24]))) {
        const _tmp$2 = v_open_study.val;
        const _p$25 = "district";
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(v_study, "slice", [9]);
        const _tmp$4 = v_selected.val;
        const _p$26 = "unit";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$25, _tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_q, "get", [_p$26]), () => {
          const _p$27 = "";
          return _p$27;
        }), true]);
      } else {
        const _p$25 = "landmark/";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_study, "startsWith", [_p$25]))) {
          const v_p = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
          const _p$26 = (v_p$2) => {
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p$2, "id"), _M0FP36vectie14moontown_2dweb6bridge4call(v_study, "slice", [9]));
            return _p$27;
          };
          v_p.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$26]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_p.val)) {
            const _tmp$3 = v_open_study.val;
            const _p$27 = "study";
            const _p$28 = "";
            const _tmp$4 = v_p.val;
            const _p$29 = "";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$27, _p$28, _tmp$4, _p$29, true]);
          }
        }
      }
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_directory_picker.val)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_directory_picker.val, "hidden", true);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspector.val)) {
      const _tmp$2 = v_inspector.val;
      const _p$24 = "data-district";
      const _p$25 = "district";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "toggleAttribute", [_p$24, _M0FP36vectie14moontown_2dweb6bridge4call(v_q, "has", [_p$25])]);
      const _p$26 = "district";
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_q, "has", [_p$26]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        const _tmp$3 = v_inspector.val;
        const _p$28 = "details";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "querySelector", [_p$28]), "open", false);
      }
    }
    const _p$24 = "district";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_q, "has", [_p$24]), () => {
      const _p$25 = "projects";
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_q, "has", [_p$25]);
    }))) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_projects.val, []);
      const _p$25 = () => {
        const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_n, v_route_generation.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$27 = "district";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_q, "has", [_p$27]))) {
          const _tmp$3 = v_focus_in_town.val;
          const _p$28 = "district";
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(v_q, "get", [_p$28]);
          const _p$29 = "landmarks";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4call(v_q, "get", [_p$29])]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_projects.val, []);
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "restoreCamera"), []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "then", [_p$25]), "catch", [v_project_error.val]);
    } else {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "restoreCamera"), []));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
        const _tmp$2 = v_review_roads.val;
        const _p$26 = "road";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(v_q, "get", [_p$26])]);
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_apply_map_route.val = _p$18;
  const _p$19 = () => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$20 = "street-walk-status";
    const v_status$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getElementById", [_p$20]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_status$2)) {
      const _p$21 = "项目暂未载入，请重试";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_status$2, "textContent", _p$21);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_project_error.val = _p$19;
  const _p$20 = (v_pos, v_p) => {
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pos, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"));
    const v_dx = _p$21;
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pos, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "y"));
    const v_dy = _p$22;
    const group_33289 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "east");
    const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(group_33289, "0");
    const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(group_33289, "1");
    const group_33302 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "south");
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(group_33302, "0");
    const v_d = _M0FP36vectie14moontown_2dweb6bridge3get(group_33302, "1");
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a) * _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) * _M0FP36vectie14moontown_2dweb6bridge6number(v_c);
    const _p$25 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
    const v_det = _p$25;
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) * _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dy) * _M0FP36vectie14moontown_2dweb6bridge6number(v_c);
    const _p$28 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$27);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) / _M0FP36vectie14moontown_2dweb6bridge6number(v_det);
    const v_u = _p$29;
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dy) * _M0FP36vectie14moontown_2dweb6bridge6number(v_a);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) * _M0FP36vectie14moontown_2dweb6bridge6number(v_b);
    const _p$32 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) / _M0FP36vectie14moontown_2dweb6bridge6number(v_det);
    const v_v = _p$33;
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_u]), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "halfWidth"), "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$34, () => {
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_v]), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "halfDepth"), "<");
      return _p$35;
    });
  };
  v_inside_bridge.val = _p$20;
  v_tiles.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
  v_selected.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_api.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_inspector.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_pins.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_status.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_progress.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_viewer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_building_picker.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_volumes.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  v_volumes_by_depth.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
  const _p$21 = "site-review";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "get", [_p$21]);
  const _p$22 = "1";
  const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$22);
  v_reviewing_site.val = _p$23;
  v_site_toggle.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_district_selection.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_district_names.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_frame_actor.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_baked.val = false;
  v_paused.val = false;
  v_pause_button.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_stop_button.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset");
  const _p$24 = "loading";
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "landmarkModels", _p$24);
  const _p$25 = (v_p) => {
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
    const _p$26 = "bridge";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "endsWith", [_p$26]);
  };
  v_bridge.val = _p$25;
  const _p$26 = (v_p, v_f, arg_2) => {
    const v_h = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "w")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(32);
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
    const _p$29 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "cx"));
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, _p$31);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "h")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(16) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))));
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "cy"));
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) - _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
    return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge3add(_p$32, _p$36)]);
  };
  v_screen.val = _p$26;
  const _p$27 = () => {
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$28 = "landmark-interaction";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$5, "__moontownGoldenValleyRender", [_p$28]);
  };
  v_render.val = _p$27;
  const _p$28 = (v_name) => {
    const _p$29 = "M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5";
    const _tmp$5 = { _0: "layers", _1: _p$29 };
    const _p$30 = "M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10";
    const _tmp$6 = { _0: "cube", _1: _p$30 };
    const _p$31 = "M4 22V3h16v19M2 22h20M9 22V9h6v13M12 14h.01";
    const _tmp$7 = { _0: "indoor", _1: _p$31 };
    const _p$32 = "M3 3h18v7H3zM3 14h18v7H3zM6 6h1M6 17h1M11 6h7M11 17h7";
    const _tmp$8 = { _0: "server", _1: _p$32 };
    const _p$33 = "M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5";
    const _tmp$9 = { _0: "fit", _1: _p$33 };
    const _p$34 = "M4 3v6m0 6v6M12 3v12m0 4v2M20 3v2m0 6v10M1 9h6v6H1zM9 15h6v4H9zM17 5h6v6h-6z";
    const _tmp$10 = { _0: "sliders", _1: _p$34 };
    const _p$35 = "M15 5l-7 7 7 7M8 12h13";
    const _p$36 = `<svg class=\"town-ui-svg\" aria-hidden=\"true\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "back", _1: _p$35 }], 7)), _M0FP36vectie14moontown_2dweb6bridge4text(v_name)))}\"></path></svg>`;
    return _p$36;
  };
  v_icon.val = _p$28;
  const v_region_request = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
  const _p$29 = "shore-review";
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(v_region_request, "get", [_p$29]);
  const _p$30 = "1";
  const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$30);
  v_shore_review.val = _p$31;
  v_shore_geometry.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_shore_request.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$32 = "click";
  const _p$33 = (v_event) => {
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target");
    const _p$34 = "#street-shore-review";
    const v_control = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$7, "closest", [_p$34]);
    const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_control);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_shore_review.val);
    v_shore_review.val = _p$36;
    v_shore_review.val;
    const _p$37 = "aria-pressed";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_control, "setAttribute", [_p$37, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_shore_review.val])]);
    const v_url = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_shore_review.val)) {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams");
      const _p$38 = "shore-review";
      const _p$39 = "1";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "set", [_p$38, _p$39]);
    } else {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams");
      const _p$38 = "shore-review";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "delete", [_p$38]);
    }
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state");
    const _p$38 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "replaceState", [_tmp$9, _p$38, v_url]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_shore_review.val)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_review_roads.val, []);
    } else {
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset");
      const _p$39 = "off";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "shoreReview", _p$39);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "addEventListener", [_p$32, _p$33]);
  v_directory_ready.val = false;
  v_directory_picker.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_route_generation.val = 0;
  const _p$34 = "未来中心";
  const _tmp$7 = { _0: "center", _1: _p$34 };
  const _p$35 = "未来视界";
  const _tmp$8 = { _0: "vision", _1: _p$35 };
  const _p$36 = "未来科学城东路桥";
  const _tmp$9 = { _0: "east-bridge", _1: _p$36 };
  const _p$37 = "未来科学城路桥";
  v_regional_landmarks.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, { _0: "arch-bridge", _1: _p$37 }], 4));
  v_project_list.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
  const _p$38 = "town-map-route";
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$38, v_apply_map_route.val]);
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$39 = "click";
  const _p$40 = (v_event) => {
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target");
    const _p$41 = "#street-fab";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$12, "closest", [_p$41]))) {
      const _tmp$13 = v_open_study.val;
      const _p$42 = "fab";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$42]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "addEventListener", [_p$39, _p$40]);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
  const _p$41 = "study";
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "get", [_p$41]);
  const _p$42 = "fab";
  const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$42);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_apply_map_route.val, []);
  }
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$44 = "click";
  const _p$45 = (v_event) => {
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target");
    const _p$46 = "#street-project-distribution";
    const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$15, "closest", [_p$46]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$47, () => {
      const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "button"), 0);
      return _p$48;
    }), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "ctrlKey")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "metaKey")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "shiftKey")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "altKey")))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
    const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_directory_ready.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_directory_picker.val, "isConnected"), () => {
      const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_directory_picker.val, "hidden"));
      return _p$49;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_directory_picker.val, "hidden", true);
      const _tmp$16 = v_set_map_destination.val;
      const _p$49 = "";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$49]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$16 = v_set_map_destination.val;
    const _p$49 = "";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$49, true]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_projects.val, []), "catch", [v_project_error.val]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "addEventListener", [_p$44, _p$45]);
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
  const object_27335 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "ready", false);
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "districtReserved", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "districts"), "reserved"));
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "districtReady", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "districts"), "ready"));
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "warmGround", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "surroundings"), "warmGround"));
  const _p$46 = (v_ctx, v_cx, v_cy, v_z, v_w, v_h) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "surroundings"), "ground", [v_ctx, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cx", _1: v_cx }, { _0: "cy", _1: v_cy }, { _0: "z", _1: v_z }, { _0: "w", _1: v_w }, { _0: "h", _1: v_h }], 5))]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "drawSurroundings", _p$46);
  const _p$47 = () => {
    const _tmp$16 = v_open_study.val;
    const _p$48 = "wlxk";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$48]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "openXingkeTour", _p$47);
  const _p$48 = (v_key) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_visit_district.val, [v_key]), "catch", [v_project_error.val]);
    return true;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "visitDistrict", _p$48);
  const _p$49 = (v_bounds, v_first, v_last, v_f) => {
    let v_d = v_first;
    let first_27697 = true;
    while (true) {
      if (first_27697) {
        first_27697 = false;
      } else {
        v_d = _M0FP36vectie14moontown_2dweb6bridge3add(v_d, 1);
        v_d;
      }
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_d, v_last, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
        break;
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_volumes_by_depth.val, "get", [v_d]), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$16 = 0;
      while (true) {
        const _ = _tmp$16;
        if (_ < _bind$4) {
          const item_27734 = _bind$5[_];
          const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_tile = _M0FP36vectie14moontown_2dweb6bridge4call(v_tiles.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_27734, "id")]);
          v_y.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(item_27734, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(item_27734, "y")]), v_f]), _M0FP36vectie14moontown_2dweb6bridge4text(1));
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "top");
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val);
          const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "top"), 128)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
          const _p$52 = _tmp$19 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$51);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_bounds, "top", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "min", [_tmp$18, _p$52]));
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "bottom");
          const _tmp$22 = v_y.val;
          const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "height")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "top"));
          const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$53, 128)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_bounds, "bottom", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "max", [_tmp$21, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$22, _p$54)]));
          _tmp$16 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "districts"), "expandTrafficBand", [v_bounds, v_d, v_f]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "expandTrafficBand", _p$49);
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "trafficStats", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "traffic"), "stats"));
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "trafficLayers", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "traffic"), "layers"));
  const _p$50 = (v_key) => {
    const _tmp$16 = v_api.val;
    const _p$51 = "center";
    const _p$52 = "district:";
    const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$16, "route", [_p$51, _M0FP36vectie14moontown_2dweb6bridge3add(_p$52, v_key)]), "ok"), true);
    return _p$53;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "canWalkDistrict", _p$50);
  const _p$51 = (v_key) => {
    const _p$52 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(object_27335, "canWalkDistrict", [v_key]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
      return false;
    }
    _M0FP36vectie14moontown_2dweb6bridge10method__if(v_viewer.val, "close", []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_map_destination.val, [v_key]);
    const _tmp$16 = v_walk.val;
    const _p$53 = "center";
    const _p$54 = "district:";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$53, _M0FP36vectie14moontown_2dweb6bridge3add(_p$54, v_key)]);
    const _tmp$17 = v_inspector.val;
    const _p$55 = "details";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "querySelector", [_p$55]), "open", true);
    return true;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "walkDistrict", _p$51);
  const _p$52 = (v_ctx, v_depth, v_cx, v_cy, v_z, v_w, v_h, v_seconds, v_reduced, v_hour) => {
    const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(object_27335, "ready"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_f = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cx", _1: v_cx }, { _0: "cy", _1: v_cy }, { _0: "z", _1: v_z }, { _0: "w", _1: v_w }, { _0: "h", _1: v_h }], 5));
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_depth, 0);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$54, () => v_shore_review.val), () => v_shore_geometry.val))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw_road_review.val, [v_ctx, v_f]);
    }
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_depth, 0);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$55, () => v_reviewing_site.val))) {
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
      const _p$56 = (v_p) => {
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
        const _p$57 = "center";
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$57);
        return _p$58;
      };
      const v_campus = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "find", [_p$56]);
      const _p$57 = "#817969";
      const _tmp$17 = { _0: "excluded-west", _1: _p$57 };
      const _p$58 = "#659187";
      const _tmp$18 = { _0: "west", _1: _p$58 };
      const _p$59 = "#477b9b";
      const _tmp$19 = { _0: "middle-west", _1: _p$59 };
      const _p$60 = "#477b9b";
      const _tmp$20 = { _0: "middle-east", _1: _p$60 };
      const _p$61 = "#8f6d9a";
      const v_colors = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, _tmp$20, { _0: "east", _1: _p$61 }], 5));
      const _p$62 = (v_ring, v_color, v_opacity) => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "beginPath", []);
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_ring, "entries", []));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$21 = 0;
        while (true) {
          const _ = _tmp$21;
          if (_ < _bind$4) {
            const item_28846 = _bind$5[_];
            const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_28846, "0");
            const v_point = _M0FP36vectie14moontown_2dweb6bridge3get(item_28846, "1");
            const group_28891 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [v_point, v_f]);
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_28891, "0");
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_28891, "1");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "lineTo", [v_x, v_y]);
            } else {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "moveTo", [v_x, v_y]);
            }
            _tmp$21 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "closePath", []);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", v_color);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "globalAlpha", v_opacity);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fill", []);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "globalAlpha", 0.95);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "strokeStyle", v_color);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "stroke", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const v_polygon = _p$62;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "save", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "lineWidth", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [1, _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z")]));
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_campus, "blocks"));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$21 = 0;
      while (true) {
        const _ = _tmp$21;
        if (_ < _bind$4) {
          const item_29155 = _bind$5[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_polygon, [_M0FP36vectie14moontown_2dweb6bridge3get(item_29155, "ring"), _M0FP36vectie14moontown_2dweb6bridge3get(v_colors, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_29155, "id"))), 0.18]);
          _tmp$21 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_campus, "buildings"));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$22 = 0;
      while (true) {
        const _ = _tmp$22;
        if (_ < _bind$7) {
          const item_29236 = _bind$8[_];
          const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(item_29236, "footprint");
          const _p$63 = "#163f42";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_polygon, [_tmp$23, _p$63, 0.24]);
          _tmp$22 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "restore", []);
    }
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_depth, 0);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
      const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "traffic"), "layers"), "recording", []));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "traffic"), "prepare", [v_f, v_seconds, v_reduced, v_hour]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "districts"), "setHour", [v_hour]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "traffic");
      const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "draw", [v_ctx, _p$58, v_f]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "surroundings"), "drawBuildings", [v_ctx, v_f]);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "traffic"), "draw", [v_ctx, v_depth, v_f]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "districts"), "drawDepth", [v_ctx, v_depth, v_f]);
    const v_row = _M0FP36vectie14moontown_2dweb6bridge4call(v_volumes_by_depth.val, "get", [v_depth]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_row)) {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_row);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$16 = 0;
      while (true) {
        const _ = _tmp$16;
        if (_ < _bind$4) {
          const item_29618 = _bind$5[_];
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_bridge.val, [item_29618]))) {
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint_approaches.val, [v_ctx, item_29618, v_f]);
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint.val, [v_ctx, item_29618, _M0FP36vectie14moontown_2dweb6bridge4call(v_tiles.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_29618, "id")]), v_f]);
          _tmp$16 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_depth, 431);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_27335, "projectPins", [v_f]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "draw", _p$52);
  const _p$53 = () => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_reviewing_site.val, () => {
    const _p$54 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_shore_review.val);
    const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54);
    return _p$55;
  }), () => {
    const _p$54 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame_actor.val, "position"));
    const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54);
    return _p$55;
  });
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "wheelArtBlocked", _p$53);
  const _p$54 = (v_f) => {
    const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_pins.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$55, () => {
      const _p$56 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_api.val);
      return _p$56;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "w");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "h");
    const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z");
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$56 = "energy-valley-canvas";
    const v_rect = _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "getElementById", [_p$56]), "getBoundingClientRect", []);
    const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_rect);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_pins.val, "children"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$4) {
        const item_30017 = _bind$5[_];
        const v_p = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
        const _p$58 = (v_p$2) => {
          const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_30017, "dataset"), "place"));
          return _p$59;
        };
        v_p.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "find", [_p$58]);
        const group_30104 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_p.val, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p.val, "y")]), v_f]);
        v_x.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_30104, "0");
        v_y.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_30104, "1");
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(item_30017, "style");
        const _p$59 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "left"), v_x.val))}px`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "left", _p$59);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(item_30017, "style");
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top");
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "forCanvas");
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$60 = "energy-valley-canvas";
        const _p$61 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$21, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "getElementById", [_p$60])]), "screenY", [v_x.val, v_y.val])), 18))}px`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "top", _p$61);
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x.val, 0, "<");
        _M0FP36vectie14moontown_2dweb6bridge3put(item_30017, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$62, () => {
          const _p$63 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x.val, v_w, ">");
          return _p$63;
        }), () => {
          const _p$63 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y.val, 0, "<");
          return _p$63;
        }), () => {
          const _p$63 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y.val, v_h, ">");
          return _p$63;
        }), () => {
          const _p$63 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.13, "<");
          return _p$63;
        }));
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "projectPins", _p$54);
  const _p$55 = (v_ctx, v_path, v_position, v_done, v_cx, v_cy, v_z, v_w, v_h, v_draw_agent) => {
    const _p$56 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(object_27335, "ready"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_f = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cx", _1: v_cx }, { _0: "cy", _1: v_cy }, { _0: "z", _1: v_z }, { _0: "w", _1: v_w }, { _0: "h", _1: v_h }], 5));
    v_frame_actor.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "position", _1: v_position }, { _0: "progress", _1: v_done }], 2));
    v_frame_actor.val;
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
    const _p$57 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_bridge.val, [v_p]), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inside_bridge.val, [v_position, v_p]));
    const v_selected_bridge = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "find", [_p$57]);
    const v_elevation = 0;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "save", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "beginPath", []);
    let v_i = 0;
    let first_30670 = true;
    while (true) {
      if (first_30670) {
        first_30670 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
        break;
      }
      const v_a = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), v_f]);
      _M0FP36vectie14moontown_2dweb6bridge5truth(v_i) ? _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "lineTo", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_a])])) : _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "moveTo", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_a])]));
      continue;
    }
    const _p$58 = "#4d8174";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "strokeStyle", _p$58);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "lineWidth", 2);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "setLineDash", [_M0FP36vectie14moontown_2dweb6bridge4list([4, 5])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "stroke", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "setLineDash", [_M0FP36vectie14moontown_2dweb6bridge4list([])]);
    const group_30873 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [v_position, v_f, v_elevation]);
    const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_30873, "0");
    const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_30873, "1");
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw_agent, [v_x, v_y]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "districts"), "drawNearer", [v_ctx, v_position, v_f]);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_volumes.val);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$4) {
        const item_31129 = _bind$5[_];
        const v_t = _M0FP36vectie14moontown_2dweb6bridge4call(v_tiles.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_31129, "id")]);
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_selected_bridge, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_31129, "id"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint.val, [v_ctx, item_31129, _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "front"), v_f]);
        } else {
          const _p$60 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(item_31129, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(item_31129, "y")), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_position, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_position, _M0FP36vectie14moontown_2dweb6bridge4text(1))), ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint.val, [v_ctx, item_31129, v_t, v_f]);
          }
        }
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "restore", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_progress.val, "value", v_done);
    let v_label;
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_done, 1, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
      const _p$60 = "演示已到达";
      v_label = _p$60;
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val)) {
        const _p$60 = "演示已暂停";
        v_label = _p$60;
      } else {
        const _p$60 = "演示角色行走中";
        v_label = _p$60;
      }
    }
    const _p$60 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_status.val, "textContent"), v_label);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "textContent", v_label);
    }
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset");
    let _tmp$19;
    const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_done, 1, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
      const _p$62 = "arrived";
      _tmp$19 = _p$62;
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val)) {
        const _p$62 = "paused";
        _tmp$19 = _p$62;
      } else {
        const _p$62 = "walking";
        _tmp$19 = _p$62;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "landmarkRoute", _tmp$19);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "drawRoute", _p$55);
  const _p$56 = (v_client_x, v_client_y, v_canvas, v_camera) => {
    const v_client_y$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_client_y);
    const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(object_27335, "ready"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
      return false;
    }
    const v_rect = _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "getBoundingClientRect", []);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "forCanvas"), [v_canvas]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top");
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_client_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "left"));
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_client_y$2.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top"));
    v_client_y$2.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$16, _M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [_p$58, _p$59]));
    v_client_y$2.val;
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "w", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "w") }, { _0: "h", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h") }, { _0: "cx", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_camera, "x") }, { _0: "cy", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_camera, "y") }, { _0: "z", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_camera, "z") }], 5));
    const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_volumes.val, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    let v_i = _p$60;
    let first_31994 = true;
    while (true) {
      if (first_31994) {
        first_31994 = false;
      } else {
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_i = _p$61;
        v_i;
      }
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 0, ">=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
        break;
      }
      const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_p = _M0FP36vectie14moontown_2dweb6bridge3get(v_volumes.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
      const _p$62 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "component"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
        continue;
      }
      const v_t = _M0FP36vectie14moontown_2dweb6bridge4call(v_tiles.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id")]);
      const group_32113 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen.val, [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "y")]), v_frame]);
      v_x.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_32113, "0");
      v_y.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_32113, "1");
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_client_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "left"));
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$63) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val);
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$64) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "z"));
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$65) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "left"));
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$66) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "width"));
      const v_u = _p$67;
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_client_y$2.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top"));
      const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$68) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val);
      const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$69) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "z"));
      const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$70, _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "top"))) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "height"));
      const v_v$2 = _p$71;
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_u, 0, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$72, () => {
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_v$2, 0, "<");
        return _p$73;
      }), () => {
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_u, 1, ">=");
        return _p$73;
      }), () => {
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_v$2, 1, ">=");
        return _p$73;
      }))) {
        continue;
      }
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "levels");
      const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_level = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "at", [_p$73]);
      const _p$74 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_t, "hit"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$74)) {
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$75 = "canvas";
        const v_mask = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "createElement", [_p$75]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_mask, "width", _M0FP36vectie14moontown_2dweb6bridge3get(v_level, "width"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_mask, "height", _M0FP36vectie14moontown_2dweb6bridge3get(v_level, "height"));
        const _p$76 = "2d";
        const v_ctx = _M0FP36vectie14moontown_2dweb6bridge4call(v_mask, "getContext", [_p$76]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "drawImage", [v_level, 0, 0]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_t, "hit", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "getImageData", [0, 0, _M0FP36vectie14moontown_2dweb6bridge3get(v_mask, "width"), _M0FP36vectie14moontown_2dweb6bridge3get(v_mask, "height")]), "data"));
      }
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "hit");
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(v_v$2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_level, "height"));
      const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "floor", [_p$75])) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_level, "width"));
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(v_u) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_level, "width"));
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$76, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "floor", [_p$77]))) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$18, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_p$78, 3))), 190, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$79)) {
        continue;
      }
      const _tmp$21 = v_set_map_destination.val;
      const _p$80 = "center";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$80, false, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id")]);
      const _tmp$22 = v_focus.val;
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places");
      const _p$81 = (v_item) => {
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id");
        const _p$82 = "center";
        const _p$83 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$24, _p$82);
        return _p$83;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "find", [_p$81]), v_p]);
      return true;
    }
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "districts");
    const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_client_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "left"));
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_client_y$2.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top"));
    const v_district = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "hit", [_p$61, _p$62, v_frame]), () => {
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "surroundings");
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_client_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "left"));
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_client_y$2.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_rect, "top"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "hit", [_p$63, _p$64, v_frame]);
    });
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_district)) {
      const _tmp$18 = v_open_study.val;
      const _p$63 = "district";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$63, v_district]);
      return true;
    }
    return false;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "pick", _p$56);
  const _p$57 = () => {
    const _tmp$16 = { _0: "ready", _1: _M0FP36vectie14moontown_2dweb6bridge3get(object_27335, "ready") };
    const _tmp$17 = { _0: "places", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_api.val, "places") };
    const _tmp$18 = { _0: "actor", _1: v_frame_actor.val };
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_tiles.val])]));
    const _p$58 = (arg_0) => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_t = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "width", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "width") }, { _0: "height", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "height") }, { _0: "depth", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_t, "depth") }], 4));
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, _tmp$18, { _0: "tiles", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "map", [_p$58]) }], 4));
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_27335, "inspect", _p$57);
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "__townLandmarkPainter", object_27335);
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
  const _p$58 = "town-landmarks-ready";
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$58, v_install.val]);
  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
  const _p$59 = "load";
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$59, v_install.val, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "once", _1: true }], 1))]);
  _M0FP36vectie14moontown_2dweb6bridge6invoke(v_install.val, []);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb13town__map__js10initialize({meta: import.meta, "forCanvas": townImport0["forCanvas"], "pushMap": townImport0["pushMap"], "restoreCamera": townImport0["restoreCamera"], "surroundings": townImport1, "loadTownTiles": townImport2["loadTownTiles"], "decodeTile": townImport2["decodeTile"], "traffic": townImport3, "districts": townImport4});
