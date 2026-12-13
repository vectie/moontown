// Generated from src/ui/town-web/check_map_editor_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./check-map-editor-probes.mjs"
import * as townImport1 from "node:module"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__9.prototype.$tag = 9;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__10.prototype.$tag = 10;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__11.prototype.$tag = 11;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__12.prototype.$tag = 12;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__13.prototype.$tag = 13;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__14.prototype.$tag = 14;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__15.prototype.$tag = 15;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__16.prototype.$tag = 16;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__17.prototype.$tag = 17;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__18.prototype.$tag = 18;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__19(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__19.prototype.$tag = 19;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__20(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__20.prototype.$tag = 20;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__21(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__21.prototype.$tag = 21;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__22(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__22.prototype.$tag = 22;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__23(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__23.prototype.$tag = 23;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__24(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__24.prototype.$tag = 24;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__25(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__25.prototype.$tag = 25;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__26(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__26.prototype.$tag = 26;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__27(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__27.prototype.$tag = 27;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__28(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__28.prototype.$tag = 28;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__29(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__29.prototype.$tag = 29;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__30.prototype.$tag = 30;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS6210_2afor__31(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS6210_2afor__31.prototype.$tag = 31;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__32(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__32.prototype.$tag = 32;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__33(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__33.prototype.$tag = 33;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__34.prototype.$tag = 34;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__35(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__35.prototype.$tag = 35;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__36(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__36.prototype.$tag = 36;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__37(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__37.prototype.$tag = 37;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__38(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__38.prototype.$tag = 38;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__39(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__39.prototype.$tag = 39;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__40(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__40.prototype.$tag = 40;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__41(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__41.prototype.$tag = 41;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__42(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__42.prototype.$tag = 42;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__43(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__43.prototype.$tag = 43;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__44(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__44.prototype.$tag = 44;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__45(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__45.prototype.$tag = 45;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__46(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__46.prototype.$tag = 46;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__47(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__47.prototype.$tag = 47;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__48(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__48.prototype.$tag = 48;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__49(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__49.prototype.$tag = 49;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__50(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__50.prototype.$tag = 50;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__51(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__51.prototype.$tag = 51;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__52(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__52.prototype.$tag = 52;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__53(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__53.prototype.$tag = 53;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__54(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__54.prototype.$tag = 54;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__55(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__55.prototype.$tag = 55;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__56(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__56.prototype.$tag = 56;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__57(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__57.prototype.$tag = 57;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__58(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__58.prototype.$tag = 58;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__59(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__59.prototype.$tag = 59;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__60(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__60.prototype.$tag = 60;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__61(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__61.prototype.$tag = 61;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__62(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__62.prototype.$tag = 62;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__63(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__63.prototype.$tag = 63;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__64(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__64.prototype.$tag = 64;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__65(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__65.prototype.$tag = 65;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__66(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__66.prototype.$tag = 66;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__67(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__67.prototype.$tag = 67;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__68(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__68.prototype.$tag = 68;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__69(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__69.prototype.$tag = 69;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__70(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__70.prototype.$tag = 70;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__71(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__71.prototype.$tag = 71;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__72(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__72.prototype.$tag = 72;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__73(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__73.prototype.$tag = 73;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__74(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__74.prototype.$tag = 74;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__75(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__75.prototype.$tag = 75;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__76(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__76.prototype.$tag = 76;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__2.prototype.$tag = 2;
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
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS429 = 1;
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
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
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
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
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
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
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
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
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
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
  const _p = self.buf;
  const old_cap = _p.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  const _tmp$2 = self.len;
  const _p = self.buf;
  if (_tmp$2 === _p.length) {
    _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
  }
  const _p$2 = self.buf;
  const cap = _p$2.length;
  const _p$3 = self.head + self.len | 0;
  const write_idx = _p$3 >= cap ? _p$3 - cap | 0 : _p$3;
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
    const _p = self.head + 1 | 0;
    const _p$2 = self.buf;
    const _p$3 = _p$2.length;
    self.head = _p >= _p$3 ? _p - _p$3 | 0 : _p;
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
    const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$3 = _p$2;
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
          const _p = _curr_entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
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
          const _p = _curr_entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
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
    const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$3 = _p$2;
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
        const _p = _entry.key;
        _tmp$4 = _p.coro_id === key.coro_id;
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
function _M0FP411moonbitlang5async8internal9coroutine18current__coroutine() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_p === undefined) {
    return $panic();
  } else {
    const _p$2 = _p;
    return _p$2;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  return !(_p.len === 0);
}
function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  const n = _p.len;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS429;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS435(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS435(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS435(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS449(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS489GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS531GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
}
function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
  if (!(_p.size === 0)) {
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS554GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS620GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
  const _p = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p);
    let _tmp$2 = 0;
    while (true) {
      const _p$3 = _tmp$2;
      if (_p$3 < _p) {
        const _p$4 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$3);
        _p$2.buf[_p$3] = _p$4;
        _tmp$2 = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$2;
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
    const _p = `${_M0FP36vectie14moontown_2dweb6bridge4text(a)}${_M0FP36vectie14moontown_2dweb6bridge4text(b)}`;
    return _p;
  } else {
    const _p = _M0FP36vectie14moontown_2dweb6bridge6number(a) + _M0FP36vectie14moontown_2dweb6bridge6number(b);
    return _p;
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS782(_state) {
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
  const _p = (data) => _M0FP36vectie14moontown_2dweb6bridge4list([true, data]);
  const _p$2 = (cause) => _M0FP36vectie14moontown_2dweb6bridge4list([false, cause]);
  const guarded = _M0FP36vectie14moontown_2dweb6bridge4call(promise, "then", [_p, _p$2]);
  const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(guarded, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, (_cont_param) => {
    let _err;
    _L: {
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS782(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS782(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS801(_state) {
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
        const _p = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6reject(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p]))));
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6reject(cause)));
}
function _M0FP36vectie14moontown_2dweb6bridge7promise(action) {
  const _p = _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE((_cont, _err_cont) => {
    let _err;
    _L: {
      const _bind$3 = action(_cont, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS801(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS801(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p;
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(_state) {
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
        const _p = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p])));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS831(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._9;
        const _bind$3 = _$42$for_1._8;
        const _bind$4 = _$42$for_1._7;
        const v_route = _$42$for_1._6;
        const v_browser = _$42$for_1._5;
        const v_path = _$42$for_1._4;
        const v_fs = _$42$for_1._3;
        const v_assert = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_982 = _bind$3[_];
          const _tmp$3 = { _0: "viewport", _1: item_982 };
          const _p = "reduce";
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_browser, "newPage", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "reducedMotion", _1: _p }], 2))]);
          let _tmp$4;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$4 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__70(_cont_param, bindings, v_assert, v_fs, v_path, v_browser, v_route, item_982, _, _bind$4, _bind$3, _cont, _err_cont));
              let _bind$8;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _bind$8 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$8 === undefined) {
                return;
              } else {
                const _Some = _bind$8;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__70(_payload, bindings, v_assert, v_fs, v_path, v_browser, v_route, item_982, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__0(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._10;
        const _bind$5 = _State_2._9;
        const _bind$6 = _State_2._8;
        const _$2 = _State_2._7;
        const v_route$2 = _State_2._6;
        const v_browser$2 = _State_2._5;
        const v_path$2 = _State_2._4;
        const v_fs$2 = _State_2._3;
        const v_assert$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629_2afor__1(_$2 + 1 | 0, bindings$2, v_assert$2, v_fs$2, v_path$2, v_browser$2, v_route$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._14;
        const _cont$2 = _State_3._13;
        const _bind$7 = _State_3._12;
        const _bind$8 = _State_3._11;
        const _$3 = _State_3._10;
        const v_errors = _State_3._9;
        const v_page = _State_3._8;
        const v_viewport = _State_3._7;
        const v_route$3 = _State_3._6;
        const v_browser$3 = _State_3._5;
        const v_path$3 = _State_3._4;
        const v_fs$3 = _State_3._3;
        const v_assert$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param = _State_3._0;
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$3, "equal", [_cont_param, 0]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page, "url", []);
        let _tmp$4;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$4 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_tmp$4]);
        let _tmp$5;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$5 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, "searchParams");
        const _p = "view";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "get", [_p]);
        let _tmp$7;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$7 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$8 = _tmp$7;
        const _p$2 = "overview";
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$3, "equal", [_tmp$8, _p$2]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$3, "deepEqual", [v_errors, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p$3 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport, "width"))}×${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport, "height"))}: editor entry, search, locate, blocked draft, no storage write and Escape passed.`;
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "log", [_p$3]);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page, "close", []);
        let _tmp$10;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$10 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__2(_cont_param$2, bindings$3, v_assert$3, v_fs$3, v_path$3, v_browser$3, v_route$3, _$3, _bind$8, _bind$7, _err_cont$3));
            let _bind$19;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _bind$19 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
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
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$11;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$11 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__2(_payload, bindings$3, v_assert$3, v_fs$3, v_path$3, v_browser$3, v_route$3, _$3, _bind$8, _bind$7, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._14;
        const _cont$3 = _State_4._13;
        const _bind$18 = _State_4._12;
        const _bind$19 = _State_4._11;
        const _$4 = _State_4._10;
        const v_errors$2 = _State_4._9;
        const v_page$2 = _State_4._8;
        const v_viewport$2 = _State_4._7;
        const v_route$4 = _State_4._6;
        const v_browser$4 = _State_4._5;
        const v_path$4 = _State_4._4;
        const v_fs$4 = _State_4._3;
        const v_assert$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _p$4 = "#map-lab-canvas";
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$2, "locator", [_p$4]);
        let _tmp$13;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$13 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "count", []);
        let _tmp$14;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$14 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__3(_cont_param$2, bindings$4, v_assert$4, v_fs$4, v_path$4, v_browser$4, v_route$4, v_viewport$2, v_page$2, v_errors$2, _$4, _bind$19, _bind$18, _cont$3, _err_cont$4));
            let _bind$24;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _bind$24 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$24 === undefined) {
              return;
            } else {
              const _Some = _bind$24;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$15;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$15 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__3(_payload, bindings$4, v_assert$4, v_fs$4, v_path$4, v_browser$4, v_route$4, v_viewport$2, v_page$2, v_errors$2, _$4, _bind$19, _bind$18, _cont$3, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._14;
        const _cont$4 = _State_5._13;
        const _bind$23 = _State_5._12;
        const _bind$24 = _State_5._11;
        const _$5 = _State_5._10;
        const v_errors$3 = _State_5._9;
        const v_page$3 = _State_5._8;
        const v_viewport$3 = _State_5._7;
        const v_route$5 = _State_5._6;
        const v_browser$5 = _State_5._5;
        const v_path$5 = _State_5._4;
        const v_fs$5 = _State_5._3;
        const v_assert$5 = _State_5._2;
        const bindings$5 = _State_5._1;
        const _p$5 = "#street-location";
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$3, "locator", [_p$5]);
        let _tmp$17;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$17 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "waitFor", []);
        let _tmp$18;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$18 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__4(_cont_param$2, bindings$5, v_assert$5, v_fs$5, v_path$5, v_browser$5, v_route$5, v_viewport$3, v_page$3, v_errors$3, _$5, _bind$24, _bind$23, _cont$4, _err_cont$5));
            let _bind$29;
            if (_bind$28.$tag === 1) {
              const _ok = _bind$28;
              _bind$29 = _ok._0;
            } else {
              const _err$2 = _bind$28;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$29 === undefined) {
              return;
            } else {
              const _Some = _bind$29;
              const _payload = _Some;
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$19;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$19 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__4(_payload, bindings$5, v_assert$5, v_fs$5, v_path$5, v_browser$5, v_route$5, v_viewport$3, v_page$3, v_errors$3, _$5, _bind$24, _bind$23, _cont$4, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._15;
        const _cont$5 = _State_6._14;
        const _bind$28 = _State_6._13;
        const _bind$29 = _State_6._12;
        const _$6 = _State_6._11;
        const v_panel = _State_6._10;
        const v_errors$4 = _State_6._9;
        const v_page$4 = _State_6._8;
        const v_viewport$4 = _State_6._7;
        const v_route$6 = _State_6._6;
        const v_browser$6 = _State_6._5;
        const v_path$6 = _State_6._4;
        const v_fs$6 = _State_6._3;
        const v_assert$6 = _State_6._2;
        const bindings$6 = _State_6._1;
        const _p$6 = "detached";
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel, "waitFor", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "state", _1: _p$6 }], 1))]);
        let _tmp$21;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$21 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$21, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__5(_cont_param$2, bindings$6, v_assert$6, v_fs$6, v_path$6, v_browser$6, v_route$6, v_viewport$4, v_page$4, v_errors$4, _$6, _bind$29, _bind$28, _cont$5, _err_cont$6));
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
              _cont$5(_payload);
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$22;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$22 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__5(_payload, bindings$6, v_assert$6, v_fs$6, v_path$6, v_browser$6, v_route$6, v_viewport$4, v_page$4, v_errors$4, _$6, _bind$29, _bind$28, _cont$5, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._17;
        const _cont$6 = _State_7._16;
        const _bind$32 = _State_7._15;
        const _bind$33 = _State_7._14;
        const _$7 = _State_7._13;
        const v_placed = _State_7._12;
        const v_saved = _State_7._11;
        const v_panel$2 = _State_7._10;
        const v_errors$5 = _State_7._9;
        const v_page$5 = _State_7._8;
        const v_viewport$5 = _State_7._7;
        const v_route$7 = _State_7._6;
        const v_browser$7 = _State_7._5;
        const v_path$7 = _State_7._4;
        const v_fs$7 = _State_7._3;
        const v_assert$7 = _State_7._2;
        const bindings$7 = _State_7._1;
        const _cont_param$2 = _State_7._0;
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$7, "notEqual", [_cont_param$2, v_saved]);
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p$7 = "Batch reviewed and saved:";
        const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$24, "log", [_p$7, v_placed]);
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _ok._0;
        } else {
          return _bind$35;
        }
        const _p$8 = "button";
        const _p$9 = "关闭地图编辑";
        const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel$2, "getByRole", [_p$8, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$9 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$25;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$25 = _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$25, "click", []);
        let _tmp$26;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$26 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$26, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$39 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__6(_cont_param$3, bindings$7, v_assert$7, v_fs$7, v_path$7, v_browser$7, v_route$7, v_viewport$5, v_page$5, v_errors$5, v_panel$2, _$7, _bind$33, _bind$32, _cont$6, _err_cont$7));
            let _bind$40;
            if (_bind$39.$tag === 1) {
              const _ok = _bind$39;
              _bind$40 = _ok._0;
            } else {
              const _err$2 = _bind$39;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$40 === undefined) {
              return;
            } else {
              const _Some = _bind$40;
              const _payload = _Some;
              _cont$6(_payload);
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$27;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$27 = _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__6(_payload, bindings$7, v_assert$7, v_fs$7, v_path$7, v_browser$7, v_route$7, v_viewport$5, v_page$5, v_errors$5, v_panel$2, _$7, _bind$33, _bind$32, _cont$6, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._18;
        const _cont$7 = _State_8._17;
        const _bind$39 = _State_8._16;
        const _bind$40 = _State_8._15;
        const _$8 = _State_8._14;
        const v_placed$2 = _State_8._13;
        const v_saved$2 = _State_8._12;
        const v_storage = _State_8._11;
        const v_panel$3 = _State_8._10;
        const v_errors$6 = _State_8._9;
        const v_page$6 = _State_8._8;
        const v_viewport$6 = _State_8._7;
        const v_route$8 = _State_8._6;
        const v_browser$8 = _State_8._5;
        const v_path$8 = _State_8._4;
        const v_fs$8 = _State_8._3;
        const v_assert$8 = _State_8._2;
        const bindings$8 = _State_8._1;
        const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_storage, []);
        let _tmp$29;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$29 = _ok._0;
        } else {
          return _bind$41;
        }
        const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$29, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$43 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__7(_cont_param$3, bindings$8, v_assert$8, v_fs$8, v_path$8, v_browser$8, v_route$8, v_viewport$6, v_page$6, v_errors$6, v_panel$3, v_saved$2, v_placed$2, _$8, _bind$40, _bind$39, _cont$7, _err_cont$8));
            let _bind$44;
            if (_bind$43.$tag === 1) {
              const _ok = _bind$43;
              _bind$44 = _ok._0;
            } else {
              const _err$2 = _bind$43;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$44 === undefined) {
              return;
            } else {
              const _Some = _bind$44;
              const _payload = _Some;
              _cont$7(_payload);
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$30;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$30 = _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__7(_payload, bindings$8, v_assert$8, v_fs$8, v_path$8, v_browser$8, v_route$8, v_viewport$6, v_page$6, v_errors$6, v_panel$3, v_saved$2, v_placed$2, _$8, _bind$40, _bind$39, _cont$7, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._19;
        const _cont$8 = _State_9._18;
        const _bind$43 = _State_9._17;
        const _bind$44 = _State_9._16;
        const _$9 = _State_9._15;
        const v_placed$3 = _State_9._14;
        const v_draft = _State_9._13;
        const v_saved$3 = _State_9._12;
        const v_storage$2 = _State_9._11;
        const v_panel$4 = _State_9._10;
        const v_errors$7 = _State_9._9;
        const v_page$7 = _State_9._8;
        const v_viewport$7 = _State_9._7;
        const v_route$9 = _State_9._6;
        const v_browser$9 = _State_9._5;
        const v_path$9 = _State_9._4;
        const v_fs$9 = _State_9._3;
        const v_assert$9 = _State_9._2;
        const bindings$9 = _State_9._1;
        const _p$10 = "已保存 2 项本机编辑";
        const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft, "getByText", [_p$10, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$32;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$32 = _ok._0;
        } else {
          return _bind$45;
        }
        const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$32, "waitFor", []);
        let _tmp$33;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          _tmp$33 = _ok._0;
        } else {
          return _bind$46;
        }
        const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$33, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$48 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__8(_cont_param$3, bindings$9, v_assert$9, v_fs$9, v_path$9, v_browser$9, v_route$9, v_viewport$7, v_page$7, v_errors$7, v_panel$4, v_storage$2, v_saved$3, v_placed$3, _$9, _bind$44, _bind$43, _cont$8, _err_cont$9));
            let _bind$49;
            if (_bind$48.$tag === 1) {
              const _ok = _bind$48;
              _bind$49 = _ok._0;
            } else {
              const _err$2 = _bind$48;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$49 === undefined) {
              return;
            } else {
              const _Some = _bind$49;
              const _payload = _Some;
              _cont$8(_payload);
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$34;
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _tmp$34 = _ok._0;
        } else {
          return _bind$47;
        }
        const _tmp$35 = _tmp$34;
        if (_tmp$35.$tag === 1) {
          const _Some = _tmp$35;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__8(_payload, bindings$9, v_assert$9, v_fs$9, v_path$9, v_browser$9, v_route$9, v_viewport$7, v_page$7, v_errors$7, v_panel$4, v_storage$2, v_saved$3, v_placed$3, _$9, _bind$44, _bind$43, _cont$8, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._20;
        const _cont$9 = _State_10._19;
        const _bind$48 = _State_10._18;
        const _bind$49 = _State_10._17;
        const _$10 = _State_10._16;
        const v_review = _State_10._15;
        const v_placed$4 = _State_10._14;
        const v_draft$2 = _State_10._13;
        const v_saved$4 = _State_10._12;
        const v_storage$3 = _State_10._11;
        const v_panel$5 = _State_10._10;
        const v_errors$8 = _State_10._9;
        const v_page$8 = _State_10._8;
        const v_viewport$8 = _State_10._7;
        const v_route$10 = _State_10._6;
        const v_browser$10 = _State_10._5;
        const v_path$10 = _State_10._4;
        const v_fs$10 = _State_10._3;
        const v_assert$10 = _State_10._2;
        const bindings$10 = _State_10._1;
        const _p$11 = "button";
        const _p$12 = "保存到本机";
        const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review, "getByRole", [_p$11, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$12 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$36;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$36 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$36, "click", []);
        let _tmp$37;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _tmp$37 = _ok._0;
        } else {
          return _bind$51;
        }
        const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$37, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$53 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__9(_cont_param$3, bindings$10, v_assert$10, v_fs$10, v_path$10, v_browser$10, v_route$10, v_viewport$8, v_page$8, v_errors$8, v_panel$5, v_storage$3, v_saved$4, v_draft$2, v_placed$4, _$10, _bind$49, _bind$48, _cont$9, _err_cont$10));
            let _bind$54;
            if (_bind$53.$tag === 1) {
              const _ok = _bind$53;
              _bind$54 = _ok._0;
            } else {
              const _err$2 = _bind$53;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$54 === undefined) {
              return;
            } else {
              const _Some = _bind$54;
              const _payload = _Some;
              _cont$9(_payload);
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$38;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$38 = _ok._0;
        } else {
          return _bind$52;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS628State__9(_payload, bindings$10, v_assert$10, v_fs$10, v_path$10, v_browser$10, v_route$10, v_viewport$8, v_page$8, v_errors$8, v_panel$5, v_storage$3, v_saved$4, v_draft$2, v_placed$4, _$10, _bind$49, _bind$48, _cont$9, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._20;
        const _cont$10 = _State_11._19;
        const _bind$53 = _State_11._18;
        const _bind$54 = _State_11._17;
        const _$11 = _State_11._16;
        const v_review$2 = _State_11._15;
        const v_placed$5 = _State_11._14;
        const v_draft$3 = _State_11._13;
        const v_saved$5 = _State_11._12;
        const v_storage$4 = _State_11._11;
        const v_panel$6 = _State_11._10;
        const v_errors$9 = _State_11._9;
        const v_page$9 = _State_11._8;
        const v_viewport$9 = _State_11._7;
        const v_route$11 = _State_11._6;
        const v_browser$11 = _State_11._5;
        const v_path$11 = _State_11._4;
        const v_fs$11 = _State_11._3;
        const v_assert$11 = _State_11._2;
        const bindings$11 = _State_11._1;
        const _p$13 = "button";
        const _p$14 = "预览 2 项";
        const _bind$55 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$3, "getByRole", [_p$13, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$14 }], 1))]);
        let _tmp$40;
        if (_bind$55.$tag === 1) {
          const _ok = _bind$55;
          _tmp$40 = _ok._0;
        } else {
          return _bind$55;
        }
        const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$40, "click", []);
        let _tmp$41;
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _tmp$41 = _ok._0;
        } else {
          return _bind$56;
        }
        const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$41, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$58 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__10(_cont_param$3, bindings$11, v_assert$11, v_fs$11, v_path$11, v_browser$11, v_route$11, v_viewport$9, v_page$9, v_errors$9, v_panel$6, v_storage$4, v_saved$5, v_draft$3, v_placed$5, v_review$2, _$11, _bind$54, _bind$53, _cont$10, _err_cont$11));
            let _bind$59;
            if (_bind$58.$tag === 1) {
              const _ok = _bind$58;
              _bind$59 = _ok._0;
            } else {
              const _err$2 = _bind$58;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$59 === undefined) {
              return;
            } else {
              const _Some = _bind$59;
              const _payload = _Some;
              _cont$10(_payload);
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$42;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$42 = _ok._0;
        } else {
          return _bind$57;
        }
        const _tmp$43 = _tmp$42;
        if (_tmp$43.$tag === 1) {
          const _Some = _tmp$43;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__10(_payload, bindings$11, v_assert$11, v_fs$11, v_path$11, v_browser$11, v_route$11, v_viewport$9, v_page$9, v_errors$9, v_panel$6, v_storage$4, v_saved$5, v_draft$3, v_placed$5, v_review$2, _$11, _bind$54, _bind$53, _cont$10, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._20;
        const _cont$11 = _State_12._19;
        const _bind$58 = _State_12._18;
        const _bind$59 = _State_12._17;
        const _$12 = _State_12._16;
        const v_review$3 = _State_12._15;
        const v_placed$6 = _State_12._14;
        const v_draft$4 = _State_12._13;
        const v_saved$6 = _State_12._12;
        const v_storage$5 = _State_12._11;
        const v_panel$7 = _State_12._10;
        const v_errors$10 = _State_12._9;
        const v_page$10 = _State_12._8;
        const v_viewport$10 = _State_12._7;
        const v_route$12 = _State_12._6;
        const v_browser$12 = _State_12._5;
        const v_path$12 = _State_12._4;
        const v_fs$12 = _State_12._3;
        const v_assert$12 = _State_12._2;
        const bindings$12 = _State_12._1;
        const _p$15 = "button";
        const _p$16 = "继续编辑";
        const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review$3, "getByRole", [_p$15, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$16 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$44;
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _tmp$44 = _ok._0;
        } else {
          return _bind$60;
        }
        const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$44, "click", []);
        let _tmp$45;
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          _tmp$45 = _ok._0;
        } else {
          return _bind$61;
        }
        const _bind$62 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$45, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$63 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__11(_cont_param$3, bindings$12, v_assert$12, v_fs$12, v_path$12, v_browser$12, v_route$12, v_viewport$10, v_page$10, v_errors$10, v_panel$7, v_storage$5, v_saved$6, v_draft$4, v_placed$6, v_review$3, _$12, _bind$59, _bind$58, _cont$11, _err_cont$12));
            let _bind$64;
            if (_bind$63.$tag === 1) {
              const _ok = _bind$63;
              _bind$64 = _ok._0;
            } else {
              const _err$2 = _bind$63;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$64 === undefined) {
              return;
            } else {
              const _Some = _bind$64;
              const _payload = _Some;
              _cont$11(_payload);
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$46;
        if (_bind$62.$tag === 1) {
          const _ok = _bind$62;
          _tmp$46 = _ok._0;
        } else {
          return _bind$62;
        }
        const _tmp$47 = _tmp$46;
        if (_tmp$47.$tag === 1) {
          const _Some = _tmp$47;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__11(_payload, bindings$12, v_assert$12, v_fs$12, v_path$12, v_browser$12, v_route$12, v_viewport$10, v_page$10, v_errors$10, v_panel$7, v_storage$5, v_saved$6, v_draft$4, v_placed$6, v_review$3, _$12, _bind$59, _bind$58, _cont$11, _err_cont$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._20;
        const _cont$12 = _State_13._19;
        const _bind$63 = _State_13._18;
        const _bind$64 = _State_13._17;
        const _$13 = _State_13._16;
        const v_review$4 = _State_13._15;
        const v_placed$7 = _State_13._14;
        const v_draft$5 = _State_13._13;
        const v_saved$7 = _State_13._12;
        const v_storage$6 = _State_13._11;
        const v_panel$8 = _State_13._10;
        const v_errors$11 = _State_13._9;
        const v_page$11 = _State_13._8;
        const v_viewport$11 = _State_13._7;
        const v_route$13 = _State_13._6;
        const v_browser$13 = _State_13._5;
        const v_path$13 = _State_13._4;
        const v_fs$13 = _State_13._3;
        const v_assert$13 = _State_13._2;
        const bindings$13 = _State_13._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__12(undefined, bindings$13, v_assert$13, v_fs$13, v_path$13, v_browser$13, v_route$13, v_viewport$11, v_page$11, v_errors$11, v_panel$8, v_storage$6, v_saved$7, v_draft$5, v_placed$7, v_review$4, _$13, _bind$64, _bind$63, _cont$12, _err_cont$13);
        continue _L;
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$14 = _State_14._21;
        const _cont$13 = _State_14._20;
        const _bind$65 = _State_14._19;
        const _bind$66 = _State_14._18;
        const _$14 = _State_14._17;
        const v_screenshot_dir = _State_14._16;
        const v_review$5 = _State_14._15;
        const v_placed$8 = _State_14._14;
        const v_draft$6 = _State_14._13;
        const v_saved$8 = _State_14._12;
        const v_storage$7 = _State_14._11;
        const v_panel$9 = _State_14._10;
        const v_errors$12 = _State_14._9;
        const v_page$12 = _State_14._8;
        const v_viewport$12 = _State_14._7;
        const v_route$14 = _State_14._6;
        const v_browser$14 = _State_14._5;
        const v_path$14 = _State_14._4;
        const v_fs$14 = _State_14._3;
        const v_assert$14 = _State_14._2;
        const bindings$14 = _State_14._1;
        const _p$17 = "map-editor-review.png";
        const _bind$67 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_path$14, "join", [v_screenshot_dir, _p$17]);
        let _tmp$48;
        if (_bind$67.$tag === 1) {
          const _ok = _bind$67;
          _tmp$48 = _ok._0;
        } else {
          return _bind$67;
        }
        const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$12, "screenshot", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _tmp$48 }], 1))]);
        let _tmp$49;
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          _tmp$49 = _ok._0;
        } else {
          return _bind$68;
        }
        const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$49, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$70 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__13(_cont_param$3, bindings$14, v_assert$14, v_fs$14, v_path$14, v_browser$14, v_route$14, v_viewport$12, v_page$12, v_errors$12, v_panel$9, v_storage$7, v_saved$8, v_draft$6, v_placed$8, v_review$5, _$14, _bind$66, _bind$65, _cont$13, _err_cont$14));
            let _bind$71;
            if (_bind$70.$tag === 1) {
              const _ok = _bind$70;
              _bind$71 = _ok._0;
            } else {
              const _err$2 = _bind$70;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$71 === undefined) {
              return;
            } else {
              const _Some = _bind$71;
              const _payload = _Some;
              _cont$13(_payload);
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$50;
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _tmp$50 = _ok._0;
        } else {
          return _bind$69;
        }
        const _tmp$51 = _tmp$50;
        if (_tmp$51.$tag === 1) {
          const _Some = _tmp$51;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__13(_payload, bindings$14, v_assert$14, v_fs$14, v_path$14, v_browser$14, v_route$14, v_viewport$12, v_page$12, v_errors$12, v_panel$9, v_storage$7, v_saved$8, v_draft$6, v_placed$8, v_review$5, _$14, _bind$66, _bind$65, _cont$13, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$15 = _State_15._21;
        const _cont$14 = _State_15._20;
        const _bind$70 = _State_15._19;
        const _bind$71 = _State_15._18;
        const _$15 = _State_15._17;
        const v_screenshot_dir$2 = _State_15._16;
        const v_review$6 = _State_15._15;
        const v_placed$9 = _State_15._14;
        const v_draft$7 = _State_15._13;
        const v_saved$9 = _State_15._12;
        const v_storage$8 = _State_15._11;
        const v_panel$10 = _State_15._10;
        const v_errors$13 = _State_15._9;
        const v_page$13 = _State_15._8;
        const v_viewport$13 = _State_15._7;
        const v_route$15 = _State_15._6;
        const v_browser$15 = _State_15._5;
        const v_path$15 = _State_15._4;
        const v_fs$15 = _State_15._3;
        const v_assert$15 = _State_15._2;
        const bindings$15 = _State_15._1;
        const _bind$72 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$13, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$15, "probes"), "probe9")]);
        let _tmp$52;
        if (_bind$72.$tag === 1) {
          const _ok = _bind$72;
          _tmp$52 = _ok._0;
        } else {
          return _bind$72;
        }
        const _bind$73 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$52, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$74 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__14(_cont_param$3, bindings$15, v_assert$15, v_fs$15, v_path$15, v_browser$15, v_route$15, v_viewport$13, v_page$13, v_errors$13, v_panel$10, v_storage$8, v_saved$9, v_draft$7, v_placed$9, v_review$6, v_screenshot_dir$2, _$15, _bind$71, _bind$70, _cont$14, _err_cont$15));
            let _bind$75;
            if (_bind$74.$tag === 1) {
              const _ok = _bind$74;
              _bind$75 = _ok._0;
            } else {
              const _err$2 = _bind$74;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$75 === undefined) {
              return;
            } else {
              const _Some = _bind$75;
              const _payload = _Some;
              _cont$14(_payload);
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$53;
        if (_bind$73.$tag === 1) {
          const _ok = _bind$73;
          _tmp$53 = _ok._0;
        } else {
          return _bind$73;
        }
        const _tmp$54 = _tmp$53;
        if (_tmp$54.$tag === 1) {
          const _Some = _tmp$54;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__14(_payload, bindings$15, v_assert$15, v_fs$15, v_path$15, v_browser$15, v_route$15, v_viewport$13, v_page$13, v_errors$13, v_panel$10, v_storage$8, v_saved$9, v_draft$7, v_placed$9, v_review$6, v_screenshot_dir$2, _$15, _bind$71, _bind$70, _cont$14, _err_cont$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$16 = _State_16._21;
        const _cont$15 = _State_16._20;
        const _bind$74 = _State_16._19;
        const _bind$75 = _State_16._18;
        const _$16 = _State_16._17;
        const v_screenshot_dir$3 = _State_16._16;
        const v_review$7 = _State_16._15;
        const v_placed$10 = _State_16._14;
        const v_draft$8 = _State_16._13;
        const v_saved$10 = _State_16._12;
        const v_storage$9 = _State_16._11;
        const v_panel$11 = _State_16._10;
        const v_errors$14 = _State_16._9;
        const v_page$14 = _State_16._8;
        const v_viewport$14 = _State_16._7;
        const v_route$16 = _State_16._6;
        const v_browser$16 = _State_16._5;
        const v_path$16 = _State_16._4;
        const v_fs$16 = _State_16._3;
        const v_assert$16 = _State_16._2;
        const bindings$16 = _State_16._1;
        const _p$18 = "button";
        const _p$19 = "铺路";
        const _bind$76 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review$7, "getByRole", [_p$18, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$19 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$55;
        if (_bind$76.$tag === 1) {
          const _ok = _bind$76;
          _tmp$55 = _ok._0;
        } else {
          return _bind$76;
        }
        const _bind$77 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$55, "first", []);
        let _tmp$56;
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          _tmp$56 = _ok._0;
        } else {
          return _bind$77;
        }
        const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$56, "click", []);
        let _tmp$57;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _tmp$57 = _ok._0;
        } else {
          return _bind$78;
        }
        const _bind$79 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$57, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$80 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__15(_cont_param$3, bindings$16, v_assert$16, v_fs$16, v_path$16, v_browser$16, v_route$16, v_viewport$14, v_page$14, v_errors$14, v_panel$11, v_storage$9, v_saved$10, v_draft$8, v_placed$10, v_review$7, v_screenshot_dir$3, _$16, _bind$75, _bind$74, _cont$15, _err_cont$16));
            let _bind$81;
            if (_bind$80.$tag === 1) {
              const _ok = _bind$80;
              _bind$81 = _ok._0;
            } else {
              const _err$2 = _bind$80;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$81 === undefined) {
              return;
            } else {
              const _Some = _bind$81;
              const _payload = _Some;
              _cont$15(_payload);
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$58;
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _tmp$58 = _ok._0;
        } else {
          return _bind$79;
        }
        const _tmp$59 = _tmp$58;
        if (_tmp$59.$tag === 1) {
          const _Some = _tmp$59;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__15(_payload, bindings$16, v_assert$16, v_fs$16, v_path$16, v_browser$16, v_route$16, v_viewport$14, v_page$14, v_errors$14, v_panel$11, v_storage$9, v_saved$10, v_draft$8, v_placed$10, v_review$7, v_screenshot_dir$3, _$16, _bind$75, _bind$74, _cont$15, _err_cont$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _err_cont$17 = _State_17._21;
        const _cont$16 = _State_17._20;
        const _bind$80 = _State_17._19;
        const _bind$81 = _State_17._18;
        const _$17 = _State_17._17;
        const v_screenshot_dir$4 = _State_17._16;
        const v_review$8 = _State_17._15;
        const v_placed$11 = _State_17._14;
        const v_draft$9 = _State_17._13;
        const v_saved$11 = _State_17._12;
        const v_storage$10 = _State_17._11;
        const v_panel$12 = _State_17._10;
        const v_errors$15 = _State_17._9;
        const v_page$15 = _State_17._8;
        const v_viewport$15 = _State_17._7;
        const v_route$17 = _State_17._6;
        const v_browser$17 = _State_17._5;
        const v_path$17 = _State_17._4;
        const v_fs$17 = _State_17._3;
        const v_assert$17 = _State_17._2;
        const bindings$17 = _State_17._1;
        const _bind$82 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$15, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$17, "probes"), "probe8")]);
        let _tmp$60;
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          _tmp$60 = _ok._0;
        } else {
          return _bind$82;
        }
        const _bind$83 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$60, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$84 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__16(_cont_param$3, bindings$17, v_assert$17, v_fs$17, v_path$17, v_browser$17, v_route$17, v_viewport$15, v_page$15, v_errors$15, v_panel$12, v_storage$10, v_saved$11, v_draft$9, v_placed$11, v_review$8, v_screenshot_dir$4, _$17, _bind$81, _bind$80, _cont$16, _err_cont$17));
            let _bind$85;
            if (_bind$84.$tag === 1) {
              const _ok = _bind$84;
              _bind$85 = _ok._0;
            } else {
              const _err$2 = _bind$84;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$85 === undefined) {
              return;
            } else {
              const _Some = _bind$85;
              const _payload = _Some;
              _cont$16(_payload);
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$61;
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          _tmp$61 = _ok._0;
        } else {
          return _bind$83;
        }
        const _tmp$62 = _tmp$61;
        if (_tmp$62.$tag === 1) {
          const _Some = _tmp$62;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__16(_payload, bindings$17, v_assert$17, v_fs$17, v_path$17, v_browser$17, v_route$17, v_viewport$15, v_page$15, v_errors$15, v_panel$12, v_storage$10, v_saved$11, v_draft$9, v_placed$11, v_review$8, v_screenshot_dir$4, _$17, _bind$81, _bind$80, _cont$16, _err_cont$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$18 = _State_18._20;
        const _cont$17 = _State_18._19;
        const _bind$84 = _State_18._18;
        const _bind$85 = _State_18._17;
        const _$18 = _State_18._16;
        const v_review$9 = _State_18._15;
        const v_placed$12 = _State_18._14;
        const v_draft$10 = _State_18._13;
        const v_saved$12 = _State_18._12;
        const v_storage$11 = _State_18._11;
        const v_panel$13 = _State_18._10;
        const v_errors$16 = _State_18._9;
        const v_page$16 = _State_18._8;
        const v_viewport$16 = _State_18._7;
        const v_route$18 = _State_18._6;
        const v_browser$18 = _State_18._5;
        const v_path$18 = _State_18._4;
        const v_fs$18 = _State_18._3;
        const v_assert$18 = _State_18._2;
        const bindings$18 = _State_18._1;
        const _cont_param$3 = _State_18._0;
        const _bind$86 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$18, "equal", [_cont_param$3, v_saved$12]);
        if (_bind$86.$tag === 1) {
          const _ok = _bind$86;
          _ok._0;
        } else {
          return _bind$86;
        }
        const v_screenshot_dir$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "MAP_EDITOR_SCREENSHOT_DIR");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_screenshot_dir$5, () => {
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport$16, "width"), 700, ">=");
          return _p$20;
        }))) {
          const _bind$87 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_fs$18, "mkdir", [v_screenshot_dir$5, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
          let _tmp$63;
          if (_bind$87.$tag === 1) {
            const _ok = _bind$87;
            _tmp$63 = _ok._0;
          } else {
            return _bind$87;
          }
          const _bind$88 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$63, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$89 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__17(_cont_param$4, bindings$18, v_assert$18, v_fs$18, v_path$18, v_browser$18, v_route$18, v_viewport$16, v_page$16, v_errors$16, v_panel$13, v_storage$11, v_saved$12, v_draft$10, v_placed$12, v_review$9, v_screenshot_dir$5, _$18, _bind$85, _bind$84, _cont$17, _err_cont$18));
              let _bind$90;
              if (_bind$89.$tag === 1) {
                const _ok = _bind$89;
                _bind$90 = _ok._0;
              } else {
                const _err$2 = _bind$89;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$90 === undefined) {
                return;
              } else {
                const _Some = _bind$90;
                const _payload = _Some;
                _cont$17(_payload);
                return;
              }
            }
            _err_cont$18(_err);
          }, _err_cont$18);
          let _tmp$64;
          if (_bind$88.$tag === 1) {
            const _ok = _bind$88;
            _tmp$64 = _ok._0;
          } else {
            return _bind$88;
          }
          const _tmp$65 = _tmp$64;
          if (_tmp$65.$tag === 1) {
            const _Some = _tmp$65;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__17(_payload, bindings$18, v_assert$18, v_fs$18, v_path$18, v_browser$18, v_route$18, v_viewport$16, v_page$16, v_errors$16, v_panel$13, v_storage$11, v_saved$12, v_draft$10, v_placed$12, v_review$9, v_screenshot_dir$5, _$18, _bind$85, _bind$84, _cont$17, _err_cont$18);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__12(undefined, bindings$18, v_assert$18, v_fs$18, v_path$18, v_browser$18, v_route$18, v_viewport$16, v_page$16, v_errors$16, v_panel$13, v_storage$11, v_saved$12, v_draft$10, v_placed$12, v_review$9, _$18, _bind$85, _bind$84, _cont$17, _err_cont$18);
          continue _L;
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _err_cont$19 = _State_19._21;
        const _cont$18 = _State_19._20;
        const _bind$87 = _State_19._19;
        const _bind$88 = _State_19._18;
        const _$19 = _State_19._17;
        const v_before_locate = _State_19._16;
        const v_review$10 = _State_19._15;
        const v_placed$13 = _State_19._14;
        const v_draft$11 = _State_19._13;
        const v_saved$13 = _State_19._12;
        const v_storage$12 = _State_19._11;
        const v_panel$14 = _State_19._10;
        const v_errors$17 = _State_19._9;
        const v_page$17 = _State_19._8;
        const v_viewport$17 = _State_19._7;
        const v_route$19 = _State_19._6;
        const v_browser$19 = _State_19._5;
        const v_path$19 = _State_19._4;
        const v_fs$19 = _State_19._3;
        const v_assert$19 = _State_19._2;
        const bindings$19 = _State_19._1;
        const _cont_param$4 = _State_19._0;
        const _bind$89 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$4, "slice", [0, 2]);
        let _tmp$63;
        if (_bind$89.$tag === 1) {
          const _ok = _bind$89;
          _tmp$63 = _ok._0;
        } else {
          return _bind$89;
        }
        const _tmp$64 = _tmp$63;
        const _bind$90 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_before_locate, "slice", [0, 2]);
        let _tmp$65;
        if (_bind$90.$tag === 1) {
          const _ok = _bind$90;
          _tmp$65 = _ok._0;
        } else {
          return _bind$90;
        }
        const _bind$91 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$19, "notDeepEqual", [_tmp$64, _tmp$65]);
        if (_bind$91.$tag === 1) {
          const _ok = _bind$91;
          _ok._0;
        } else {
          return _bind$91;
        }
        const _bind$92 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_storage$12, []);
        let _tmp$66;
        if (_bind$92.$tag === 1) {
          const _ok = _bind$92;
          _tmp$66 = _ok._0;
        } else {
          return _bind$92;
        }
        const _bind$93 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$66, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$94 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__18(_cont_param$5, bindings$19, v_assert$19, v_fs$19, v_path$19, v_browser$19, v_route$19, v_viewport$17, v_page$17, v_errors$17, v_panel$14, v_storage$12, v_saved$13, v_draft$11, v_placed$13, v_review$10, _$19, _bind$88, _bind$87, _cont$18, _err_cont$19));
            let _bind$95;
            if (_bind$94.$tag === 1) {
              const _ok = _bind$94;
              _bind$95 = _ok._0;
            } else {
              const _err$2 = _bind$94;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$95 === undefined) {
              return;
            } else {
              const _Some = _bind$95;
              const _payload = _Some;
              _cont$18(_payload);
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$67;
        if (_bind$93.$tag === 1) {
          const _ok = _bind$93;
          _tmp$67 = _ok._0;
        } else {
          return _bind$93;
        }
        const _tmp$68 = _tmp$67;
        if (_tmp$68.$tag === 1) {
          const _Some = _tmp$68;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__18(_payload, bindings$19, v_assert$19, v_fs$19, v_path$19, v_browser$19, v_route$19, v_viewport$17, v_page$17, v_errors$17, v_panel$14, v_storage$12, v_saved$13, v_draft$11, v_placed$13, v_review$10, _$19, _bind$88, _bind$87, _cont$18, _err_cont$19);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 20: {
        const _State_20 = _state$2;
        const _err_cont$20 = _State_20._22;
        const _cont$19 = _State_20._21;
        const _bind$94 = _State_20._20;
        const _bind$95 = _State_20._19;
        const _$20 = _State_20._18;
        const v_before_locate$2 = _State_20._17;
        const v_review$11 = _State_20._16;
        const v_placed$14 = _State_20._15;
        const v_draft$12 = _State_20._14;
        const v_saved$14 = _State_20._13;
        const v_storage$13 = _State_20._12;
        const v_camera = _State_20._11;
        const v_panel$15 = _State_20._10;
        const v_errors$18 = _State_20._9;
        const v_page$18 = _State_20._8;
        const v_viewport$18 = _State_20._7;
        const v_route$20 = _State_20._6;
        const v_browser$20 = _State_20._5;
        const v_path$20 = _State_20._4;
        const v_fs$20 = _State_20._3;
        const v_assert$20 = _State_20._2;
        const bindings$20 = _State_20._1;
        const _bind$96 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_camera, []);
        let _tmp$69;
        if (_bind$96.$tag === 1) {
          const _ok = _bind$96;
          _tmp$69 = _ok._0;
        } else {
          return _bind$96;
        }
        const _bind$97 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$69, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$98 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__19(_cont_param$5, bindings$20, v_assert$20, v_fs$20, v_path$20, v_browser$20, v_route$20, v_viewport$18, v_page$18, v_errors$18, v_panel$15, v_storage$13, v_saved$14, v_draft$12, v_placed$14, v_review$11, v_before_locate$2, _$20, _bind$95, _bind$94, _cont$19, _err_cont$20));
            let _bind$99;
            if (_bind$98.$tag === 1) {
              const _ok = _bind$98;
              _bind$99 = _ok._0;
            } else {
              const _err$2 = _bind$98;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$99 === undefined) {
              return;
            } else {
              const _Some = _bind$99;
              const _payload = _Some;
              _cont$19(_payload);
              return;
            }
          }
          _err_cont$20(_err);
        }, _err_cont$20);
        let _tmp$70;
        if (_bind$97.$tag === 1) {
          const _ok = _bind$97;
          _tmp$70 = _ok._0;
        } else {
          return _bind$97;
        }
        const _tmp$71 = _tmp$70;
        if (_tmp$71.$tag === 1) {
          const _Some = _tmp$71;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__19(_payload, bindings$20, v_assert$20, v_fs$20, v_path$20, v_browser$20, v_route$20, v_viewport$18, v_page$18, v_errors$18, v_panel$15, v_storage$13, v_saved$14, v_draft$12, v_placed$14, v_review$11, v_before_locate$2, _$20, _bind$95, _bind$94, _cont$19, _err_cont$20);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 21: {
        const _State_21 = _state$2;
        const _err_cont$21 = _State_21._21;
        const _cont$20 = _State_21._20;
        const _bind$98 = _State_21._19;
        const _bind$99 = _State_21._18;
        const _$21 = _State_21._17;
        const v_review$12 = _State_21._16;
        const v_placed$15 = _State_21._15;
        const v_draft$13 = _State_21._14;
        const v_saved$15 = _State_21._13;
        const v_storage$14 = _State_21._12;
        const v_camera$2 = _State_21._11;
        const v_panel$16 = _State_21._10;
        const v_errors$19 = _State_21._9;
        const v_page$19 = _State_21._8;
        const v_viewport$19 = _State_21._7;
        const v_route$21 = _State_21._6;
        const v_browser$21 = _State_21._5;
        const v_path$21 = _State_21._4;
        const v_fs$21 = _State_21._3;
        const v_assert$21 = _State_21._2;
        const bindings$21 = _State_21._1;
        const _cont_param$5 = _State_21._0;
        const _p$20 = "button";
        const _p$21 = "铺路";
        const _bind$100 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review$12, "getByRole", [_p$20, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$21 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$72;
        if (_bind$100.$tag === 1) {
          const _ok = _bind$100;
          _tmp$72 = _ok._0;
        } else {
          return _bind$100;
        }
        const _bind$101 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$72, "first", []);
        let _tmp$73;
        if (_bind$101.$tag === 1) {
          const _ok = _bind$101;
          _tmp$73 = _ok._0;
        } else {
          return _bind$101;
        }
        const _bind$102 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$73, "click", []);
        let _tmp$74;
        if (_bind$102.$tag === 1) {
          const _ok = _bind$102;
          _tmp$74 = _ok._0;
        } else {
          return _bind$102;
        }
        const _bind$103 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$74, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$104 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__20(_cont_param$6, bindings$21, v_assert$21, v_fs$21, v_path$21, v_browser$21, v_route$21, v_viewport$19, v_page$19, v_errors$19, v_panel$16, v_camera$2, v_storage$14, v_saved$15, v_draft$13, v_placed$15, v_review$12, _cont_param$5, _$21, _bind$99, _bind$98, _cont$20, _err_cont$21));
            let _bind$105;
            if (_bind$104.$tag === 1) {
              const _ok = _bind$104;
              _bind$105 = _ok._0;
            } else {
              const _err$2 = _bind$104;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$105 === undefined) {
              return;
            } else {
              const _Some = _bind$105;
              const _payload = _Some;
              _cont$20(_payload);
              return;
            }
          }
          _err_cont$21(_err);
        }, _err_cont$21);
        let _tmp$75;
        if (_bind$103.$tag === 1) {
          const _ok = _bind$103;
          _tmp$75 = _ok._0;
        } else {
          return _bind$103;
        }
        const _tmp$76 = _tmp$75;
        if (_tmp$76.$tag === 1) {
          const _Some = _tmp$76;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__20(_payload, bindings$21, v_assert$21, v_fs$21, v_path$21, v_browser$21, v_route$21, v_viewport$19, v_page$19, v_errors$19, v_panel$16, v_camera$2, v_storage$14, v_saved$15, v_draft$13, v_placed$15, v_review$12, _cont_param$5, _$21, _bind$99, _bind$98, _cont$20, _err_cont$21);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 22: {
        const _State_22 = _state$2;
        const _err_cont$22 = _State_22._21;
        const _cont$21 = _State_22._20;
        const _bind$104 = _State_22._19;
        const _bind$105 = _State_22._18;
        const _$22 = _State_22._17;
        const v_review$13 = _State_22._16;
        const v_placed$16 = _State_22._15;
        const v_draft$14 = _State_22._14;
        const v_saved$16 = _State_22._13;
        const v_storage$15 = _State_22._12;
        const v_camera$3 = _State_22._11;
        const v_panel$17 = _State_22._10;
        const v_errors$20 = _State_22._9;
        const v_page$20 = _State_22._8;
        const v_viewport$20 = _State_22._7;
        const v_route$22 = _State_22._6;
        const v_browser$22 = _State_22._5;
        const v_path$22 = _State_22._4;
        const v_fs$22 = _State_22._3;
        const v_assert$22 = _State_22._2;
        const bindings$22 = _State_22._1;
        const _cont_param$6 = _State_22._0;
        const _bind$106 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$22, "equal", [_cont_param$6, 0]);
        if (_bind$106.$tag === 1) {
          const _ok = _bind$106;
          _ok._0;
        } else {
          return _bind$106;
        }
        const _bind$107 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_camera$3, []);
        let _tmp$77;
        if (_bind$107.$tag === 1) {
          const _ok = _bind$107;
          _tmp$77 = _ok._0;
        } else {
          return _bind$107;
        }
        const _bind$108 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$77, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$109 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__21(_cont_param$7, bindings$22, v_assert$22, v_fs$22, v_path$22, v_browser$22, v_route$22, v_viewport$20, v_page$20, v_errors$20, v_panel$17, v_camera$3, v_storage$15, v_saved$16, v_draft$14, v_placed$16, v_review$13, _$22, _bind$105, _bind$104, _cont$21, _err_cont$22));
            let _bind$110;
            if (_bind$109.$tag === 1) {
              const _ok = _bind$109;
              _bind$110 = _ok._0;
            } else {
              const _err$2 = _bind$109;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$110 === undefined) {
              return;
            } else {
              const _Some = _bind$110;
              const _payload = _Some;
              _cont$21(_payload);
              return;
            }
          }
          _err_cont$22(_err);
        }, _err_cont$22);
        let _tmp$78;
        if (_bind$108.$tag === 1) {
          const _ok = _bind$108;
          _tmp$78 = _ok._0;
        } else {
          return _bind$108;
        }
        const _tmp$79 = _tmp$78;
        if (_tmp$79.$tag === 1) {
          const _Some = _tmp$79;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__21(_payload, bindings$22, v_assert$22, v_fs$22, v_path$22, v_browser$22, v_route$22, v_viewport$20, v_page$20, v_errors$20, v_panel$17, v_camera$3, v_storage$15, v_saved$16, v_draft$14, v_placed$16, v_review$13, _$22, _bind$105, _bind$104, _cont$21, _err_cont$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 23: {
        const _State_23 = _state$2;
        const _err_cont$23 = _State_23._22;
        const _cont$22 = _State_23._21;
        const _bind$109 = _State_23._20;
        const _bind$110 = _State_23._19;
        const _$23 = _State_23._18;
        const v_review$14 = _State_23._17;
        const v_review_panel = _State_23._16;
        const v_placed$17 = _State_23._15;
        const v_draft$15 = _State_23._14;
        const v_saved$17 = _State_23._13;
        const v_storage$16 = _State_23._12;
        const v_camera$4 = _State_23._11;
        const v_panel$18 = _State_23._10;
        const v_errors$21 = _State_23._9;
        const v_page$21 = _State_23._8;
        const v_viewport$21 = _State_23._7;
        const v_route$23 = _State_23._6;
        const v_browser$23 = _State_23._5;
        const v_path$23 = _State_23._4;
        const v_fs$23 = _State_23._3;
        const v_assert$23 = _State_23._2;
        const bindings$23 = _State_23._1;
        const _cont_param$7 = _State_23._0;
        const _bind$111 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$23, "equal", [_cont_param$7, 2]);
        if (_bind$111.$tag === 1) {
          const _ok = _bind$111;
          _ok._0;
        } else {
          return _bind$111;
        }
        const _p$22 = "textbox";
        const _bind$112 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review_panel, "getByRole", [_p$22]);
        let _tmp$80;
        if (_bind$112.$tag === 1) {
          const _ok = _bind$112;
          _tmp$80 = _ok._0;
        } else {
          return _bind$112;
        }
        const _bind$113 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$80, "count", []);
        let _tmp$81;
        if (_bind$113.$tag === 1) {
          const _ok = _bind$113;
          _tmp$81 = _ok._0;
        } else {
          return _bind$113;
        }
        const _bind$114 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$81, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$115 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__22(_cont_param$8, bindings$23, v_assert$23, v_fs$23, v_path$23, v_browser$23, v_route$23, v_viewport$21, v_page$21, v_errors$21, v_panel$18, v_camera$4, v_storage$16, v_saved$17, v_draft$15, v_placed$17, v_review$14, _$23, _bind$110, _bind$109, _cont$22, _err_cont$23));
            let _bind$116;
            if (_bind$115.$tag === 1) {
              const _ok = _bind$115;
              _bind$116 = _ok._0;
            } else {
              const _err$2 = _bind$115;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$116 === undefined) {
              return;
            } else {
              const _Some = _bind$116;
              const _payload = _Some;
              _cont$22(_payload);
              return;
            }
          }
          _err_cont$23(_err);
        }, _err_cont$23);
        let _tmp$82;
        if (_bind$114.$tag === 1) {
          const _ok = _bind$114;
          _tmp$82 = _ok._0;
        } else {
          return _bind$114;
        }
        const _tmp$83 = _tmp$82;
        if (_tmp$83.$tag === 1) {
          const _Some = _tmp$83;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__22(_payload, bindings$23, v_assert$23, v_fs$23, v_path$23, v_browser$23, v_route$23, v_viewport$21, v_page$21, v_errors$21, v_panel$18, v_camera$4, v_storage$16, v_saved$17, v_draft$15, v_placed$17, v_review$14, _$23, _bind$110, _bind$109, _cont$22, _err_cont$23);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _err_cont$24 = _State_24._22;
        const _cont$23 = _State_24._21;
        const _bind$115 = _State_24._20;
        const _bind$116 = _State_24._19;
        const _$24 = _State_24._18;
        const v_review$15 = _State_24._17;
        const v_review_panel$2 = _State_24._16;
        const v_placed$18 = _State_24._15;
        const v_draft$16 = _State_24._14;
        const v_saved$18 = _State_24._13;
        const v_storage$17 = _State_24._12;
        const v_camera$5 = _State_24._11;
        const v_panel$19 = _State_24._10;
        const v_errors$22 = _State_24._9;
        const v_page$22 = _State_24._8;
        const v_viewport$22 = _State_24._7;
        const v_route$24 = _State_24._6;
        const v_browser$24 = _State_24._5;
        const v_path$24 = _State_24._4;
        const v_fs$24 = _State_24._3;
        const v_assert$24 = _State_24._2;
        const bindings$24 = _State_24._1;
        const _p$23 = "listitem";
        const _bind$117 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review$15, "getByRole", [_p$23]);
        let _tmp$84;
        if (_bind$117.$tag === 1) {
          const _ok = _bind$117;
          _tmp$84 = _ok._0;
        } else {
          return _bind$117;
        }
        const _bind$118 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$84, "count", []);
        let _tmp$85;
        if (_bind$118.$tag === 1) {
          const _ok = _bind$118;
          _tmp$85 = _ok._0;
        } else {
          return _bind$118;
        }
        const _bind$119 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$85, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$120 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__23(_cont_param$8, bindings$24, v_assert$24, v_fs$24, v_path$24, v_browser$24, v_route$24, v_viewport$22, v_page$22, v_errors$22, v_panel$19, v_camera$5, v_storage$17, v_saved$18, v_draft$16, v_placed$18, v_review_panel$2, v_review$15, _$24, _bind$116, _bind$115, _cont$23, _err_cont$24));
            let _bind$121;
            if (_bind$120.$tag === 1) {
              const _ok = _bind$120;
              _bind$121 = _ok._0;
            } else {
              const _err$2 = _bind$120;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$121 === undefined) {
              return;
            } else {
              const _Some = _bind$121;
              const _payload = _Some;
              _cont$23(_payload);
              return;
            }
          }
          _err_cont$24(_err);
        }, _err_cont$24);
        let _tmp$86;
        if (_bind$119.$tag === 1) {
          const _ok = _bind$119;
          _tmp$86 = _ok._0;
        } else {
          return _bind$119;
        }
        const _tmp$87 = _tmp$86;
        if (_tmp$87.$tag === 1) {
          const _Some = _tmp$87;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__23(_payload, bindings$24, v_assert$24, v_fs$24, v_path$24, v_browser$24, v_route$24, v_viewport$22, v_page$22, v_errors$22, v_panel$19, v_camera$5, v_storage$17, v_saved$18, v_draft$16, v_placed$18, v_review_panel$2, v_review$15, _$24, _bind$116, _bind$115, _cont$23, _err_cont$24);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 25: {
        const _State_25 = _state$2;
        const _err_cont$25 = _State_25._20;
        const _cont$24 = _State_25._19;
        const _bind$120 = _State_25._18;
        const _bind$121 = _State_25._17;
        const _$25 = _State_25._16;
        const v_placed$19 = _State_25._15;
        const v_draft$17 = _State_25._14;
        const v_saved$19 = _State_25._13;
        const v_storage$18 = _State_25._12;
        const v_camera$6 = _State_25._11;
        const v_panel$20 = _State_25._10;
        const v_errors$23 = _State_25._9;
        const v_page$23 = _State_25._8;
        const v_viewport$23 = _State_25._7;
        const v_route$25 = _State_25._6;
        const v_browser$25 = _State_25._5;
        const v_path$25 = _State_25._4;
        const v_fs$25 = _State_25._3;
        const v_assert$25 = _State_25._2;
        const bindings$25 = _State_25._1;
        const _p$24 = "dialog";
        const _p$25 = "批量预览";
        const _bind$122 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$23, "getByRole", [_p$24, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$25 }, { _0: "exact", _1: true }], 2))]);
        let v_review_panel$3;
        if (_bind$122.$tag === 1) {
          const _ok = _bind$122;
          v_review_panel$3 = _ok._0;
        } else {
          return _bind$122;
        }
        const _p$26 = "region";
        const _p$27 = "批量预览";
        const _bind$123 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review_panel$3, "getByRole", [_p$26, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$27 }], 1))]);
        let v_review$16;
        if (_bind$123.$tag === 1) {
          const _ok = _bind$123;
          v_review$16 = _ok._0;
        } else {
          return _bind$123;
        }
        const _bind$124 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_review$16, "waitFor", []);
        let _tmp$88;
        if (_bind$124.$tag === 1) {
          const _ok = _bind$124;
          _tmp$88 = _ok._0;
        } else {
          return _bind$124;
        }
        const _bind$125 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$88, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$126 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__24(_cont_param$8, bindings$25, v_assert$25, v_fs$25, v_path$25, v_browser$25, v_route$25, v_viewport$23, v_page$23, v_errors$23, v_panel$20, v_camera$6, v_storage$18, v_saved$19, v_draft$17, v_placed$19, v_review_panel$3, v_review$16, _$25, _bind$121, _bind$120, _cont$24, _err_cont$25));
            let _bind$127;
            if (_bind$126.$tag === 1) {
              const _ok = _bind$126;
              _bind$127 = _ok._0;
            } else {
              const _err$2 = _bind$126;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$127 === undefined) {
              return;
            } else {
              const _Some = _bind$127;
              const _payload = _Some;
              _cont$24(_payload);
              return;
            }
          }
          _err_cont$25(_err);
        }, _err_cont$25);
        let _tmp$89;
        if (_bind$125.$tag === 1) {
          const _ok = _bind$125;
          _tmp$89 = _ok._0;
        } else {
          return _bind$125;
        }
        const _tmp$90 = _tmp$89;
        if (_tmp$90.$tag === 1) {
          const _Some = _tmp$90;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__24(_payload, bindings$25, v_assert$25, v_fs$25, v_path$25, v_browser$25, v_route$25, v_viewport$23, v_page$23, v_errors$23, v_panel$20, v_camera$6, v_storage$18, v_saved$19, v_draft$17, v_placed$19, v_review_panel$3, v_review$16, _$25, _bind$121, _bind$120, _cont$24, _err_cont$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 26: {
        const _State_26 = _state$2;
        const _err_cont$26 = _State_26._20;
        const _cont$25 = _State_26._19;
        const _bind$126 = _State_26._18;
        const _bind$127 = _State_26._17;
        const _$26 = _State_26._16;
        const v_placed$20 = _State_26._15;
        const v_draft$18 = _State_26._14;
        const v_saved$20 = _State_26._13;
        const v_storage$19 = _State_26._12;
        const v_camera$7 = _State_26._11;
        const v_panel$21 = _State_26._10;
        const v_errors$24 = _State_26._9;
        const v_page$24 = _State_26._8;
        const v_viewport$24 = _State_26._7;
        const v_route$26 = _State_26._6;
        const v_browser$26 = _State_26._5;
        const v_path$26 = _State_26._4;
        const v_fs$26 = _State_26._3;
        const v_assert$26 = _State_26._2;
        const bindings$26 = _State_26._1;
        const _p$28 = "button";
        const _p$29 = "预览 2 项";
        const _bind$128 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$18, "getByRole", [_p$28, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$29 }], 1))]);
        let _tmp$91;
        if (_bind$128.$tag === 1) {
          const _ok = _bind$128;
          _tmp$91 = _ok._0;
        } else {
          return _bind$128;
        }
        const _bind$129 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$91, "click", []);
        let _tmp$92;
        if (_bind$129.$tag === 1) {
          const _ok = _bind$129;
          _tmp$92 = _ok._0;
        } else {
          return _bind$129;
        }
        const _bind$130 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$92, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$131 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__25(_cont_param$8, bindings$26, v_assert$26, v_fs$26, v_path$26, v_browser$26, v_route$26, v_viewport$24, v_page$24, v_errors$24, v_panel$21, v_camera$7, v_storage$19, v_saved$20, v_draft$18, v_placed$20, _$26, _bind$127, _bind$126, _cont$25, _err_cont$26));
            let _bind$132;
            if (_bind$131.$tag === 1) {
              const _ok = _bind$131;
              _bind$132 = _ok._0;
            } else {
              const _err$2 = _bind$131;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$132 === undefined) {
              return;
            } else {
              const _Some = _bind$132;
              const _payload = _Some;
              _cont$25(_payload);
              return;
            }
          }
          _err_cont$26(_err);
        }, _err_cont$26);
        let _tmp$93;
        if (_bind$130.$tag === 1) {
          const _ok = _bind$130;
          _tmp$93 = _ok._0;
        } else {
          return _bind$130;
        }
        const _tmp$94 = _tmp$93;
        if (_tmp$94.$tag === 1) {
          const _Some = _tmp$94;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__25(_payload, bindings$26, v_assert$26, v_fs$26, v_path$26, v_browser$26, v_route$26, v_viewport$24, v_page$24, v_errors$24, v_panel$21, v_camera$7, v_storage$19, v_saved$20, v_draft$18, v_placed$20, _$26, _bind$127, _bind$126, _cont$25, _err_cont$26);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$27 = _State_27._20;
        const _cont$26 = _State_27._19;
        const _bind$131 = _State_27._18;
        const _bind$132 = _State_27._17;
        const _$27 = _State_27._16;
        const v_placed$21 = _State_27._15;
        const v_draft$19 = _State_27._14;
        const v_saved$21 = _State_27._13;
        const v_storage$20 = _State_27._12;
        const v_camera$8 = _State_27._11;
        const v_panel$22 = _State_27._10;
        const v_errors$25 = _State_27._9;
        const v_page$25 = _State_27._8;
        const v_viewport$25 = _State_27._7;
        const v_route$27 = _State_27._6;
        const v_browser$27 = _State_27._5;
        const v_path$27 = _State_27._4;
        const v_fs$27 = _State_27._3;
        const v_assert$27 = _State_27._2;
        const bindings$27 = _State_27._1;
        const _p$30 = "button";
        const _p$31 = "重做";
        const _bind$133 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$19, "getByRole", [_p$30, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$31 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$95;
        if (_bind$133.$tag === 1) {
          const _ok = _bind$133;
          _tmp$95 = _ok._0;
        } else {
          return _bind$133;
        }
        const _bind$134 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$95, "click", []);
        let _tmp$96;
        if (_bind$134.$tag === 1) {
          const _ok = _bind$134;
          _tmp$96 = _ok._0;
        } else {
          return _bind$134;
        }
        const _bind$135 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$96, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$136 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__26(_cont_param$8, bindings$27, v_assert$27, v_fs$27, v_path$27, v_browser$27, v_route$27, v_viewport$25, v_page$25, v_errors$25, v_panel$22, v_camera$8, v_storage$20, v_saved$21, v_draft$19, v_placed$21, _$27, _bind$132, _bind$131, _cont$26, _err_cont$27));
            let _bind$137;
            if (_bind$136.$tag === 1) {
              const _ok = _bind$136;
              _bind$137 = _ok._0;
            } else {
              const _err$2 = _bind$136;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$137 === undefined) {
              return;
            } else {
              const _Some = _bind$137;
              const _payload = _Some;
              _cont$26(_payload);
              return;
            }
          }
          _err_cont$27(_err);
        }, _err_cont$27);
        let _tmp$97;
        if (_bind$135.$tag === 1) {
          const _ok = _bind$135;
          _tmp$97 = _ok._0;
        } else {
          return _bind$135;
        }
        const _tmp$98 = _tmp$97;
        if (_tmp$98.$tag === 1) {
          const _Some = _tmp$98;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__26(_payload, bindings$27, v_assert$27, v_fs$27, v_path$27, v_browser$27, v_route$27, v_viewport$25, v_page$25, v_errors$25, v_panel$22, v_camera$8, v_storage$20, v_saved$21, v_draft$19, v_placed$21, _$27, _bind$132, _bind$131, _cont$26, _err_cont$27);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 28: {
        const _State_28 = _state$2;
        const _err_cont$28 = _State_28._20;
        const _cont$27 = _State_28._19;
        const _bind$136 = _State_28._18;
        const _bind$137 = _State_28._17;
        const _$28 = _State_28._16;
        const v_placed$22 = _State_28._15;
        const v_draft$20 = _State_28._14;
        const v_saved$22 = _State_28._13;
        const v_storage$21 = _State_28._12;
        const v_camera$9 = _State_28._11;
        const v_panel$23 = _State_28._10;
        const v_errors$26 = _State_28._9;
        const v_page$26 = _State_28._8;
        const v_viewport$26 = _State_28._7;
        const v_route$28 = _State_28._6;
        const v_browser$28 = _State_28._5;
        const v_path$28 = _State_28._4;
        const v_fs$28 = _State_28._3;
        const v_assert$28 = _State_28._2;
        const bindings$28 = _State_28._1;
        const _p$32 = "button";
        const _p$33 = "预览 1 项";
        const _bind$138 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$20, "getByRole", [_p$32, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$33 }], 1))]);
        let _tmp$99;
        if (_bind$138.$tag === 1) {
          const _ok = _bind$138;
          _tmp$99 = _ok._0;
        } else {
          return _bind$138;
        }
        const _bind$139 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$99, "waitFor", []);
        let _tmp$100;
        if (_bind$139.$tag === 1) {
          const _ok = _bind$139;
          _tmp$100 = _ok._0;
        } else {
          return _bind$139;
        }
        const _bind$140 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$100, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$141 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__27(_cont_param$8, bindings$28, v_assert$28, v_fs$28, v_path$28, v_browser$28, v_route$28, v_viewport$26, v_page$26, v_errors$26, v_panel$23, v_camera$9, v_storage$21, v_saved$22, v_draft$20, v_placed$22, _$28, _bind$137, _bind$136, _cont$27, _err_cont$28));
            let _bind$142;
            if (_bind$141.$tag === 1) {
              const _ok = _bind$141;
              _bind$142 = _ok._0;
            } else {
              const _err$2 = _bind$141;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$142 === undefined) {
              return;
            } else {
              const _Some = _bind$142;
              const _payload = _Some;
              _cont$27(_payload);
              return;
            }
          }
          _err_cont$28(_err);
        }, _err_cont$28);
        let _tmp$101;
        if (_bind$140.$tag === 1) {
          const _ok = _bind$140;
          _tmp$101 = _ok._0;
        } else {
          return _bind$140;
        }
        const _tmp$102 = _tmp$101;
        if (_tmp$102.$tag === 1) {
          const _Some = _tmp$102;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__27(_payload, bindings$28, v_assert$28, v_fs$28, v_path$28, v_browser$28, v_route$28, v_viewport$26, v_page$26, v_errors$26, v_panel$23, v_camera$9, v_storage$21, v_saved$22, v_draft$20, v_placed$22, _$28, _bind$137, _bind$136, _cont$27, _err_cont$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 29: {
        const _State_29 = _state$2;
        const _err_cont$29 = _State_29._20;
        const _cont$28 = _State_29._19;
        const _bind$141 = _State_29._18;
        const _bind$142 = _State_29._17;
        const _$29 = _State_29._16;
        const v_placed$23 = _State_29._15;
        const v_draft$21 = _State_29._14;
        const v_saved$23 = _State_29._13;
        const v_storage$22 = _State_29._12;
        const v_camera$10 = _State_29._11;
        const v_panel$24 = _State_29._10;
        const v_errors$27 = _State_29._9;
        const v_page$27 = _State_29._8;
        const v_viewport$27 = _State_29._7;
        const v_route$29 = _State_29._6;
        const v_browser$29 = _State_29._5;
        const v_path$29 = _State_29._4;
        const v_fs$29 = _State_29._3;
        const v_assert$29 = _State_29._2;
        const bindings$29 = _State_29._1;
        const _cont_param$8 = _State_29._0;
        const _bind$143 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$29, "equal", [_cont_param$8, v_saved$23]);
        if (_bind$143.$tag === 1) {
          const _ok = _bind$143;
          _ok._0;
        } else {
          return _bind$143;
        }
        const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page$27, "keyboard");
        const _p$34 = "Control+z";
        const _bind$144 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$103, "press", [_p$34]);
        let _tmp$104;
        if (_bind$144.$tag === 1) {
          const _ok = _bind$144;
          _tmp$104 = _ok._0;
        } else {
          return _bind$144;
        }
        const _bind$145 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$104, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$146 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__28(_cont_param$9, bindings$29, v_assert$29, v_fs$29, v_path$29, v_browser$29, v_route$29, v_viewport$27, v_page$27, v_errors$27, v_panel$24, v_camera$10, v_storage$22, v_saved$23, v_draft$21, v_placed$23, _$29, _bind$142, _bind$141, _cont$28, _err_cont$29));
            let _bind$147;
            if (_bind$146.$tag === 1) {
              const _ok = _bind$146;
              _bind$147 = _ok._0;
            } else {
              const _err$2 = _bind$146;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$147 === undefined) {
              return;
            } else {
              const _Some = _bind$147;
              const _payload = _Some;
              _cont$28(_payload);
              return;
            }
          }
          _err_cont$29(_err);
        }, _err_cont$29);
        let _tmp$105;
        if (_bind$145.$tag === 1) {
          const _ok = _bind$145;
          _tmp$105 = _ok._0;
        } else {
          return _bind$145;
        }
        const _tmp$106 = _tmp$105;
        if (_tmp$106.$tag === 1) {
          const _Some = _tmp$106;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__28(_payload, bindings$29, v_assert$29, v_fs$29, v_path$29, v_browser$29, v_route$29, v_viewport$27, v_page$27, v_errors$27, v_panel$24, v_camera$10, v_storage$22, v_saved$23, v_draft$21, v_placed$23, _$29, _bind$142, _bind$141, _cont$28, _err_cont$29);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _err_cont$30 = _State_30._20;
        const _cont$29 = _State_30._19;
        const _bind$146 = _State_30._18;
        const _bind$147 = _State_30._17;
        const _$30 = _State_30._16;
        const v_placed$24 = _State_30._15;
        const v_draft$22 = _State_30._14;
        const v_saved$24 = _State_30._13;
        const v_storage$23 = _State_30._12;
        const v_camera$11 = _State_30._11;
        const v_panel$25 = _State_30._10;
        const v_errors$28 = _State_30._9;
        const v_page$28 = _State_30._8;
        const v_viewport$28 = _State_30._7;
        const v_route$30 = _State_30._6;
        const v_browser$30 = _State_30._5;
        const v_path$30 = _State_30._4;
        const v_fs$30 = _State_30._3;
        const v_assert$30 = _State_30._2;
        const bindings$30 = _State_30._1;
        const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge3get(v_placed$24, "length");
        const _p$35 = "Two real map clicks must enter the same draft";
        const _bind$148 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$30, "equal", [_tmp$107, 2, _p$35]);
        if (_bind$148.$tag === 1) {
          const _ok = _bind$148;
          _ok._0;
        } else {
          return _bind$148;
        }
        const _bind$149 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_storage$23, []);
        let _tmp$108;
        if (_bind$149.$tag === 1) {
          const _ok = _bind$149;
          _tmp$108 = _ok._0;
        } else {
          return _bind$149;
        }
        const _bind$150 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$108, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$151 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__29(_cont_param$9, bindings$30, v_assert$30, v_fs$30, v_path$30, v_browser$30, v_route$30, v_viewport$28, v_page$28, v_errors$28, v_panel$25, v_camera$11, v_storage$23, v_saved$24, v_draft$22, v_placed$24, _$30, _bind$147, _bind$146, _cont$29, _err_cont$30));
            let _bind$152;
            if (_bind$151.$tag === 1) {
              const _ok = _bind$151;
              _bind$152 = _ok._0;
            } else {
              const _err$2 = _bind$151;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$152 === undefined) {
              return;
            } else {
              const _Some = _bind$152;
              const _payload = _Some;
              _cont$29(_payload);
              return;
            }
          }
          _err_cont$30(_err);
        }, _err_cont$30);
        let _tmp$109;
        if (_bind$150.$tag === 1) {
          const _ok = _bind$150;
          _tmp$109 = _ok._0;
        } else {
          return _bind$150;
        }
        const _tmp$110 = _tmp$109;
        if (_tmp$110.$tag === 1) {
          const _Some = _tmp$110;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__29(_payload, bindings$30, v_assert$30, v_fs$30, v_path$30, v_browser$30, v_route$30, v_viewport$28, v_page$28, v_errors$28, v_panel$25, v_camera$11, v_storage$23, v_saved$24, v_draft$22, v_placed$24, _$30, _bind$147, _bind$146, _cont$29, _err_cont$30);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 31: {
        const _$42$for_31 = _state$2;
        const _err_cont$31 = _$42$for_31._23;
        const _cont$30 = _$42$for_31._22;
        const _bind$151 = _$42$for_31._21;
        const _bind$152 = _$42$for_31._20;
        const _bind$153 = _$42$for_31._19;
        const _bind$154 = _$42$for_31._18;
        const _$31 = _$42$for_31._17;
        const v_placed$25 = _$42$for_31._16;
        const v_draft$23 = _$42$for_31._15;
        const v_point = _$42$for_31._14;
        const v_saved$25 = _$42$for_31._13;
        const v_storage$24 = _$42$for_31._12;
        const v_camera$12 = _$42$for_31._11;
        const v_panel$26 = _$42$for_31._10;
        const v_errors$29 = _$42$for_31._9;
        const v_page$29 = _$42$for_31._8;
        const v_viewport$29 = _$42$for_31._7;
        const v_route$31 = _$42$for_31._6;
        const v_browser$31 = _$42$for_31._5;
        const v_path$31 = _$42$for_31._4;
        const v_fs$31 = _$42$for_31._3;
        const v_assert$31 = _$42$for_31._2;
        const bindings$31 = _$42$for_31._1;
        const _$32 = _$42$for_31._0;
        if (_$32 < _bind$152) {
          const item_3876 = _bind$151[_$32];
          const _bind$155 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$29, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$31, "probes"), "probe7"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cell", _1: item_3876 }, { _0: "point", _1: v_point }], 2))]);
          let _tmp$111;
          if (_bind$155.$tag === 1) {
            const _ok = _bind$155;
            _tmp$111 = _ok._0;
          } else {
            return _bind$155;
          }
          const _bind$156 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$111, (_cont_param$9) => {
            let _err;
            _L$2: {
              const _bind$157 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__34(_cont_param$9, bindings$31, v_assert$31, v_fs$31, v_path$31, v_browser$31, v_route$31, v_viewport$29, v_page$29, v_errors$29, v_panel$26, v_camera$12, v_storage$24, v_saved$25, v_point, v_draft$23, v_placed$25, item_3876, _$31, _bind$154, _bind$153, _$32, _bind$152, _bind$151, _cont$30, _err_cont$31));
              let _bind$158;
              if (_bind$157.$tag === 1) {
                const _ok = _bind$157;
                _bind$158 = _ok._0;
              } else {
                const _err$2 = _bind$157;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$158 === undefined) {
                return;
              } else {
                const _Some = _bind$158;
                const _payload = _Some;
                _cont$30(_payload);
                return;
              }
            }
            _err_cont$31(_err);
          }, _err_cont$31);
          let _tmp$112;
          if (_bind$156.$tag === 1) {
            const _ok = _bind$156;
            _tmp$112 = _ok._0;
          } else {
            return _bind$156;
          }
          const _tmp$113 = _tmp$112;
          if (_tmp$113.$tag === 1) {
            const _Some = _tmp$113;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__34(_payload, bindings$31, v_assert$31, v_fs$31, v_path$31, v_browser$31, v_route$31, v_viewport$29, v_page$29, v_errors$29, v_panel$26, v_camera$12, v_storage$24, v_saved$25, v_point, v_draft$23, v_placed$25, item_3876, _$31, _bind$154, _bind$153, _$32, _bind$152, _bind$151, _cont$30, _err_cont$31);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__30(undefined, bindings$31, v_assert$31, v_fs$31, v_path$31, v_browser$31, v_route$31, v_viewport$29, v_page$29, v_errors$29, v_panel$26, v_camera$12, v_storage$24, v_saved$25, v_draft$23, v_placed$25, _$31, _bind$154, _bind$153, _cont$30, _err_cont$31);
          continue _L;
        }
      }
      case 32: {
        const _State_32 = _state$2;
        const _err_cont$32 = _State_32._25;
        const _cont$31 = _State_32._24;
        const _bind$155 = _State_32._23;
        const _bind$156 = _State_32._22;
        const _$33 = _State_32._21;
        const _bind$157 = _State_32._20;
        const _bind$158 = _State_32._19;
        const _$34 = _State_32._18;
        const v_cell = _State_32._17;
        const v_placed$26 = _State_32._16;
        const v_draft$24 = _State_32._15;
        const v_point$2 = _State_32._14;
        const v_saved$26 = _State_32._13;
        const v_storage$25 = _State_32._12;
        const v_camera$13 = _State_32._11;
        const v_panel$27 = _State_32._10;
        const v_errors$30 = _State_32._9;
        const v_page$30 = _State_32._8;
        const v_viewport$30 = _State_32._7;
        const v_route$32 = _State_32._6;
        const v_browser$32 = _State_32._5;
        const v_path$32 = _State_32._4;
        const v_fs$32 = _State_32._3;
        const v_assert$32 = _State_32._2;
        const bindings$32 = _State_32._1;
        const _cont_param$9 = _State_32._0;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param$9)) {
          const _bind$159 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_placed$26, "push", [v_cell]);
          if (_bind$159.$tag === 1) {
            const _ok = _bind$159;
            _ok._0;
          } else {
            return _bind$159;
          }
        }
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_placed$26, "length"), 2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__30(undefined, bindings$32, v_assert$32, v_fs$32, v_path$32, v_browser$32, v_route$32, v_viewport$30, v_page$30, v_errors$30, v_panel$27, v_camera$13, v_storage$25, v_saved$26, v_draft$24, v_placed$26, _$34, _bind$158, _bind$157, _cont$31, _err_cont$32);
          continue _L;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS6210_2afor__31(_$33 + 1 | 0, bindings$32, v_assert$32, v_fs$32, v_path$32, v_browser$32, v_route$32, v_viewport$30, v_page$30, v_errors$30, v_panel$27, v_camera$13, v_storage$25, v_saved$26, v_point$2, v_draft$24, v_placed$26, _$34, _bind$158, _bind$157, _bind$156, _bind$155, _cont$31, _err_cont$32);
        continue _L;
      }
      case 33: {
        const _State_33 = _state$2;
        const _err_cont$33 = _State_33._25;
        const _cont$32 = _State_33._24;
        const _bind$159 = _State_33._23;
        const _bind$160 = _State_33._22;
        const _$35 = _State_33._21;
        const _bind$161 = _State_33._20;
        const _bind$162 = _State_33._19;
        const _$36 = _State_33._18;
        const v_cell$2 = _State_33._17;
        const v_placed$27 = _State_33._16;
        const v_draft$25 = _State_33._15;
        const v_point$3 = _State_33._14;
        const v_saved$27 = _State_33._13;
        const v_storage$26 = _State_33._12;
        const v_camera$14 = _State_33._11;
        const v_panel$28 = _State_33._10;
        const v_errors$31 = _State_33._9;
        const v_page$31 = _State_33._8;
        const v_viewport$31 = _State_33._7;
        const v_route$33 = _State_33._6;
        const v_browser$33 = _State_33._5;
        const v_path$33 = _State_33._4;
        const v_fs$33 = _State_33._3;
        const v_assert$33 = _State_33._2;
        const bindings$33 = _State_33._1;
        const _p$37 = "button";
        const _p$38 = "预览 ";
        const _tmp$111 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$38, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_placed$27, "length"), 1));
        const _p$39 = " 项";
        const _bind$163 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$25, "getByRole", [_p$37, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$111, _p$39) }], 1))]);
        let v_next;
        if (_bind$163.$tag === 1) {
          const _ok = _bind$163;
          v_next = _ok._0;
        } else {
          return _bind$163;
        }
        const _bind$164 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_next, "isVisible", []);
        let _tmp$112;
        if (_bind$164.$tag === 1) {
          const _ok = _bind$164;
          _tmp$112 = _ok._0;
        } else {
          return _bind$164;
        }
        const _bind$165 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$112, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$166 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__32(_cont_param$10, bindings$33, v_assert$33, v_fs$33, v_path$33, v_browser$33, v_route$33, v_viewport$31, v_page$31, v_errors$31, v_panel$28, v_camera$14, v_storage$26, v_saved$27, v_point$3, v_draft$25, v_placed$27, v_cell$2, _$36, _bind$162, _bind$161, _$35, _bind$160, _bind$159, _cont$32, _err_cont$33));
            let _bind$167;
            if (_bind$166.$tag === 1) {
              const _ok = _bind$166;
              _bind$167 = _ok._0;
            } else {
              const _err$2 = _bind$166;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$167 === undefined) {
              return;
            } else {
              const _Some = _bind$167;
              const _payload = _Some;
              _cont$32(_payload);
              return;
            }
          }
          _err_cont$33(_err);
        }, _err_cont$33);
        let _tmp$113;
        if (_bind$165.$tag === 1) {
          const _ok = _bind$165;
          _tmp$113 = _ok._0;
        } else {
          return _bind$165;
        }
        const _tmp$114 = _tmp$113;
        if (_tmp$114.$tag === 1) {
          const _Some = _tmp$114;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__32(_payload, bindings$33, v_assert$33, v_fs$33, v_path$33, v_browser$33, v_route$33, v_viewport$31, v_page$31, v_errors$31, v_panel$28, v_camera$14, v_storage$26, v_saved$27, v_point$3, v_draft$25, v_placed$27, v_cell$2, _$36, _bind$162, _bind$161, _$35, _bind$160, _bind$159, _cont$32, _err_cont$33);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 34: {
        const _State_34 = _state$2;
        const _err_cont$34 = _State_34._25;
        const _cont$33 = _State_34._24;
        const _bind$166 = _State_34._23;
        const _bind$167 = _State_34._22;
        const _$37 = _State_34._21;
        const _bind$168 = _State_34._20;
        const _bind$169 = _State_34._19;
        const _$38 = _State_34._18;
        const v_cell$3 = _State_34._17;
        const v_placed$28 = _State_34._16;
        const v_draft$26 = _State_34._15;
        const v_point$4 = _State_34._14;
        const v_saved$28 = _State_34._13;
        const v_storage$27 = _State_34._12;
        const v_camera$15 = _State_34._11;
        const v_panel$29 = _State_34._10;
        const v_errors$32 = _State_34._9;
        const v_page$32 = _State_34._8;
        const v_viewport$32 = _State_34._7;
        const v_route$34 = _State_34._6;
        const v_browser$34 = _State_34._5;
        const v_path$34 = _State_34._4;
        const v_fs$34 = _State_34._3;
        const v_assert$34 = _State_34._2;
        const bindings$34 = _State_34._1;
        const _bind$170 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_page$32, "mouse"), "click", [_M0FP36vectie14moontown_2dweb6bridge3get(v_point$4, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_point$4, "y")]);
        let _tmp$115;
        if (_bind$170.$tag === 1) {
          const _ok = _bind$170;
          _tmp$115 = _ok._0;
        } else {
          return _bind$170;
        }
        const _bind$171 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$115, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$172 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__33(_cont_param$10, bindings$34, v_assert$34, v_fs$34, v_path$34, v_browser$34, v_route$34, v_viewport$32, v_page$32, v_errors$32, v_panel$29, v_camera$15, v_storage$27, v_saved$28, v_point$4, v_draft$26, v_placed$28, v_cell$3, _$38, _bind$169, _bind$168, _$37, _bind$167, _bind$166, _cont$33, _err_cont$34));
            let _bind$173;
            if (_bind$172.$tag === 1) {
              const _ok = _bind$172;
              _bind$173 = _ok._0;
            } else {
              const _err$2 = _bind$172;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$173 === undefined) {
              return;
            } else {
              const _Some = _bind$173;
              const _payload = _Some;
              _cont$33(_payload);
              return;
            }
          }
          _err_cont$34(_err);
        }, _err_cont$34);
        let _tmp$116;
        if (_bind$171.$tag === 1) {
          const _ok = _bind$171;
          _tmp$116 = _ok._0;
        } else {
          return _bind$171;
        }
        const _tmp$117 = _tmp$116;
        if (_tmp$117.$tag === 1) {
          const _Some = _tmp$117;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__33(_payload, bindings$34, v_assert$34, v_fs$34, v_path$34, v_browser$34, v_route$34, v_viewport$32, v_page$32, v_errors$32, v_panel$29, v_camera$15, v_storage$27, v_saved$28, v_point$4, v_draft$26, v_placed$28, v_cell$3, _$38, _bind$169, _bind$168, _$37, _bind$167, _bind$166, _cont$33, _err_cont$34);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 35: {
        const _State_35 = _state$2;
        const _err_cont$35 = _State_35._20;
        const _cont$34 = _State_35._19;
        const _bind$172 = _State_35._18;
        const _bind$173 = _State_35._17;
        const _$39 = _State_35._16;
        const v_draft$27 = _State_35._15;
        const v_point$5 = _State_35._14;
        const v_saved$29 = _State_35._13;
        const v_storage$28 = _State_35._12;
        const v_camera$16 = _State_35._11;
        const v_panel$30 = _State_35._10;
        const v_errors$33 = _State_35._9;
        const v_page$33 = _State_35._8;
        const v_viewport$33 = _State_35._7;
        const v_route$35 = _State_35._6;
        const v_browser$35 = _State_35._5;
        const v_path$35 = _State_35._4;
        const v_fs$35 = _State_35._3;
        const v_assert$35 = _State_35._2;
        const bindings$35 = _State_35._1;
        const _cont_param$10 = _State_35._0;
        const v_placed$29 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _bind$174 = _M0FP36vectie14moontown_2dweb6bridge7entries(_cont_param$10);
        const _bind$175 = _bind$174.len;
        const _bind$176 = _bind$174.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS6210_2afor__31(0, bindings$35, v_assert$35, v_fs$35, v_path$35, v_browser$35, v_route$35, v_viewport$33, v_page$33, v_errors$33, v_panel$30, v_camera$16, v_storage$28, v_saved$29, v_point$5, v_draft$27, v_placed$29, _$39, _bind$173, _bind$172, _bind$175, _bind$176, _cont$34, _err_cont$35);
        continue _L;
      }
      case 36: {
        const _State_36 = _state$2;
        const _err_cont$36 = _State_36._20;
        const _cont$35 = _State_36._19;
        const _bind$177 = _State_36._18;
        const _bind$178 = _State_36._17;
        const _$40 = _State_36._16;
        const v_draft$28 = _State_36._15;
        const v_point$6 = _State_36._14;
        const v_saved$30 = _State_36._13;
        const v_storage$29 = _State_36._12;
        const v_camera$17 = _State_36._11;
        const v_panel$31 = _State_36._10;
        const v_errors$34 = _State_36._9;
        const v_page$34 = _State_36._8;
        const v_viewport$34 = _State_36._7;
        const v_route$36 = _State_36._6;
        const v_browser$36 = _State_36._5;
        const v_path$36 = _State_36._4;
        const v_fs$36 = _State_36._3;
        const v_assert$36 = _State_36._2;
        const bindings$36 = _State_36._1;
        const _bind$179 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$34, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$36, "probes"), "probe6")]);
        let _tmp$118;
        if (_bind$179.$tag === 1) {
          const _ok = _bind$179;
          _tmp$118 = _ok._0;
        } else {
          return _bind$179;
        }
        const _bind$180 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$118, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$181 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__35(_cont_param$11, bindings$36, v_assert$36, v_fs$36, v_path$36, v_browser$36, v_route$36, v_viewport$34, v_page$34, v_errors$34, v_panel$31, v_camera$17, v_storage$29, v_saved$30, v_point$6, v_draft$28, _$40, _bind$178, _bind$177, _cont$35, _err_cont$36));
            let _bind$182;
            if (_bind$181.$tag === 1) {
              const _ok = _bind$181;
              _bind$182 = _ok._0;
            } else {
              const _err$2 = _bind$181;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$182 === undefined) {
              return;
            } else {
              const _Some = _bind$182;
              const _payload = _Some;
              _cont$35(_payload);
              return;
            }
          }
          _err_cont$36(_err);
        }, _err_cont$36);
        let _tmp$119;
        if (_bind$180.$tag === 1) {
          const _ok = _bind$180;
          _tmp$119 = _ok._0;
        } else {
          return _bind$180;
        }
        const _tmp$120 = _tmp$119;
        if (_tmp$120.$tag === 1) {
          const _Some = _tmp$120;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__35(_payload, bindings$36, v_assert$36, v_fs$36, v_path$36, v_browser$36, v_route$36, v_viewport$34, v_page$34, v_errors$34, v_panel$31, v_camera$17, v_storage$29, v_saved$30, v_point$6, v_draft$28, _$40, _bind$178, _bind$177, _cont$35, _err_cont$36);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 37: {
        const _State_37 = _state$2;
        const _err_cont$37 = _State_37._20;
        const _cont$36 = _State_37._19;
        const _bind$181 = _State_37._18;
        const _bind$182 = _State_37._17;
        const _$41 = _State_37._16;
        const v_draft$29 = _State_37._15;
        const v_point$7 = _State_37._14;
        const v_saved$31 = _State_37._13;
        const v_storage$30 = _State_37._12;
        const v_camera$18 = _State_37._11;
        const v_panel$32 = _State_37._10;
        const v_errors$35 = _State_37._9;
        const v_page$35 = _State_37._8;
        const v_viewport$35 = _State_37._7;
        const v_route$37 = _State_37._6;
        const v_browser$37 = _State_37._5;
        const v_path$37 = _State_37._4;
        const v_fs$37 = _State_37._3;
        const v_assert$37 = _State_37._2;
        const bindings$37 = _State_37._1;
        const _p$40 = "button";
        const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$41 = "^铺路";
        const _p$42 = "";
        const _bind$183 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$35, "getByRole", [_p$40, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$121, [_p$41, _p$42]) }], 1))]);
        let _tmp$122;
        if (_bind$183.$tag === 1) {
          const _ok = _bind$183;
          _tmp$122 = _ok._0;
        } else {
          return _bind$183;
        }
        const _bind$184 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$122, "click", []);
        let _tmp$123;
        if (_bind$184.$tag === 1) {
          const _ok = _bind$184;
          _tmp$123 = _ok._0;
        } else {
          return _bind$184;
        }
        const _bind$185 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$123, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$186 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__36(_cont_param$11, bindings$37, v_assert$37, v_fs$37, v_path$37, v_browser$37, v_route$37, v_viewport$35, v_page$35, v_errors$35, v_panel$32, v_camera$18, v_storage$30, v_saved$31, v_point$7, v_draft$29, _$41, _bind$182, _bind$181, _cont$36, _err_cont$37));
            let _bind$187;
            if (_bind$186.$tag === 1) {
              const _ok = _bind$186;
              _bind$187 = _ok._0;
            } else {
              const _err$2 = _bind$186;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$187 === undefined) {
              return;
            } else {
              const _Some = _bind$187;
              const _payload = _Some;
              _cont$36(_payload);
              return;
            }
          }
          _err_cont$37(_err);
        }, _err_cont$37);
        let _tmp$124;
        if (_bind$185.$tag === 1) {
          const _ok = _bind$185;
          _tmp$124 = _ok._0;
        } else {
          return _bind$185;
        }
        const _tmp$125 = _tmp$124;
        if (_tmp$125.$tag === 1) {
          const _Some = _tmp$125;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__36(_payload, bindings$37, v_assert$37, v_fs$37, v_path$37, v_browser$37, v_route$37, v_viewport$35, v_page$35, v_errors$35, v_panel$32, v_camera$18, v_storage$30, v_saved$31, v_point$7, v_draft$29, _$41, _bind$182, _bind$181, _cont$36, _err_cont$37);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 38: {
        const _State_38 = _state$2;
        const _err_cont$38 = _State_38._20;
        const _cont$37 = _State_38._19;
        const _bind$186 = _State_38._18;
        const _bind$187 = _State_38._17;
        const _$42 = _State_38._16;
        const v_draft$30 = _State_38._15;
        const v_point$8 = _State_38._14;
        const v_saved$32 = _State_38._13;
        const v_storage$31 = _State_38._12;
        const v_camera$19 = _State_38._11;
        const v_panel$33 = _State_38._10;
        const v_errors$36 = _State_38._9;
        const v_page$36 = _State_38._8;
        const v_viewport$36 = _State_38._7;
        const v_route$38 = _State_38._6;
        const v_browser$38 = _State_38._5;
        const v_path$38 = _State_38._4;
        const v_fs$38 = _State_38._3;
        const v_assert$38 = _State_38._2;
        const bindings$38 = _State_38._1;
        const _cont_param$11 = _State_38._0;
        const _bind$188 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$38, "ok", [_cont_param$11]);
        if (_bind$188.$tag === 1) {
          const _ok = _bind$188;
          _ok._0;
        } else {
          return _bind$188;
        }
        const _p$43 = "button";
        const _p$44 = "多选";
        const _bind$189 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$30, "getByRole", [_p$43, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$44 }], 1))]);
        let _tmp$126;
        if (_bind$189.$tag === 1) {
          const _ok = _bind$189;
          _tmp$126 = _ok._0;
        } else {
          return _bind$189;
        }
        const _bind$190 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$126, "click", []);
        let _tmp$127;
        if (_bind$190.$tag === 1) {
          const _ok = _bind$190;
          _tmp$127 = _ok._0;
        } else {
          return _bind$190;
        }
        const _bind$191 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$127, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$192 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__37(_cont_param$12, bindings$38, v_assert$38, v_fs$38, v_path$38, v_browser$38, v_route$38, v_viewport$36, v_page$36, v_errors$36, v_panel$33, v_camera$19, v_storage$31, v_saved$32, v_point$8, v_draft$30, _$42, _bind$187, _bind$186, _cont$37, _err_cont$38));
            let _bind$193;
            if (_bind$192.$tag === 1) {
              const _ok = _bind$192;
              _bind$193 = _ok._0;
            } else {
              const _err$2 = _bind$192;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$193 === undefined) {
              return;
            } else {
              const _Some = _bind$193;
              const _payload = _Some;
              _cont$37(_payload);
              return;
            }
          }
          _err_cont$38(_err);
        }, _err_cont$38);
        let _tmp$128;
        if (_bind$191.$tag === 1) {
          const _ok = _bind$191;
          _tmp$128 = _ok._0;
        } else {
          return _bind$191;
        }
        const _tmp$129 = _tmp$128;
        if (_tmp$129.$tag === 1) {
          const _Some = _tmp$129;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__37(_payload, bindings$38, v_assert$38, v_fs$38, v_path$38, v_browser$38, v_route$38, v_viewport$36, v_page$36, v_errors$36, v_panel$33, v_camera$19, v_storage$31, v_saved$32, v_point$8, v_draft$30, _$42, _bind$187, _bind$186, _cont$37, _err_cont$38);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 39: {
        const _State_39 = _state$2;
        const _err_cont$39 = _State_39._20;
        const _cont$38 = _State_39._19;
        const _bind$192 = _State_39._18;
        const _bind$193 = _State_39._17;
        const _$43 = _State_39._16;
        const v_draft$31 = _State_39._15;
        const v_point$9 = _State_39._14;
        const v_saved$33 = _State_39._13;
        const v_storage$32 = _State_39._12;
        const v_camera$20 = _State_39._11;
        const v_panel$34 = _State_39._10;
        const v_errors$37 = _State_39._9;
        const v_page$37 = _State_39._8;
        const v_viewport$37 = _State_39._7;
        const v_route$39 = _State_39._6;
        const v_browser$39 = _State_39._5;
        const v_path$39 = _State_39._4;
        const v_fs$39 = _State_39._3;
        const v_assert$39 = _State_39._2;
        const bindings$39 = _State_39._1;
        const _p$45 = "button";
        const _p$46 = "移动";
        const _bind$194 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$31, "getByRole", [_p$45, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$46 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$130;
        if (_bind$194.$tag === 1) {
          const _ok = _bind$194;
          _tmp$130 = _ok._0;
        } else {
          return _bind$194;
        }
        const _bind$195 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$130, "isDisabled", []);
        let _tmp$131;
        if (_bind$195.$tag === 1) {
          const _ok = _bind$195;
          _tmp$131 = _ok._0;
        } else {
          return _bind$195;
        }
        const _bind$196 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$131, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$197 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__38(_cont_param$12, bindings$39, v_assert$39, v_fs$39, v_path$39, v_browser$39, v_route$39, v_viewport$37, v_page$37, v_errors$37, v_panel$34, v_camera$20, v_storage$32, v_saved$33, v_point$9, v_draft$31, _$43, _bind$193, _bind$192, _cont$38, _err_cont$39));
            let _bind$198;
            if (_bind$197.$tag === 1) {
              const _ok = _bind$197;
              _bind$198 = _ok._0;
            } else {
              const _err$2 = _bind$197;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$198 === undefined) {
              return;
            } else {
              const _Some = _bind$198;
              const _payload = _Some;
              _cont$38(_payload);
              return;
            }
          }
          _err_cont$39(_err);
        }, _err_cont$39);
        let _tmp$132;
        if (_bind$196.$tag === 1) {
          const _ok = _bind$196;
          _tmp$132 = _ok._0;
        } else {
          return _bind$196;
        }
        const _tmp$133 = _tmp$132;
        if (_tmp$133.$tag === 1) {
          const _Some = _tmp$133;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__38(_payload, bindings$39, v_assert$39, v_fs$39, v_path$39, v_browser$39, v_route$39, v_viewport$37, v_page$37, v_errors$37, v_panel$34, v_camera$20, v_storage$32, v_saved$33, v_point$9, v_draft$31, _$43, _bind$193, _bind$192, _cont$38, _err_cont$39);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 40: {
        const _State_40 = _state$2;
        const _err_cont$40 = _State_40._20;
        const _cont$39 = _State_40._19;
        const _bind$197 = _State_40._18;
        const _bind$198 = _State_40._17;
        const _$44 = _State_40._16;
        const v_draft$32 = _State_40._15;
        const v_point$10 = _State_40._14;
        const v_saved$34 = _State_40._13;
        const v_storage$33 = _State_40._12;
        const v_camera$21 = _State_40._11;
        const v_panel$35 = _State_40._10;
        const v_errors$38 = _State_40._9;
        const v_page$38 = _State_40._8;
        const v_viewport$38 = _State_40._7;
        const v_route$40 = _State_40._6;
        const v_browser$40 = _State_40._5;
        const v_path$40 = _State_40._4;
        const v_fs$40 = _State_40._3;
        const v_assert$40 = _State_40._2;
        const bindings$40 = _State_40._1;
        const _cont_param$12 = _State_40._0;
        const _bind$199 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$40, "equal", [_cont_param$12, v_saved$34]);
        if (_bind$199.$tag === 1) {
          const _ok = _bind$199;
          _ok._0;
        } else {
          return _bind$199;
        }
        const _p$47 = "button";
        const _p$48 = "多选";
        const _bind$200 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$32, "getByRole", [_p$47, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$48 }], 1))]);
        let _tmp$134;
        if (_bind$200.$tag === 1) {
          const _ok = _bind$200;
          _tmp$134 = _ok._0;
        } else {
          return _bind$200;
        }
        const _bind$201 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$134, "click", []);
        let _tmp$135;
        if (_bind$201.$tag === 1) {
          const _ok = _bind$201;
          _tmp$135 = _ok._0;
        } else {
          return _bind$201;
        }
        const _bind$202 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$135, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$203 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__39(_cont_param$13, bindings$40, v_assert$40, v_fs$40, v_path$40, v_browser$40, v_route$40, v_viewport$38, v_page$38, v_errors$38, v_panel$35, v_camera$21, v_storage$33, v_saved$34, v_point$10, v_draft$32, _$44, _bind$198, _bind$197, _cont$39, _err_cont$40));
            let _bind$204;
            if (_bind$203.$tag === 1) {
              const _ok = _bind$203;
              _bind$204 = _ok._0;
            } else {
              const _err$2 = _bind$203;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$204 === undefined) {
              return;
            } else {
              const _Some = _bind$204;
              const _payload = _Some;
              _cont$39(_payload);
              return;
            }
          }
          _err_cont$40(_err);
        }, _err_cont$40);
        let _tmp$136;
        if (_bind$202.$tag === 1) {
          const _ok = _bind$202;
          _tmp$136 = _ok._0;
        } else {
          return _bind$202;
        }
        const _tmp$137 = _tmp$136;
        if (_tmp$137.$tag === 1) {
          const _Some = _tmp$137;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__39(_payload, bindings$40, v_assert$40, v_fs$40, v_path$40, v_browser$40, v_route$40, v_viewport$38, v_page$38, v_errors$38, v_panel$35, v_camera$21, v_storage$33, v_saved$34, v_point$10, v_draft$32, _$44, _bind$198, _bind$197, _cont$39, _err_cont$40);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 41: {
        const _State_41 = _state$2;
        const _err_cont$41 = _State_41._20;
        const _cont$40 = _State_41._19;
        const _bind$203 = _State_41._18;
        const _bind$204 = _State_41._17;
        const _$45 = _State_41._16;
        const v_draft$33 = _State_41._15;
        const v_point$11 = _State_41._14;
        const v_saved$35 = _State_41._13;
        const v_storage$34 = _State_41._12;
        const v_camera$22 = _State_41._11;
        const v_panel$36 = _State_41._10;
        const v_errors$39 = _State_41._9;
        const v_page$39 = _State_41._8;
        const v_viewport$39 = _State_41._7;
        const v_route$41 = _State_41._6;
        const v_browser$41 = _State_41._5;
        const v_path$41 = _State_41._4;
        const v_fs$41 = _State_41._3;
        const v_assert$41 = _State_41._2;
        const bindings$41 = _State_41._1;
        const _cont_param$13 = _State_41._0;
        const _bind$205 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$41, "equal", [_cont_param$13, true]);
        if (_bind$205.$tag === 1) {
          const _ok = _bind$205;
          _ok._0;
        } else {
          return _bind$205;
        }
        const _bind$206 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_storage$34, []);
        let _tmp$138;
        if (_bind$206.$tag === 1) {
          const _ok = _bind$206;
          _tmp$138 = _ok._0;
        } else {
          return _bind$206;
        }
        const _bind$207 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$138, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$208 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__40(_cont_param$14, bindings$41, v_assert$41, v_fs$41, v_path$41, v_browser$41, v_route$41, v_viewport$39, v_page$39, v_errors$39, v_panel$36, v_camera$22, v_storage$34, v_saved$35, v_point$11, v_draft$33, _$45, _bind$204, _bind$203, _cont$40, _err_cont$41));
            let _bind$209;
            if (_bind$208.$tag === 1) {
              const _ok = _bind$208;
              _bind$209 = _ok._0;
            } else {
              const _err$2 = _bind$208;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$209 === undefined) {
              return;
            } else {
              const _Some = _bind$209;
              const _payload = _Some;
              _cont$40(_payload);
              return;
            }
          }
          _err_cont$41(_err);
        }, _err_cont$41);
        let _tmp$139;
        if (_bind$207.$tag === 1) {
          const _ok = _bind$207;
          _tmp$139 = _ok._0;
        } else {
          return _bind$207;
        }
        const _tmp$140 = _tmp$139;
        if (_tmp$140.$tag === 1) {
          const _Some = _tmp$140;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__40(_payload, bindings$41, v_assert$41, v_fs$41, v_path$41, v_browser$41, v_route$41, v_viewport$39, v_page$39, v_errors$39, v_panel$36, v_camera$22, v_storage$34, v_saved$35, v_point$11, v_draft$33, _$45, _bind$204, _bind$203, _cont$40, _err_cont$41);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 42: {
        const _State_42 = _state$2;
        const _err_cont$42 = _State_42._20;
        const _cont$41 = _State_42._19;
        const _bind$208 = _State_42._18;
        const _bind$209 = _State_42._17;
        const _$46 = _State_42._16;
        const v_draft$34 = _State_42._15;
        const v_point$12 = _State_42._14;
        const v_saved$36 = _State_42._13;
        const v_storage$35 = _State_42._12;
        const v_camera$23 = _State_42._11;
        const v_panel$37 = _State_42._10;
        const v_errors$40 = _State_42._9;
        const v_page$40 = _State_42._8;
        const v_viewport$40 = _State_42._7;
        const v_route$42 = _State_42._6;
        const v_browser$42 = _State_42._5;
        const v_path$42 = _State_42._4;
        const v_fs$42 = _State_42._3;
        const v_assert$42 = _State_42._2;
        const bindings$42 = _State_42._1;
        const _cont_param$14 = _State_42._0;
        const _tmp$141 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$49 = "不在能源谷范围";
        const _p$50 = "";
        const _bind$210 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$42, "match", [_cont_param$14, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$141, [_p$49, _p$50])]);
        if (_bind$210.$tag === 1) {
          const _ok = _bind$210;
          _ok._0;
        } else {
          return _bind$210;
        }
        const _p$51 = "button";
        const _p$52 = "预览 0 项";
        const _bind$211 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$34, "getByRole", [_p$51, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$52 }], 1))]);
        let _tmp$142;
        if (_bind$211.$tag === 1) {
          const _ok = _bind$211;
          _tmp$142 = _ok._0;
        } else {
          return _bind$211;
        }
        const _bind$212 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$142, "isDisabled", []);
        let _tmp$143;
        if (_bind$212.$tag === 1) {
          const _ok = _bind$212;
          _tmp$143 = _ok._0;
        } else {
          return _bind$212;
        }
        const _bind$213 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$143, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$214 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__41(_cont_param$15, bindings$42, v_assert$42, v_fs$42, v_path$42, v_browser$42, v_route$42, v_viewport$40, v_page$40, v_errors$40, v_panel$37, v_camera$23, v_storage$35, v_saved$36, v_point$12, v_draft$34, _$46, _bind$209, _bind$208, _cont$41, _err_cont$42));
            let _bind$215;
            if (_bind$214.$tag === 1) {
              const _ok = _bind$214;
              _bind$215 = _ok._0;
            } else {
              const _err$2 = _bind$214;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$215 === undefined) {
              return;
            } else {
              const _Some = _bind$215;
              const _payload = _Some;
              _cont$41(_payload);
              return;
            }
          }
          _err_cont$42(_err);
        }, _err_cont$42);
        let _tmp$144;
        if (_bind$213.$tag === 1) {
          const _ok = _bind$213;
          _tmp$144 = _ok._0;
        } else {
          return _bind$213;
        }
        const _tmp$145 = _tmp$144;
        if (_tmp$145.$tag === 1) {
          const _Some = _tmp$145;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__41(_payload, bindings$42, v_assert$42, v_fs$42, v_path$42, v_browser$42, v_route$42, v_viewport$40, v_page$40, v_errors$40, v_panel$37, v_camera$23, v_storage$35, v_saved$36, v_point$12, v_draft$34, _$46, _bind$209, _bind$208, _cont$41, _err_cont$42);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 43: {
        const _State_43 = _state$2;
        const _err_cont$43 = _State_43._20;
        const _cont$42 = _State_43._19;
        const _bind$214 = _State_43._18;
        const _bind$215 = _State_43._17;
        const _$47 = _State_43._16;
        const v_draft$35 = _State_43._15;
        const v_point$13 = _State_43._14;
        const v_saved$37 = _State_43._13;
        const v_storage$36 = _State_43._12;
        const v_camera$24 = _State_43._11;
        const v_panel$38 = _State_43._10;
        const v_errors$41 = _State_43._9;
        const v_page$41 = _State_43._8;
        const v_viewport$41 = _State_43._7;
        const v_route$43 = _State_43._6;
        const v_browser$43 = _State_43._5;
        const v_path$43 = _State_43._4;
        const v_fs$43 = _State_43._3;
        const v_assert$43 = _State_43._2;
        const bindings$43 = _State_43._1;
        const _p$53 = "alert";
        const _bind$216 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$35, "getByRole", [_p$53]);
        let _tmp$146;
        if (_bind$216.$tag === 1) {
          const _ok = _bind$216;
          _tmp$146 = _ok._0;
        } else {
          return _bind$216;
        }
        const _bind$217 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$146, "textContent", []);
        let _tmp$147;
        if (_bind$217.$tag === 1) {
          const _ok = _bind$217;
          _tmp$147 = _ok._0;
        } else {
          return _bind$217;
        }
        const _bind$218 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$147, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$219 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__42(_cont_param$15, bindings$43, v_assert$43, v_fs$43, v_path$43, v_browser$43, v_route$43, v_viewport$41, v_page$41, v_errors$41, v_panel$38, v_camera$24, v_storage$36, v_saved$37, v_point$13, v_draft$35, _$47, _bind$215, _bind$214, _cont$42, _err_cont$43));
            let _bind$220;
            if (_bind$219.$tag === 1) {
              const _ok = _bind$219;
              _bind$220 = _ok._0;
            } else {
              const _err$2 = _bind$219;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$220 === undefined) {
              return;
            } else {
              const _Some = _bind$220;
              const _payload = _Some;
              _cont$42(_payload);
              return;
            }
          }
          _err_cont$43(_err);
        }, _err_cont$43);
        let _tmp$148;
        if (_bind$218.$tag === 1) {
          const _ok = _bind$218;
          _tmp$148 = _ok._0;
        } else {
          return _bind$218;
        }
        const _tmp$149 = _tmp$148;
        if (_tmp$149.$tag === 1) {
          const _Some = _tmp$149;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__42(_payload, bindings$43, v_assert$43, v_fs$43, v_path$43, v_browser$43, v_route$43, v_viewport$41, v_page$41, v_errors$41, v_panel$38, v_camera$24, v_storage$36, v_saved$37, v_point$13, v_draft$35, _$47, _bind$215, _bind$214, _cont$42, _err_cont$43);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 44: {
        const _State_44 = _state$2;
        const _err_cont$44 = _State_44._19;
        const _cont$43 = _State_44._18;
        const _bind$219 = _State_44._17;
        const _bind$220 = _State_44._16;
        const _$48 = _State_44._15;
        const v_point$14 = _State_44._14;
        const v_saved$38 = _State_44._13;
        const v_storage$37 = _State_44._12;
        const v_camera$25 = _State_44._11;
        const v_panel$39 = _State_44._10;
        const v_errors$42 = _State_44._9;
        const v_page$42 = _State_44._8;
        const v_viewport$42 = _State_44._7;
        const v_route$44 = _State_44._6;
        const v_browser$44 = _State_44._5;
        const v_path$44 = _State_44._4;
        const v_fs$44 = _State_44._3;
        const v_assert$44 = _State_44._2;
        const bindings$44 = _State_44._1;
        const _p$54 = "region";
        const _p$55 = "编辑草稿";
        const _bind$221 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel$39, "getByRole", [_p$54, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$55 }], 1))]);
        let v_draft$36;
        if (_bind$221.$tag === 1) {
          const _ok = _bind$221;
          v_draft$36 = _ok._0;
        } else {
          return _bind$221;
        }
        const _bind$222 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_draft$36, "waitFor", []);
        let _tmp$150;
        if (_bind$222.$tag === 1) {
          const _ok = _bind$222;
          _tmp$150 = _ok._0;
        } else {
          return _bind$222;
        }
        const _bind$223 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$150, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$224 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__43(_cont_param$15, bindings$44, v_assert$44, v_fs$44, v_path$44, v_browser$44, v_route$44, v_viewport$42, v_page$42, v_errors$42, v_panel$39, v_camera$25, v_storage$37, v_saved$38, v_point$14, v_draft$36, _$48, _bind$220, _bind$219, _cont$43, _err_cont$44));
            let _bind$225;
            if (_bind$224.$tag === 1) {
              const _ok = _bind$224;
              _bind$225 = _ok._0;
            } else {
              const _err$2 = _bind$224;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$225 === undefined) {
              return;
            } else {
              const _Some = _bind$225;
              const _payload = _Some;
              _cont$43(_payload);
              return;
            }
          }
          _err_cont$44(_err);
        }, _err_cont$44);
        let _tmp$151;
        if (_bind$223.$tag === 1) {
          const _ok = _bind$223;
          _tmp$151 = _ok._0;
        } else {
          return _bind$223;
        }
        const _tmp$152 = _tmp$151;
        if (_tmp$152.$tag === 1) {
          const _Some = _tmp$152;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__43(_payload, bindings$44, v_assert$44, v_fs$44, v_path$44, v_browser$44, v_route$44, v_viewport$42, v_page$42, v_errors$42, v_panel$39, v_camera$25, v_storage$37, v_saved$38, v_point$14, v_draft$36, _$48, _bind$220, _bind$219, _cont$43, _err_cont$44);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 45: {
        const _State_45 = _state$2;
        const _err_cont$45 = _State_45._18;
        const _cont$44 = _State_45._17;
        const _bind$224 = _State_45._16;
        const _bind$225 = _State_45._15;
        const _$49 = _State_45._14;
        const v_saved$39 = _State_45._13;
        const v_storage$38 = _State_45._12;
        const v_camera$26 = _State_45._11;
        const v_panel$40 = _State_45._10;
        const v_errors$43 = _State_45._9;
        const v_page$43 = _State_45._8;
        const v_viewport$43 = _State_45._7;
        const v_route$45 = _State_45._6;
        const v_browser$45 = _State_45._5;
        const v_path$45 = _State_45._4;
        const v_fs$45 = _State_45._3;
        const v_assert$45 = _State_45._2;
        const bindings$45 = _State_45._1;
        const _cont_param$15 = _State_45._0;
        const _p$56 = "The editor must leave the canvas available";
        const _bind$226 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$45, "ok", [_cont_param$15, _p$56]);
        if (_bind$226.$tag === 1) {
          const _ok = _bind$226;
          _ok._0;
        } else {
          return _bind$226;
        }
        const _bind$227 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_page$43, "mouse"), "click", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$15, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$15, "y")]);
        let _tmp$153;
        if (_bind$227.$tag === 1) {
          const _ok = _bind$227;
          _tmp$153 = _ok._0;
        } else {
          return _bind$227;
        }
        const _bind$228 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$153, (_cont_param$16) => {
          let _err;
          _L$2: {
            const _bind$229 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__44(_cont_param$16, bindings$45, v_assert$45, v_fs$45, v_path$45, v_browser$45, v_route$45, v_viewport$43, v_page$43, v_errors$43, v_panel$40, v_camera$26, v_storage$38, v_saved$39, _cont_param$15, _$49, _bind$225, _bind$224, _cont$44, _err_cont$45));
            let _bind$230;
            if (_bind$229.$tag === 1) {
              const _ok = _bind$229;
              _bind$230 = _ok._0;
            } else {
              const _err$2 = _bind$229;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$230 === undefined) {
              return;
            } else {
              const _Some = _bind$230;
              const _payload = _Some;
              _cont$44(_payload);
              return;
            }
          }
          _err_cont$45(_err);
        }, _err_cont$45);
        let _tmp$154;
        if (_bind$228.$tag === 1) {
          const _ok = _bind$228;
          _tmp$154 = _ok._0;
        } else {
          return _bind$228;
        }
        const _tmp$155 = _tmp$154;
        if (_tmp$155.$tag === 1) {
          const _Some = _tmp$155;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__44(_payload, bindings$45, v_assert$45, v_fs$45, v_path$45, v_browser$45, v_route$45, v_viewport$43, v_page$43, v_errors$43, v_panel$40, v_camera$26, v_storage$38, v_saved$39, _cont_param$15, _$49, _bind$225, _bind$224, _cont$44, _err_cont$45);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 46: {
        const _State_46 = _state$2;
        const _err_cont$46 = _State_46._17;
        const _cont$45 = _State_46._16;
        const _bind$229 = _State_46._15;
        const _bind$230 = _State_46._14;
        const _$50 = _State_46._13;
        const v_storage$39 = _State_46._12;
        const v_camera$27 = _State_46._11;
        const v_panel$41 = _State_46._10;
        const v_errors$44 = _State_46._9;
        const v_page$44 = _State_46._8;
        const v_viewport$44 = _State_46._7;
        const v_route$46 = _State_46._6;
        const v_browser$46 = _State_46._5;
        const v_path$46 = _State_46._4;
        const v_fs$46 = _State_46._3;
        const v_assert$46 = _State_46._2;
        const bindings$46 = _State_46._1;
        const _cont_param$16 = _State_46._0;
        const _bind$231 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$44, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$46, "probes"), "probe5")]);
        let _tmp$156;
        if (_bind$231.$tag === 1) {
          const _ok = _bind$231;
          _tmp$156 = _ok._0;
        } else {
          return _bind$231;
        }
        const _bind$232 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$156, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$233 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__45(_cont_param$17, bindings$46, v_assert$46, v_fs$46, v_path$46, v_browser$46, v_route$46, v_viewport$44, v_page$44, v_errors$44, v_panel$41, v_camera$27, v_storage$39, _cont_param$16, _$50, _bind$230, _bind$229, _cont$45, _err_cont$46));
            let _bind$234;
            if (_bind$233.$tag === 1) {
              const _ok = _bind$233;
              _bind$234 = _ok._0;
            } else {
              const _err$2 = _bind$233;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$234 === undefined) {
              return;
            } else {
              const _Some = _bind$234;
              const _payload = _Some;
              _cont$45(_payload);
              return;
            }
          }
          _err_cont$46(_err);
        }, _err_cont$46);
        let _tmp$157;
        if (_bind$232.$tag === 1) {
          const _ok = _bind$232;
          _tmp$157 = _ok._0;
        } else {
          return _bind$232;
        }
        const _tmp$158 = _tmp$157;
        if (_tmp$158.$tag === 1) {
          const _Some = _tmp$158;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__45(_payload, bindings$46, v_assert$46, v_fs$46, v_path$46, v_browser$46, v_route$46, v_viewport$44, v_page$44, v_errors$44, v_panel$41, v_camera$27, v_storage$39, _cont_param$16, _$50, _bind$230, _bind$229, _cont$45, _err_cont$46);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 47: {
        const _State_47 = _state$2;
        const _err_cont$47 = _State_47._16;
        const _cont$46 = _State_47._15;
        const _bind$233 = _State_47._14;
        const _bind$234 = _State_47._13;
        const _$51 = _State_47._12;
        const v_camera$28 = _State_47._11;
        const v_panel$42 = _State_47._10;
        const v_errors$45 = _State_47._9;
        const v_page$45 = _State_47._8;
        const v_viewport$45 = _State_47._7;
        const v_route$47 = _State_47._6;
        const v_browser$47 = _State_47._5;
        const v_path$47 = _State_47._4;
        const v_fs$47 = _State_47._3;
        const v_assert$47 = _State_47._2;
        const bindings$47 = _State_47._1;
        const _p$57 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_page$45, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$47, "probes"), "probe4")]);
        const v_storage$40 = _p$57;
        const _bind$235 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_storage$40, []);
        let _tmp$159;
        if (_bind$235.$tag === 1) {
          const _ok = _bind$235;
          _tmp$159 = _ok._0;
        } else {
          return _bind$235;
        }
        const _bind$236 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$159, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$237 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__46(_cont_param$17, bindings$47, v_assert$47, v_fs$47, v_path$47, v_browser$47, v_route$47, v_viewport$45, v_page$45, v_errors$45, v_panel$42, v_camera$28, v_storage$40, _$51, _bind$234, _bind$233, _cont$46, _err_cont$47));
            let _bind$238;
            if (_bind$237.$tag === 1) {
              const _ok = _bind$237;
              _bind$238 = _ok._0;
            } else {
              const _err$2 = _bind$237;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$238 === undefined) {
              return;
            } else {
              const _Some = _bind$238;
              const _payload = _Some;
              _cont$46(_payload);
              return;
            }
          }
          _err_cont$47(_err);
        }, _err_cont$47);
        let _tmp$160;
        if (_bind$236.$tag === 1) {
          const _ok = _bind$236;
          _tmp$160 = _ok._0;
        } else {
          return _bind$236;
        }
        const _tmp$161 = _tmp$160;
        if (_tmp$161.$tag === 1) {
          const _Some = _tmp$161;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__46(_payload, bindings$47, v_assert$47, v_fs$47, v_path$47, v_browser$47, v_route$47, v_viewport$45, v_page$45, v_errors$45, v_panel$42, v_camera$28, v_storage$40, _$51, _bind$234, _bind$233, _cont$46, _err_cont$47);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 48: {
        const _State_48 = _state$2;
        const _err_cont$48 = _State_48._16;
        const _cont$47 = _State_48._15;
        const _bind$237 = _State_48._14;
        const _bind$238 = _State_48._13;
        const _$52 = _State_48._12;
        const v_camera$29 = _State_48._11;
        const v_panel$43 = _State_48._10;
        const v_errors$46 = _State_48._9;
        const v_page$46 = _State_48._8;
        const v_viewport$46 = _State_48._7;
        const v_route$48 = _State_48._6;
        const v_browser$48 = _State_48._5;
        const v_path$48 = _State_48._4;
        const v_fs$48 = _State_48._3;
        const v_assert$48 = _State_48._2;
        const bindings$48 = _State_48._1;
        const _bind$239 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$46, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$48, "probes"), "probe3")]);
        let _tmp$162;
        if (_bind$239.$tag === 1) {
          const _ok = _bind$239;
          _tmp$162 = _ok._0;
        } else {
          return _bind$239;
        }
        const _bind$240 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$162, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$241 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__47(_cont_param$17, bindings$48, v_assert$48, v_fs$48, v_path$48, v_browser$48, v_route$48, v_viewport$46, v_page$46, v_errors$46, v_panel$43, v_camera$29, _$52, _bind$238, _bind$237, _cont$47, _err_cont$48));
            let _bind$242;
            if (_bind$241.$tag === 1) {
              const _ok = _bind$241;
              _bind$242 = _ok._0;
            } else {
              const _err$2 = _bind$241;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$242 === undefined) {
              return;
            } else {
              const _Some = _bind$242;
              const _payload = _Some;
              _cont$47(_payload);
              return;
            }
          }
          _err_cont$48(_err);
        }, _err_cont$48);
        let _tmp$163;
        if (_bind$240.$tag === 1) {
          const _ok = _bind$240;
          _tmp$163 = _ok._0;
        } else {
          return _bind$240;
        }
        const _tmp$164 = _tmp$163;
        if (_tmp$164.$tag === 1) {
          const _Some = _tmp$164;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__47(_payload, bindings$48, v_assert$48, v_fs$48, v_path$48, v_browser$48, v_route$48, v_viewport$46, v_page$46, v_errors$46, v_panel$43, v_camera$29, _$52, _bind$238, _bind$237, _cont$47, _err_cont$48);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 49: {
        const _State_49 = _state$2;
        const _err_cont$49 = _State_49._17;
        const _cont$48 = _State_49._16;
        const _bind$241 = _State_49._15;
        const _bind$242 = _State_49._14;
        const _$53 = _State_49._13;
        const v_before = _State_49._12;
        const v_camera$30 = _State_49._11;
        const v_panel$44 = _State_49._10;
        const v_errors$47 = _State_49._9;
        const v_page$47 = _State_49._8;
        const v_viewport$47 = _State_49._7;
        const v_route$49 = _State_49._6;
        const v_browser$49 = _State_49._5;
        const v_path$49 = _State_49._4;
        const v_fs$49 = _State_49._3;
        const v_assert$49 = _State_49._2;
        const bindings$49 = _State_49._1;
        const _cont_param$17 = _State_49._0;
        const _bind$243 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$17, "slice", [0, 2]);
        let _tmp$165;
        if (_bind$243.$tag === 1) {
          const _ok = _bind$243;
          _tmp$165 = _ok._0;
        } else {
          return _bind$243;
        }
        const _tmp$166 = _tmp$165;
        const _bind$244 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_before, "slice", [0, 2]);
        let _tmp$167;
        if (_bind$244.$tag === 1) {
          const _ok = _bind$244;
          _tmp$167 = _ok._0;
        } else {
          return _bind$244;
        }
        const _bind$245 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$49, "notDeepEqual", [_tmp$166, _tmp$167]);
        if (_bind$245.$tag === 1) {
          const _ok = _bind$245;
          _ok._0;
        } else {
          return _bind$245;
        }
        const _bind$246 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$49, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$17, _M0FP36vectie14moontown_2dweb6bridge4text(2)), _M0FP36vectie14moontown_2dweb6bridge3get(v_before, _M0FP36vectie14moontown_2dweb6bridge4text(2))]);
        if (_bind$246.$tag === 1) {
          const _ok = _bind$246;
          _ok._0;
        } else {
          return _bind$246;
        }
        const _p$58 = "button";
        const _tmp$168 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$59 = "^铺路";
        const _p$60 = "";
        const _bind$247 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$47, "getByRole", [_p$58, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$168, [_p$59, _p$60]) }], 1))]);
        let _tmp$169;
        if (_bind$247.$tag === 1) {
          const _ok = _bind$247;
          _tmp$169 = _ok._0;
        } else {
          return _bind$247;
        }
        const _bind$248 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$169, "click", []);
        let _tmp$170;
        if (_bind$248.$tag === 1) {
          const _ok = _bind$248;
          _tmp$170 = _ok._0;
        } else {
          return _bind$248;
        }
        const _bind$249 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$170, (_cont_param$18) => {
          let _err;
          _L$2: {
            const _bind$250 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__48(_cont_param$18, bindings$49, v_assert$49, v_fs$49, v_path$49, v_browser$49, v_route$49, v_viewport$47, v_page$47, v_errors$47, v_panel$44, v_camera$30, _$53, _bind$242, _bind$241, _cont$48, _err_cont$49));
            let _bind$251;
            if (_bind$250.$tag === 1) {
              const _ok = _bind$250;
              _bind$251 = _ok._0;
            } else {
              const _err$2 = _bind$250;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$251 === undefined) {
              return;
            } else {
              const _Some = _bind$251;
              const _payload = _Some;
              _cont$48(_payload);
              return;
            }
          }
          _err_cont$49(_err);
        }, _err_cont$49);
        let _tmp$171;
        if (_bind$249.$tag === 1) {
          const _ok = _bind$249;
          _tmp$171 = _ok._0;
        } else {
          return _bind$249;
        }
        const _tmp$172 = _tmp$171;
        if (_tmp$172.$tag === 1) {
          const _Some = _tmp$172;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__48(_payload, bindings$49, v_assert$49, v_fs$49, v_path$49, v_browser$49, v_route$49, v_viewport$47, v_page$47, v_errors$47, v_panel$44, v_camera$30, _$53, _bind$242, _bind$241, _cont$48, _err_cont$49);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 50: {
        const _State_50 = _state$2;
        const _err_cont$50 = _State_50._17;
        const _cont$49 = _State_50._16;
        const _bind$250 = _State_50._15;
        const _bind$251 = _State_50._14;
        const _$54 = _State_50._13;
        const v_before$2 = _State_50._12;
        const v_camera$31 = _State_50._11;
        const v_panel$45 = _State_50._10;
        const v_errors$48 = _State_50._9;
        const v_page$48 = _State_50._8;
        const v_viewport$48 = _State_50._7;
        const v_route$50 = _State_50._6;
        const v_browser$50 = _State_50._5;
        const v_path$50 = _State_50._4;
        const v_fs$50 = _State_50._3;
        const v_assert$50 = _State_50._2;
        const bindings$50 = _State_50._1;
        const _bind$252 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_camera$31, []);
        let _tmp$173;
        if (_bind$252.$tag === 1) {
          const _ok = _bind$252;
          _tmp$173 = _ok._0;
        } else {
          return _bind$252;
        }
        const _bind$253 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$173, (_cont_param$18) => {
          let _err;
          _L$2: {
            const _bind$254 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__49(_cont_param$18, bindings$50, v_assert$50, v_fs$50, v_path$50, v_browser$50, v_route$50, v_viewport$48, v_page$48, v_errors$48, v_panel$45, v_camera$31, v_before$2, _$54, _bind$251, _bind$250, _cont$49, _err_cont$50));
            let _bind$255;
            if (_bind$254.$tag === 1) {
              const _ok = _bind$254;
              _bind$255 = _ok._0;
            } else {
              const _err$2 = _bind$254;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$255 === undefined) {
              return;
            } else {
              const _Some = _bind$255;
              const _payload = _Some;
              _cont$49(_payload);
              return;
            }
          }
          _err_cont$50(_err);
        }, _err_cont$50);
        let _tmp$174;
        if (_bind$253.$tag === 1) {
          const _ok = _bind$253;
          _tmp$174 = _ok._0;
        } else {
          return _bind$253;
        }
        const _tmp$175 = _tmp$174;
        if (_tmp$175.$tag === 1) {
          const _Some = _tmp$175;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__49(_payload, bindings$50, v_assert$50, v_fs$50, v_path$50, v_browser$50, v_route$50, v_viewport$48, v_page$48, v_errors$48, v_panel$45, v_camera$31, v_before$2, _$54, _bind$251, _bind$250, _cont$49, _err_cont$50);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 51: {
        const _State_51 = _state$2;
        const _err_cont$51 = _State_51._17;
        const _cont$50 = _State_51._16;
        const _bind$254 = _State_51._15;
        const _bind$255 = _State_51._14;
        const _$55 = _State_51._13;
        const v_camera$32 = _State_51._12;
        const v_locate = _State_51._11;
        const v_panel$46 = _State_51._10;
        const v_errors$49 = _State_51._9;
        const v_page$49 = _State_51._8;
        const v_viewport$49 = _State_51._7;
        const v_route$51 = _State_51._6;
        const v_browser$51 = _State_51._5;
        const v_path$51 = _State_51._4;
        const v_fs$51 = _State_51._3;
        const v_assert$51 = _State_51._2;
        const bindings$51 = _State_51._1;
        const _cont_param$18 = _State_51._0;
        const _bind$256 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_locate, "click", []);
        let _tmp$176;
        if (_bind$256.$tag === 1) {
          const _ok = _bind$256;
          _tmp$176 = _ok._0;
        } else {
          return _bind$256;
        }
        const _bind$257 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$176, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$258 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__50(_cont_param$19, bindings$51, v_assert$51, v_fs$51, v_path$51, v_browser$51, v_route$51, v_viewport$49, v_page$49, v_errors$49, v_panel$46, v_camera$32, _cont_param$18, _$55, _bind$255, _bind$254, _cont$50, _err_cont$51));
            let _bind$259;
            if (_bind$258.$tag === 1) {
              const _ok = _bind$258;
              _bind$259 = _ok._0;
            } else {
              const _err$2 = _bind$258;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$259 === undefined) {
              return;
            } else {
              const _Some = _bind$259;
              const _payload = _Some;
              _cont$50(_payload);
              return;
            }
          }
          _err_cont$51(_err);
        }, _err_cont$51);
        let _tmp$177;
        if (_bind$257.$tag === 1) {
          const _ok = _bind$257;
          _tmp$177 = _ok._0;
        } else {
          return _bind$257;
        }
        const _tmp$178 = _tmp$177;
        if (_tmp$178.$tag === 1) {
          const _Some = _tmp$178;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__50(_payload, bindings$51, v_assert$51, v_fs$51, v_path$51, v_browser$51, v_route$51, v_viewport$49, v_page$49, v_errors$49, v_panel$46, v_camera$32, _cont_param$18, _$55, _bind$255, _bind$254, _cont$50, _err_cont$51);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 52: {
        const _State_52 = _state$2;
        const _err_cont$52 = _State_52._15;
        const _cont$51 = _State_52._14;
        const _bind$258 = _State_52._13;
        const _bind$259 = _State_52._12;
        const _$56 = _State_52._11;
        const v_panel$47 = _State_52._10;
        const v_errors$50 = _State_52._9;
        const v_page$50 = _State_52._8;
        const v_viewport$50 = _State_52._7;
        const v_route$52 = _State_52._6;
        const v_browser$52 = _State_52._5;
        const v_path$52 = _State_52._4;
        const v_fs$52 = _State_52._3;
        const v_assert$52 = _State_52._2;
        const bindings$52 = _State_52._1;
        const _p$61 = "button";
        const _p$62 = "在地图上定位";
        const _bind$260 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel$47, "getByRole", [_p$61, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$62 }, { _0: "exact", _1: true }], 2))]);
        let v_locate$2;
        if (_bind$260.$tag === 1) {
          const _ok = _bind$260;
          v_locate$2 = _ok._0;
        } else {
          return _bind$260;
        }
        const _p$63 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_page$50, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$52, "probes"), "probe2")]);
        const v_camera$33 = _p$63;
        const _bind$261 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_camera$33, []);
        let _tmp$179;
        if (_bind$261.$tag === 1) {
          const _ok = _bind$261;
          _tmp$179 = _ok._0;
        } else {
          return _bind$261;
        }
        const _bind$262 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$179, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$263 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__51(_cont_param$19, bindings$52, v_assert$52, v_fs$52, v_path$52, v_browser$52, v_route$52, v_viewport$50, v_page$50, v_errors$50, v_panel$47, v_locate$2, v_camera$33, _$56, _bind$259, _bind$258, _cont$51, _err_cont$52));
            let _bind$264;
            if (_bind$263.$tag === 1) {
              const _ok = _bind$263;
              _bind$264 = _ok._0;
            } else {
              const _err$2 = _bind$263;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$264 === undefined) {
              return;
            } else {
              const _Some = _bind$264;
              const _payload = _Some;
              _cont$51(_payload);
              return;
            }
          }
          _err_cont$52(_err);
        }, _err_cont$52);
        let _tmp$180;
        if (_bind$262.$tag === 1) {
          const _ok = _bind$262;
          _tmp$180 = _ok._0;
        } else {
          return _bind$262;
        }
        const _tmp$181 = _tmp$180;
        if (_tmp$181.$tag === 1) {
          const _Some = _tmp$181;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__51(_payload, bindings$52, v_assert$52, v_fs$52, v_path$52, v_browser$52, v_route$52, v_viewport$50, v_page$50, v_errors$50, v_panel$47, v_locate$2, v_camera$33, _$56, _bind$259, _bind$258, _cont$51, _err_cont$52);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 53: {
        const _State_53 = _state$2;
        const _err_cont$53 = _State_53._15;
        const _cont$52 = _State_53._14;
        const _bind$263 = _State_53._13;
        const _bind$264 = _State_53._12;
        const _$57 = _State_53._11;
        const v_panel$48 = _State_53._10;
        const v_errors$51 = _State_53._9;
        const v_page$51 = _State_53._8;
        const v_viewport$51 = _State_53._7;
        const v_route$53 = _State_53._6;
        const v_browser$53 = _State_53._5;
        const v_path$53 = _State_53._4;
        const v_fs$53 = _State_53._3;
        const v_assert$53 = _State_53._2;
        const bindings$53 = _State_53._1;
        const _p$64 = ".map-lab-entity-row";
        const _bind$265 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel$48, "locator", [_p$64]);
        let _tmp$182;
        if (_bind$265.$tag === 1) {
          const _ok = _bind$265;
          _tmp$182 = _ok._0;
        } else {
          return _bind$265;
        }
        const _bind$266 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$182, "first", []);
        let _tmp$183;
        if (_bind$266.$tag === 1) {
          const _ok = _bind$266;
          _tmp$183 = _ok._0;
        } else {
          return _bind$266;
        }
        const _bind$267 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$183, "click", []);
        let _tmp$184;
        if (_bind$267.$tag === 1) {
          const _ok = _bind$267;
          _tmp$184 = _ok._0;
        } else {
          return _bind$267;
        }
        const _bind$268 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$184, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$269 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__52(_cont_param$19, bindings$53, v_assert$53, v_fs$53, v_path$53, v_browser$53, v_route$53, v_viewport$51, v_page$51, v_errors$51, v_panel$48, _$57, _bind$264, _bind$263, _cont$52, _err_cont$53));
            let _bind$270;
            if (_bind$269.$tag === 1) {
              const _ok = _bind$269;
              _bind$270 = _ok._0;
            } else {
              const _err$2 = _bind$269;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$270 === undefined) {
              return;
            } else {
              const _Some = _bind$270;
              const _payload = _Some;
              _cont$52(_payload);
              return;
            }
          }
          _err_cont$53(_err);
        }, _err_cont$53);
        let _tmp$185;
        if (_bind$268.$tag === 1) {
          const _ok = _bind$268;
          _tmp$185 = _ok._0;
        } else {
          return _bind$268;
        }
        const _tmp$186 = _tmp$185;
        if (_tmp$186.$tag === 1) {
          const _Some = _tmp$186;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__52(_payload, bindings$53, v_assert$53, v_fs$53, v_path$53, v_browser$53, v_route$53, v_viewport$51, v_page$51, v_errors$51, v_panel$48, _$57, _bind$264, _bind$263, _cont$52, _err_cont$53);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 54: {
        const _State_54 = _state$2;
        const _err_cont$54 = _State_54._16;
        const _cont$53 = _State_54._15;
        const _bind$269 = _State_54._14;
        const _bind$270 = _State_54._13;
        const _$58 = _State_54._12;
        const v_search = _State_54._11;
        const v_panel$49 = _State_54._10;
        const v_errors$52 = _State_54._9;
        const v_page$52 = _State_54._8;
        const v_viewport$52 = _State_54._7;
        const v_route$54 = _State_54._6;
        const v_browser$54 = _State_54._5;
        const v_path$54 = _State_54._4;
        const v_fs$54 = _State_54._3;
        const v_assert$54 = _State_54._2;
        const bindings$54 = _State_54._1;
        const _p$65 = "road-segment/";
        const _bind$271 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_search, "fill", [_p$65]);
        let _tmp$187;
        if (_bind$271.$tag === 1) {
          const _ok = _bind$271;
          _tmp$187 = _ok._0;
        } else {
          return _bind$271;
        }
        const _bind$272 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$187, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$273 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__53(_cont_param$19, bindings$54, v_assert$54, v_fs$54, v_path$54, v_browser$54, v_route$54, v_viewport$52, v_page$52, v_errors$52, v_panel$49, _$58, _bind$270, _bind$269, _cont$53, _err_cont$54));
            let _bind$274;
            if (_bind$273.$tag === 1) {
              const _ok = _bind$273;
              _bind$274 = _ok._0;
            } else {
              const _err$2 = _bind$273;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$274 === undefined) {
              return;
            } else {
              const _Some = _bind$274;
              const _payload = _Some;
              _cont$53(_payload);
              return;
            }
          }
          _err_cont$54(_err);
        }, _err_cont$54);
        let _tmp$188;
        if (_bind$272.$tag === 1) {
          const _ok = _bind$272;
          _tmp$188 = _ok._0;
        } else {
          return _bind$272;
        }
        const _tmp$189 = _tmp$188;
        if (_tmp$189.$tag === 1) {
          const _Some = _tmp$189;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__53(_payload, bindings$54, v_assert$54, v_fs$54, v_path$54, v_browser$54, v_route$54, v_viewport$52, v_page$52, v_errors$52, v_panel$49, _$58, _bind$270, _bind$269, _cont$53, _err_cont$54);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 55: {
        const _State_55 = _state$2;
        const _err_cont$55 = _State_55._16;
        const _cont$54 = _State_55._15;
        const _bind$273 = _State_55._14;
        const _bind$274 = _State_55._13;
        const _$59 = _State_55._12;
        const v_search$2 = _State_55._11;
        const v_panel$50 = _State_55._10;
        const v_errors$53 = _State_55._9;
        const v_page$53 = _State_55._8;
        const v_viewport$53 = _State_55._7;
        const v_route$55 = _State_55._6;
        const v_browser$55 = _State_55._5;
        const v_path$55 = _State_55._4;
        const v_fs$55 = _State_55._3;
        const v_assert$55 = _State_55._2;
        const bindings$55 = _State_55._1;
        const _bind$275 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel$50, "waitFor", []);
        let _tmp$190;
        if (_bind$275.$tag === 1) {
          const _ok = _bind$275;
          _tmp$190 = _ok._0;
        } else {
          return _bind$275;
        }
        const _bind$276 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$190, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$277 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__54(_cont_param$19, bindings$55, v_assert$55, v_fs$55, v_path$55, v_browser$55, v_route$55, v_viewport$53, v_page$53, v_errors$53, v_panel$50, v_search$2, _$59, _bind$274, _bind$273, _cont$54, _err_cont$55));
            let _bind$278;
            if (_bind$277.$tag === 1) {
              const _ok = _bind$277;
              _bind$278 = _ok._0;
            } else {
              const _err$2 = _bind$277;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$278 === undefined) {
              return;
            } else {
              const _Some = _bind$278;
              const _payload = _Some;
              _cont$54(_payload);
              return;
            }
          }
          _err_cont$55(_err);
        }, _err_cont$55);
        let _tmp$191;
        if (_bind$276.$tag === 1) {
          const _ok = _bind$276;
          _tmp$191 = _ok._0;
        } else {
          return _bind$276;
        }
        const _tmp$192 = _tmp$191;
        if (_tmp$192.$tag === 1) {
          const _Some = _tmp$192;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__54(_payload, bindings$55, v_assert$55, v_fs$55, v_path$55, v_browser$55, v_route$55, v_viewport$53, v_page$53, v_errors$53, v_panel$50, v_search$2, _$59, _bind$274, _bind$273, _cont$54, _err_cont$55);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 56: {
        const _State_56 = _state$2;
        const _err_cont$56 = _State_56._16;
        const _cont$55 = _State_56._15;
        const _bind$277 = _State_56._14;
        const _bind$278 = _State_56._13;
        const _$60 = _State_56._12;
        const v_search$3 = _State_56._11;
        const v_panel$51 = _State_56._10;
        const v_errors$54 = _State_56._9;
        const v_page$54 = _State_56._8;
        const v_viewport$54 = _State_56._7;
        const v_route$56 = _State_56._6;
        const v_browser$56 = _State_56._5;
        const v_path$56 = _State_56._4;
        const v_fs$56 = _State_56._3;
        const v_assert$56 = _State_56._2;
        const bindings$56 = _State_56._1;
        const _p$66 = "button";
        const _p$67 = "打开地图编辑";
        const _bind$279 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$54, "getByRole", [_p$66, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$67 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$193;
        if (_bind$279.$tag === 1) {
          const _ok = _bind$279;
          _tmp$193 = _ok._0;
        } else {
          return _bind$279;
        }
        const _bind$280 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$193, "click", []);
        let _tmp$194;
        if (_bind$280.$tag === 1) {
          const _ok = _bind$280;
          _tmp$194 = _ok._0;
        } else {
          return _bind$280;
        }
        const _bind$281 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$194, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$282 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__55(_cont_param$19, bindings$56, v_assert$56, v_fs$56, v_path$56, v_browser$56, v_route$56, v_viewport$54, v_page$54, v_errors$54, v_panel$51, v_search$3, _$60, _bind$278, _bind$277, _cont$55, _err_cont$56));
            let _bind$283;
            if (_bind$282.$tag === 1) {
              const _ok = _bind$282;
              _bind$283 = _ok._0;
            } else {
              const _err$2 = _bind$282;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$283 === undefined) {
              return;
            } else {
              const _Some = _bind$283;
              const _payload = _Some;
              _cont$55(_payload);
              return;
            }
          }
          _err_cont$56(_err);
        }, _err_cont$56);
        let _tmp$195;
        if (_bind$281.$tag === 1) {
          const _ok = _bind$281;
          _tmp$195 = _ok._0;
        } else {
          return _bind$281;
        }
        const _tmp$196 = _tmp$195;
        if (_tmp$196.$tag === 1) {
          const _Some = _tmp$196;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__55(_payload, bindings$56, v_assert$56, v_fs$56, v_path$56, v_browser$56, v_route$56, v_viewport$54, v_page$54, v_errors$54, v_panel$51, v_search$3, _$60, _bind$278, _bind$277, _cont$55, _err_cont$56);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 57: {
        const _State_57 = _state$2;
        const _err_cont$57 = _State_57._16;
        const _cont$56 = _State_57._15;
        const _bind$282 = _State_57._14;
        const _bind$283 = _State_57._13;
        const _$61 = _State_57._12;
        const v_search$4 = _State_57._11;
        const v_panel$52 = _State_57._10;
        const v_errors$55 = _State_57._9;
        const v_page$55 = _State_57._8;
        const v_viewport$55 = _State_57._7;
        const v_route$57 = _State_57._6;
        const v_browser$57 = _State_57._5;
        const v_path$57 = _State_57._4;
        const v_fs$57 = _State_57._3;
        const v_assert$57 = _State_57._2;
        const bindings$57 = _State_57._1;
        const _p$68 = "地图设置";
        const _bind$284 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$55, "getByLabel", [_p$68, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$197;
        if (_bind$284.$tag === 1) {
          const _ok = _bind$284;
          _tmp$197 = _ok._0;
        } else {
          return _bind$284;
        }
        const _bind$285 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$197, "click", []);
        let _tmp$198;
        if (_bind$285.$tag === 1) {
          const _ok = _bind$285;
          _tmp$198 = _ok._0;
        } else {
          return _bind$285;
        }
        const _bind$286 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$198, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$287 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__56(_cont_param$19, bindings$57, v_assert$57, v_fs$57, v_path$57, v_browser$57, v_route$57, v_viewport$55, v_page$55, v_errors$55, v_panel$52, v_search$4, _$61, _bind$283, _bind$282, _cont$56, _err_cont$57));
            let _bind$288;
            if (_bind$287.$tag === 1) {
              const _ok = _bind$287;
              _bind$288 = _ok._0;
            } else {
              const _err$2 = _bind$287;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$288 === undefined) {
              return;
            } else {
              const _Some = _bind$288;
              const _payload = _Some;
              _cont$56(_payload);
              return;
            }
          }
          _err_cont$57(_err);
        }, _err_cont$57);
        let _tmp$199;
        if (_bind$286.$tag === 1) {
          const _ok = _bind$286;
          _tmp$199 = _ok._0;
        } else {
          return _bind$286;
        }
        const _tmp$200 = _tmp$199;
        if (_tmp$200.$tag === 1) {
          const _Some = _tmp$200;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__56(_payload, bindings$57, v_assert$57, v_fs$57, v_path$57, v_browser$57, v_route$57, v_viewport$55, v_page$55, v_errors$55, v_panel$52, v_search$4, _$61, _bind$283, _bind$282, _cont$56, _err_cont$57);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 58: {
        const _State_58 = _state$2;
        const _err_cont$58 = _State_58._16;
        const _cont$57 = _State_58._15;
        const _bind$287 = _State_58._14;
        const _bind$288 = _State_58._13;
        const _$62 = _State_58._12;
        const v_search$5 = _State_58._11;
        const v_panel$53 = _State_58._10;
        const v_errors$56 = _State_58._9;
        const v_page$56 = _State_58._8;
        const v_viewport$56 = _State_58._7;
        const v_route$58 = _State_58._6;
        const v_browser$58 = _State_58._5;
        const v_path$58 = _State_58._4;
        const v_fs$58 = _State_58._3;
        const v_assert$58 = _State_58._2;
        const bindings$58 = _State_58._1;
        const _p$69 = "#street-location";
        const _bind$289 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$56, "locator", [_p$69]);
        let _tmp$201;
        if (_bind$289.$tag === 1) {
          const _ok = _bind$289;
          _tmp$201 = _ok._0;
        } else {
          return _bind$289;
        }
        const _bind$290 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$201, "click", []);
        let _tmp$202;
        if (_bind$290.$tag === 1) {
          const _ok = _bind$290;
          _tmp$202 = _ok._0;
        } else {
          return _bind$290;
        }
        const _bind$291 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$202, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$292 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__57(_cont_param$19, bindings$58, v_assert$58, v_fs$58, v_path$58, v_browser$58, v_route$58, v_viewport$56, v_page$56, v_errors$56, v_panel$53, v_search$5, _$62, _bind$288, _bind$287, _cont$57, _err_cont$58));
            let _bind$293;
            if (_bind$292.$tag === 1) {
              const _ok = _bind$292;
              _bind$293 = _ok._0;
            } else {
              const _err$2 = _bind$292;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$293 === undefined) {
              return;
            } else {
              const _Some = _bind$293;
              const _payload = _Some;
              _cont$57(_payload);
              return;
            }
          }
          _err_cont$58(_err);
        }, _err_cont$58);
        let _tmp$203;
        if (_bind$291.$tag === 1) {
          const _ok = _bind$291;
          _tmp$203 = _ok._0;
        } else {
          return _bind$291;
        }
        const _tmp$204 = _tmp$203;
        if (_tmp$204.$tag === 1) {
          const _Some = _tmp$204;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__57(_payload, bindings$58, v_assert$58, v_fs$58, v_path$58, v_browser$58, v_route$58, v_viewport$56, v_page$56, v_errors$56, v_panel$53, v_search$5, _$62, _bind$288, _bind$287, _cont$57, _err_cont$58);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 59: {
        const _State_59 = _state$2;
        const _err_cont$59 = _State_59._16;
        const _cont$58 = _State_59._15;
        const _bind$292 = _State_59._14;
        const _bind$293 = _State_59._13;
        const _$63 = _State_59._12;
        const v_search$6 = _State_59._11;
        const v_panel$54 = _State_59._10;
        const v_errors$57 = _State_59._9;
        const v_page$57 = _State_59._8;
        const v_viewport$57 = _State_59._7;
        const v_route$59 = _State_59._6;
        const v_browser$59 = _State_59._5;
        const v_path$59 = _State_59._4;
        const v_fs$59 = _State_59._3;
        const v_assert$59 = _State_59._2;
        const bindings$59 = _State_59._1;
        const _p$70 = "detached";
        const _bind$294 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel$54, "waitFor", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "state", _1: _p$70 }], 1))]);
        let _tmp$205;
        if (_bind$294.$tag === 1) {
          const _ok = _bind$294;
          _tmp$205 = _ok._0;
        } else {
          return _bind$294;
        }
        const _bind$295 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$205, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$296 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__58(_cont_param$19, bindings$59, v_assert$59, v_fs$59, v_path$59, v_browser$59, v_route$59, v_viewport$57, v_page$57, v_errors$57, v_panel$54, v_search$6, _$63, _bind$293, _bind$292, _cont$58, _err_cont$59));
            let _bind$297;
            if (_bind$296.$tag === 1) {
              const _ok = _bind$296;
              _bind$297 = _ok._0;
            } else {
              const _err$2 = _bind$296;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$297 === undefined) {
              return;
            } else {
              const _Some = _bind$297;
              const _payload = _Some;
              _cont$58(_payload);
              return;
            }
          }
          _err_cont$59(_err);
        }, _err_cont$59);
        let _tmp$206;
        if (_bind$295.$tag === 1) {
          const _ok = _bind$295;
          _tmp$206 = _ok._0;
        } else {
          return _bind$295;
        }
        const _tmp$207 = _tmp$206;
        if (_tmp$207.$tag === 1) {
          const _Some = _tmp$207;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__58(_payload, bindings$59, v_assert$59, v_fs$59, v_path$59, v_browser$59, v_route$59, v_viewport$57, v_page$57, v_errors$57, v_panel$54, v_search$6, _$63, _bind$293, _bind$292, _cont$58, _err_cont$59);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 60: {
        const _State_60 = _state$2;
        const _err_cont$60 = _State_60._16;
        const _cont$59 = _State_60._15;
        const _bind$296 = _State_60._14;
        const _bind$297 = _State_60._13;
        const _$64 = _State_60._12;
        const v_search$7 = _State_60._11;
        const v_panel$55 = _State_60._10;
        const v_errors$58 = _State_60._9;
        const v_page$58 = _State_60._8;
        const v_viewport$58 = _State_60._7;
        const v_route$60 = _State_60._6;
        const v_browser$60 = _State_60._5;
        const v_path$60 = _State_60._4;
        const v_fs$60 = _State_60._3;
        const v_assert$60 = _State_60._2;
        const bindings$60 = _State_60._1;
        const _p$71 = "Escape";
        const _bind$298 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_search$7, "press", [_p$71]);
        let _tmp$208;
        if (_bind$298.$tag === 1) {
          const _ok = _bind$298;
          _tmp$208 = _ok._0;
        } else {
          return _bind$298;
        }
        const _bind$299 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$208, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$300 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__59(_cont_param$19, bindings$60, v_assert$60, v_fs$60, v_path$60, v_browser$60, v_route$60, v_viewport$58, v_page$58, v_errors$58, v_panel$55, v_search$7, _$64, _bind$297, _bind$296, _cont$59, _err_cont$60));
            let _bind$301;
            if (_bind$300.$tag === 1) {
              const _ok = _bind$300;
              _bind$301 = _ok._0;
            } else {
              const _err$2 = _bind$300;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$301 === undefined) {
              return;
            } else {
              const _Some = _bind$301;
              const _payload = _Some;
              _cont$59(_payload);
              return;
            }
          }
          _err_cont$60(_err);
        }, _err_cont$60);
        let _tmp$209;
        if (_bind$299.$tag === 1) {
          const _ok = _bind$299;
          _tmp$209 = _ok._0;
        } else {
          return _bind$299;
        }
        const _tmp$210 = _tmp$209;
        if (_tmp$210.$tag === 1) {
          const _Some = _tmp$210;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__59(_payload, bindings$60, v_assert$60, v_fs$60, v_path$60, v_browser$60, v_route$60, v_viewport$58, v_page$58, v_errors$58, v_panel$55, v_search$7, _$64, _bind$297, _bind$296, _cont$59, _err_cont$60);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 61: {
        const _State_61 = _state$2;
        const _err_cont$61 = _State_61._15;
        const _cont$60 = _State_61._14;
        const _bind$300 = _State_61._13;
        const _bind$301 = _State_61._12;
        const _$65 = _State_61._11;
        const v_panel$56 = _State_61._10;
        const v_errors$59 = _State_61._9;
        const v_page$59 = _State_61._8;
        const v_viewport$59 = _State_61._7;
        const v_route$61 = _State_61._6;
        const v_browser$61 = _State_61._5;
        const v_path$61 = _State_61._4;
        const v_fs$61 = _State_61._3;
        const v_assert$61 = _State_61._2;
        const bindings$61 = _State_61._1;
        const _cont_param$19 = _State_61._0;
        const _tmp$211 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$19, "height");
        const _tmp$212 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport$59, "height"));
        let _tmp$213;
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_viewport$59, "width"), 700, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$72)) {
          _tmp$213 = 0.48;
        } else {
          _tmp$213 = 0.85;
        }
        const _p$73 = _tmp$212 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$213);
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$211, _p$73, "<");
        const _bind$302 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$61, "ok", [_p$74]);
        if (_bind$302.$tag === 1) {
          const _ok = _bind$302;
          _ok._0;
        } else {
          return _bind$302;
        }
        const _p$75 = "textbox";
        const _p$76 = "查找地图实体";
        const _bind$303 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel$56, "getByRole", [_p$75, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$76 }], 1))]);
        let v_search$8;
        if (_bind$303.$tag === 1) {
          const _ok = _bind$303;
          v_search$8 = _ok._0;
        } else {
          return _bind$303;
        }
        const _bind$304 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_search$8, "focus", []);
        let _tmp$214;
        if (_bind$304.$tag === 1) {
          const _ok = _bind$304;
          _tmp$214 = _ok._0;
        } else {
          return _bind$304;
        }
        const _bind$305 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$214, (_cont_param$20) => {
          let _err;
          _L$2: {
            const _bind$306 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__60(_cont_param$20, bindings$61, v_assert$61, v_fs$61, v_path$61, v_browser$61, v_route$61, v_viewport$59, v_page$59, v_errors$59, v_panel$56, v_search$8, _$65, _bind$301, _bind$300, _cont$60, _err_cont$61));
            let _bind$307;
            if (_bind$306.$tag === 1) {
              const _ok = _bind$306;
              _bind$307 = _ok._0;
            } else {
              const _err$2 = _bind$306;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$307 === undefined) {
              return;
            } else {
              const _Some = _bind$307;
              const _payload = _Some;
              _cont$60(_payload);
              return;
            }
          }
          _err_cont$61(_err);
        }, _err_cont$61);
        let _tmp$215;
        if (_bind$305.$tag === 1) {
          const _ok = _bind$305;
          _tmp$215 = _ok._0;
        } else {
          return _bind$305;
        }
        const _tmp$216 = _tmp$215;
        if (_tmp$216.$tag === 1) {
          const _Some = _tmp$216;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__60(_payload, bindings$61, v_assert$61, v_fs$61, v_path$61, v_browser$61, v_route$61, v_viewport$59, v_page$59, v_errors$59, v_panel$56, v_search$8, _$65, _bind$301, _bind$300, _cont$60, _err_cont$61);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 62: {
        const _State_62 = _state$2;
        const _err_cont$62 = _State_62._15;
        const _cont$61 = _State_62._14;
        const _bind$306 = _State_62._13;
        const _bind$307 = _State_62._12;
        const _$66 = _State_62._11;
        const v_panel$57 = _State_62._10;
        const v_errors$60 = _State_62._9;
        const v_page$60 = _State_62._8;
        const v_viewport$60 = _State_62._7;
        const v_route$62 = _State_62._6;
        const v_browser$62 = _State_62._5;
        const v_path$62 = _State_62._4;
        const v_fs$62 = _State_62._3;
        const v_assert$62 = _State_62._2;
        const bindings$62 = _State_62._1;
        const _cont_param$20 = _State_62._0;
        const _p$77 = "none";
        const _bind$308 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$62, "equal", [_cont_param$20, _p$77]);
        if (_bind$308.$tag === 1) {
          const _ok = _bind$308;
          _ok._0;
        } else {
          return _bind$308;
        }
        const _bind$309 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel$57, "boundingBox", []);
        let _tmp$217;
        if (_bind$309.$tag === 1) {
          const _ok = _bind$309;
          _tmp$217 = _ok._0;
        } else {
          return _bind$309;
        }
        const _bind$310 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$217, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$311 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__61(_cont_param$21, bindings$62, v_assert$62, v_fs$62, v_path$62, v_browser$62, v_route$62, v_viewport$60, v_page$60, v_errors$60, v_panel$57, _$66, _bind$307, _bind$306, _cont$61, _err_cont$62));
            let _bind$312;
            if (_bind$311.$tag === 1) {
              const _ok = _bind$311;
              _bind$312 = _ok._0;
            } else {
              const _err$2 = _bind$311;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$312 === undefined) {
              return;
            } else {
              const _Some = _bind$312;
              const _payload = _Some;
              _cont$61(_payload);
              return;
            }
          }
          _err_cont$62(_err);
        }, _err_cont$62);
        let _tmp$218;
        if (_bind$310.$tag === 1) {
          const _ok = _bind$310;
          _tmp$218 = _ok._0;
        } else {
          return _bind$310;
        }
        const _tmp$219 = _tmp$218;
        if (_tmp$219.$tag === 1) {
          const _Some = _tmp$219;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__61(_payload, bindings$62, v_assert$62, v_fs$62, v_path$62, v_browser$62, v_route$62, v_viewport$60, v_page$60, v_errors$60, v_panel$57, _$66, _bind$307, _bind$306, _cont$61, _err_cont$62);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 63: {
        const _State_63 = _state$2;
        const _err_cont$63 = _State_63._16;
        const _cont$62 = _State_63._15;
        const _bind$311 = _State_63._14;
        const _bind$312 = _State_63._13;
        const _$67 = _State_63._12;
        const v_overlay = _State_63._11;
        const v_panel$58 = _State_63._10;
        const v_errors$61 = _State_63._9;
        const v_page$61 = _State_63._8;
        const v_viewport$61 = _State_63._7;
        const v_route$63 = _State_63._6;
        const v_browser$63 = _State_63._5;
        const v_path$63 = _State_63._4;
        const v_fs$63 = _State_63._3;
        const v_assert$63 = _State_63._2;
        const bindings$63 = _State_63._1;
        const _bind$313 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_overlay, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$63, "probes"), "probe1")]);
        let _tmp$220;
        if (_bind$313.$tag === 1) {
          const _ok = _bind$313;
          _tmp$220 = _ok._0;
        } else {
          return _bind$313;
        }
        const _bind$314 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$220, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$315 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__62(_cont_param$21, bindings$63, v_assert$63, v_fs$63, v_path$63, v_browser$63, v_route$63, v_viewport$61, v_page$61, v_errors$61, v_panel$58, _$67, _bind$312, _bind$311, _cont$62, _err_cont$63));
            let _bind$316;
            if (_bind$315.$tag === 1) {
              const _ok = _bind$315;
              _bind$316 = _ok._0;
            } else {
              const _err$2 = _bind$315;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$316 === undefined) {
              return;
            } else {
              const _Some = _bind$316;
              const _payload = _Some;
              _cont$62(_payload);
              return;
            }
          }
          _err_cont$63(_err);
        }, _err_cont$63);
        let _tmp$221;
        if (_bind$314.$tag === 1) {
          const _ok = _bind$314;
          _tmp$221 = _ok._0;
        } else {
          return _bind$314;
        }
        const _tmp$222 = _tmp$221;
        if (_tmp$222.$tag === 1) {
          const _Some = _tmp$222;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__62(_payload, bindings$63, v_assert$63, v_fs$63, v_path$63, v_browser$63, v_route$63, v_viewport$61, v_page$61, v_errors$61, v_panel$58, _$67, _bind$312, _bind$311, _cont$62, _err_cont$63);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 64: {
        const _State_64 = _state$2;
        const _err_cont$64 = _State_64._15;
        const _cont$63 = _State_64._14;
        const _bind$315 = _State_64._13;
        const _bind$316 = _State_64._12;
        const _$68 = _State_64._11;
        const v_panel$59 = _State_64._10;
        const v_errors$62 = _State_64._9;
        const v_page$62 = _State_64._8;
        const v_viewport$62 = _State_64._7;
        const v_route$64 = _State_64._6;
        const v_browser$64 = _State_64._5;
        const v_path$64 = _State_64._4;
        const v_fs$64 = _State_64._3;
        const v_assert$64 = _State_64._2;
        const bindings$64 = _State_64._1;
        const _p$78 = "#map-lab-canvas";
        const _bind$317 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$62, "locator", [_p$78]);
        let v_overlay$2;
        if (_bind$317.$tag === 1) {
          const _ok = _bind$317;
          v_overlay$2 = _ok._0;
        } else {
          return _bind$317;
        }
        const _bind$318 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_overlay$2, "waitFor", []);
        let _tmp$223;
        if (_bind$318.$tag === 1) {
          const _ok = _bind$318;
          _tmp$223 = _ok._0;
        } else {
          return _bind$318;
        }
        const _bind$319 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$223, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$320 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__63(_cont_param$21, bindings$64, v_assert$64, v_fs$64, v_path$64, v_browser$64, v_route$64, v_viewport$62, v_page$62, v_errors$62, v_panel$59, v_overlay$2, _$68, _bind$316, _bind$315, _cont$63, _err_cont$64));
            let _bind$321;
            if (_bind$320.$tag === 1) {
              const _ok = _bind$320;
              _bind$321 = _ok._0;
            } else {
              const _err$2 = _bind$320;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$321 === undefined) {
              return;
            } else {
              const _Some = _bind$321;
              const _payload = _Some;
              _cont$63(_payload);
              return;
            }
          }
          _err_cont$64(_err);
        }, _err_cont$64);
        let _tmp$224;
        if (_bind$319.$tag === 1) {
          const _ok = _bind$319;
          _tmp$224 = _ok._0;
        } else {
          return _bind$319;
        }
        const _tmp$225 = _tmp$224;
        if (_tmp$225.$tag === 1) {
          const _Some = _tmp$225;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__63(_payload, bindings$64, v_assert$64, v_fs$64, v_path$64, v_browser$64, v_route$64, v_viewport$62, v_page$62, v_errors$62, v_panel$59, v_overlay$2, _$68, _bind$316, _bind$315, _cont$63, _err_cont$64);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 65: {
        const _State_65 = _state$2;
        const _err_cont$65 = _State_65._14;
        const _cont$64 = _State_65._13;
        const _bind$320 = _State_65._12;
        const _bind$321 = _State_65._11;
        const _$69 = _State_65._10;
        const v_errors$63 = _State_65._9;
        const v_page$63 = _State_65._8;
        const v_viewport$63 = _State_65._7;
        const v_route$65 = _State_65._6;
        const v_browser$65 = _State_65._5;
        const v_path$65 = _State_65._4;
        const v_fs$65 = _State_65._3;
        const v_assert$65 = _State_65._2;
        const bindings$65 = _State_65._1;
        const _p$79 = "dialog";
        const _p$80 = "地图编辑";
        const _bind$322 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$63, "getByRole", [_p$79, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$80 }, { _0: "exact", _1: true }], 2))]);
        let v_panel$60;
        if (_bind$322.$tag === 1) {
          const _ok = _bind$322;
          v_panel$60 = _ok._0;
        } else {
          return _bind$322;
        }
        const _bind$323 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_panel$60, "waitFor", []);
        let _tmp$226;
        if (_bind$323.$tag === 1) {
          const _ok = _bind$323;
          _tmp$226 = _ok._0;
        } else {
          return _bind$323;
        }
        const _bind$324 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$226, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$325 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__64(_cont_param$21, bindings$65, v_assert$65, v_fs$65, v_path$65, v_browser$65, v_route$65, v_viewport$63, v_page$63, v_errors$63, v_panel$60, _$69, _bind$321, _bind$320, _cont$64, _err_cont$65));
            let _bind$326;
            if (_bind$325.$tag === 1) {
              const _ok = _bind$325;
              _bind$326 = _ok._0;
            } else {
              const _err$2 = _bind$325;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$326 === undefined) {
              return;
            } else {
              const _Some = _bind$326;
              const _payload = _Some;
              _cont$64(_payload);
              return;
            }
          }
          _err_cont$65(_err);
        }, _err_cont$65);
        let _tmp$227;
        if (_bind$324.$tag === 1) {
          const _ok = _bind$324;
          _tmp$227 = _ok._0;
        } else {
          return _bind$324;
        }
        const _tmp$228 = _tmp$227;
        if (_tmp$228.$tag === 1) {
          const _Some = _tmp$228;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__64(_payload, bindings$65, v_assert$65, v_fs$65, v_path$65, v_browser$65, v_route$65, v_viewport$63, v_page$63, v_errors$63, v_panel$60, _$69, _bind$321, _bind$320, _cont$64, _err_cont$65);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 66: {
        const _State_66 = _state$2;
        const _err_cont$66 = _State_66._14;
        const _cont$65 = _State_66._13;
        const _bind$325 = _State_66._12;
        const _bind$326 = _State_66._11;
        const _$70 = _State_66._10;
        const v_errors$64 = _State_66._9;
        const v_page$64 = _State_66._8;
        const v_viewport$64 = _State_66._7;
        const v_route$66 = _State_66._6;
        const v_browser$66 = _State_66._5;
        const v_path$66 = _State_66._4;
        const v_fs$66 = _State_66._3;
        const v_assert$66 = _State_66._2;
        const bindings$66 = _State_66._1;
        const _p$81 = "button";
        const _p$82 = "打开地图编辑";
        const _bind$327 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$64, "getByRole", [_p$81, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$82 }, { _0: "exact", _1: true }], 2))]);
        let _tmp$229;
        if (_bind$327.$tag === 1) {
          const _ok = _bind$327;
          _tmp$229 = _ok._0;
        } else {
          return _bind$327;
        }
        const _bind$328 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$229, "click", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "timeout", _1: 8000 }], 1))]);
        let _tmp$230;
        if (_bind$328.$tag === 1) {
          const _ok = _bind$328;
          _tmp$230 = _ok._0;
        } else {
          return _bind$328;
        }
        const _bind$329 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$230, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$330 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__65(_cont_param$21, bindings$66, v_assert$66, v_fs$66, v_path$66, v_browser$66, v_route$66, v_viewport$64, v_page$64, v_errors$64, _$70, _bind$326, _bind$325, _cont$65, _err_cont$66));
            let _bind$331;
            if (_bind$330.$tag === 1) {
              const _ok = _bind$330;
              _bind$331 = _ok._0;
            } else {
              const _err$2 = _bind$330;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$331 === undefined) {
              return;
            } else {
              const _Some = _bind$331;
              const _payload = _Some;
              _cont$65(_payload);
              return;
            }
          }
          _err_cont$66(_err);
        }, _err_cont$66);
        let _tmp$231;
        if (_bind$329.$tag === 1) {
          const _ok = _bind$329;
          _tmp$231 = _ok._0;
        } else {
          return _bind$329;
        }
        const _tmp$232 = _tmp$231;
        if (_tmp$232.$tag === 1) {
          const _Some = _tmp$232;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__65(_payload, bindings$66, v_assert$66, v_fs$66, v_path$66, v_browser$66, v_route$66, v_viewport$64, v_page$64, v_errors$64, _$70, _bind$326, _bind$325, _cont$65, _err_cont$66);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 67: {
        const _State_67 = _state$2;
        const _err_cont$67 = _State_67._14;
        const _cont$66 = _State_67._13;
        const _bind$330 = _State_67._12;
        const _bind$331 = _State_67._11;
        const _$71 = _State_67._10;
        const v_errors$65 = _State_67._9;
        const v_page$65 = _State_67._8;
        const v_viewport$65 = _State_67._7;
        const v_route$67 = _State_67._6;
        const v_browser$67 = _State_67._5;
        const v_path$67 = _State_67._4;
        const v_fs$67 = _State_67._3;
        const v_assert$67 = _State_67._2;
        const bindings$67 = _State_67._1;
        const _p$83 = "地图设置";
        const _bind$332 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$65, "getByLabel", [_p$83, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "exact", _1: true }], 1))]);
        let _tmp$233;
        if (_bind$332.$tag === 1) {
          const _ok = _bind$332;
          _tmp$233 = _ok._0;
        } else {
          return _bind$332;
        }
        const _bind$333 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$233, "click", []);
        let _tmp$234;
        if (_bind$333.$tag === 1) {
          const _ok = _bind$333;
          _tmp$234 = _ok._0;
        } else {
          return _bind$333;
        }
        const _bind$334 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$234, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$335 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__66(_cont_param$21, bindings$67, v_assert$67, v_fs$67, v_path$67, v_browser$67, v_route$67, v_viewport$65, v_page$65, v_errors$65, _$71, _bind$331, _bind$330, _cont$66, _err_cont$67));
            let _bind$336;
            if (_bind$335.$tag === 1) {
              const _ok = _bind$335;
              _bind$336 = _ok._0;
            } else {
              const _err$2 = _bind$335;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$336 === undefined) {
              return;
            } else {
              const _Some = _bind$336;
              const _payload = _Some;
              _cont$66(_payload);
              return;
            }
          }
          _err_cont$67(_err);
        }, _err_cont$67);
        let _tmp$235;
        if (_bind$334.$tag === 1) {
          const _ok = _bind$334;
          _tmp$235 = _ok._0;
        } else {
          return _bind$334;
        }
        const _tmp$236 = _tmp$235;
        if (_tmp$236.$tag === 1) {
          const _Some = _tmp$236;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__66(_payload, bindings$67, v_assert$67, v_fs$67, v_path$67, v_browser$67, v_route$67, v_viewport$65, v_page$65, v_errors$65, _$71, _bind$331, _bind$330, _cont$66, _err_cont$67);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 68: {
        const _State_68 = _state$2;
        const _err_cont$68 = _State_68._14;
        const _cont$67 = _State_68._13;
        const _bind$335 = _State_68._12;
        const _bind$336 = _State_68._11;
        const _$72 = _State_68._10;
        const v_errors$66 = _State_68._9;
        const v_page$66 = _State_68._8;
        const v_viewport$66 = _State_68._7;
        const v_route$68 = _State_68._6;
        const v_browser$68 = _State_68._5;
        const v_path$68 = _State_68._4;
        const v_fs$68 = _State_68._3;
        const v_assert$68 = _State_68._2;
        const bindings$68 = _State_68._1;
        const _p$84 = "#street-location";
        const _bind$337 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$66, "locator", [_p$84]);
        let _tmp$237;
        if (_bind$337.$tag === 1) {
          const _ok = _bind$337;
          _tmp$237 = _ok._0;
        } else {
          return _bind$337;
        }
        const _bind$338 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$237, "click", []);
        let _tmp$238;
        if (_bind$338.$tag === 1) {
          const _ok = _bind$338;
          _tmp$238 = _ok._0;
        } else {
          return _bind$338;
        }
        const _bind$339 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$238, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$340 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__67(_cont_param$21, bindings$68, v_assert$68, v_fs$68, v_path$68, v_browser$68, v_route$68, v_viewport$66, v_page$66, v_errors$66, _$72, _bind$336, _bind$335, _cont$67, _err_cont$68));
            let _bind$341;
            if (_bind$340.$tag === 1) {
              const _ok = _bind$340;
              _bind$341 = _ok._0;
            } else {
              const _err$2 = _bind$340;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$341 === undefined) {
              return;
            } else {
              const _Some = _bind$341;
              const _payload = _Some;
              _cont$67(_payload);
              return;
            }
          }
          _err_cont$68(_err);
        }, _err_cont$68);
        let _tmp$239;
        if (_bind$339.$tag === 1) {
          const _ok = _bind$339;
          _tmp$239 = _ok._0;
        } else {
          return _bind$339;
        }
        const _tmp$240 = _tmp$239;
        if (_tmp$240.$tag === 1) {
          const _Some = _tmp$240;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__67(_payload, bindings$68, v_assert$68, v_fs$68, v_path$68, v_browser$68, v_route$68, v_viewport$66, v_page$66, v_errors$66, _$72, _bind$336, _bind$335, _cont$67, _err_cont$68);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 69: {
        const _State_69 = _state$2;
        const _err_cont$69 = _State_69._14;
        const _cont$68 = _State_69._13;
        const _bind$340 = _State_69._12;
        const _bind$341 = _State_69._11;
        const _$73 = _State_69._10;
        const v_errors$67 = _State_69._9;
        const v_page$67 = _State_69._8;
        const v_viewport$67 = _State_69._7;
        const v_route$69 = _State_69._6;
        const v_browser$69 = _State_69._5;
        const v_path$69 = _State_69._4;
        const v_fs$69 = _State_69._3;
        const v_assert$69 = _State_69._2;
        const bindings$69 = _State_69._1;
        const _p$85 = "domcontentloaded";
        const _bind$342 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page$67, "goto", [v_route$69, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "waitUntil", _1: _p$85 }], 1))]);
        let _tmp$241;
        if (_bind$342.$tag === 1) {
          const _ok = _bind$342;
          _tmp$241 = _ok._0;
        } else {
          return _bind$342;
        }
        const _bind$343 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$241, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$344 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__68(_cont_param$21, bindings$69, v_assert$69, v_fs$69, v_path$69, v_browser$69, v_route$69, v_viewport$67, v_page$67, v_errors$67, _$73, _bind$341, _bind$340, _cont$68, _err_cont$69));
            let _bind$345;
            if (_bind$344.$tag === 1) {
              const _ok = _bind$344;
              _bind$345 = _ok._0;
            } else {
              const _err$2 = _bind$344;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$345 === undefined) {
              return;
            } else {
              const _Some = _bind$345;
              const _payload = _Some;
              _cont$68(_payload);
              return;
            }
          }
          _err_cont$69(_err);
        }, _err_cont$69);
        let _tmp$242;
        if (_bind$343.$tag === 1) {
          const _ok = _bind$343;
          _tmp$242 = _ok._0;
        } else {
          return _bind$343;
        }
        const _tmp$243 = _tmp$242;
        if (_tmp$243.$tag === 1) {
          const _Some = _tmp$243;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__68(_payload, bindings$69, v_assert$69, v_fs$69, v_path$69, v_browser$69, v_route$69, v_viewport$67, v_page$67, v_errors$67, _$73, _bind$341, _bind$340, _cont$68, _err_cont$69);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 70: {
        const _State_70 = _state$2;
        const _err_cont$70 = _State_70._12;
        const _cont$69 = _State_70._11;
        const _bind$344 = _State_70._10;
        const _bind$345 = _State_70._9;
        const _$74 = _State_70._8;
        const v_viewport$68 = _State_70._7;
        const v_route$70 = _State_70._6;
        const v_browser$70 = _State_70._5;
        const v_path$70 = _State_70._4;
        const v_fs$70 = _State_70._3;
        const v_assert$70 = _State_70._2;
        const bindings$70 = _State_70._1;
        const _cont_param$21 = _State_70._0;
        const v_errors$68 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _p$86 = "pageerror";
        const _p$87 = (v_error) => _M0FP36vectie14moontown_2dweb6bridge4call(v_errors$68, "push", [_M0FP36vectie14moontown_2dweb6bridge3get(v_error, "message")]);
        const _bind$346 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$21, "on", [_p$86, _p$87]);
        if (_bind$346.$tag === 1) {
          const _ok = _bind$346;
          _ok._0;
        } else {
          return _bind$346;
        }
        const _bind$347 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$21, "addInitScript", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$70, "probes"), "probe0")]);
        let _tmp$244;
        if (_bind$347.$tag === 1) {
          const _ok = _bind$347;
          _tmp$244 = _ok._0;
        } else {
          return _bind$347;
        }
        const _bind$348 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$244, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$349 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__69(_cont_param$22, bindings$70, v_assert$70, v_fs$70, v_path$70, v_browser$70, v_route$70, v_viewport$68, _cont_param$21, v_errors$68, _$74, _bind$345, _bind$344, _cont$69, _err_cont$70));
            let _bind$350;
            if (_bind$349.$tag === 1) {
              const _ok = _bind$349;
              _bind$350 = _ok._0;
            } else {
              const _err$2 = _bind$349;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$350 === undefined) {
              return;
            } else {
              const _Some = _bind$350;
              const _payload = _Some;
              _cont$69(_payload);
              return;
            }
          }
          _err_cont$70(_err);
        }, _err_cont$70);
        let _tmp$245;
        if (_bind$348.$tag === 1) {
          const _ok = _bind$348;
          _tmp$245 = _ok._0;
        } else {
          return _bind$348;
        }
        const _tmp$246 = _tmp$245;
        if (_tmp$246.$tag === 1) {
          const _Some = _tmp$246;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__69(_payload, bindings$70, v_assert$70, v_fs$70, v_path$70, v_browser$70, v_route$70, v_viewport$68, _cont_param$21, v_errors$68, _$74, _bind$345, _bind$344, _cont$69, _err_cont$70);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 71: {
        const _State_71 = _state$2;
        const _err_cont$71 = _State_71._7;
        const v_route$71 = _State_71._6;
        const v_browser$71 = _State_71._5;
        const v_path$71 = _State_71._4;
        const v_fs$71 = _State_71._3;
        const v_assert$71 = _State_71._2;
        const bindings$71 = _State_71._1;
        const _bind$349 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "width", _1: 1280 }, { _0: "height", _1: 800 }], 2)), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "width", _1: 390 }, { _0: "height", _1: 844 }], 2))]));
        const _bind$350 = _bind$349.len;
        const _bind$351 = _bind$349.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629_2afor__1(0, bindings$71, v_assert$71, v_fs$71, v_path$71, v_browser$71, v_route$71, _bind$350, _bind$351, _err_cont$71);
        continue _L;
      }
      case 72: {
        const _State_72 = _state$2;
        const _err_cont$72 = _State_72._9;
        const _cont$70 = _State_72._8;
        const v_guest = _State_72._7;
        const v_route$72 = _State_72._6;
        const v_browser$72 = _State_72._5;
        const v_path$72 = _State_72._4;
        const v_fs$72 = _State_72._3;
        const v_assert$72 = _State_72._2;
        const bindings$72 = _State_72._1;
        const _cont_param$22 = _State_72._0;
        const _bind$352 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$72, "equal", [_cont_param$22, 0]);
        if (_bind$352.$tag === 1) {
          const _ok = _bind$352;
          _ok._0;
        } else {
          return _bind$352;
        }
        const _bind$353 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_guest, "close", []);
        let _tmp$247;
        if (_bind$353.$tag === 1) {
          const _ok = _bind$353;
          _tmp$247 = _ok._0;
        } else {
          return _bind$353;
        }
        const _bind$354 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$247, (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$355 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__71(_cont_param$23, bindings$72, v_assert$72, v_fs$72, v_path$72, v_browser$72, v_route$72, _err_cont$72));
            let _bind$356;
            if (_bind$355.$tag === 1) {
              const _ok = _bind$355;
              _bind$356 = _ok._0;
            } else {
              const _err$2 = _bind$355;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$356 === undefined) {
              return;
            } else {
              const _Some = _bind$356;
              const _payload = _Some;
              _cont$70(_payload);
              return;
            }
          }
          _err_cont$72(_err);
        }, _err_cont$72);
        let _tmp$248;
        if (_bind$354.$tag === 1) {
          const _ok = _bind$354;
          _tmp$248 = _ok._0;
        } else {
          return _bind$354;
        }
        const _tmp$249 = _tmp$248;
        if (_tmp$249.$tag === 1) {
          const _Some = _tmp$249;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__71(_payload, bindings$72, v_assert$72, v_fs$72, v_path$72, v_browser$72, v_route$72, _err_cont$72);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 73: {
        const _State_73 = _state$2;
        const _err_cont$73 = _State_73._9;
        const _cont$71 = _State_73._8;
        const v_guest$2 = _State_73._7;
        const v_route$73 = _State_73._6;
        const v_browser$73 = _State_73._5;
        const v_path$73 = _State_73._4;
        const v_fs$73 = _State_73._3;
        const v_assert$73 = _State_73._2;
        const bindings$73 = _State_73._1;
        const _p$88 = "button[aria-controls=map-lab-panel]";
        const _bind$355 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_guest$2, "locator", [_p$88]);
        let _tmp$250;
        if (_bind$355.$tag === 1) {
          const _ok = _bind$355;
          _tmp$250 = _ok._0;
        } else {
          return _bind$355;
        }
        const _bind$356 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$250, "count", []);
        let _tmp$251;
        if (_bind$356.$tag === 1) {
          const _ok = _bind$356;
          _tmp$251 = _ok._0;
        } else {
          return _bind$356;
        }
        const _bind$357 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$251, (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$358 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__72(_cont_param$23, bindings$73, v_assert$73, v_fs$73, v_path$73, v_browser$73, v_route$73, v_guest$2, _cont$71, _err_cont$73));
            let _bind$359;
            if (_bind$358.$tag === 1) {
              const _ok = _bind$358;
              _bind$359 = _ok._0;
            } else {
              const _err$2 = _bind$358;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$359 === undefined) {
              return;
            } else {
              const _Some = _bind$359;
              const _payload = _Some;
              _cont$71(_payload);
              return;
            }
          }
          _err_cont$73(_err);
        }, _err_cont$73);
        let _tmp$252;
        if (_bind$357.$tag === 1) {
          const _ok = _bind$357;
          _tmp$252 = _ok._0;
        } else {
          return _bind$357;
        }
        const _tmp$253 = _tmp$252;
        if (_tmp$253.$tag === 1) {
          const _Some = _tmp$253;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__72(_payload, bindings$73, v_assert$73, v_fs$73, v_path$73, v_browser$73, v_route$73, v_guest$2, _cont$71, _err_cont$73);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 74: {
        const _State_74 = _state$2;
        const _err_cont$74 = _State_74._9;
        const _cont$72 = _State_74._8;
        const v_guest$3 = _State_74._7;
        const v_route$74 = _State_74._6;
        const v_browser$74 = _State_74._5;
        const v_path$74 = _State_74._4;
        const v_fs$74 = _State_74._3;
        const v_assert$74 = _State_74._2;
        const bindings$74 = _State_74._1;
        const _p$89 = "#street-overview";
        const _bind$358 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_guest$3, "locator", [_p$89]);
        let _tmp$254;
        if (_bind$358.$tag === 1) {
          const _ok = _bind$358;
          _tmp$254 = _ok._0;
        } else {
          return _bind$358;
        }
        const _bind$359 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$254, "waitFor", []);
        let _tmp$255;
        if (_bind$359.$tag === 1) {
          const _ok = _bind$359;
          _tmp$255 = _ok._0;
        } else {
          return _bind$359;
        }
        const _bind$360 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$255, (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$361 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__73(_cont_param$23, bindings$74, v_assert$74, v_fs$74, v_path$74, v_browser$74, v_route$74, v_guest$3, _cont$72, _err_cont$74));
            let _bind$362;
            if (_bind$361.$tag === 1) {
              const _ok = _bind$361;
              _bind$362 = _ok._0;
            } else {
              const _err$2 = _bind$361;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$362 === undefined) {
              return;
            } else {
              const _Some = _bind$362;
              const _payload = _Some;
              _cont$72(_payload);
              return;
            }
          }
          _err_cont$74(_err);
        }, _err_cont$74);
        let _tmp$256;
        if (_bind$360.$tag === 1) {
          const _ok = _bind$360;
          _tmp$256 = _ok._0;
        } else {
          return _bind$360;
        }
        const _tmp$257 = _tmp$256;
        if (_tmp$257.$tag === 1) {
          const _Some = _tmp$257;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__73(_payload, bindings$74, v_assert$74, v_fs$74, v_path$74, v_browser$74, v_route$74, v_guest$3, _cont$72, _err_cont$74);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 75: {
        const _State_75 = _state$2;
        const _err_cont$75 = _State_75._9;
        const _cont$73 = _State_75._8;
        const v_guest$4 = _State_75._7;
        const v_route$75 = _State_75._6;
        const v_browser$75 = _State_75._5;
        const v_path$75 = _State_75._4;
        const v_fs$75 = _State_75._3;
        const v_assert$75 = _State_75._2;
        const bindings$75 = _State_75._1;
        const _p$90 = "#street-location";
        const _bind$361 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_guest$4, "locator", [_p$90]);
        let _tmp$258;
        if (_bind$361.$tag === 1) {
          const _ok = _bind$361;
          _tmp$258 = _ok._0;
        } else {
          return _bind$361;
        }
        const _bind$362 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$258, "click", []);
        let _tmp$259;
        if (_bind$362.$tag === 1) {
          const _ok = _bind$362;
          _tmp$259 = _ok._0;
        } else {
          return _bind$362;
        }
        const _bind$363 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$259, (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$364 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__74(_cont_param$23, bindings$75, v_assert$75, v_fs$75, v_path$75, v_browser$75, v_route$75, v_guest$4, _cont$73, _err_cont$75));
            let _bind$365;
            if (_bind$364.$tag === 1) {
              const _ok = _bind$364;
              _bind$365 = _ok._0;
            } else {
              const _err$2 = _bind$364;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$365 === undefined) {
              return;
            } else {
              const _Some = _bind$365;
              const _payload = _Some;
              _cont$73(_payload);
              return;
            }
          }
          _err_cont$75(_err);
        }, _err_cont$75);
        let _tmp$260;
        if (_bind$363.$tag === 1) {
          const _ok = _bind$363;
          _tmp$260 = _ok._0;
        } else {
          return _bind$363;
        }
        const _tmp$261 = _tmp$260;
        if (_tmp$261.$tag === 1) {
          const _Some = _tmp$261;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__74(_payload, bindings$75, v_assert$75, v_fs$75, v_path$75, v_browser$75, v_route$75, v_guest$4, _cont$73, _err_cont$75);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_76 = _state$2;
        const _err_cont$76 = _State_76._8;
        const _cont$74 = _State_76._7;
        const v_route$76 = _State_76._6;
        const v_browser$76 = _State_76._5;
        const v_path$76 = _State_76._4;
        const v_fs$76 = _State_76._3;
        const v_assert$76 = _State_76._2;
        const bindings$76 = _State_76._1;
        const _cont_param$23 = _State_76._0;
        const _p$91 = "domcontentloaded";
        const _bind$364 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$23, "goto", [v_route$76, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "waitUntil", _1: _p$91 }], 1))]);
        let _tmp$262;
        if (_bind$364.$tag === 1) {
          const _ok = _bind$364;
          _tmp$262 = _ok._0;
        } else {
          return _bind$364;
        }
        const _bind$365 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$262, (_cont_param$24) => {
          let _err;
          _L$2: {
            const _bind$366 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__75(_cont_param$24, bindings$76, v_assert$76, v_fs$76, v_path$76, v_browser$76, v_route$76, _cont_param$23, _cont$74, _err_cont$76));
            let _bind$367;
            if (_bind$366.$tag === 1) {
              const _ok = _bind$366;
              _bind$367 = _ok._0;
            } else {
              const _err$2 = _bind$366;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$367 === undefined) {
              return;
            } else {
              const _Some = _bind$367;
              const _payload = _Some;
              _cont$74(_payload);
              return;
            }
          }
          _err_cont$76(_err);
        }, _err_cont$76);
        let _tmp$263;
        if (_bind$365.$tag === 1) {
          const _ok = _bind$365;
          _tmp$263 = _ok._0;
        } else {
          return _bind$365;
        }
        const _tmp$264 = _tmp$263;
        if (_tmp$264.$tag === 1) {
          const _Some = _tmp$264;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__75(_payload, bindings$76, v_assert$76, v_fs$76, v_path$76, v_browser$76, v_route$76, _cont_param$23, _cont$74, _err_cont$76);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS867(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const outcome = _State_0._1;
        if (outcome.$tag === 1) {
        } else {
          const _Err = outcome;
          const _cause = _Err._0;
          _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const v_browser = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_browser, "close", []);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__0(_cont_param$2, _cont_param));
            let _tmp$4;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__0(_payload, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_base = _State_2._5;
        const v_path = _State_2._4;
        const v_fs = _State_2._3;
        const v_assert = _State_2._2;
        const bindings = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
          const _p = "?view=overview&community=0";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$6, [_p, v_base]);
          let _tmp$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$7 = _ok._0;
          } else {
            return _bind$6;
          }
          const v_route = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$7, "href");
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$2, "newPage", []);
          let _tmp$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$8 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont$3, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__76(_cont_param$3, bindings, v_assert, v_fs, v_path, _cont_param$2, v_route, _cont$3, _err_cont$3));
              let _bind$10;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _bind$10 = _ok._0;
              } else {
                const _err$2 = _bind$9;
                _err = _err$2._0;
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
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$9;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$9 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$10 = _tmp$9;
          if (_tmp$10.$tag === 1) {
            const _Some = _tmp$10;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS866(_cont$3, new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS629State__76(_payload, bindings, v_assert, v_fs, v_path, _cont_param$2, v_route, _cont$3, _err_cont$3));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__1(_cont_param$3, _cont_param$2, _cont$2, _err_cont$2));
            let _tmp$6;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__1(_payload, _cont_param$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initialize(bindings) {
  const v_require = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadRequires"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
  const _p = "node:assert/strict";
  const v_assert = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p]);
  const _p$2 = "node:fs/promises";
  const v_fs = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$2]);
  const _p$3 = "node:path";
  const v_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$3]);
  const group_285 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "PLAYWRIGHT_MODULE"), () => {
    const _p$4 = "playwright";
    return _p$4;
  })]);
  const v_chromium = _M0FP36vectie14moontown_2dweb6bridge3get(group_285, "chromium");
  const v_base = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "MOONTOWN_URL"), () => {
    const _p$4 = "http://127.0.0.1:17881/";
    return _p$4;
  });
  const _p$4 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = { _0: "channel", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "BROWSER_CHANNEL"), () => {
      const _p$5 = "chrome";
      return _p$5;
    }) };
    const _p$5 = "--enable-unsafe-swiftshader";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_chromium, "launch", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "args", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$5]) }], 2))]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__2(_cont_param, bindings, v_assert, v_fs, v_path, v_base, _cont, _err_cont));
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
      return _M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initializeN16_2aasync__driverS867(new _M0DTP36vectie14moontown_2dweb23check__map__editor__mjs65_24vectie_2fmoontown_2dweb_2fcheck__map__editor__mjs_2einitializeL5StateS578State__2(_payload, bindings, v_assert, v_fs, v_path, v_base, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_p$4, []);
  const _p$5 = (v_error) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [v_error]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "exitCode", 1);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "catch", [_p$5]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb23check__map__editor__mjs10initialize({meta: import.meta, "probes": townImport0, "loadRequires": townImport1["createRequire"]});
