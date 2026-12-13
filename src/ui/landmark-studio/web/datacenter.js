// Generated from src/ui/town-web/datacenter_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./scene-resolution.js"
import * as townImport1 from "./vendor/moonrend-v1.js"
import * as townImport2 from "./vendor/moonrend-v1.js"
import * as townImport3 from "./scene-life.js"
import * as townImport4 from "./scene-adapter.js"
import * as townImport5 from "./datacenter-flows.js"
import * as townImport6 from "./datacenter-reports.js"
import * as townImport7 from "./viewer-ui.js"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb14datacenter__js56_24vectie_2fmoontown_2dweb_2fdatacenter__js_2einitializeL5StateS2088State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33) {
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
}
_M0DTP36vectie14moontown_2dweb14datacenter__js56_24vectie_2fmoontown_2dweb_2fdatacenter__js_2einitializeL5StateS2088State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moontown_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoontown_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS789(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS789(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS789(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS808(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS808(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS808(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moontown_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moontown_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moontown_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moontown_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moontown_2dweb14datacenter__js10initializeN16_2aasync__driverS848(_state) {
  const _State_0 = _state;
  const v_toggle_stats = _State_0._33;
  const v_set_family = _State_0._32;
  const v_layers = _State_0._31;
  const v_enter = _State_0._30;
  const v_select = _State_0._29;
  const v_reset_camera = _State_0._28;
  const v_resize = _State_0._27;
  const v_invalidate = _State_0._26;
  const v_navigate_view = _State_0._25;
  const v_apply_location = _State_0._24;
  const v_slot_ids = _State_0._23;
  const v_rack_ids = _State_0._22;
  const v_camera_mode = _State_0._21;
  const v_slot_id = _State_0._20;
  const v_rack_id = _State_0._19;
  const v_last_time = _State_0._18;
  const v_playing = _State_0._17;
  const v_active_flow = _State_0._16;
  const v_family = _State_0._15;
  const v_selected = _State_0._14;
  const v_materials = _State_0._13;
  const v_model = _State_0._12;
  const v_current = _State_0._11;
  const v_views = _State_0._10;
  const v_sun = _State_0._9;
  const v_controls = _State_0._8;
  const v_camera = _State_0._7;
  const v_scene = _State_0._6;
  const v_renderer = _State_0._5;
  const v_reduced = _State_0._4;
  const v_viewport = _State_0._3;
  const v__dollar = _State_0._2;
  const bindings = _State_0._1;
  v_views.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "moonDataCenter"), "views");
  v_views.val;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_views.val, "length"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
    const _p$3 = "请先构建 MoonBit 模型";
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
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
  }
  const _tmp$2 = v_views.val;
  const _p$3 = (v_view) => {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "study"), "id");
    const _p$4 = "hall";
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$4);
    return _p$5;
  };
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "find", [_p$3]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$3, "entities");
  const _p$4 = (v_entity) => {
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "visit");
    const _p$5 = "rack";
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$5);
    return _p$6;
  };
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "filter", [_p$4]);
  let _tmp$5;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$5 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$6 = _tmp$5;
  const _p$5 = (v_entity) => _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id");
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "map", [_p$5]);
  let _tmp$7;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$7 = _ok._0;
  } else {
    return _bind$5;
  }
  v_rack_ids.val = _tmp$7;
  v_rack_ids.val;
  const _tmp$8 = v_views.val;
  const _p$6 = (v_view) => {
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "study"), "id");
    const _p$7 = "rack";
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$7);
    return _p$8;
  };
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "find", [_p$6]);
  let _tmp$9;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$9 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$9, "entities");
  const _p$7 = (v_entity) => {
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "visit");
    const _p$8 = "server";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$8);
    return _p$9;
  };
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "filter", [_p$7]);
  let _tmp$11;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$11 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$12 = _tmp$11;
  const _p$8 = (v_entity) => _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id");
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "map", [_p$8]);
  let _tmp$13;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$13 = _ok._0;
  } else {
    return _bind$8;
  }
  v_slot_ids.val = _tmp$13;
  v_slot_ids.val;
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "WebGLRenderer");
  const _tmp$15 = v__dollar.val;
  const _p$9 = "scene";
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_p$9]);
  let _tmp$16;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$16 = _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$17 = { _0: "canvas", _1: _tmp$16 };
  const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "compactGraphics"));
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$14, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, { _0: "antialias", _1: _p$10 }], 2))]);
  let _tmp$18;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$18 = _ok._0;
  } else {
    return _bind$10;
  }
  v_renderer.val = _tmp$18;
  v_renderer.val;
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "shadowMap"), "enabled", true);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "shadowMap"), "type", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PCFSoftShadowMap"));
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "shadowMap");
  const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "compactGraphics"));
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "autoUpdate", _p$11);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_renderer.val, "toneMapping", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "ACESFilmicToneMapping"));
  _M0FP36vectie14moontown_2dweb6bridge3put(v_renderer.val, "toneMappingExposure", 1.02);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_renderer.val, "outputColorSpace", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SRGBColorSpace"));
  const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Scene"), []);
  let _tmp$20;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$20 = _ok._0;
  } else {
    return _bind$11;
  }
  v_scene.val = _tmp$20;
  v_scene.val;
  const _tmp$21 = v_scene.val;
  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Color");
  const _p$12 = "#e2e8dd";
  const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$22, [_p$12]);
  let _tmp$23;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _tmp$23 = _ok._0;
  } else {
    return _bind$12;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "background", _tmp$23);
  const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createMaterials"), []);
  let _tmp$24;
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _tmp$24 = _ok._0;
  } else {
    return _bind$13;
  }
  v_materials.val = _tmp$24;
  v_materials.val;
  const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_materials.val, "screen"), "emissive");
  const _p$13 = "#458f9e";
  const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$25, "set", [_p$13]);
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _ok._0;
  } else {
    return _bind$14;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_materials.val, "screen"), "emissiveIntensity", 0.25);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_scene.val, "studioLighting", true);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_scene.val, "environmentIntensity", 0.38);
  const _tmp$26 = v_scene.val;
  const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "HemisphereLight");
  const _p$14 = "#e7f2fc";
  const _p$15 = "#adac8e";
  const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$27, [_p$14, _p$15, 2]);
  let _tmp$28;
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _tmp$28 = _ok._0;
  } else {
    return _bind$15;
  }
  const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$26, "add", [_tmp$28]);
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _ok._0;
  } else {
    return _bind$16;
  }
  const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DirectionalLight");
  const _p$16 = "#fff0d5";
  const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$29, [_p$16, 3]);
  let _tmp$30;
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _tmp$30 = _ok._0;
  } else {
    return _bind$17;
  }
  v_sun.val = _tmp$30;
  v_sun.val;
  _M0FP36vectie14moontown_2dweb6bridge3put(v_sun.val, "castShadow", true);
  const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow"), "mapSize");
  const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shadowSize"), [2048]);
  let _tmp$32;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _tmp$32 = _ok._0;
  } else {
    return _bind$18;
  }
  const _tmp$33 = _tmp$32;
  const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "shadowSize"), [2048]);
  let _tmp$34;
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    _tmp$34 = _ok._0;
  } else {
    return _bind$19;
  }
  const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$31, "set", [_tmp$33, _tmp$34]);
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    _ok._0;
  } else {
    return _bind$20;
  }
  const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_scene.val, "add", [v_sun.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "target")]);
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _ok._0;
  } else {
    return _bind$21;
  }
  const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DirectionalLight");
  const _p$17 = "#d9eaf4";
  const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$35, [_p$17, 1.1]);
  let v_fill;
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    v_fill = _ok._0;
  } else {
    return _bind$22;
  }
  const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fill, "position");
  const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
  const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$36, "set", [1, 1, _p$18]);
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _ok._0;
  } else {
    return _bind$23;
  }
  const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_scene.val, "add", [v_fill]);
  if (_bind$24.$tag === 1) {
    const _ok = _bind$24;
    _ok._0;
  } else {
    return _bind$24;
  }
  const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PerspectiveCamera"), [38, 1, 0.001, 2000]);
  let _tmp$37;
  if (_bind$25.$tag === 1) {
    const _ok = _bind$25;
    _tmp$37 = _ok._0;
  } else {
    return _bind$25;
  }
  v_camera.val = _tmp$37;
  v_camera.val;
  const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "OrbitControls");
  const _tmp$39 = v_camera.val;
  const _tmp$40 = v__dollar.val;
  const _p$19 = "scene";
  const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$40, [_p$19]);
  let _tmp$41;
  if (_bind$26.$tag === 1) {
    const _ok = _bind$26;
    _tmp$41 = _ok._0;
  } else {
    return _bind$26;
  }
  const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$38, [_tmp$39, _tmp$41]);
  let _tmp$42;
  if (_bind$27.$tag === 1) {
    const _ok = _bind$27;
    _tmp$42 = _ok._0;
  } else {
    return _bind$27;
  }
  v_controls.val = _tmp$42;
  v_controls.val;
  const _tmp$43 = v_controls.val;
  const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_reduced.val, "matches"));
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "enableDamping", _p$20);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "dampingFactor", 0.15);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "minPolarAngle", 0.015);
  const _tmp$44 = v_controls.val;
  const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.015);
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "maxPolarAngle", _p$21);
  const _tmp$45 = v_controls.val;
  const _p$22 = "change";
  const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$45, "addEventListener", [_p$22, v_invalidate.val]);
  if (_bind$28.$tag === 1) {
    const _ok = _bind$28;
    _ok._0;
  } else {
    return _bind$28;
  }
  const _tmp$46 = v__dollar.val;
  const _p$23 = "levels";
  const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$46, [_p$23]);
  let _tmp$47;
  if (_bind$29.$tag === 1) {
    const _ok = _bind$29;
    _tmp$47 = _ok._0;
  } else {
    return _bind$29;
  }
  const _tmp$48 = _tmp$47;
  const _p$24 = "[data-view]";
  const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$48, "querySelectorAll", [_p$24]);
  let _tmp$49;
  if (_bind$30.$tag === 1) {
    const _ok = _bind$30;
    _tmp$49 = _ok._0;
  } else {
    return _bind$30;
  }
  const _tmp$50 = _tmp$49;
  const _p$25 = (v_b) => {
    const _p$26 = "click";
    const _p$27 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_navigate_view.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "view")]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "addEventListener", [_p$26, _p$27]);
  };
  const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$50, "forEach", [_p$25]);
  if (_bind$31.$tag === 1) {
    const _ok = _bind$31;
    _ok._0;
  } else {
    return _bind$31;
  }
  const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$26 = "[data-family]";
  const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$51, "querySelectorAll", [_p$26]);
  let _tmp$52;
  if (_bind$32.$tag === 1) {
    const _ok = _bind$32;
    _tmp$52 = _ok._0;
  } else {
    return _bind$32;
  }
  const _tmp$53 = _tmp$52;
  const _p$27 = (v_b) => {
    const _p$28 = "click";
    const _p$29 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_family.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "family")]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "addEventListener", [_p$28, _p$29]);
  };
  const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$53, "forEach", [_p$27]);
  if (_bind$33.$tag === 1) {
    const _ok = _bind$33;
    _ok._0;
  } else {
    return _bind$33;
  }
  const _p$28 = () => {
    const _tmp$54 = v__dollar.val;
    const _p$29 = "play";
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_p$29]);
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon");
    let _tmp$57;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val)) {
      const _p$30 = "pause";
      _tmp$57 = _p$30;
    } else {
      const _p$30 = "play";
      _tmp$57 = _p$30;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [_tmp$57])]);
    const _tmp$58 = v__dollar.val;
    const _p$30 = "play";
    const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [_p$30]);
    let _tmp$60;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val)) {
      const _p$31 = "暂停流动";
      _tmp$60 = _p$31;
    } else {
      const _p$31 = "播放流动";
      _tmp$60 = _p$31;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "title", _tmp$60);
    const _tmp$61 = v__dollar.val;
    const _p$31 = "play";
    const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_p$31]);
    const _p$32 = "aria-label";
    const _tmp$63 = v__dollar.val;
    const _p$33 = "play";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$62, "setAttribute", [_p$32, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$33]), "title")]);
    const _tmp$64 = v__dollar.val;
    const _p$34 = "play";
    const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [_p$34]);
    const _p$35 = "aria-pressed";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$65, "setAttribute", [_p$35, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_playing.val])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_update_play = _p$28;
  const _tmp$54 = v__dollar.val;
  const _p$29 = "play";
  const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$54, [_p$29]);
  let _tmp$55;
  if (_bind$34.$tag === 1) {
    const _ok = _bind$34;
    _tmp$55 = _ok._0;
  } else {
    return _bind$34;
  }
  const _tmp$56 = _tmp$55;
  const _p$30 = "click";
  const _p$31 = () => {
    const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val);
    v_playing.val = _p$32;
    v_playing.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_play, []);
    v_last_time.val = 0;
    v_last_time.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$56, "addEventListener", [_p$30, _p$31]);
  if (_bind$35.$tag === 1) {
    const _ok = _bind$35;
    _ok._0;
  } else {
    return _bind$35;
  }
  const _tmp$57 = v__dollar.val;
  const _p$32 = "reset";
  const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$57, [_p$32]);
  let _tmp$58;
  if (_bind$36.$tag === 1) {
    const _ok = _bind$36;
    _tmp$58 = _ok._0;
  } else {
    return _bind$36;
  }
  const _tmp$59 = _tmp$58;
  const _p$33 = "click";
  const _p$34 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset_camera.val, []);
  const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$59, "addEventListener", [_p$33, _p$34]);
  if (_bind$37.$tag === 1) {
    const _ok = _bind$37;
    _ok._0;
  } else {
    return _bind$37;
  }
  const _tmp$60 = v__dollar.val;
  const _p$35 = "reverse";
  const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$60, [_p$35]);
  let _tmp$61;
  if (_bind$38.$tag === 1) {
    const _ok = _bind$38;
    _tmp$61 = _ok._0;
  } else {
    return _bind$38;
  }
  const _tmp$62 = _tmp$61;
  const _p$36 = "click";
  const _p$37 = () => {
    const _tmp$63 = v_reset_camera.val;
    const _p$38 = "reverse";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$38]);
  };
  const _bind$39 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$62, "addEventListener", [_p$36, _p$37]);
  if (_bind$39.$tag === 1) {
    const _ok = _bind$39;
    _ok._0;
  } else {
    return _bind$39;
  }
  const _tmp$63 = v__dollar.val;
  const _p$38 = "top";
  const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$63, [_p$38]);
  let _tmp$64;
  if (_bind$40.$tag === 1) {
    const _ok = _bind$40;
    _tmp$64 = _ok._0;
  } else {
    return _bind$40;
  }
  const _tmp$65 = _tmp$64;
  const _p$39 = "click";
  const _p$40 = () => {
    const _tmp$66 = v_reset_camera.val;
    const _p$41 = "top";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [_p$41]);
  };
  const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$65, "addEventListener", [_p$39, _p$40]);
  if (_bind$41.$tag === 1) {
    const _ok = _bind$41;
    _ok._0;
  } else {
    return _bind$41;
  }
  const _tmp$66 = v__dollar.val;
  const _p$41 = "focus";
  const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$66, [_p$41]);
  let _tmp$67;
  if (_bind$42.$tag === 1) {
    const _ok = _bind$42;
    _tmp$67 = _ok._0;
  } else {
    return _bind$42;
  }
  const _tmp$68 = _tmp$67;
  const _p$42 = "click";
  const _p$43 = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected.val, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id"), true]));
  const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$68, "addEventListener", [_p$42, _p$43]);
  if (_bind$43.$tag === 1) {
    const _ok = _bind$43;
    _ok._0;
  } else {
    return _bind$43;
  }
  const _tmp$69 = v__dollar.val;
  const _p$44 = "enter";
  const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$69, [_p$44]);
  let _tmp$70;
  if (_bind$44.$tag === 1) {
    const _ok = _bind$44;
    _tmp$70 = _ok._0;
  } else {
    return _bind$44;
  }
  const _tmp$71 = _tmp$70;
  const _p$45 = "click";
  const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$71, "addEventListener", [_p$45, v_enter.val]);
  if (_bind$45.$tag === 1) {
    const _ok = _bind$45;
    _ok._0;
  } else {
    return _bind$45;
  }
  const _p$46 = "cutaway";
  const _p$47 = "show-labels";
  const _p$48 = "containment";
  const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, _p$47, _p$48]));
  const _bind$47 = _bind$46.len;
  const _bind$48 = _bind$46.buf;
  let _tmp$72 = 0;
  while (true) {
    const _ = _tmp$72;
    if (_ < _bind$47) {
      const item_14520 = _bind$48[_];
      const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v__dollar.val, [item_14520]);
      let _tmp$73;
      if (_bind$49.$tag === 1) {
        const _ok = _bind$49;
        _tmp$73 = _ok._0;
      } else {
        return _bind$49;
      }
      const _tmp$74 = _tmp$73;
      const _p$49 = "change";
      const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$74, "addEventListener", [_p$49, v_layers.val]);
      if (_bind$50.$tag === 1) {
        const _ok = _bind$50;
        _ok._0;
      } else {
        return _bind$50;
      }
      _tmp$72 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$73 = v__dollar.val;
  const _p$49 = "explode";
  const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$73, [_p$49]);
  let _tmp$74;
  if (_bind$49.$tag === 1) {
    const _ok = _bind$49;
    _tmp$74 = _ok._0;
  } else {
    return _bind$49;
  }
  const _tmp$75 = _tmp$74;
  const _p$50 = "input";
  const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$75, "addEventListener", [_p$50, v_layers.val]);
  if (_bind$50.$tag === 1) {
    const _ok = _bind$50;
    _ok._0;
  } else {
    return _bind$50;
  }
  const _tmp$76 = v__dollar.val;
  const _p$51 = "open-stats";
  const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$76, [_p$51]);
  let _tmp$77;
  if (_bind$51.$tag === 1) {
    const _ok = _bind$51;
    _tmp$77 = _ok._0;
  } else {
    return _bind$51;
  }
  const _tmp$78 = _tmp$77;
  const _p$52 = "click";
  const _p$53 = () => {
    const _tmp$79 = v_toggle_stats.val;
    const _tmp$80 = v__dollar.val;
    const _p$54 = "stats";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [_p$54]), "hidden")]);
  };
  const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$78, "addEventListener", [_p$52, _p$53]);
  if (_bind$52.$tag === 1) {
    const _ok = _bind$52;
    _ok._0;
  } else {
    return _bind$52;
  }
  const _tmp$79 = v__dollar.val;
  const _p$54 = "close-stats";
  const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$79, [_p$54]);
  let _tmp$80;
  if (_bind$53.$tag === 1) {
    const _ok = _bind$53;
    _tmp$80 = _ok._0;
  } else {
    return _bind$53;
  }
  const _tmp$81 = _tmp$80;
  const _p$55 = "click";
  const _p$56 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_toggle_stats.val, [false]);
  const _bind$54 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$81, "addEventListener", [_p$55, _p$56]);
  if (_bind$54.$tag === 1) {
    const _ok = _bind$54;
    _ok._0;
  } else {
    return _bind$54;
  }
  const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "initReports");
  const _p$57 = (v_id) => {
    const _tmp$83 = v_navigate_view.val;
    const _p$58 = "rack";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$58, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "rack", _1: v_id }], 1))]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_toggle_stats.val, [false]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$83 = { _0: "onRack", _1: _p$57 };
  const _p$58 = () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "view", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "study"), "id") }, { _0: "design_rack", _1: v_rack_id.val }, { _0: "design_slot", _1: v_slot_id.val }, { _0: "entity", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value) }, { _0: "flow_family", _1: v_family.val }, { _0: "flow", _1: v_active_flow.val }, { _0: "camera", _1: v_camera_mode.val }], 7));
  const _bind$55 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$82, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$83, { _0: "context", _1: _p$58 }], 2))]);
  if (_bind$55.$tag === 1) {
    const _ok = _bind$55;
    _ok._0;
  } else {
    return _bind$55;
  }
  const v_pointer_start = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_last_picked = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
  const _tmp$84 = v__dollar.val;
  const _p$59 = "scene";
  const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$84, [_p$59]);
  let _tmp$85;
  if (_bind$56.$tag === 1) {
    const _ok = _bind$56;
    _tmp$85 = _ok._0;
  } else {
    return _bind$56;
  }
  const _tmp$86 = _tmp$85;
  const _p$60 = "pointerdown";
  const _p$61 = (v_e) => {
    v_pointer_start.val = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX"), _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY")]);
    v_pointer_start.val;
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$86, "addEventListener", [_p$60, _p$61]);
  if (_bind$57.$tag === 1) {
    const _ok = _bind$57;
    _ok._0;
  } else {
    return _bind$57;
  }
  const _tmp$87 = v__dollar.val;
  const _p$62 = "scene";
  const _bind$58 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$87, [_p$62]);
  let _tmp$88;
  if (_bind$58.$tag === 1) {
    const _ok = _bind$58;
    _tmp$88 = _ok._0;
  } else {
    return _bind$58;
  }
  const _tmp$89 = _tmp$88;
  const _p$63 = "pointerup";
  const _p$64 = (v_e) => {
    v_last_picked.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_last_picked.val;
    const _p$65 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_pointer_start.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$65, () => {
      const _p$66 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "button"), 0);
      return _p$66;
    }), () => {
      const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer_start.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer_start.val, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$90, "hypot", [_p$66, _p$67]), 5, ">");
      return _p$68;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$90 = v__dollar.val;
    const _p$66 = "scene";
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [_p$66]), "getBoundingClientRect", []);
    const v_ray = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Raycaster"), []);
    const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector2");
    const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "left"));
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$67) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"));
    const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$68) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$69) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "top"));
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(_p$71);
    const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$72) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height"));
    const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$73) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ray, "setFromCamera", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$91, [_p$70, _M0FP36vectie14moontown_2dweb6bridge3add(_p$74, 1)]), v_camera.val]);
    const v_hits = _M0FP36vectie14moontown_2dweb6bridge4call(v_ray, "intersectObject", [_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "root"), true]);
    const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_hits);
    const _bind$60 = _bind$59.len;
    const _bind$61 = _bind$59.buf;
    let _tmp$92 = 0;
    while (true) {
      const _ = _tmp$92;
      if (_ < _bind$60) {
        const item_15584 = _bind$61[_];
        const v_group = _M0FP36vectie14moontown_2dweb6bridge3get(item_15584, "object");
        const v_visible = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(true);
        const _p$75 = "";
        let v_id = _p$75;
        const v_o = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_group);
        let first_15647 = true;
        while (true) {
          if (first_15647) {
            first_15647 = false;
          } else {
            v_o.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_o.val, "parent");
            v_o.val;
          }
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(v_o.val)) {
            break;
          }
          const _p$76 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_o.val, "visible"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$76)) {
            v_visible.val = false;
            v_visible.val;
          }
          const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "entities");
          const _p$77 = (v_e$2) => {
            const _p$78 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_o.val, "name"));
            return _p$78;
          };
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$93, "some", [_p$77]))) {
            v_id = _M0FP36vectie14moontown_2dweb6bridge3get(v_o.val, "name");
            v_id;
          }
          continue;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_id, () => v_visible.val))) {
          v_last_picked.val = v_id;
          v_last_picked.val;
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select.val, [v_id]);
          break;
        }
        _tmp$92 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$89, "addEventListener", [_p$63, _p$64]);
  if (_bind$59.$tag === 1) {
    const _ok = _bind$59;
    _ok._0;
  } else {
    return _bind$59;
  }
  const _tmp$90 = v__dollar.val;
  const _p$65 = "scene";
  const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$90, [_p$65]);
  let _tmp$91;
  if (_bind$60.$tag === 1) {
    const _ok = _bind$60;
    _tmp$91 = _ok._0;
  } else {
    return _bind$60;
  }
  const _tmp$92 = _tmp$91;
  const _p$66 = "dblclick";
  const _p$67 = () => {
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_last_picked.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$68)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_enter.val, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$92, "addEventListener", [_p$66, _p$67]);
  if (_bind$61.$tag === 1) {
    const _ok = _bind$61;
    _ok._0;
  } else {
    return _bind$61;
  }
  const _tmp$93 = v__dollar.val;
  const _p$68 = "scene";
  const _bind$62 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$93, [_p$68]);
  let _tmp$94;
  if (_bind$62.$tag === 1) {
    const _ok = _bind$62;
    _tmp$94 = _ok._0;
  } else {
    return _bind$62;
  }
  const _tmp$95 = _tmp$94;
  const _p$69 = "keydown";
  const _p$70 = (v_e) => {
    const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
    const _p$71 = "Home";
    const _p$72 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$96, _p$71);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$72)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset_camera.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
    const _p$73 = "Enter";
    const _p$74 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$97, _p$73);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$74)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_enter.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _tmp$98 = { _0: "ArrowLeft", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$75, 0]) };
    const _tmp$99 = { _0: "ArrowRight", _1: _M0FP36vectie14moontown_2dweb6bridge4list([0.12, 0]) };
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    const v_directions = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$98, _tmp$99, { _0: "ArrowUp", _1: _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$76]) }, { _0: "ArrowDown", _1: _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.1]) }], 4));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_directions, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key"))))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
      const v_s = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Spherical"), []), "setFromVector3", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "clone", []), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target")])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_s, "theta", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "theta"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_directions, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key"))), _M0FP36vectie14moontown_2dweb6bridge4text(0))));
      const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
      const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "phi"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_directions, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key"))), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_s, "phi", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$100, "clamp", [_tmp$101, 0.02, _p$77]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target")]), "add", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "setFromSpherical", [v_s])]);
    }
    const _p$77 = "+";
    const _p$78 = "=";
    const _p$79 = "-";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$77, _p$78, _p$79]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key")]))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
      const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target")]);
      let _tmp$101;
      const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
      const _p$80 = "-";
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$102, _p$80);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$81)) {
        _tmp$101 = 1.15;
      } else {
        _tmp$101 = 0.87;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$100, "multiplyScalar", [_tmp$101]), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target")]);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_controls.val, "update", []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$63 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$95, "addEventListener", [_p$69, _p$70]);
  if (_bind$63.$tag === 1) {
    const _ok = _bind$63;
    _ok._0;
  } else {
    return _bind$63;
  }
  const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$71 = "keydown";
  const _p$72 = (v_e) => {
    const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "key");
    const _p$73 = "Escape";
    const _p$74 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$97, _p$73);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$74, () => {
      const _tmp$98 = v__dollar.val;
      const _p$75 = "export-dialog";
      const _p$76 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$98, [_p$75]), "open"));
      return _p$76;
    }), () => {
      const _tmp$98 = v__dollar.val;
      const _p$75 = "stats";
      const _p$76 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$98, [_p$75]), "hidden"));
      return _p$76;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_toggle_stats.val, [false]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$96, "addEventListener", [_p$71, _p$72]);
  if (_bind$64.$tag === 1) {
    const _ok = _bind$64;
    _ok._0;
  } else {
    return _bind$64;
  }
  const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("ResizeObserver"), [v_resize.val]);
  let _tmp$97;
  if (_bind$65.$tag === 1) {
    const _ok = _bind$65;
    _tmp$97 = _ok._0;
  } else {
    return _bind$65;
  }
  const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$97, "observe", [v_viewport.val]);
  if (_bind$66.$tag === 1) {
    const _ok = _bind$66;
    _ok._0;
  } else {
    return _bind$66;
  }
  const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$73 = "visibilitychange";
  const _p$74 = () => {
    v_last_time.val = 0;
    v_last_time.val;
    const _p$75 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$75)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$67 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$98, "addEventListener", [_p$73, _p$74]);
  if (_bind$67.$tag === 1) {
    const _ok = _bind$67;
    _ok._0;
  } else {
    return _bind$67;
  }
  const _tmp$99 = v_reduced.val;
  const _p$75 = "change";
  const _p$76 = () => {
    const _tmp$100 = v_controls.val;
    const _p$77 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_reduced.val, "matches"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$100, "enableDamping", _p$77);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_reduced.val, "matches"))) {
      v_playing.val = false;
      v_playing.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_play, []);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$99, "addEventListener", [_p$75, _p$76]);
  if (_bind$68.$tag === 1) {
    const _ok = _bind$68;
    _ok._0;
  } else {
    return _bind$68;
  }
  const _tmp$100 = v__dollar.val;
  const _p$77 = "scene";
  const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$100, [_p$77]);
  let _tmp$101;
  if (_bind$69.$tag === 1) {
    const _ok = _bind$69;
    _tmp$101 = _ok._0;
  } else {
    return _bind$69;
  }
  const _tmp$102 = _tmp$101;
  const _p$78 = "webglcontextlost";
  const _p$79 = (v_e) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
    v_playing.val = false;
    v_playing.val;
    const _tmp$103 = v__dollar.val;
    const _p$80 = "loading";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$103, [_p$80]), "hidden", false);
    const _tmp$104 = v__dollar.val;
    const _p$81 = "loading";
    const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [_p$81]);
    const _p$82 = "图形上下文丢失，请刷新恢复模型。";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$105, "textContent", _p$82);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$102, "addEventListener", [_p$78, _p$79]);
  if (_bind$70.$tag === 1) {
    const _ok = _bind$70;
    _ok._0;
  } else {
    return _bind$70;
  }
  const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
  const _p$80 = "popstate";
  const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$103, [_p$80, v_apply_location.val]);
  if (_bind$71.$tag === 1) {
    const _ok = _bind$71;
    _ok._0;
  } else {
    return _bind$71;
  }
  const _tmp$104 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
  const _p$81 = "hashchange";
  const _bind$72 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$104, [_p$81, v_apply_location.val]);
  if (_bind$72.$tag === 1) {
    const _ok = _bind$72;
    _ok._0;
  } else {
    return _bind$72;
  }
  const _bind$73 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_apply_location.val, []);
  if (_bind$73.$tag === 1) {
    const _ok = _bind$73;
    _ok._0;
  } else {
    return _bind$73;
  }
  const _bind$74 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_resize.val, []);
  if (_bind$74.$tag === 1) {
    const _ok = _bind$74;
    _ok._0;
  } else {
    return _bind$74;
  }
  const _tmp$105 = v__dollar.val;
  const _p$82 = "loading";
  const _bind$75 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$105, [_p$82]);
  let _tmp$106;
  if (_bind$75.$tag === 1) {
    const _ok = _bind$75;
    _tmp$106 = _ok._0;
  } else {
    return _bind$75;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$106, "hidden", true);
  const _bind$76 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_invalidate.val, []);
  if (_bind$76.$tag === 1) {
    const _ok = _bind$76;
    _ok._0;
  } else {
    return _bind$76;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb14datacenter__js10initialize(bindings) {
  const v_street_clock = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__dollar = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_viewport = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_reduced = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_renderer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_camera = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sun = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_views = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_current = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_model = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_flows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_materials = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_highlight = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_selected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_family = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_active_flow = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_playing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_raf = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dirty = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_last_time = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_flow_time = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_aspect = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rack_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_slot_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_camera_mode = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_label_nodes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_names = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rack_views = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_slot_views = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rack_ids = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_slot_ids = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_apply_location = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_navigate_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_invalidate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_place_labels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_resize = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_reset_camera = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_select = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_enter = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_layers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_set_family = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_show_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_toggle_stats = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_start = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = () => {
    const v_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash"), "slice", [1]);
    const _p$3 = "/";
    const group_1098 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "split", [_p$3]);
    const v_level = _M0FP36vectie14moontown_2dweb6bridge3get(group_1098, "0");
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge3get(group_1098, "1");
    const v_slot = _M0FP36vectie14moontown_2dweb6bridge3get(group_1098, "2");
    let _tmp$3;
    const _tmp$4 = v_views.val;
    const _p$4 = (v_view) => {
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "study"), "id"), v_level);
      return _p$5;
    };
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "some", [_p$4]))) {
      _tmp$3 = v_level;
    } else {
      const _p$5 = "site";
      _tmp$3 = _p$5;
    }
    v_id.val = _tmp$3;
    const v_next_rack = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(v_rack_views.val, "includes", [v_id.val]), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_rack_ids.val, "includes", [v_rack]))) ? v_rack : _M0FP36vectie14moontown_2dweb6bridge3get(v_rack_ids.val, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const v_next_slot = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(v_slot_views.val, "includes", [v_id.val]), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_slot_ids.val, "includes", [v_slot]))) ? v_slot : _M0FP36vectie14moontown_2dweb6bridge3get(v_slot_ids.val, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "study"), "id"), v_id.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_rack_id.val, v_next_rack);
      return _p$6;
    }), () => {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_slot_id.val, v_next_slot);
      return _p$6;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    v_rack_id.val = v_next_rack;
    v_rack_id.val;
    v_slot_id.val = v_next_slot;
    v_slot_id.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_view.val, [v_id.val]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_apply_location.val = _p$2;
  const _p$3 = (v_id, arg_1) => {
    const group_1531 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_1531, "rack"), () => v_rack_id.val);
    const v_slot = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_1531, "slot"), () => v_slot_id.val);
    const v_parts = _M0FP36vectie14moontown_2dweb6bridge4list([v_id]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_rack_views.val, "includes", [v_id]))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "push", [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_rack_ids.val, "includes", [v_rack])) ? v_rack : _M0FP36vectie14moontown_2dweb6bridge3get(v_rack_ids.val, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_slot_views.val, "includes", [v_id]))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "push", [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_slot_ids.val, "includes", [v_slot])) ? v_slot : _M0FP36vectie14moontown_2dweb6bridge3get(v_slot_ids.val, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    }
    const _p$4 = "#";
    const _p$5 = "/";
    const v_hash = _M0FP36vectie14moontown_2dweb6bridge3add(_p$4, _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "join", [_p$5]));
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_hash, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6global("parent"), _M0FP36vectie14moontown_2dweb6bridge6global("window"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
        const _p$8 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "pushState", [_M0FP36vectie14moontown_2dweb6bridge11null__value, _p$8, v_hash]);
      } else {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state");
        const _p$8 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "replaceState", [_tmp$3, _p$8, v_hash]);
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_apply_location.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_navigate_view.val = _p$3;
  const _p$4 = () => {
    v_dirty.val = 5;
    v_dirty.val;
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_raf.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      return _p$6;
    }))) {
      v_raf.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_render.val]);
      v_raf.val;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_invalidate.val = _p$4;
  const _p$5 = (v_now) => {
    v_raf.val = 0;
    v_raf.val;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"))) {
      v_last_time.val = 0;
      v_last_time.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    let v_dt;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_last_time.val)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now) - _M0FP36vectie14moontown_2dweb6bridge6number(v_last_time.val);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
      v_dt = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "min", [_p$7, 0.05]);
    } else {
      v_dt = 0;
    }
    v_last_time.val = v_now;
    v_last_time.val;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_controls.val, "update", []);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_playing.val, () => {
      const _tmp$2 = v_family.val;
      const _p$6 = "none";
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$6);
      return _p$7;
    }))) {
      v_flow_time.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_flow_time.val, v_dt);
      v_flow_time.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_flows.val, "tick", [v_flow_time.val]);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_renderer.val, "render", [v_scene.val, v_camera.val]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place_labels.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "view", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "study"), "id"));
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "toArray", []);
    const _p$6 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge4call(v_v, "toFixed", [4]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$6]);
    const _p$7 = ",";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "camera", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "join", [_p$7]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "drawCalls", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "info"), "render"), "calls"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "family", v_family.val);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "playing", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_playing.val]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "parts", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "study"), "parts"), "length"));
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dirty.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    v_dirty.val = _p$8;
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_dirty.val, 0, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_playing.val, () => {
      const _tmp$5 = v_family.val;
      const _p$10 = "none";
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$10);
      return _p$11;
    })), () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_raf.val);
      return _p$10;
    }))) {
      v_raf.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_render.val]);
      v_raf.val;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_render.val = _p$5;
  const _p$6 = () => {
    const v_entities = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_boxes = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "entities")])]));
    const _p$7 = (v_a, v_b) => {
      let _tmp$3;
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
        _tmp$3 = 1;
      } else {
        _tmp$3 = 0;
      }
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$3);
      let _tmp$5;
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        _tmp$5 = 1;
      } else {
        _tmp$5 = 0;
      }
      const _p$10 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$5);
      return _p$10;
    };
    v_entities.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "sort", [_p$7]);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_entities.val);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_2838 = _bind$5[_];
        const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_bottom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_point = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(item_2838, "position")]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(item_2838, "id");
        const _p$8 = "heatsink";
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$8);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "y");
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
          const _tmp$7 = v__dollar.val;
          const _p$10 = "explode";
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$10]), "value")])) / _M0FP36vectie14moontown_2dweb6bridge6number(100);
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) * _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_point, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$12));
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_point, "project", [v_camera.val]);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$10, 0.5)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "clientWidth"));
        v_x.val = _p$11;
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "y"));
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$13, 0.5)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "clientHeight"));
        v_y.val = _p$14;
        const v_label = _M0FP36vectie14moontown_2dweb6bridge4call(v_label_nodes.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_2838, "id")]);
        const v_width = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_label, "offsetWidth"), () => 100);
        const v_height = 30;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val);
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$16 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
        const _tmp$6 = { _0: "left", _1: _p$16 };
        const _tmp$7 = v_x.val;
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$8 = { _0: "right", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$17) };
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
        const v_b = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$8, { _0: "top", _1: _p$18 }, { _0: "bottom", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 6) }], 4));
        const _p$19 = (v_a) => {
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "left"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "right"), 7), "<");
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "right");
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "left")) - _M0FP36vectie14moontown_2dweb6bridge6number(7);
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$9, _p$21, ">");
            return _p$22;
          }), () => {
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "top"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "bottom"), 5), "<");
            return _p$21;
          }), () => {
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "bottom");
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "top")) - _M0FP36vectie14moontown_2dweb6bridge6number(5);
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$9, _p$21, ">");
            return _p$22;
          });
        };
        const v_overlaps = _M0FP36vectie14moontown_2dweb6bridge4call(v_boxes, "some", [_p$19]);
        let _tmp$9;
        const _tmp$10 = v_family.val;
        const _p$20 = "none";
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$20);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
          _tmp$9 = 115;
        } else {
          _tmp$9 = 235;
        }
        v_bottom.val = _tmp$9;
        const _tmp$11 = v__dollar.val;
        const _p$22 = "show-labels";
        const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$22]), "checked"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$23, () => {
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "z"), 1, ">");
          return _p$24;
        }), () => {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "z");
          const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$12, _p$24, "<");
          return _p$25;
        }), () => {
          const _tmp$12 = v_x.val;
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$12, _M0FP36vectie14moontown_2dweb6bridge3add(_p$24, 8), "<");
          return _p$25;
        }), () => {
          const _tmp$12 = v_x.val;
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "clientWidth"));
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$25 = _tmp$13 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) - _M0FP36vectie14moontown_2dweb6bridge6number(8);
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$12, _p$26, ">");
          return _p$27;
        }), () => {
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y.val, 140, "<");
          return _p$24;
        }), () => {
          const _tmp$12 = v_y.val;
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "clientHeight")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_bottom.val);
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$12, _p$24, ">");
          return _p$25;
        }), () => v_overlaps));
        const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_label, "hidden"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_boxes, "push", [v_b]);
        }
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_label, "style");
        const _tmp$13 = v_x.val;
        const _p$25 = "px";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "left", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$25));
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_label, "style");
        const _tmp$15 = v_y.val;
        const _p$26 = "px";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "top", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$26));
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_place_labels.val = _p$6;
  const _p$7 = () => {
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "clientWidth");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "clientHeight");
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const v_next = _p$8;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "resizeScene"), [v_renderer.val, v_w, v_h]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_camera.val, "aspect", v_next);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_aspect.val)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(1.35) / _M0FP36vectie14moontown_2dweb6bridge6number(v_next);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [1, _p$9]));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(1.35) / _M0FP36vectie14moontown_2dweb6bridge6number(v_aspect.val);
      const _p$11 = _tmp$3 / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [1, _p$10]));
      const v_fit = _p$11;
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target")]), "multiplyScalar", [v_fit]), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target")]);
    }
    v_aspect.val = v_next;
    v_aspect.val;
    const _tmp$2 = v_camera.val;
    let _tmp$3;
    const _tmp$4 = v_family.val;
    const _p$9 = "none";
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$9);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      _tmp$3 = 10;
    } else {
      _tmp$3 = 60;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "setViewOffset", [v_w, v_h, 0, _tmp$3, v_w, v_h]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_camera.val, "updateProjectionMatrix", []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_resize.val = _p$7;
  const _p$8 = (arg_0) => {
    const v_mode = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => {
      const _p$9 = "overview";
      return _p$9;
    });
    const v_study = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_damping = _M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "enableDamping");
    _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "enableDamping", false);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_controls.val, "update", []);
    v_camera_mode.val = v_mode;
    v_camera_mode.val;
    v_study.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "study");
    const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_study.val, "focus")]);
    const v_offset = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_study.val, "detail_offset")]);
    const _p$9 = "reverse";
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$9);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_offset, "x"));
      const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$12 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_offset, "x", _p$12);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_offset, "z"));
      const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$14 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_offset, "z", _p$14);
    }
    const _p$11 = "top";
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$11);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_offset, "set", [0, _M0FP36vectie14moontown_2dweb6bridge4call(v_offset, "length", []), 0.0001]);
    }
    let v_framing;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_study.val, "id");
    const _p$13 = "site";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$13);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
      v_framing = 1.22;
    } else {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_study.val, "id");
      const _p$15 = "rack";
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$15);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        v_framing = 1.2;
      } else {
        v_framing = 1;
      }
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_framing);
    let _tmp$4;
    const _tmp$5 = v_family.val;
    const _p$15 = "none";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$15);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
      _tmp$4 = 1;
    } else {
      _tmp$4 = 1.16;
    }
    const _p$17 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$4);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(1.35);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "clientWidth")) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "clientHeight"));
    const _p$19 = _tmp$8 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
    const _p$20 = _tmp$6 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [1, _p$19]));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_offset, "multiplyScalar", [_p$20]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target"), "copy", [v_target]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [v_target]), "add", [v_offset]);
    const _tmp$9 = v_camera.val;
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_study.val, "span")) / _M0FP36vectie14moontown_2dweb6bridge6number(5000);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "near", _p$21);
    const _tmp$10 = v_camera.val;
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_study.val, "span")) * _M0FP36vectie14moontown_2dweb6bridge6number(60);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "far", _p$22);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_camera.val, "updateProjectionMatrix", []);
    const _tmp$11 = v_controls.val;
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_study.val, "span")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "minDistance", _p$23);
    const _tmp$12 = v_controls.val;
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_study.val, "span")) * _M0FP36vectie14moontown_2dweb6bridge6number(8);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "maxDistance", _p$24);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_controls.val, "update", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_controls.val, "enableDamping", v_damping);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_reset_camera.val = _p$8;
  const _p$9 = (v_id, arg_1) => {
    const v_focus = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "entities");
    const _p$10 = (v_e) => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), v_id);
      return _p$11;
    };
    const v_entity = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$10]);
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entity);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    v_selected.val = v_entity;
    v_selected.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "selected", v_id);
    const _tmp$3 = v__dollar.val;
    const _p$12 = "device-selection";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$12]), "hidden", false);
    const _tmp$4 = v__dollar.val;
    const _p$13 = "entity-kind";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$13]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "kind"));
    const _tmp$5 = v__dollar.val;
    const _p$14 = "entity-name";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$14]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "name"));
    const _tmp$6 = v__dollar.val;
    const _p$15 = "entity-detail";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$15]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "detail"));
    const _tmp$7 = v__dollar.val;
    const _p$16 = "focus";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$16]), "disabled", false);
    const _tmp$8 = v__dollar.val;
    const _p$17 = "enter";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$17]);
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "visit"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "disabled", _p$18);
    const _tmp$10 = v__dollar.val;
    const _p$19 = "enter";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$19]);
    const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "visit"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "hidden", _p$20);
    const _tmp$12 = v__dollar.val;
    const _p$21 = "enter";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$21]);
    let _tmp$14;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "visit"))) {
      const _p$22 = `进入${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "visit"))))}`;
      _tmp$14 = _p$22;
    } else {
      const _p$22 = "进入";
      _tmp$14 = _p$22;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "textContent", _tmp$14);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$22 = "[data-entity]";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "querySelectorAll", [_p$22]);
    const _p$23 = (v_b) => {
      const _p$24 = "aria-pressed";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "entity"), v_id);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$24, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$25])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "forEach", [_p$23]);
    const _tmp$17 = v_label_nodes.val;
    const _p$24 = (v_n, v_key) => {
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "classList");
      const _p$25 = "selected";
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_id);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "toggle", [_p$25, _p$26]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "forEach", [_p$24]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_highlight.val)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "remove", [v_highlight.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_highlight.val, "geometry"), "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_highlight.val, "material"), "dispose", []);
      v_highlight.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_highlight.val;
    }
    const v_group = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers"), "get", [v_id]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_group)) {
      const v_bounds = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Box3"), []), "setFromObject", [v_group]);
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_bounds, "isEmpty", []));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
        v_highlight.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Box3Helper"), [v_bounds, 8100451]);
        v_highlight.val;
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_highlight.val, "material"), "depthTest", false);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_highlight.val, "material"), "transparent", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_highlight.val, "material"), "opacity", 0.75);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_highlight.val, "renderOrder", 10);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [v_highlight.val]);
      }
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focus)) {
      const v_span = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "position")]);
      v_span.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "study"), "span");
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span.val);
      let _tmp$19;
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "study"), "id");
      const _p$25 = "site";
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$20, _p$25);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        _tmp$19 = 0.28;
      } else {
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "study"), "id");
        const _p$27 = "hall";
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$27);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
          _tmp$19 = 0.21;
        } else {
          _tmp$19 = 0.22;
        }
      }
      const _p$27 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$19);
      let v_distance = _p$27;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_group)) {
        const v_size = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Box3"), []), "setFromObject", [v_group]), "getSize", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [])]);
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$22 = v_distance;
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_size, "length", [])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.95);
        v_distance = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "max", [_tmp$22, _p$28]);
        v_distance;
      }
      const v_direction = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "clone", []), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target")]), "normalize", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target"), "copy", [v_target]);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [v_target]);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(1.2) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect"));
      const _p$29 = _tmp$22 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "max", [1, _p$28]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "addScaledVector", [v_direction, _p$29]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_controls.val, "update", []);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_select.val = _p$9;
  const _p$10 = () => {
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "visit"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    let v_rack;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "visit");
    const _p$12 = "rack";
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$12);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
      v_rack = _M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id");
    } else {
      v_rack = v_rack_id.val;
    }
    let v_slot;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "visit");
    const _p$14 = "server";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$14);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
      v_slot = _M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id");
    } else {
      v_slot = v_slot_id.val;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_navigate_view.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "visit"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "rack", _1: v_rack }, { _0: "slot", _1: v_slot }], 2))]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_enter.val = _p$10;
  const _p$11 = () => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_renderer.val)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "shadowMap"), "needsUpdate", true);
    }
    const _tmp$2 = v__dollar.val;
    const _p$12 = "cutaway";
    const v_cut = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$12]), "checked");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
    const _p$13 = "shell";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "has", [_p$13]))) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
      const _p$14 = "shell";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "get", [_p$14]);
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_cut);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "visible", _p$15);
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
    const _p$14 = "walls";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "has", [_p$14]))) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
      const _p$15 = "walls";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "get", [_p$15]);
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_cut);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "visible", _p$16);
    }
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
    const _p$15 = "lid";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "has", [_p$15]))) {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
      const _p$16 = "lid";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "get", [_p$16]);
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_cut);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "visible", _p$17);
    }
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
    const _p$16 = "containment";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "has", [_p$16]))) {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
      const _p$17 = "containment";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "get", [_p$17]);
      const _tmp$9 = v__dollar.val;
      const _p$18 = "containment";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "visible", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$18]), "checked"));
    }
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
    const _p$17 = "heatsink";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "has", [_p$17]))) {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "layers");
      const _p$18 = "heatsink";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "get", [_p$18]), "position");
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$11 = v__dollar.val;
      const _p$19 = "explode";
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$19]), "value")])) / _M0FP36vectie14moontown_2dweb6bridge6number(100);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "y", _p$21);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected.val)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_selected.val, "id")]);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "cutaway", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_cut]));
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset");
    const _tmp$9 = v__dollar.val;
    const _p$18 = "explode";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "explode", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$18]), "value"));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_layers.val = _p$11;
  const _p$12 = (v_next) => {
    let v_factor;
    const _tmp$2 = v_family.val;
    const _p$13 = "none";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$13);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$14, () => {
      const _p$15 = "none";
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_next, _p$15);
      return _p$16;
    }))) {
      v_factor = 1.16;
    } else {
      const _tmp$3 = v_family.val;
      const _p$15 = "none";
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$15);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$16, () => {
        const _p$17 = "none";
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_next, _p$17);
        return _p$18;
      }))) {
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(1) / _M0FP36vectie14moontown_2dweb6bridge6number(1.16);
        v_factor = _p$17;
      } else {
        v_factor = 1;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target")]), "multiplyScalar", [v_factor]), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_controls.val, "target")]);
    v_family.val = v_next;
    v_family.val;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "flows");
    const _p$15 = (v_f) => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "family"), v_family.val);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
        const _tmp$4 = v_family.val;
        const _p$17 = "cooling";
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$17);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$18, () => {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_f, "family");
          const _p$19 = "heat";
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$19);
          return _p$20;
        });
      });
    };
    const v_list = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$15]);
    const _p$16 = (v_f) => {
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "id"), v_active_flow.val);
      return _p$17;
    };
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_list, "some", [_p$16]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
      v_active_flow.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_list, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "id"), () => {
        const _p$18 = "";
        return _p$18;
      });
      v_active_flow.val;
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "[data-family]";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "querySelectorAll", [_p$18]);
    const _p$19 = (v_b) => {
      const _p$20 = "aria-pressed";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "family"), v_next);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$20, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$21])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "forEach", [_p$19]);
    const _tmp$6 = v__dollar.val;
    const _p$20 = "flow-story";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$20]);
    const _p$21 = "none";
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_next, _p$21);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", _p$22);
    const _tmp$8 = v__dollar.val;
    const _p$23 = "play";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$23]);
    const _p$24 = "none";
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_next, _p$24);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "disabled", _p$25);
    const _tmp$10 = v__dollar.val;
    const _p$26 = "flow-steps";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$26]), "replaceChildren", []);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_list, "entries", []));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$4) {
        const item_8065 = _bind$5[_];
        const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(item_8065, "0");
        const v_flow = _M0FP36vectie14moontown_2dweb6bridge3get(item_8065, "1");
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$27 = "button";
        const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "createElement", [_p$27]);
        const _p$28 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_flow, "title"))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _p$28);
        const _p$29 = "aria-pressed";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_flow, "id"), v_active_flow.val);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$29, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$30])]);
        const _p$31 = "click";
        const _p$32 = () => {
          v_active_flow.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_flow, "id");
          v_active_flow.val;
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_family.val, [v_family.val]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "addEventListener", [_p$31, _p$32]);
        const _tmp$14 = v__dollar.val;
        const _p$33 = "flow-steps";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$33]), "append", [v_button]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = v__dollar.val;
    const _p$27 = "flow-detail";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$27]);
    const _p$28 = (v_f) => {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_f, "id"), v_active_flow.val);
      return _p$29;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_list, "find", [_p$28]), "detail"), () => {
      const _p$29 = "";
      return _p$29;
    }));
    const _tmp$14 = v__dollar.val;
    const _p$29 = "flow-legend";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$29]);
    let _tmp$16;
    const _p$30 = "cooling";
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_next, _p$30);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
      const _p$32 = "蓝 = 冷却介质 · 铜红 = 热量 / 热回流";
      _tmp$16 = _p$32;
    } else {
      const _p$32 = "";
      _tmp$16 = _p$32;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "textContent", _tmp$16);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_flows.val, "set", [v_next, v_active_flow.val]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_resize.val, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_set_family.val = _p$12;
  const _p$13 = (v_id) => {
    const v_context = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp$2 = v_views.val;
    const _p$14 = (v_v) => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "study"), "id"), v_id);
      return _p$15;
    };
    const v_data = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$14]), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_views.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    _M0FP36vectie14moontown_2dweb6bridge10method__if(v_street_clock.val, "dispose", []);
    v_street_clock.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_street_clock.val;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_model.val)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "remove", [_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "root")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_model.val, "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "remove", [_M0FP36vectie14moontown_2dweb6bridge3get(v_flows.val, "root")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_flows.val, "dispose", []);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_highlight.val)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "remove", [v_highlight.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_highlight.val, "geometry"), "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_highlight.val, "material"), "dispose", []);
      v_highlight.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_highlight.val;
    }
    v_current.val = v_data;
    v_current.val;
    v_selected.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_selected.val;
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "selected");
    v_model.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildStudy"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "study"), v_materials.val]);
    v_model.val;
    v_flows.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildFlows"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "flows"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "study"), "span")]);
    v_flows.val;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "root"), _M0FP36vectie14moontown_2dweb6bridge3get(v_flows.val, "root")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fixtureLights"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "study"), v_model.val]);
    const v_roads = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "modelRoads"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "study")]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_roads, "length"))) {
      const v_life = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "streetLife"), [v_roads]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "context"), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_life, "root")]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "runStreet");
      const _tmp$4 = v__dollar.val;
      const _p$15 = "scene";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$15]);
      const _p$16 = () => {
        const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_raf.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
          v_raf.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_render.val]);
          v_raf.val;
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_street_clock.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_life, _tmp$5, _p$16]);
      v_street_clock.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "traffic", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_life, "count")]));
    } else {
      _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport.val, "dataset"), "traffic");
    }
    const _tmp$3 = v__dollar.val;
    const _p$15 = "device-selection";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$15]), "hidden", true);
    const _tmp$4 = v__dollar.val;
    const _p$16 = "title";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$16]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "study"), "title"));
    const _tmp$5 = v__dollar.val;
    const _p$17 = "chapter";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$17]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "study"), "subtitle"));
    let _tmp$6;
    const _p$18 = "site";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$18);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
      _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_names.val, "site");
    } else {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_names.val, "hall"));
      let _tmp$8;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_rack_views.val, "includes", [v_id]))) {
        const _p$20 = " / ";
        _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$20, v_rack_id.val);
      } else {
        const _p$20 = "";
        _tmp$8 = _p$20;
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4text(_tmp$8);
      let _tmp$10;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_slot_views.val, "includes", [v_id]))) {
        const _p$20 = " / ";
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$20, v_slot_id.val);
        const _p$21 = "–";
        _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$21), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge4call(v_slot_id.val, "slice", [1])]), 1));
      } else {
        const _p$20 = "";
        _tmp$10 = _p$20;
      }
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4text(_tmp$10);
      let _tmp$12;
      const _p$20 = "board";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$20);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        const _p$22 = " / PCB";
        _tmp$12 = _p$22;
      } else {
        const _p$22 = "";
        _tmp$12 = _p$22;
      }
      const _p$22 = `${_tmp$7}${_tmp$9}${_tmp$11}${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$12)}`;
      _tmp$6 = _p$22;
    }
    v_context.val = _tmp$6;
    const _tmp$7 = v__dollar.val;
    const _p$20 = "location";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$20]), "textContent", v_context.val);
    const _tmp$8 = v__dollar.val;
    const _p$21 = "model-note";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$21]);
    const _p$22 = "设计模型，非竣工模型。";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _p$22);
    const _tmp$10 = v__dollar.val;
    const _p$23 = "entity-count";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$23]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "entities"), "length");
    const _p$24 = " 项";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$12, _p$24));
    const _tmp$13 = v__dollar.val;
    const _p$25 = "entities";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$25]), "replaceChildren", []);
    const _tmp$14 = v__dollar.val;
    const _p$26 = "labels";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$26]), "replaceChildren", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_label_nodes.val, "clear", []);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "entities"), "entries", []));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$4) {
        const item_9952 = _bind$5[_];
        const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(item_9952, "0");
        const v_entity = _M0FP36vectie14moontown_2dweb6bridge3get(item_9952, "1");
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$27 = "button";
        const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "createElement", [_p$27]);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$28 = "span";
        const v_n = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "createElement", [_p$28]);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$29 = "span";
        const v_copy = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "createElement", [_p$29]);
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$30 = "small";
        const v_small = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "createElement", [_p$30]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "entity", _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id"));
        const _p$31 = "aria-pressed";
        const _p$32 = "false";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$31, _p$32]);
        const _p$33 = "entity-index";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_n, "className", _p$33);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)]);
        const _p$34 = "0";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_n, "textContent", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "padStart", [2, _p$34]));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_copy, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "name"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_small, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "kind"));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_copy, "append", [v_small]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "append", [v_n, v_copy]);
        const _p$35 = "click";
        const _p$36 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "addEventListener", [_p$35, _p$36]);
        const _p$37 = "dblclick";
        const _p$38 = () => {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_enter.val, []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "addEventListener", [_p$37, _p$38]);
        const _tmp$21 = v__dollar.val;
        const _p$39 = "entities";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$39]), "append", [v_b]);
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$40 = "button";
        const v_label = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "createElement", [_p$40]);
        const _p$41 = "model-label";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "className", _p$41);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "name"));
        const _p$42 = "click";
        const _p$43 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_label, "addEventListener", [_p$42, _p$43]);
        const _p$44 = "dblclick";
        const _p$45 = () => {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id")]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_enter.val, []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_label, "addEventListener", [_p$44, _p$45]);
        const _tmp$23 = v__dollar.val;
        const _p$46 = "labels";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$46]), "append", [v_label]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_label_nodes.val, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entity, "id"), v_label]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$16 = v__dollar.val;
    const _p$27 = "entity-kind";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$27]);
    const _p$28 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "textContent", _p$28);
    const _tmp$18 = v__dollar.val;
    const _p$29 = "entity-name";
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$29]);
    const _p$30 = "设备";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "textContent", _p$30);
    const _tmp$20 = v__dollar.val;
    const _p$31 = "entity-detail";
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$31]);
    const _p$32 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "textContent", _p$32);
    const _tmp$22 = v__dollar.val;
    const _p$33 = "focus";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$33]), "disabled", true);
    const _tmp$23 = v__dollar.val;
    const _p$34 = "enter";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$34]), "disabled", true);
    const _tmp$24 = v__dollar.val;
    const _p$35 = "enter";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$35]), "hidden", true);
    const _tmp$25 = v__dollar.val;
    const _p$36 = "enter";
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$36]);
    const _p$37 = "进入";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "textContent", _p$37);
    const _tmp$27 = v__dollar.val;
    const _p$38 = "cutaway";
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$38]);
    const _p$39 = "hall";
    const _p$40 = "server";
    const _p$41 = "board";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "checked", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40, _p$41]), "includes", [v_id]));
    const _tmp$29 = v__dollar.val;
    const _p$42 = "cutaway";
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$42]);
    const _p$43 = "rack";
    const _p$44 = "board";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "disabled", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, _p$44]), "includes", [v_id]));
    const _tmp$31 = v__dollar.val;
    const _p$45 = "containment-option";
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$45]);
    const _p$46 = "hall";
    const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$46);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "hidden", _p$47);
    const _tmp$33 = v__dollar.val;
    const _p$48 = "explode-option";
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$48]);
    const _p$49 = "server";
    const _p$50 = "board";
    const _p$51 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$49, _p$50]), "includes", [v_id]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "hidden", _p$51);
    const _tmp$35 = v__dollar.val;
    const _p$52 = "explode";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$52]), "value", 0);
    const v_s = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "study"), "span");
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "position");
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_s);
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$53) * _M0FP36vectie14moontown_2dweb6bridge6number(0.45);
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "set", [_p$54, _p$55, _p$56]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "target"), "position"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "study"), "focus")]);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow"), "camera");
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_s);
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$39 = { _0: "left", _1: _p$58 };
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$40 = { _0: "right", _1: _p$59 };
    const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$41 = { _0: "top", _1: _p$60 };
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_s);
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$61) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$42 = { _0: "bottom", _1: _p$62 };
    const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(0.005);
    const _tmp$43 = { _0: "near", _1: _p$63 };
    const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "assign", [_tmp$38, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$39, _tmp$40, _tmp$41, _tmp$42, _tmp$43, { _0: "far", _1: _p$64 }], 6))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow"), "camera"), "updateProjectionMatrix", []);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow");
    const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0002);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "normalBias", _p$65);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sun.val, "shadow");
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(6e-05);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$45, "bias", _p$66);
    const _tmp$46 = v__dollar.val;
    const _p$67 = "levels";
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [_p$67]);
    const _p$68 = "[data-view]";
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "querySelectorAll", [_p$68]);
    const _p$69 = (v_b) => {
      const _p$70 = "aria-pressed";
      const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
      const _p$71 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "dataset"), "view"), v_id);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "setAttribute", [_p$70, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$71])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "forEach", [_p$69]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_layers.val, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset_camera.val, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_family.val, [v_family.val]);
    const _tmp$49 = v__dollar.val;
    const _p$70 = "status";
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$70]);
    const _p$71 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$50, "textContent", _p$71);
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$72 = ".inspector";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "querySelector", [_p$72]), "scrollTop", 0);
    const _tmp$52 = v__dollar.val;
    const _p$73 = "entities";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_p$73]), "scrollTop", 0);
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$74 = "main";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "querySelector", [_p$74]), "scrollTop", 0);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_show_view.val = _p$13;
  const _p$14 = (v_open) => {
    const _tmp$2 = v__dollar.val;
    const _p$15 = "stats";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$15]);
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_open);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$16);
    const _tmp$4 = v__dollar.val;
    const _p$17 = "open-stats";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$17]);
    const _p$18 = "aria-expanded";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$18, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_open])]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_open)) {
      const _tmp$6 = v__dollar.val;
      const _p$19 = "close-stats";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$19]), "focus", []);
    } else {
      const _tmp$6 = v__dollar.val;
      const _p$19 = "open-stats";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$19]), "focus", []);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_toggle_stats.val = _p$14;
  const _p$15 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./models.js"), []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moontown_2dweb14datacenter__js10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moontown_2dweb14datacenter__js56_24vectie_2fmoontown_2dweb_2fdatacenter__js_2einitializeL5StateS2088State__0(_cont_param, bindings, v__dollar, v_viewport, v_reduced, v_renderer, v_scene, v_camera, v_controls, v_sun, v_views, v_current, v_model, v_materials, v_selected, v_family, v_active_flow, v_playing, v_last_time, v_rack_id, v_slot_id, v_camera_mode, v_rack_ids, v_slot_ids, v_apply_location, v_navigate_view, v_invalidate, v_resize, v_reset_camera, v_select, v_enter, v_layers, v_set_family, v_toggle_stats));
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
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb14datacenter__js10initializeN16_2aasync__driverS848(new _M0DTP36vectie14moontown_2dweb14datacenter__js56_24vectie_2fmoontown_2dweb_2fdatacenter__js_2einitializeL5StateS2088State__0(_payload, bindings, v__dollar, v_viewport, v_reduced, v_renderer, v_scene, v_camera, v_controls, v_sun, v_views, v_current, v_model, v_materials, v_selected, v_family, v_active_flow, v_playing, v_last_time, v_rack_id, v_slot_id, v_camera_mode, v_rack_ids, v_slot_ids, v_apply_location, v_navigate_view, v_invalidate, v_resize, v_reset_camera, v_select, v_enter, v_layers, v_set_family, v_toggle_stats));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_start.val = _p$15;
  v_street_clock.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "initViewerUI"), []);
  const _p$16 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
  v__dollar.val = _p$16;
  const _tmp$2 = v__dollar.val;
  const _p$17 = "viewport";
  v_viewport.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$17]);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
  const _p$18 = "(prefers-reduced-motion: reduce)";
  v_reduced.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$18]);
  v_renderer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_scene.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_camera.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_controls.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_sun.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_views.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_current.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_model.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_flows.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_materials.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_highlight.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_selected.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _p$19 = "none";
  v_family.val = _p$19;
  const _p$20 = "";
  v_active_flow.val = _p$20;
  v_playing.val = false;
  v_raf.val = 0;
  v_dirty.val = 0;
  v_last_time.val = 0;
  v_flow_time.val = 0;
  v_aspect.val = 0;
  v_rack_id.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_slot_id.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _p$21 = "overview";
  v_camera_mode.val = _p$21;
  v_label_nodes.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
  const _p$22 = "园区概览";
  const _tmp$4 = { _0: "site", _1: _p$22 };
  const _p$23 = "01 号机房";
  const _tmp$5 = { _0: "hall", _1: _p$23 };
  const _p$24 = "机柜";
  const _tmp$6 = { _0: "rack", _1: _p$24 };
  const _p$25 = "服务器";
  const _tmp$7 = { _0: "server", _1: _p$25 };
  const _p$26 = "系统主板";
  v_names.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "board", _1: _p$26 }], 5));
  const _p$27 = "rack";
  const _p$28 = "server";
  const _p$29 = "board";
  v_rack_views.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, _p$29]);
  const _p$30 = "server";
  const _p$31 = "board";
  v_slot_views.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31]);
  v_rack_ids.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_slot_ids.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_start.val, []);
  const _p$32 = (v_error) => {
    const _tmp$9 = v__dollar.val;
    const _p$33 = "loading";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$33]), "hidden", false);
    const _tmp$10 = v__dollar.val;
    const _p$34 = "loading";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$34]);
    const _p$35 = "无法加载数据中心：";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, _M0FP36vectie14moontown_2dweb6bridge3get(v_error, "message")));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [v_error]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "catch", [_p$32]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb14datacenter__js10initialize({"compactGraphics": townImport0["compactGraphics"], "resizeScene": townImport0["resizeScene"], "shadowSize": townImport0["shadowSize"], "Rend": townImport1, "OrbitControls": townImport2["OrbitControls"], "modelRoads": townImport3["modelRoads"], "streetLife": townImport3["streetLife"], "runStreet": townImport3["runStreet"], "fixtureLights": townImport3["fixtureLights"], "buildStudy": townImport4["buildStudy"], "createMaterials": townImport4["createMaterials"], "buildFlows": townImport5["buildFlows"], "initReports": townImport6["initReports"], "initViewerUI": townImport7["initViewerUI"], "viewerIcon": townImport7["viewerIcon"], "load:./models.js": () => import("./models.js")});
