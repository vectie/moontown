// Generated from src/ui/town-web/region_scene_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./district-facades.js"
import * as townImport1 from "./district-ground.js"
import * as townImport2 from "./street-motion.js"
import * as townImport3 from "./region-geometry.js"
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
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb17region__scene__js59_24vectie_2fmoontown_2dweb_2fregion__scene__js_2einitializeL5StateS4578State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb17region__scene__js59_24vectie_2fmoontown_2dweb_2fregion__scene__js_2einitializeL5StateS4578State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb17region__scene__js59_24vectie_2fmoontown_2dweb_2fregion__scene__js_2einitializeL5StateS4728State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb17region__scene__js59_24vectie_2fmoontown_2dweb_2fregion__scene__js_2einitializeL5StateS4728State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moontown_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoontown_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS796(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS796(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS796(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS815(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS815(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS815(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge4bits(a) {
  return Number(BigInt.asIntN(32, $i64_trunc_f64(_M0FP36vectie14moontown_2dweb6bridge6number(a)))) | 0;
}
function _M0FP36vectie14moontown_2dweb6bridge8bit__and(a, b) {
  const _p$2 = _M0FP36vectie14moontown_2dweb6bridge4bits(a) & _M0FP36vectie14moontown_2dweb6bridge4bits(b);
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb6bridge5shift(a, b) {
  const _p$2 = _M0FP36vectie14moontown_2dweb6bridge4bits(a) >> (_M0FP36vectie14moontown_2dweb6bridge4bits(b) & 31);
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb6bridge15unsigned__shift(a, b) {
  const _p$2 = $f64_convert_i32_u(_M0FP36vectie14moontown_2dweb6bridge4bits(a) >>> (_M0FP36vectie14moontown_2dweb6bridge4bits(b) & 31) | 0);
  return _p$2;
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
function _M0FP36vectie14moontown_2dweb17region__scene__js10initializeN16_2aasync__driverS860(_state) {
  const _State_0 = _state;
  const v_name = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ok"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
    const _p$3 = " ";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$3), _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "status"))]);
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
  const _p$3 = ".bin";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_name, "endsWith", [_p$3]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$2)) {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Response");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "body");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("DecompressionStream");
    const _p$4 = "gzip";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$5, [_p$4]);
    let _tmp$6;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$6 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "pipeThrough", [_tmp$6]);
    let _tmp$7;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$7 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_tmp$7]);
    let _tmp$8;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$8 = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "json", []);
    let _tmp$9;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$9 = _ok._0;
    } else {
      return _bind$7;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$9));
  } else {
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "json", []);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
  }
}
function _M0FP36vectie14moontown_2dweb17region__scene__js10initializeN16_2aasync__driverS861(_state) {
  const _State_0 = _state;
  const v_items = _State_0._7;
  const v_refresh = _State_0._6;
  const v_compile_context = _State_0._5;
  const v_load_flora = _State_0._4;
  const v_contains = _State_0._3;
  const v_path = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const v_db = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "0");
  const v_anchors = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "1");
  const v_context = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "2");
  const v_tiles = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "3");
  const v_info = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "4");
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_load_flora.val, [v_refresh]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_db, "catalog"), "projects");
  const _p$2 = (v_p) => {
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "id");
    const object_5801 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5801, v_p]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_5801, "blocks", _M0FP36vectie14moontown_2dweb6bridge4list([]));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_5801, "items", _M0FP36vectie14moontown_2dweb6bridge4list([]));
    return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, object_5801]);
  };
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "map", [_p$2]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$2, [_tmp$4]);
  let v_sites;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    v_sites = _ok._0;
  } else {
    return _bind$5;
  }
  const _p$3 = "center";
  const _p$4 = "未来中心";
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$3, _p$4]);
  const _p$5 = "east-bridge";
  const _p$6 = "未来科学城东路桥";
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$5, _p$6]);
  const _p$7 = "arch-bridge";
  const _p$8 = "未来科学城路桥";
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8])]));
  const _bind$7 = _bind$6.len;
  const _bind$8 = _bind$6.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$7) {
      const item_5838 = _bind$8[_];
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_5838, "0");
      const v_name = _M0FP36vectie14moontown_2dweb6bridge3get(item_5838, "1");
      const _tmp$8 = { _0: "id", _1: v_id };
      const _tmp$9 = { _0: "name", _1: v_name };
      const _p$9 = "地标";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_sites, "set", [v_id, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "type", _1: _p$9 }, { _0: "blocks", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "items", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 5))]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  v_items.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  const v_volumes = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  const v_plots = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  const v_gardens = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_db, "blocks"));
  const _bind$10 = _bind$9.len;
  const _bind$11 = _bind$9.buf;
  let _tmp$8 = 0;
  while (true) {
    const _ = _tmp$8;
    if (_ < _bind$10) {
      const item_6099 = _bind$11[_];
      const v_metric = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "register"), [item_6099, v_anchors]);
      let v_to;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        v_to = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_sites, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_6099, "key")]);
      let v_site;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        v_site = _ok._0;
      } else {
        return _bind$13;
      }
      const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "decodeStudyRing"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_6099, "ring")]);
      let _tmp$9;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$9 = _ok._0;
      } else {
        return _bind$14;
      }
      const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "map", [v_to]);
      let _tmp$10;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$10 = _ok._0;
      } else {
        return _bind$15;
      }
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "map", [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "project")]);
      let v_ground;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        v_ground = _ok._0;
      } else {
        return _bind$16;
      }
      const _tmp$11 = { _0: "site", _1: v_site };
      const _tmp$12 = { _0: "ground", _1: v_ground };
      const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "bounds"), [v_ground]);
      let _tmp$13;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _tmp$13 = _ok._0;
      } else {
        return _bind$17;
      }
      const _tmp$14 = { _0: "b", _1: _tmp$13 };
      const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_path.val, [v_ground, true]);
      let _tmp$15;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _tmp$15 = _ok._0;
      } else {
        return _bind$18;
      }
      const v_plot = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$14, { _0: "path", _1: _tmp$15 }], 4));
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_plots, "push", [v_plot]);
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _ok._0;
      } else {
        return _bind$19;
      }
      const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "blocks"), "push", [v_plot]);
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _ok._0;
      } else {
        return _bind$20;
      }
      const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_6099, "units"));
      const _bind$22 = _bind$21.len;
      const _bind$23 = _bind$21.buf;
      let _tmp$16 = 0;
      while (true) {
        const _$2 = _tmp$16;
        if (_$2 < _bind$22) {
          const item_6403 = _bind$23[_$2];
          const v_kind = _M0FP36vectie14moontown_2dweb6bridge3get(item_6403, "0");
          const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(item_6403, "1");
          const v_encoded = _M0FP36vectie14moontown_2dweb6bridge3get(item_6403, "2");
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_6403, "3");
          const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "decodeStudyRing"), [v_encoded]);
          let _tmp$17;
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _tmp$17 = _ok._0;
          } else {
            return _bind$24;
          }
          const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "map", [v_to]);
          let v_metric$2;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            v_metric$2 = _ok._0;
          } else {
            return _bind$25;
          }
          const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_metric$2, "map", [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "project")]);
          let v_ring;
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            v_ring = _ok._0;
          } else {
            return _bind$26;
          }
          let v_court;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_6099, "courts"), _M0FP36vectie14moontown_2dweb6bridge4text(v_id)))) {
            const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "decodeStudyRing"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_6099, "courts"), _M0FP36vectie14moontown_2dweb6bridge4text(v_id))]);
            let _tmp$18;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$18 = _ok._0;
            } else {
              return _bind$27;
            }
            const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$18, "map", [v_to]);
            let _tmp$19;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _tmp$19 = _ok._0;
            } else {
              return _bind$28;
            }
            const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "map", [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "project")]);
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              v_court = _ok._0;
            } else {
              return _bind$29;
            }
          } else {
            v_court = _M0FP36vectie14moontown_2dweb6bridge4list([]);
          }
          const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "bounds"), [v_ring]);
          let v_b;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            v_b = _ok._0;
          } else {
            return _bind$27;
          }
          const v_centre_depth = _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "y");
          const _tmp$18 = { _0: "id", _1: v_id };
          const _tmp$19 = { _0: "key", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "id") };
          const _tmp$20 = { _0: "block", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_6099, "block") };
          const _tmp$21 = { _0: "site", _1: v_site };
          const _tmp$22 = { _0: "kind", _1: v_kind };
          const _tmp$23 = { _0: "h", _1: v_h };
          const _tmp$24 = { _0: "ring", _1: v_ring };
          const _tmp$25 = { _0: "court", _1: v_court };
          const _tmp$26 = { _0: "textures", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) };
          const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "facadePlan"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "id"), v_kind, v_h, v_metric$2, v_id]);
          let _tmp$27;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$27 = _ok._0;
          } else {
            return _bind$28;
          }
          const _tmp$28 = { _0: "plan", _1: _tmp$27 };
          const object_6942 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_6942, v_b]);
          const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "top"));
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "camera"), "up"));
          const _p$10 = _tmp$29 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
          _M0FP36vectie14moontown_2dweb6bridge3put(object_6942, "top", _p$10);
          const v_item = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$28, { _0: "b", _1: object_6942 }, { _0: "depth", _1: v_centre_depth }], 12));
          const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_items.val, "push", [v_item]);
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            _ok._0;
          } else {
            return _bind$29;
          }
          const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "items"), "push", [v_item]);
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _ok._0;
          } else {
            return _bind$30;
          }
          const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildingBands"), [v_id, v_metric$2, v_h]);
          let v_bands;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            v_bands = _ok._0;
          } else {
            return _bind$31;
          }
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_bands, "length"), 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
            const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_volumes, "push", [v_item]);
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _ok._0;
            } else {
              return _bind$32;
            }
          } else {
            const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_bands);
            const _bind$33 = _bind$32.len;
            const _bind$34 = _bind$32.buf;
            let _tmp$30 = 0;
            while (true) {
              const _$3 = _tmp$30;
              if (_$3 < _bind$33) {
                const item_7184 = _bind$34[_$3];
                const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(item_7184, "shape", [v_metric$2]);
                let v_part;
                if (_bind$35.$tag === 1) {
                  const _ok = _bind$35;
                  v_part = _ok._0;
                } else {
                  return _bind$35;
                }
                const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_part, "map", [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "project")]);
                let v_outline;
                if (_bind$36.$tag === 1) {
                  const _ok = _bind$36;
                  v_outline = _ok._0;
                } else {
                  return _bind$36;
                }
                const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "bounds"), [v_outline]);
                let v_bb;
                if (_bind$37.$tag === 1) {
                  const _ok = _bind$37;
                  v_bb = _ok._0;
                } else {
                  return _bind$37;
                }
                const object_7352 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_7352, v_item]);
                _M0FP36vectie14moontown_2dweb6bridge3put(object_7352, "ring", v_outline);
                _M0FP36vectie14moontown_2dweb6bridge3put(object_7352, "h", _M0FP36vectie14moontown_2dweb6bridge3get(item_7184, "height"));
                _M0FP36vectie14moontown_2dweb6bridge3put(object_7352, "depth", _M0FP36vectie14moontown_2dweb6bridge3get(v_bb, "y"));
                const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "facadePlan"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "id"), v_kind, _M0FP36vectie14moontown_2dweb6bridge3get(item_7184, "height"), v_part, v_id]);
                let _tmp$31;
                if (_bind$38.$tag === 1) {
                  const _ok = _bind$38;
                  _tmp$31 = _ok._0;
                } else {
                  return _bind$38;
                }
                _M0FP36vectie14moontown_2dweb6bridge3put(object_7352, "plan", _tmp$31);
                _M0FP36vectie14moontown_2dweb6bridge3put(object_7352, "textures", _M0FP36vectie14moontown_2dweb6bridge4list([]));
                const _bind$39 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_volumes, "push", [object_7352]);
                if (_bind$39.$tag === 1) {
                  const _ok = _bind$39;
                  _ok._0;
                } else {
                  return _bind$39;
                }
                _tmp$30 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          _tmp$16 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "decodeStudyRing"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_6099, "ring")]);
      let _tmp$17;
      if (_bind$24.$tag === 1) {
        const _ok = _bind$24;
        _tmp$17 = _ok._0;
      } else {
        return _bind$24;
      }
      const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "map", [v_to]);
      let _tmp$18;
      if (_bind$25.$tag === 1) {
        const _ok = _bind$25;
        _tmp$18 = _ok._0;
      } else {
        return _bind$25;
      }
      v_metric.val = _tmp$18;
      const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "centre"), [v_metric.val]);
      let v_mid;
      if (_bind$26.$tag === 1) {
        const _ok = _bind$26;
        v_mid = _ok._0;
      } else {
        return _bind$26;
      }
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "items");
      const _p$9 = (v_i) => _M0FP36vectie14moontown_2dweb6bridge3get(v_i, "ring");
      const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "map", [_p$9]);
      let v_within;
      if (_bind$27.$tag === 1) {
        const _ok = _bind$27;
        v_within = _ok._0;
      } else {
        return _bind$27;
      }
      const _tmp$20 = v_metric.val;
      const _p$10 = (arg_0) => {
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mid, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_mid, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) * _M0FP36vectie14moontown_2dweb6bridge6number(0.89);
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$21, _p$12);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mid, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_mid, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) * _M0FP36vectie14moontown_2dweb6bridge6number(0.89);
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$22, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$23, _p$14)]);
      };
      const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$20, "map", [_p$10]);
      let v_inner;
      if (_bind$28.$tag === 1) {
        const _ok = _bind$28;
        v_inner = _ok._0;
      } else {
        return _bind$28;
      }
      let v_j = 0;
      let first_7915 = true;
      while (true) {
        if (first_7915) {
          first_7915 = false;
        } else {
          v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
          v_j;
        }
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, _M0FP36vectie14moontown_2dweb6bridge3get(v_inner, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
          break;
        }
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_inner, _M0FP36vectie14moontown_2dweb6bridge4text(v_j));
        const _p$12 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_inner, "length")));
        const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_inner, _M0FP36vectie14moontown_2dweb6bridge4text(_p$12));
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$22, "hypot", [_p$13, _p$14]);
        let _tmp$23;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$23 = _ok._0;
        } else {
          return _bind$29;
        }
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$23) / _M0FP36vectie14moontown_2dweb6bridge6number(12);
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "floor", [_p$15]);
        let v_count;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          v_count = _ok._0;
        } else {
          return _bind$30;
        }
        let v_k = 0;
        let first_8101 = true;
        while (true) {
          if (first_8101) {
            first_8101 = false;
          } else {
            v_k = _M0FP36vectie14moontown_2dweb6bridge3add(v_k, 1);
            v_k;
          }
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_k, v_count, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
            break;
          }
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_k, 0.5)) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
          const v_f = _p$17;
          const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0));
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) * _M0FP36vectie14moontown_2dweb6bridge6number(v_f);
          const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$24, _p$19);
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1));
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(v_f);
          const v_pt = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$26, _p$21)]);
          const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "project"), [v_pt]);
          let v_q;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            v_q = _ok._0;
          } else {
            return _bind$31;
          }
          const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_contains.val, [v_pt, v_metric.val]);
          let _tmp$27;
          if (_bind$32.$tag === 1) {
            const _ok = _bind$32;
            _tmp$27 = _ok._0;
          } else {
            return _bind$32;
          }
          const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$27);
          const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_p$22, () => {
            const _p$23 = (v_r) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_contains.val, [v_q, v_r]);
            return _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_within, "some", [_p$23]);
          });
          let _tmp$28;
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            _tmp$28 = _ok._0;
          } else {
            return _bind$33;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$28)) {
            continue;
          }
          const _tmp$29 = { _0: "tree", _1: v_q };
          const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1, 0, 2, 1, 0, 3]);
          const _p$23 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_k, v_j)), _M0FP36vectie14moontown_2dweb6bridge6number(7));
          const _tmp$31 = { _0: "variant", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$30, _M0FP36vectie14moontown_2dweb6bridge4text(_p$23)) };
          const _p$24 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_j, v_k)), _M0FP36vectie14moontown_2dweb6bridge6number(3));
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
          const _tmp$32 = { _0: "r", _1: _M0FP36vectie14moontown_2dweb6bridge3add(2.5, _p$25) };
          const _tmp$33 = { _0: "depth", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_q, _M0FP36vectie14moontown_2dweb6bridge4text(1)) };
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_q, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(5);
          const _tmp$34 = { _0: "left", _1: _p$26 };
          const _tmp$35 = { _0: "right", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_q, _M0FP36vectie14moontown_2dweb6bridge4text(0)), 5) };
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_q, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(7);
          const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_gardens, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$29, _tmp$31, _tmp$32, _tmp$33, { _0: "b", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$34, _tmp$35, { _0: "top", _1: _p$27 }, { _0: "bottom", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_q, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 4) }], 4)) }], 5))]);
          if (_bind$34.$tag === 1) {
            const _ok = _bind$34;
            _ok._0;
          } else {
            return _bind$34;
          }
          continue;
        }
        continue;
      }
      _tmp$8 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_tiles, "tiles"));
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$9 = 0;
  while (true) {
    const _ = _tmp$9;
    if (_ < _bind$13) {
      const item_8624 = _bind$14[_];
      let _tmp$10;
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "id");
      const _p$9 = "center-";
      const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "startsWith", [_p$9]);
      let _tmp$12;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$12 = _ok._0;
      } else {
        return _bind$15;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$12)) {
        const _p$10 = "center";
        _tmp$10 = _p$10;
      } else {
        _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "id");
      }
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_sites, "get", [_tmp$10]);
      let v_site;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        v_site = _ok._0;
      } else {
        return _bind$16;
      }
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "project");
      const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "geo"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_anchors, "landmarks"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "id")))]);
      let _tmp$14;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _tmp$14 = _ok._0;
      } else {
        return _bind$17;
      }
      const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_tmp$14]);
      let group_8744;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        group_8744 = _ok._0;
      } else {
        return _bind$18;
      }
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_8744, "0");
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_8744, "1");
      const _tmp$15 = { _0: "left", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "left")) };
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "top"));
      const _tmp$16 = { _0: "top", _1: _p$10 };
      const _tmp$17 = { _0: "right", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_x, _M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "left")), _M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "width")) };
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "top"));
      const v_b = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, { _0: "bottom", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_p$11, _M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "height")) }, { _0: "x", _1: v_x }, { _0: "y", _1: v_y }], 6));
      const v_item = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "site", _1: v_site }, { _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_8624, "id") }, { _0: "tile", _1: item_8624 }, { _0: "b", _1: v_b }, { _0: "depth", _1: v_y }], 5));
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_items.val, "push", [v_item]);
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _ok._0;
      } else {
        return _bind$19;
      }
      const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_volumes, "push", [v_item]);
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _ok._0;
      } else {
        return _bind$20;
      }
      const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "items"), "push", [v_item]);
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _ok._0;
      } else {
        return _bind$21;
      }
      _tmp$9 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_sites, "values", []);
  let _tmp$10;
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _tmp$10 = _ok._0;
  } else {
    return _bind$15;
  }
  const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$10);
  const _bind$17 = _bind$16.len;
  const _bind$18 = _bind$16.buf;
  let _tmp$11 = 0;
  while (true) {
    const _ = _tmp$11;
    if (_ < _bind$17) {
      const item_9103 = _bind$18[_];
      let v_owned;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_9103, "host"))) {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_9103, "hosts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(item_9103, "host")]));
        const _p$9 = (v_k) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_sites, "get", [v_k]), "items");
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "flatMap", [_p$9]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          v_owned = _ok._0;
        } else {
          return _bind$19;
        }
      } else {
        v_owned = _M0FP36vectie14moontown_2dweb6bridge3get(item_9103, "items");
      }
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owned, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$10 = "Empty regional project ";
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$10, _M0FP36vectie14moontown_2dweb6bridge3get(item_9103, "id"))]);
        let _tmp$13;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$13 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$13);
        let _tmp$14;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$14 = _ok._0;
        } else {
          return _bind$20;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$14));
      }
      const _p$10 = (v_i) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_i, "b"), "left"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_i, "b"), "top")]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_i, "b"), "right"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_i, "b"), "bottom")])]);
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_owned, "flatMap", [_p$10]);
      let v_points;
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        v_points = _ok._0;
      } else {
        return _bind$19;
      }
      const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "bounds"), [v_points]);
      let _tmp$12;
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _tmp$12 = _ok._0;
      } else {
        return _bind$20;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(item_9103, "b", _tmp$12);
      const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "centre"), [v_points]);
      let _tmp$13;
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _tmp$13 = _ok._0;
      } else {
        return _bind$21;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(item_9103, "position", _tmp$13);
      _M0FP36vectie14moontown_2dweb6bridge3put(item_9103, "method", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_anchors, "registration"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_9103, "id"))), "method"));
      _tmp$11 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "bounds");
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
  const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_sites, "values", []);
  let _tmp$14;
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _tmp$14 = _ok._0;
  } else {
    return _bind$19;
  }
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "from", [_tmp$14])]));
  const _p$9 = (v_s) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "b"), "left"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "b"), "top")]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "b"), "right"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "b"), "bottom")])]);
  const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "flatMap", [_p$9]);
  let _tmp$16;
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _tmp$16 = _ok._0;
  } else {
    return _bind$20;
  }
  const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_tmp$16]);
  let v_bounds_all;
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    v_bounds_all = _ok._0;
  } else {
    return _bind$21;
  }
  const _tmp$17 = { _0: "sites", _1: v_sites };
  const _tmp$18 = { _0: "info", _1: v_info };
  const _tmp$19 = { _0: "sources", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_db, "catalog"), "sources") };
  const _tmp$20 = v_items.val;
  const _p$10 = (v_a, v_b) => {
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "depth")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "depth"));
    return _p$11;
  };
  const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$20, "sort", [_p$10]);
  let _tmp$21;
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _tmp$21 = _ok._0;
  } else {
    return _bind$22;
  }
  const _tmp$22 = { _0: "items", _1: _tmp$21 };
  const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_volumes]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_gardens])]));
  const _p$11 = (v_a, v_b) => {
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "depth")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "depth"));
    return _p$12;
  };
  const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "sort", [_p$11]);
  let _tmp$24;
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _tmp$24 = _ok._0;
  } else {
    return _bind$23;
  }
  const _tmp$25 = { _0: "objects", _1: _tmp$24 };
  const _tmp$26 = { _0: "plots", _1: v_plots };
  const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_compile_context.val, [v_context]);
  let _tmp$27;
  if (_bind$24.$tag === 1) {
    const _ok = _bind$24;
    _tmp$27 = _ok._0;
  } else {
    return _bind$24;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, _tmp$22, _tmp$25, _tmp$26, { _0: "layers", _1: _tmp$27 }, { _0: "boundsAll", _1: v_bounds_all }, { _0: "refresh", _1: v_refresh }], 9))));
}
function _M0FP36vectie14moontown_2dweb17region__scene__js10initialize(bindings) {
  const v_background = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_roads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_streams = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_order = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_is_visible = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_contains = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ink = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fill = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_flora = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_flora = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_canopy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_meadow_texture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_water_texture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_brush_texture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_compile_context = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_data = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paint_tile = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paint_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_hit_project = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_car_colors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paint_traffic = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_points, v_closed) => {
    const v_p = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Path2D"), []);
    const _p$3 = (arg_0, v_i) => {
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge5truth(v_i) ? _M0FP36vectie14moontown_2dweb6bridge4call(v_p, "lineTo", [v_x, v_y]) : _M0FP36vectie14moontown_2dweb6bridge4call(v_p, "moveTo", [v_x, v_y]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_points, "forEach", [_p$3]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_closed)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_p, "closePath", []);
    }
    return v_p;
  };
  v_path.val = _p$2;
  const _p$3 = (arg_0, v_r) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
    const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
    let v_flag = false;
    let v_i = 0;
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    let v_j = _p$4;
    let first_1326 = true;
    while (true) {
      if (first_1326) {
        first_1326 = false;
      } else {
        const prior = v_i;
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
        v_j = prior;
        v_j;
      }
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        break;
      }
      const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
      const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(v_j));
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)), v_y, ">");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1)), v_y, ">");
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$6, _p$7);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$8, () => {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const _p$11 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$10);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const _p$13 = _tmp$3 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _M0FP36vectie14moontown_2dweb6bridge3add(_p$13, _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0))), "<");
        return _p$14;
      }))) {
        const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_flag);
        v_flag = _p$9;
        v_flag;
      }
      continue;
    }
    return v_flag;
  };
  v_contains.val = _p$3;
  const _p$4 = (v_color, v_n) => {
    const v_k = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("parseInt"), [_M0FP36vectie14moontown_2dweb6bridge4call(v_color, "slice", [1]), 16]);
    const _p$5 = "rgb(";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge5shift(v_k, 16), _M0FP36vectie14moontown_2dweb6bridge8bit__and(_M0FP36vectie14moontown_2dweb6bridge5shift(v_k, 8), 255), _M0FP36vectie14moontown_2dweb6bridge8bit__and(v_k, 255)]);
    const _p$6 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [255, _M0FP36vectie14moontown_2dweb6bridge3add(v_v, v_n)])]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$6]);
    const _p$7 = ",";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$5, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "join", [_p$7]));
    const _p$8 = ")";
    return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$8);
  };
  v_tint.val = _p$4;
  const _p$5 = (v_refresh) => {
    const _p$6 = "tree_large";
    const _p$7 = "tree_small";
    const _p$8 = "bush";
    const _p$9 = "flower_patch";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, _p$7, _p$8, _p$9]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_1982 = _bind$5[_];
        const v_image = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Image"), []);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_image, "onload", v_refresh);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
        const _p$10 = "../tilemap/objects/";
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$10, item_1982);
        const _p$11 = ".png";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_image, "src", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$11), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_flora.val, "push", [v_image]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_load_flora.val = _p$5;
  const _p$6 = (v_c, v_x, v_y, v_r, arg_4) => {
    const v_variant = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0);
    const _tmp$2 = v_flora.val;
    const _p$7 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_variant), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_flora.val, "length")));
    const v_sprite = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4text(_p$7));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_sprite, "naturalWidth"), () => {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_r, 2.2, ">=");
      return _p$8;
    }))) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
      let _tmp$4;
      const _p$8 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_variant), _M0FP36vectie14moontown_2dweb6bridge6number(4));
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$8, 2, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        _tmp$4 = 3.45;
      } else {
        _tmp$4 = 1.9;
      }
      const _p$10 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$4);
      const v_h = _p$10;
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_sprite, "naturalWidth"));
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_sprite, "naturalHeight"));
      const v_w = _p$12;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
      const _p$14 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.88);
      const _p$16 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "drawImage", [v_sprite, _p$14, _p$16, v_w, v_h]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "beginPath", []);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$8);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.47);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$9);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(1.05);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "ellipse", [_tmp$3, _tmp$4, _p$10, _p$11, _p$12, 0, _p$13]);
    const _p$14 = "#546e4942";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "fillStyle", _p$14);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "fill", []);
    const _p$15 = "#679666";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0, 1, _p$15]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _p$18 = "#88ad70";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17, 0.72, _p$18]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _p$20 = "#a3c67c";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([0.18, _p$19, 0.59, _p$20])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$4) {
        const item_2676 = _bind$5[_];
        const v_dx = _M0FP36vectie14moontown_2dweb6bridge3get(item_2676, "0");
        const v_dy = _M0FP36vectie14moontown_2dweb6bridge3get(item_2676, "1");
        const v_f = _M0FP36vectie14moontown_2dweb6bridge3get(item_2676, "2");
        const v_col = _M0FP36vectie14moontown_2dweb6bridge3get(item_2676, "3");
        _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "beginPath", []);
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) * _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$21);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dy) * _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$22);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(v_f);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(v_f);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(0.83);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "ellipse", [_tmp$8, _tmp$9, _p$23, _p$25, _p$26, 0, _p$27]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "fillStyle", v_col);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "fill", []);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_canopy.val = _p$6;
  const _p$7 = (v_context, arg_1) => {
    const v_water = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = "canvas";
    const v_surface = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$8]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "width", _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "height", 160));
    const _p$9 = "2d";
    const v_c = _M0FP36vectie14moontown_2dweb6bridge4call(v_surface, "getContext", [_p$9]);
    const v_seed = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge5truth(v_water) ? 31 : 57);
    const _p$10 = () => {
      v_seed.val = _M0FP36vectie14moontown_2dweb6bridge15unsigned__shift(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "imul", [1664525, v_seed.val]), 1013904223), 0);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seed.val) / _M0FP36vectie14moontown_2dweb6bridge6number(4294967296);
      return _p$11;
    };
    const v_random = _p$10;
    const _p$11 = "round";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "lineCap", _p$11);
    let v_i = 0;
    let first_3304 = true;
    while (true) {
      if (first_3304) {
        first_3304 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge5truth(v_water) ? 40 : 360, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        break;
      }
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_random, [])) * _M0FP36vectie14moontown_2dweb6bridge6number(160);
      const v_x = _p$13;
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_random, [])) * _M0FP36vectie14moontown_2dweb6bridge6number(160);
      const v_y = _p$14;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_water)) {
        let _tmp$3;
        const _p$15 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(3));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
          const _p$16 = "#e2f8ef81";
          _tmp$3 = _p$16;
        } else {
          const _p$16 = "#379bb343";
          _tmp$3 = _p$16;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "strokeStyle", _tmp$3);
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_random, [])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.8);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "lineWidth", _M0FP36vectie14moontown_2dweb6bridge3add(0.55, _p$16));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "beginPath", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "moveTo", [v_x, v_y]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 3);
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 5);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_random, [])) * _M0FP36vectie14moontown_2dweb6bridge6number(7);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "quadraticCurveTo", [_tmp$4, _p$17, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$18), v_y]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "stroke", []);
      } else {
        let _tmp$3;
        const _p$15 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(5));
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$15, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
          const _p$17 = "#6189533c";
          _tmp$3 = _p$17;
        } else {
          const _p$17 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(5));
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$17, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
            const _p$19 = "#e6ed9a70";
            _tmp$3 = _p$19;
          } else {
            const _p$19 = "#ffffff27";
            _tmp$3 = _p$19;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "fillStyle", _tmp$3);
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_random, [])) * _M0FP36vectie14moontown_2dweb6bridge6number(1.6);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(0.55, _p$17);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_random, [])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.8);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "fillRect", [v_x, v_y, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(0.6, _p$18)]);
      }
      continue;
    }
    const _p$12 = "repeat";
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_context, "createPattern", [v_surface, _p$12]);
  };
  v_brush_texture.val = _p$7;
  const _p$8 = (v_rows) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _tmp$3 = v_order.val;
    const _p$9 = (v_k) => _M0FP36vectie14moontown_2dweb6bridge4list([v_k, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
    const v_layers = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$9])]);
    const _p$10 = (arg_0, v_i) => {
      const v_k = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "k");
      const v_p = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "p");
      const v_dir = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "dir");
      const v_points = _M0FP36vectie14moontown_2dweb6bridge4call(v_p, "map", [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "project")]);
      const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "bounds"), [v_points]);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "right")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "left"));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "bottom")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "top"));
      const _p$13 = _tmp$4 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
      const v_area = _p$13;
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_layers, "has", [v_k]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_trees = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _p$15 = "park";
      const _p$16 = "forest";
      const _p$17 = "orchard";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17]), "includes", [v_k]), () => {
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_area, 400, ">");
        return _p$18;
      }))) {
        const v_seed = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 31));
        const _p$18 = () => {
          v_seed.val = _M0FP36vectie14moontown_2dweb6bridge15unsigned__shift(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "imul", [1664525, v_seed.val]), 1013904223), 0);
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seed.val) / _M0FP36vectie14moontown_2dweb6bridge6number(4294967296);
          return _p$19;
        };
        const v_random = _p$18;
        let v_j = 0;
        let first_4454 = true;
        while (true) {
          if (first_4454) {
            first_4454 = false;
          } else {
            v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
            v_j;
          }
          const _tmp$5 = v_j;
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_area) / _M0FP36vectie14moontown_2dweb6bridge6number(270);
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "min", [70, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "ceil", [_p$19])]), "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
            break;
          }
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "left");
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_random, []));
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "right")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "left"));
          const _p$22 = _tmp$9 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$22);
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "top");
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_random, []));
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "bottom")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "top"));
          const _p$24 = _tmp$12 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$23);
          const v_point = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$24)]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_contains.val, [v_point, v_points]))) {
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_point]);
            const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_random, [])) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_trees, "push", [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(2.1, _p$25)])]))]);
          }
          continue;
        }
      }
      const _tmp$5 = v_roads.val;
      const _p$18 = "-bridge";
      const _p$19 = "";
      const v_road = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(v_k, "replace", [_p$18, _p$19])));
      const v_route = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_road, () => {
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_points, "length"), 1, ">");
        return _p$20;
      })) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "lane"), [v_p]) : _M0FP36vectie14moontown_2dweb6bridge11null__value;
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(v_layers, "get", [v_k]);
      const _tmp$7 = { _0: "b", _1: v_b };
      const _tmp$8 = { _0: "area", _1: v_area };
      const _tmp$9 = { _0: "route", _1: v_route };
      const _tmp$10 = { _0: "dir", _1: v_dir };
      const _tmp$11 = { _0: "seed", _1: v_i };
      const _tmp$12 = { _0: "path", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_path.val, [v_points, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Reflect"), "has", [v_background.val, v_k])]) };
      const _tmp$13 = { _0: "trees", _1: v_trees };
      let _tmp$14;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Reflect"), "has", [v_background.val, v_k]))) {
        const _tmp$15 = v_tint.val;
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_background.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_k));
        const _p$20 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(5));
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _p$22]);
      } else {
        _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "color", _1: _tmp$14 }], 8))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "forEach", [_p$10]);
    return v_layers;
  };
  v_compile_context.val = _p$8;
  const _p$9 = (v_name) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_name, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3]);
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
        const _bind$6 = _M0FP36vectie14moontown_2dweb17region__scene__js10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moontown_2dweb17region__scene__js59_24vectie_2fmoontown_2dweb_2fregion__scene__js_2einitializeL5StateS4578State__0(_cont_param, v_name));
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
      return _M0FP36vectie14moontown_2dweb17region__scene__js10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moontown_2dweb17region__scene__js59_24vectie_2fmoontown_2dweb_2fregion__scene__js_2einitializeL5StateS4578State__0(_payload, v_name));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_data.val = _p$9;
  const _p$10 = (v_refresh) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_items = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
    const _p$11 = "district-studies.json";
    const _p$12 = "region-anchors.json";
    const _p$13 = "region-context.bin";
    const _p$14 = "region-projections.json";
    const _p$15 = "region-building-info.json";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _p$12, _p$13, _p$14, _p$15]), "map", [v_data.val]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "all", [_tmp$3]);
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
        const _bind$6 = _M0FP36vectie14moontown_2dweb17region__scene__js10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moontown_2dweb17region__scene__js59_24vectie_2fmoontown_2dweb_2fregion__scene__js_2einitializeL5StateS4728State__0(_cont_param, bindings, v_path, v_contains, v_load_flora, v_compile_context, v_refresh, v_items));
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
      return _M0FP36vectie14moontown_2dweb17region__scene__js10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moontown_2dweb17region__scene__js59_24vectie_2fmoontown_2dweb_2fregion__scene__js_2einitializeL5StateS4728State__0(_payload, bindings, v_path, v_contains, v_load_flora, v_compile_context, v_refresh, v_items));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_load_scene.val = _p$10;
  const _p$11 = (v_ctx, v_tile, v_x, v_y, v_z, v_refresh) => {
    const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "image"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_tile, "image", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Image"), []));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "image"), "onload", v_refresh);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "image"), "src", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "source"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "image"), "naturalWidth"))) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "image");
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "left")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$13);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "top")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const _p$15 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "width")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "height")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "drawImage", [_tmp$2, _tmp$3, _p$15, _p$16, _p$17]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_paint_tile.val = _p$11;
  const _p$12 = (v_base, v_ctx, v_scene, v_f) => {
    const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z");
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "w");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "h");
    const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "x");
    const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "y");
    const v_ratio = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "ratio");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _p$14 = _tmp$3 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
    const _p$15 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
    const _tmp$4 = { _0: "left", _1: _p$15 };
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _p$17 = _tmp$5 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
    const _tmp$6 = { _0: "right", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$17) };
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _p$19 = _tmp$8 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
    const _p$20 = _tmp$7 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
    const _tmp$9 = { _0: "top", _1: _p$20 };
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _p$22 = _tmp$10 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
    const v_world = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$6, _tmp$9, { _0: "bottom", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$22) }], 4));
    const _p$23 = (arg_0) => {
      const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _p$26);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$11, _M0FP36vectie14moontown_2dweb6bridge3add(_p$28, _p$29)]);
    };
    const v_screen = _p$23;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "setTransform", [v_ratio, 0, 0, v_ratio, 0, 0]);
    const _p$24 = "#d9e4bc";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_base, "fillStyle", _p$24);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "fillRect", [0, 0, v_w, v_h]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "save", []);
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "translate", [_p$25, _p$26]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "scale", [v_z, v_z]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_x);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_y);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "translate", [_p$27, _p$28]);
    const _p$29 = "round";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_base, "lineJoin", _p$29);
    const _p$30 = "round";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_base, "lineCap", _p$30);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.31, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
      v_meadow_texture.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(v_meadow_texture.val, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_brush_texture.val, [v_base]));
      v_meadow_texture.val;
      v_water_texture.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(v_water_texture.val, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_brush_texture.val, [v_base, true]));
      v_water_texture.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_base, "fillStyle", v_meadow_texture.val);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_world, "left");
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_world, "top");
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "fillRect", [_tmp$11, _tmp$12, _p$32, _p$33]);
    }
    const v_moving = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "layers"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$4) {
        const item_11013 = _bind$5[_];
        _L: {
          const v_kind = _M0FP36vectie14moontown_2dweb6bridge3get(item_11013, "0");
          const v_features = _M0FP36vectie14moontown_2dweb6bridge3get(item_11013, "1");
          const _p$32 = "lane";
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$32);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
            const v_hosts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            const v_active = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "sites"), "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "selected")]);
            v_hosts.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_active, "hosts"), () => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_active, "host"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_active, "id"))]));
            const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "plots"));
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$12 = 0;
            while (true) {
              const _$2 = _tmp$12;
              if (_$2 < _bind$7) {
                const item_11205 = _bind$8[_$2];
                _L$2: {
                  const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_is_visible.val, [v_world, _M0FP36vectie14moontown_2dweb6bridge3get(item_11205, "b")]));
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
                    break _L$2;
                  }
                  const _tmp$13 = v_fill.val;
                  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(item_11205, "path");
                  let _tmp$15;
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_hosts.val, "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_11205, "site"), "id")]))) {
                    const _p$35 = "#cbdba8";
                    _tmp$15 = _p$35;
                  } else {
                    const _p$35 = "#cadcaa";
                    _tmp$15 = _p$35;
                  }
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_base, _tmp$14, _tmp$15]);
                  const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.31, ">");
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fill.val, [v_base, _M0FP36vectie14moontown_2dweb6bridge3get(item_11205, "path"), v_meadow_texture.val]);
                  }
                  const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.11, ">");
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
                    const _tmp$16 = v_ink.val;
                    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(item_11205, "path");
                    const _p$37 = "#a3b797";
                    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(0.45) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_base, _tmp$17, _p$37, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "max", [_p$38, 0.7])]);
                  }
                  break _L$2;
                }
                _tmp$12 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          const _p$34 = "roof";
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$34);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$35, () => {
            const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.16, "<");
            return _p$36;
          }), () => {
            const _p$36 = "lane";
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(v_kind, "startsWith", [_p$36]), () => {
              const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.085, "<");
              return _p$37;
            });
          }))) {
            break _L;
          }
          const _p$36 = "-bridge";
          const v_bridge = _M0FP36vectie14moontown_2dweb6bridge4call(v_kind, "endsWith", [_p$36]);
          const _tmp$12 = v_roads.val;
          const _p$37 = "-bridge";
          const _p$38 = "";
          const v_road = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$12, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(v_kind, "replace", [_p$37, _p$38])));
          const _p$39 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_is_visible.val, [v_world, _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "b")]), () => {
            const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "color"));
            return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$40, () => {
              const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "area")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
              const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
              const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$42, 1.5, ">");
              return _p$43;
            });
          });
          const v_visible = _M0FP36vectie14moontown_2dweb6bridge4call(v_features, "filter", [_p$39]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_road)) {
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_road, _M0FP36vectie14moontown_2dweb6bridge4text(0));
            const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
            const v_width = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "max", [_tmp$14, _p$40]);
            const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_visible);
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$15 = 0;
            while (true) {
              const _$2 = _tmp$15;
              if (_$2 < _bind$7) {
                const item_11875 = _bind$8[_$2];
                const _tmp$16 = v_ink.val;
                const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(item_11875, "path");
                let _tmp$18;
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_bridge)) {
                  const _p$41 = "#868879";
                  _tmp$18 = _p$41;
                } else {
                  const _p$41 = "#b3af97";
                  _tmp$18 = _p$41;
                }
                const _tmp$19 = _tmp$18;
                const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(0.6) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_base, _tmp$17, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge3add(v_width, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "max", [_p$41, 1.3]))]);
                _tmp$15 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_visible);
            const _bind$10 = _bind$9.len;
            const _bind$11 = _bind$9.buf;
            let _tmp$16 = 0;
            while (true) {
              const _$2 = _tmp$16;
              if (_$2 < _bind$10) {
                const item_11996 = _bind$11[_$2];
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ink.val, [v_base, _M0FP36vectie14moontown_2dweb6bridge3get(item_11996, "path"), _M0FP36vectie14moontown_2dweb6bridge3get(v_road, _M0FP36vectie14moontown_2dweb6bridge4text(1)), v_width]);
                _tmp$16 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.35, ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
              const _p$42 = "lane";
              const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_kind, "startsWith", [_p$42]));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
                _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "setLineDash", [_M0FP36vectie14moontown_2dweb6bridge4list([4.5, 6])]);
                const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_visible);
                const _bind$13 = _bind$12.len;
                const _bind$14 = _bind$12.buf;
                let _tmp$17 = 0;
                while (true) {
                  const _$2 = _tmp$17;
                  if (_$2 < _bind$13) {
                    const item_12164 = _bind$14[_$2];
                    const _tmp$18 = v_ink.val;
                    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(item_12164, "path");
                    const _p$44 = "#fff5da";
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_base, _tmp$19, _p$44, 0.6]);
                    _tmp$17 = _$2 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "setLineDash", [_M0FP36vectie14moontown_2dweb6bridge4list([])]);
              }
              const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_visible);
              const _bind$13 = _bind$12.len;
              const _bind$14 = _bind$12.buf;
              let _tmp$17 = 0;
              while (true) {
                const _$2 = _tmp$17;
                if (_$2 < _bind$13) {
                  const item_12272 = _bind$14[_$2];
                  const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_12272, "route"), "length"), 30, ">");
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
                    _M0FP36vectie14moontown_2dweb6bridge4call(v_moving, "push", [item_12272]);
                  }
                  _tmp$17 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
          } else {
            const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_visible);
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$13 = 0;
            while (true) {
              const _$2 = _tmp$13;
              if (_$2 < _bind$7) {
                const item_12363 = _bind$8[_$2];
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Reflect"), "has", [v_streams.val, v_kind]))) {
                  const v_wide = _M0FP36vectie14moontown_2dweb6bridge3get(v_streams.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_kind));
                  const _tmp$14 = v_ink.val;
                  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path");
                  const _p$40 = "#d9deae";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_base, _tmp$15, _p$40, _M0FP36vectie14moontown_2dweb6bridge3add(v_wide, 6)]);
                  const _tmp$16 = v_ink.val;
                  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path");
                  const _p$41 = "#9fd4d4";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_base, _tmp$17, _p$41, v_wide]);
                  const _tmp$18 = v_ink.val;
                  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path");
                  const _p$42 = "#70bbce";
                  const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_wide) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_base, _tmp$19, _p$42, _p$43]);
                } else {
                  const _p$40 = "water";
                  const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$40);
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
                    const _tmp$14 = v_ink.val;
                    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path");
                    const _p$42 = "#f2e7c5";
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_base, _tmp$15, _p$42, 4.5]);
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fill.val, [v_base, _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path"), _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "color")]);
                    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "save", []);
                    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "clip", [_M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path")]);
                    const _tmp$16 = v_ink.val;
                    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path");
                    const _p$43 = "#92cfd4";
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_base, _tmp$17, _p$43, 15]);
                    const _tmp$18 = v_ink.val;
                    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path");
                    const _p$44 = "#b3dfd5";
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_base, _tmp$19, _p$44, 6]);
                    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.31, ">");
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
                      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fill.val, [v_base, _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path"), v_water_texture.val]);
                    }
                    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "restore", []);
                  } else {
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fill.val, [v_base, _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path"), _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "color")]);
                    const _p$42 = "roof";
                    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$42);
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
                      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.65, ">");
                      return _p$44;
                    }))) {
                      const _tmp$14 = v_ink.val;
                      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path");
                      const _p$44 = "#a7b1a0";
                      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_base, _tmp$15, _p$44, 0.7]);
                    }
                    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.31, ">");
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$44, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "trees"), "length")))) {
                      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fill.val, [v_base, _M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "path"), v_meadow_texture.val]);
                    }
                    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.21, ">");
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
                      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_12363, "trees"));
                      const _bind$10 = _bind$9.len;
                      const _bind$11 = _bind$9.buf;
                      let _tmp$14 = 0;
                      while (true) {
                        const _$3 = _tmp$14;
                        if (_$3 < _bind$10) {
                          const item_13186 = _bind$11[_$3];
                          const v_tx = _M0FP36vectie14moontown_2dweb6bridge3get(item_13186, "0");
                          const v_ty = _M0FP36vectie14moontown_2dweb6bridge3get(item_13186, "1");
                          const v_r = _M0FP36vectie14moontown_2dweb6bridge3get(item_13186, "2");
                          const _tmp$15 = v_canopy.val;
                          const _p$46 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "round", [_M0FP36vectie14moontown_2dweb6bridge3add(v_tx, v_ty)])])), _M0FP36vectie14moontown_2dweb6bridge6number(3));
                          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_base, v_tx, v_ty, v_r, _p$46]);
                          _tmp$14 = _$3 + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                    }
                  }
                }
                _tmp$13 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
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
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "items"));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$7) {
        const item_13318 = _bind$8[_];
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_13318, "tile"), "front"), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_is_visible.val, [v_world, _M0FP36vectie14moontown_2dweb6bridge3get(item_13318, "b")])))) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint_tile.val, [v_base, _M0FP36vectie14moontown_2dweb6bridge3get(item_13318, "tile"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_13318, "b"), "x"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_13318, "b"), "y"), 1, _M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "refresh")]);
        }
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_base, "restore", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "setTransform", [v_ratio, 0, 0, v_ratio, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "clearRect", [0, 0, v_w, v_h]);
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "objects"));
    const _bind$10 = _bind$9.len;
    const _bind$11 = _bind$9.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$10) {
        const item_13573 = _bind$11[_];
        _L: {
          const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_is_visible.val, [v_world, _M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "b")]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
            break _L;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "tree"))) {
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.24, ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
              const group_13710 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen, [_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "tree")]);
              const v_tx = _M0FP36vectie14moontown_2dweb6bridge3get(group_13710, "0");
              const v_ty = _M0FP36vectie14moontown_2dweb6bridge3get(group_13710, "1");
              const _tmp$14 = v_canopy.val;
              const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "r")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_ctx, v_tx, v_ty, _p$34, _M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "variant")]);
            }
            break _L;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "tile"))) {
            const v_b = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            const group_13855 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen, [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "b"), "x"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "b"), "y")])]);
            const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(group_13855, "0");
            v_b.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_13855, "1");
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint_tile.val, [v_ctx, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "tile"), "front"), () => _M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "tile")), v_a, v_b.val, v_z, _M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "refresh")]);
          } else {
            const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "drawVolume");
            const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "ring"), "map", [v_screen]);
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "h")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "camera"), "up"));
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_ctx, item_13573, _tmp$15, _p$34, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "w", _1: v_w }, { _0: "h", _1: v_h }, { _0: "z", _1: v_z }], 3)), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_13573, "court"), "map", [v_screen])]);
          }
          break _L;
        }
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_chosen = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "unit"), () => {
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "items");
      const _p$32 = (v_o) => {
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "unit"));
        return _p$33;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "find", [_p$32]);
    });
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_chosen, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_chosen, "ring")))) {
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_chosen, "ring");
      const _p$32 = (arg_0) => {
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
        const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b);
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_chosen, "h")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "camera"), "up"));
        const _p$34 = _tmp$15 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$33);
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen, [_M0FP36vectie14moontown_2dweb6bridge4list([v_a, _p$34])]);
      };
      const v_outline = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "map", [_p$32]);
      const _p$33 = "#326c53";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "strokeStyle", _p$33);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "lineWidth", 2);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "stroke", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_path.val, [v_outline, true])]);
    }
    const v_hits = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_selected_id = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "selected");
    const _p$32 = "center";
    const _p$33 = "robotics";
    const _p$34 = "innovation-homes";
    const _p$35 = "beisi";
    const _p$36 = "cp1703";
    const _p$37 = "xingke";
    const _p$38 = "tugou";
    const _p$39 = "huanyu";
    const _p$40 = "vision";
    const _p$41 = "cloud";
    const v_priority = _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _p$33, _p$34, _p$35, _p$36, _p$37, _p$38, _p$39, _p$40, _p$41]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "sites"), "values", [])])]));
    const _p$42 = (v_s) => {
      const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "host"));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$43, () => {
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "id"), v_selected_id);
        return _p$44;
      });
    };
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "filter", [_p$42]);
    const _p$43 = (v_a, v_b) => {
      const _p$44 = (v_s) => {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "id"), v_selected_id);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
          const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
          return _p$46;
        } else {
          return _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_priority, "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "id")])) ? _M0FP36vectie14moontown_2dweb6bridge4call(v_priority, "indexOf", [_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "id")]) : 50;
        }
      };
      const v_index = _p$44;
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_index, [v_a])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_index, [v_b]));
      return _p$45;
    };
    const v_candidates = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "sort", [_p$43]);
    const _p$44 = "600 12px system-ui";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "font", _p$44);
    const _p$45 = "middle";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "textBaseline", _p$45);
    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_candidates);
    const _bind$13 = _bind$12.len;
    const _bind$14 = _bind$12.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$13) {
        const item_14995 = _bind$14[_];
        _L: {
          const group_15038 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen, [_M0FP36vectie14moontown_2dweb6bridge3get(item_14995, "position")]);
          const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(group_15038, "0");
          const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(group_15038, "1");
          const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_14995, "id"), v_selected_id);
          const v_sel = _p$46;
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_a, 2, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$47, () => {
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_a, _p$48, ">");
            return _p$49;
          }), () => {
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_b, 3, "<");
            return _p$48;
          }), () => {
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) - _M0FP36vectie14moontown_2dweb6bridge6number(3);
            const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_b, _p$48, ">");
            return _p$49;
          }))) {
            break _L;
          }
          const v_title = _M0FP36vectie14moontown_2dweb6bridge3get(item_14995, "name");
          const v_tw = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "measureText", [v_title]), "width"), 16);
          const v_ty = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_sel, () => {
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.22, ">");
            return _p$48;
          })) ? _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_screen, [_M0FP36vectie14moontown_2dweb6bridge4list([0, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_14995, "b"), "bottom")])]), _M0FP36vectie14moontown_2dweb6bridge4text(1)), 10) : _M0FP36vectie14moontown_2dweb6bridge3add(v_b, 6);
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tw);
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) - _M0FP36vectie14moontown_2dweb6bridge6number(5);
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a);
          const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tw) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$51 = _tmp$19 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$50);
          const v_left = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "max", [5, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "min", [_p$49, _p$51])]);
          const v_box = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "left", _1: v_left }, { _0: "top", _1: v_ty }, { _0: "right", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_left, v_tw) }, { _0: "bottom", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_ty, 22) }, { _0: "x", _1: v_a }, { _0: "y", _1: v_b }], 6));
          const _p$52 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_sel);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$52, () => {
            const _p$53 = (v_hit) => {
              const _tmp$20 = v_is_visible.val;
              const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_left) - _M0FP36vectie14moontown_2dweb6bridge6number(9);
              const _tmp$21 = { _0: "left", _1: _p$54 };
              const _tmp$22 = { _0: "right", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "right"), 9) };
              const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_ty) - _M0FP36vectie14moontown_2dweb6bridge6number(7);
              return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$22, { _0: "top", _1: _p$55 }, { _0: "bottom", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "bottom"), 7) }], 4)), v_hit]);
            };
            return _M0FP36vectie14moontown_2dweb6bridge4call(v_hits, "some", [_p$53]);
          }))) {
            break _L;
          }
          const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_sel);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$53, () => v_selected_id), () => {
            const _p$54 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.27, ">");
            return _p$54;
          }))) {
            break _L;
          }
          let _tmp$20;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sel)) {
            const _p$54 = "#305846";
            _tmp$20 = _p$54;
          } else {
            const _p$54 = "#fffcf0";
            _tmp$20 = _p$54;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _tmp$20);
          let _tmp$21;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sel)) {
            const _p$54 = "#305846";
            _tmp$21 = _p$54;
          } else {
            const _p$54 = "#a7b99d";
            _tmp$21 = _p$54;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "strokeStyle", _tmp$21);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "lineWidth", 1);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "beginPath", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "roundRect", [v_left, v_ty, v_tw, 22, 9]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fill", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "stroke", []);
          let _tmp$22;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sel)) {
            const _p$54 = "#fffdeb";
            _tmp$22 = _p$54;
          } else {
            const _p$54 = "#355644";
            _tmp$22 = _p$54;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _tmp$22);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillText", [v_title, _M0FP36vectie14moontown_2dweb6bridge3add(v_left, 8), _M0FP36vectie14moontown_2dweb6bridge3add(v_ty, 11)]);
          const _p$54 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.19, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "beginPath", []);
            const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "arc", [v_a, v_b, 3.2, 0, _p$55]);
            const _p$56 = "#426b51";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$56);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fill", []);
          }
          const object_16185 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_16185, v_box]);
          _M0FP36vectie14moontown_2dweb6bridge3put(object_16185, "id", _M0FP36vectie14moontown_2dweb6bridge3get(item_14995, "id"));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_hits, "push", [object_16185]);
          break _L;
        }
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "hits", _1: v_hits }, { _0: "moving", _1: v_moving }], 2));
  };
  v_paint_scene.val = _p$12;
  const _p$13 = (v_scene, v_point) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "items"), "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    let v_i = _p$14;
    let first_16287 = true;
    while (true) {
      if (first_16287) {
        first_16287 = false;
      } else {
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_i = _p$15;
        v_i;
      }
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 0, ">=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        break;
      }
      const v_up = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_item = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "items"), _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_is_visible.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "b"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "left", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0)) }, { _0: "right", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0)) }, { _0: "top", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(1)) }, { _0: "bottom", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(1)) }], 4))]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        continue;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "tile"), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_contains.val, [v_point, _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "ring")])), () => {
        const _tmp$2 = v_contains.val;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "h")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "camera"), "up"));
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$17)]), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "ring")]);
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "site"), "id") }, { _0: "unit", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id") }], 2));
      }
      const v_r = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "ring");
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "h")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "camera"), "up"));
      v_up.val = _p$17;
      const _p$18 = (v_p, v_j) => {
        const _p$19 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length")));
        const v_q = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(_p$19));
        const _tmp$2 = v_contains.val;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_q, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_up.val);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _p$20]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_up.val);
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_point, _M0FP36vectie14moontown_2dweb6bridge4list([v_p, v_q, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _p$21])])]);
      };
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_r, "some", [_p$18]))) {
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "site"), "id") }, { _0: "unit", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id") }], 2));
      }
      continue;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scene, "plots");
    const _p$15 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_contains.val, [v_point, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "ground")]);
    const v_plot = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$15]);
    return _M0FP36vectie14moontown_2dweb6bridge5truth(v_plot) ? _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_plot, "site"), "id") }], 1)) : _M0FP36vectie14moontown_2dweb6bridge11null__value;
  };
  v_hit_project.val = _p$13;
  const _p$14 = (v_ctx, v_roads$2, v_f, v_seconds) => {
    const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "z");
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "w");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "h");
    const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "x");
    const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "y");
    const v_ratio = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "ratio");
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "setTransform", [v_ratio, 0, 0, v_ratio, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "clearRect", [0, 0, v_w, v_h]);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.35, "<=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_roads$2);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item_17335 = _bind$5[_];
        const v_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        v_route.val = _M0FP36vectie14moontown_2dweb6bridge3get(item_17335, "route");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, "length")) / _M0FP36vectie14moontown_2dweb6bridge6number(95);
        const v_number = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [24, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "floor", [_p$16])])]);
        const v_j = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        let first_17463 = true;
        while (true) {
          if (first_17463) {
            first_17463 = false;
          } else {
            v_j.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_j.val, 1);
            v_j.val;
          }
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j.val, v_number, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
            break;
          }
          const v_dir = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          v_dir.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_17335, "dir"), () => {
            const _p$18 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_j.val), _M0FP36vectie14moontown_2dweb6bridge6number(2));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
              const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
              return _p$19;
            } else {
              return 1;
            }
          });
          const _tmp$6 = v_j.val;
          const _p$18 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_17335, "seed")), _M0FP36vectie14moontown_2dweb6bridge6number(19));
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) / _M0FP36vectie14moontown_2dweb6bridge6number(19);
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$19)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, "length"));
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) / _M0FP36vectie14moontown_2dweb6bridge6number(v_number);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seconds);
          const _p$22 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_17335, "seed")), _M0FP36vectie14moontown_2dweb6bridge6number(4));
          const _p$23 = _tmp$7 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(5, _p$22));
          const _p$24 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$21, _p$23)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, "length")));
          const v_dist = _p$24;
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "sample");
          const _tmp$9 = v_route.val;
          let _tmp$10;
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_dir.val, 0, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
            _tmp$10 = v_dist;
          } else {
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dist);
            _tmp$10 = _p$26;
          }
          const _tmp$11 = _tmp$10;
          let _tmp$12;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_17335, "dir"))) {
            _tmp$12 = 0;
          } else {
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dir.val) * _M0FP36vectie14moontown_2dweb6bridge6number(1.8);
            _tmp$12 = _p$26;
          }
          const v_v = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _tmp$11, _tmp$12]);
          const v_pos = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "project"), [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "z")])]);
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pos, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const v_a = _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, _p$28);
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pos, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const v_b = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, _p$31);
          const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(6);
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_a, _p$32, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$33, () => {
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_a, _M0FP36vectie14moontown_2dweb6bridge3add(v_w, 6), ">");
            return _p$34;
          }), () => {
            const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(6);
            const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_b, _p$34, "<");
            return _p$35;
          }), () => {
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_b, _M0FP36vectie14moontown_2dweb6bridge3add(v_h, 6), ">");
            return _p$34;
          }))) {
            continue;
          }
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "project");
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "dx")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dir.val);
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "dz")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dir.val);
          const v_axis = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "save", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "translate", [v_a, v_b]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "rotate", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_axis, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_axis, _M0FP36vectie14moontown_2dweb6bridge4text(0))])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "scale", [v_z, v_z]);
          const _p$36 = "#48644b50";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$36);
          const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.1);
          const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [_p$37, _p$38, 4.8, 1.9]);
          const _tmp$14 = v_car_colors.val;
          const _p$39 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(item_17335, "seed"), v_j.val)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_car_colors.val, "length")));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$14, _M0FP36vectie14moontown_2dweb6bridge4text(_p$39)));
          const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.3);
          const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.3);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [_p$40, _p$41, 4.6, 1.9]);
          const _p$42 = "#577979";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$42);
          const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [_p$43, _p$44, 2.2, 1.45]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "restore", []);
          continue;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_paint_traffic.val = _p$14;
  const _p$15 = "#d9dfc8";
  const _tmp$2 = { _0: "residential", _1: _p$15 };
  const _p$16 = "#d3dcd1";
  const _tmp$3 = { _0: "industrial", _1: _p$16 };
  const _p$17 = "#e6dcc5";
  const _tmp$4 = { _0: "commercial", _1: _p$17 };
  const _p$18 = "#e4d8be";
  const _tmp$5 = { _0: "retail", _1: _p$18 };
  const _p$19 = "#d4df96";
  const _tmp$6 = { _0: "farmland", _1: _p$19 };
  const _p$20 = "#bfda99";
  const _tmp$7 = { _0: "grass", _1: _p$20 };
  const _p$21 = "#bdd990";
  const _tmp$8 = { _0: "meadow", _1: _p$21 };
  const _p$22 = "#92bf88";
  const _tmp$9 = { _0: "forest", _1: _p$22 };
  const _p$23 = "#a5cf93";
  const _tmp$10 = { _0: "park", _1: _p$23 };
  const _p$24 = "#acc58a";
  const _tmp$11 = { _0: "orchard", _1: _p$24 };
  const _p$25 = "#c5c9bc";
  const _tmp$12 = { _0: "roof", _1: _p$25 };
  const _p$26 = "#65b9cc";
  v_background.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, { _0: "water", _1: _p$26 }], 12));
  const _p$27 = "#ede1c9";
  const _tmp$13 = { _0: "lane", _1: _M0FP36vectie14moontown_2dweb6bridge4list([4.7, _p$27]) };
  const _p$28 = "#e7ddc2";
  const _tmp$14 = { _0: "street", _1: _M0FP36vectie14moontown_2dweb6bridge4list([9.5, _p$28]) };
  const _p$29 = "#e2d4b7";
  v_roads.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, { _0: "artery", _1: _M0FP36vectie14moontown_2dweb6bridge4list([13, _p$29]) }], 3));
  v_streams.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "river", _1: 28 }, { _0: "canal", _1: 12 }, { _0: "stream", _1: 4 }], 3));
  const _p$30 = "residential";
  const _p$31 = "industrial";
  const _p$32 = "commercial";
  const _p$33 = "retail";
  const _p$34 = "farmland";
  const _p$35 = "grass";
  const _p$36 = "meadow";
  const _p$37 = "orchard";
  const _p$38 = "park";
  const _p$39 = "forest";
  const _p$40 = "roof";
  const _p$41 = "river";
  const _p$42 = "canal";
  const _p$43 = "stream";
  const _p$44 = "water";
  const _p$45 = "lane";
  const _p$46 = "street";
  const _p$47 = "artery";
  const _p$48 = "lane-bridge";
  const _p$49 = "street-bridge";
  const _p$50 = "artery-bridge";
  v_order.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31, _p$32, _p$33, _p$34, _p$35, _p$36, _p$37, _p$38, _p$39, _p$40, _p$41, _p$42, _p$43, _p$44, _p$45, _p$46, _p$47, _p$48, _p$49, _p$50]);
  const _p$51 = (v_a, v_b) => {
    const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "right"), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "left"), ">=");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$52, () => {
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "left"), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "right"), "<=");
      return _p$53;
    }), () => {
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "bottom"), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "top"), ">=");
      return _p$53;
    }), () => {
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "top"), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "bottom"), "<=");
      return _p$53;
    });
  };
  v_is_visible.val = _p$51;
  const _p$52 = (v_ctx, v_p, v_color, v_width) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "strokeStyle", v_color);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "lineWidth", v_width);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "stroke", [v_p]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_ink.val = _p$52;
  const _p$53 = (v_ctx, v_p, v_color) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", v_color);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fill", [v_p]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_fill.val = _p$53;
  v_flora.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  v_meadow_texture.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_water_texture.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _p$54 = "#d97f59";
  const _p$55 = "#397b84";
  const _p$56 = "#fff4da";
  const _p$57 = "#7c96a9";
  const _p$58 = "#c6b683";
  const _p$59 = "#e9e6d8";
  v_car_colors.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55, _p$56, _p$57, _p$58, _p$59]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "loadScene", _1: v_load_scene.val }, { _0: "paintScene", _1: v_paint_scene.val }, { _0: "hitProject", _1: v_hit_project.val }, { _0: "paintTraffic", _1: v_paint_traffic.val }], 4));
}

const townModule = _M0FP36vectie14moontown_2dweb17region__scene__js10initialize({meta: import.meta, "decodeStudyRing": townImport0["decodeStudyRing"], "facadePlan": townImport0["facadePlan"], "buildingBands": townImport0["buildingBands"], "drawVolume": townImport1["drawVolume"], "lane": townImport2["lane"], "sample": townImport2["sample"], "bounds": townImport3["bounds"], "camera": townImport3["camera"], "centre": townImport3["centre"], "geo": townImport3["geo"], "project": townImport3["project"], "register": townImport3["register"]});
export const loadScene = townModule["loadScene"];
export const paintScene = townModule["paintScene"];
export const hitProject = townModule["hitProject"];
export const paintTraffic = townModule["paintTraffic"];
