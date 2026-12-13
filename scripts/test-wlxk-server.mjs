// Generated from src/ui/town-web/test_wlxk_server_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./test-wlxk-server-probes.mjs"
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
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS8611_2awhile__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS8611_2awhile__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS918State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS918State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1448State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1448State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1448State__1(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1448State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__4(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__4.prototype.$tag = 4;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2248State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2248State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2248State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2248State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__9.prototype.$tag = 9;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__10.prototype.$tag = 10;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__11.prototype.$tag = 11;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__12.prototype.$tag = 12;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__13.prototype.$tag = 13;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__14.prototype.$tag = 14;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__15.prototype.$tag = 15;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__16.prototype.$tag = 16;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__17.prototype.$tag = 17;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__18(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__18.prototype.$tag = 18;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__19(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__19.prototype.$tag = 19;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__20(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__20.prototype.$tag = 20;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS25112_2awhile__21(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS25112_2awhile__21.prototype.$tag = 21;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__22(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__22.prototype.$tag = 22;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__23(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__23.prototype.$tag = 23;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__24(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__24.prototype.$tag = 24;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__25(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__25.prototype.$tag = 25;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__26(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__26.prototype.$tag = 26;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__27(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__27.prototype.$tag = 27;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__28(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__28.prototype.$tag = 28;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__29(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__29.prototype.$tag = 29;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__30.prototype.$tag = 30;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__31.prototype.$tag = 31;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__32(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__32.prototype.$tag = 32;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__33(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__33.prototype.$tag = 33;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__34.prototype.$tag = 34;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__35(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__35.prototype.$tag = 35;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__36(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__36.prototype.$tag = 36;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__37(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__37.prototype.$tag = 37;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__38(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__38.prototype.$tag = 38;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__39(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__39.prototype.$tag = 39;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__40(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__40.prototype.$tag = 40;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__41(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__41.prototype.$tag = 41;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__42(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__42.prototype.$tag = 42;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__43(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__43.prototype.$tag = 43;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__44(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__44.prototype.$tag = 44;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__45(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__45.prototype.$tag = 45;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__46(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__46.prototype.$tag = 46;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__47(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__47.prototype.$tag = 47;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__48(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__48.prototype.$tag = 48;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__49(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__49.prototype.$tag = 49;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__50(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__50.prototype.$tag = 50;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__51(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__51.prototype.$tag = 51;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__52(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__52.prototype.$tag = 52;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__53(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__53.prototype.$tag = 53;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__54(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__54.prototype.$tag = 54;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__55(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__55.prototype.$tag = 55;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__2.prototype.$tag = 2;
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
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS423 = 1;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS423;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS429(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS429(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS429(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS443(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS443(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS443(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS443(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS443(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS483GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS483GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS483GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS483GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS483GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS483GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS483GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS525GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS525GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS525GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS525GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS525GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS548GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS548GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS548GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS548GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS548GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS548GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS548GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS548GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS548GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS614GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS614GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS614GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS614GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS614GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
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
function _M0FP36vectie14moontown_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moontown_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoontown_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS773(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS773(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS773(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS792(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS792(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS792(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS822(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS857(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ok"))) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS858(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$2 = "server startup failed";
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
      case 1: {
        const _$42$while_1 = _state$2;
        const _err_cont = _$42$while_1._5;
        const _cont = _$42$while_1._4;
        const first_1194 = _$42$while_1._3;
        const v_i = _$42$while_1._2;
        const v_sleep = _$42$while_1._1;
        const v_base = _$42$while_1._0;
        if (first_1194.val) {
          first_1194.val = false;
        } else {
          v_i.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
        }
        const _p$3 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i.val, 80, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__0(undefined);
          continue _L;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
          const _tmp$7 = v_base.val;
          const _p$4 = "/wlxk/api/health";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$4)]);
          let _tmp$8;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$8 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS918State__0(_cont_param));
              let _bind$9;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _bind$9 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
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
            return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS857(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS918State__0(_payload));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__3(_cont_param, v_base, v_sleep, v_i, first_1194, _cont, _err_cont));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__3(_payload, v_base, v_sleep, v_i, first_1194, _cont, _err_cont);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const first_1194$2 = _State_2._4;
        const v_i$2 = _State_2._3;
        const v_sleep$2 = _State_2._2;
        const v_base$2 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS8611_2awhile__1(v_base$2, v_sleep$2, v_i$2, first_1194$2, _cont$2, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const first_1194$3 = _State_3._4;
        const v_i$3 = _State_3._3;
        const v_sleep$3 = _State_3._2;
        const v_base$3 = _State_3._1;
        const _cont_param = _State_3._0;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_sleep$3.val, [100]);
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__2(_cont_param$2, v_base$3, v_sleep$3, v_i$3, first_1194$3, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$7 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS868State__2(_payload, v_base$3, v_sleep$3, v_i$3, first_1194$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS859(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1448State__0(undefined);
      continue;
    }
  }
}
function _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS860(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_page = _State_0._1;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_page));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const v_base = _State_1._1;
        const _cont_param = _State_1._0;
        const _p$2 = "console";
        const _p$3 = (v_m) => {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(v_m, "type", []);
          const _p$4 = "error";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$4);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
            const _p$6 = "browser:";
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "error", [_p$6, _M0FP36vectie14moontown_2dweb6bridge4call(v_m, "text", [])]);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "on", [_p$2, _p$3]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _p$4 = "websocket";
        const _p$5 = (v_ws) => {
          const _p$6 = "socketerror";
          const _p$7 = (v_e) => {
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
            const _p$8 = "websocket:";
            return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "error", [_p$8, v_e]);
          };
          return _M0FP36vectie14moontown_2dweb6bridge4call(v_ws, "on", [_p$6, _p$7]);
        };
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "on", [_p$4, _p$5]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$3 = v_base.val;
        const _p$6 = "/wlxk/api/health";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "goto", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$6)]);
        let _tmp$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$4 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__0(_cont_param$2, _cont_param));
            let _tmp$5;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__0(_payload, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const v_context = _State_2._2;
        const v_base$2 = _State_2._1;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_context, "newPage", []);
        let _tmp$7;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__1(_cont_param$2, v_base$2, _cont$2, _err_cont$2));
            let _tmp$8;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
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
          _err_cont$2(_err);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__1(_payload, v_base$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._4;
        const _cont$3 = _State_3._3;
        const v_context$2 = _State_3._2;
        const v_base$3 = _State_3._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__2(undefined, v_base$3, v_context$2, _cont$3, _err_cont$3);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._4;
        const _cont$4 = _State_4._3;
        const v_cookie = _State_4._2;
        const v_base$4 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_cookie)) {
          const _p$7 = "lunanexa_http_enterprise_oidc";
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$2, "addCookies", [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$7 }, { _0: "value", _1: v_cookie }, { _0: "url", _1: v_base$4.val }], 3))])]);
          let _tmp$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$10 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$11 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__3(_cont_param$3, v_base$4, _cont_param$2, _cont$4, _err_cont$4));
              let _tmp$11;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _tmp$11 = _ok._0;
              } else {
                const _err$2 = _bind$11;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$12 = _tmp$11;
              if (_tmp$12.$tag === 1) {
                const _Some = _tmp$12;
                const _payload = _Some._0;
                _cont$4(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$11 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$12 = _tmp$11;
          if (_tmp$12.$tag === 1) {
            const _Some = _tmp$12;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__3(_payload, v_base$4, _cont_param$2, _cont$4, _err_cont$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__2(undefined, v_base$4, _cont_param$2, _cont$4, _err_cont$4);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS861(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_page = _State_1._2;
      const bindings = _State_1._1;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "probes"), "probe2")]);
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2248State__0(_cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2248State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_result = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_result.val, _M0FP36vectie14moontown_2dweb6bridge11null__value, 2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "log", [_tmp$4]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const v_result$2 = _State_1._1;
        const _tmp$5 = v_result$2.val;
        const _p$2 = "fixture A/B: shared account recovery, separation, failed identity closed, process restart, revocation passed";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "accounts", _p$2);
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__0(undefined, v_result$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._6;
        const _err_cont = _State_2._5;
        const _cont = _State_2._4;
        const v_ac2 = _State_2._3;
        const v_result$3 = _State_2._2;
        const bindings = _State_2._1;
        const _cont_param = _State_2._0;
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "code"), 401]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_ac2, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "probes"), "probe8"), _M0FP36vectie14moontown_2dweb6bridge11null__value, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "timeout", _1: 15000 }], 1))]);
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__1(_cont_param$2, v_result$3));
            let _tmp$7;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__1(_payload, v_result$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$2 = _State_3._11;
        const _cont$2 = _State_3._10;
        const v_au = _State_3._9;
        const v_ac2$2 = _State_3._8;
        const v_ac = _State_3._7;
        const v_saved = _State_3._6;
        const v_api = _State_3._5;
        const v_result$4 = _State_3._4;
        const v_account_active = _State_3._3;
        const v_assert = _State_3._2;
        const bindings$2 = _State_3._1;
        v_account_active.val = false;
        v_account_active.val;
        const _arg$2 = v_assert.val;
        const _tmp$9 = v_api.val;
        const _p$3 = "save";
        const object_6181 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_6181, v_saved]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_6181, "session", _M0FP36vectie14moontown_2dweb6bridge3get(v_au, "id"));
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [v_ac, _p$3, object_6181]);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__2(_cont_param$2, bindings$2, v_result$4, v_ac2$2, _cont$2, _err_cont$2, _arg$2));
            let _tmp$11;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$11;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$11 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__2(_payload, bindings$2, v_result$4, v_ac2$2, _cont$2, _err_cont$2, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg$3 = _State_4._13;
        const _err_cont$3 = _State_4._12;
        const _cont$3 = _State_4._11;
        const v_au$2 = _State_4._10;
        const v_ac2$3 = _State_4._9;
        const v_ac$2 = _State_4._8;
        const v_saved$2 = _State_4._7;
        const v_socket = _State_4._6;
        const v_api$2 = _State_4._5;
        const v_result$5 = _State_4._4;
        const v_account_active$2 = _State_4._3;
        const v_assert$2 = _State_4._2;
        const bindings$3 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$2, "player"), "pos"), _M0FP36vectie14moontown_2dweb6bridge11null__value]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_socket.val, [v_ac2$3, _M0FP36vectie14moontown_2dweb6bridge3get(v_au$2, "id")]);
        let _tmp$13;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$13 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$13, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__3(_cont_param$3, bindings$3, v_assert$2, v_account_active$2, v_result$5, v_api$2, v_saved$2, v_ac$2, v_ac2$3, v_au$2, _cont$3, _err_cont$3));
            let _tmp$14;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$15 = _tmp$14;
            if (_tmp$15.$tag === 1) {
              const _Some = _tmp$15;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__3(_payload, bindings$3, v_assert$2, v_account_active$2, v_result$5, v_api$2, v_saved$2, v_ac$2, v_ac2$3, v_au$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _arg$4 = _State_5._14;
        const _err_cont$4 = _State_5._13;
        const _cont$4 = _State_5._12;
        const v_au$3 = _State_5._11;
        const v_ac2$4 = _State_5._10;
        const v_bc = _State_5._9;
        const v_ac$3 = _State_5._8;
        const v_saved$3 = _State_5._7;
        const v_socket$2 = _State_5._6;
        const v_api$3 = _State_5._5;
        const v_result$6 = _State_5._4;
        const v_account_active$3 = _State_5._3;
        const v_assert$3 = _State_5._2;
        const bindings$4 = _State_5._1;
        const _cont_param$3 = _State_5._0;
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$4, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$3, "player"), "pos"), "x"), 123]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _arg$5 = v_assert$3.val;
        const _tmp$16 = v_api$3.val;
        const _p$4 = "session";
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$16, [v_bc, _p$4]);
        let _tmp$17;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$17 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__4(_cont_param$4, bindings$4, v_assert$3, v_account_active$3, v_result$6, v_api$3, v_socket$2, v_saved$3, v_ac$3, v_ac2$4, v_au$3, _cont$4, _err_cont$4, _arg$5));
            let _tmp$18;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$18 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$19 = _tmp$18;
            if (_tmp$19.$tag === 1) {
              const _Some = _tmp$19;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__4(_payload, bindings$4, v_assert$3, v_account_active$3, v_result$6, v_api$3, v_socket$2, v_saved$3, v_ac$3, v_ac2$4, v_au$3, _cont$4, _err_cont$4, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$5 = _State_6._13;
        const _cont$5 = _State_6._12;
        const v_au$4 = _State_6._11;
        const v_ac2$5 = _State_6._10;
        const v_bc$2 = _State_6._9;
        const v_ac$4 = _State_6._8;
        const v_saved$4 = _State_6._7;
        const v_socket$3 = _State_6._6;
        const v_api$4 = _State_6._5;
        const v_result$7 = _State_6._4;
        const v_account_active$4 = _State_6._3;
        const v_assert$4 = _State_6._2;
        const bindings$5 = _State_6._1;
        const _arg$6 = v_assert$4.val;
        const _tmp$20 = v_api$4.val;
        const _p$5 = "session";
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$20, [v_ac2$5, _p$5]);
        let _tmp$21;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$21 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$21, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__5(_cont_param$4, bindings$5, v_assert$4, v_account_active$4, v_result$7, v_api$4, v_socket$3, v_saved$4, v_ac$4, v_bc$2, v_ac2$5, v_au$4, _cont$5, _err_cont$5, _arg$6));
            let _tmp$22;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$22;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$22 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__5(_payload, bindings$5, v_assert$4, v_account_active$4, v_result$7, v_api$4, v_socket$3, v_saved$4, v_ac$4, v_bc$2, v_ac2$5, v_au$4, _cont$5, _err_cont$5, _arg$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$6 = _State_7._14;
        const _cont$6 = _State_7._13;
        const v_au$5 = _State_7._12;
        const v_ac2$6 = _State_7._11;
        const v_bc$3 = _State_7._10;
        const v_ac$5 = _State_7._9;
        const v_saved$5 = _State_7._8;
        const v_socket$4 = _State_7._7;
        const v_api$5 = _State_7._6;
        const v_boot = _State_7._5;
        const v_result$8 = _State_7._4;
        const v_account_active$5 = _State_7._3;
        const v_assert$5 = _State_7._2;
        const bindings$6 = _State_7._1;
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_boot.val, []);
        let _tmp$24;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$24 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$24, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__6(_cont_param$4, bindings$6, v_assert$5, v_account_active$5, v_result$8, v_api$5, v_socket$4, v_saved$5, v_ac$5, v_bc$3, v_ac2$6, v_au$5, _cont$6, _err_cont$6));
            let _tmp$25;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$25 = _ok._0;
            } else {
              const _err$2 = _bind$20;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$26 = _tmp$25;
            if (_tmp$26.$tag === 1) {
              const _Some = _tmp$26;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$25;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$25 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__6(_payload, bindings$6, v_assert$5, v_account_active$5, v_result$8, v_api$5, v_socket$4, v_saved$5, v_ac$5, v_bc$3, v_ac2$6, v_au$5, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _arg$7 = _State_8._16;
        const _err_cont$7 = _State_8._15;
        const _cont$7 = _State_8._14;
        const v_au$6 = _State_8._13;
        const v_ac2$7 = _State_8._12;
        const v_bc$4 = _State_8._11;
        const v_ac$6 = _State_8._10;
        const v_saved$6 = _State_8._9;
        const v_socket$5 = _State_8._8;
        const v_api$6 = _State_8._7;
        const v_stop = _State_8._6;
        const v_boot$2 = _State_8._5;
        const v_result$9 = _State_8._4;
        const v_account_active$6 = _State_8._3;
        const v_assert$6 = _State_8._2;
        const bindings$7 = _State_8._1;
        const _cont_param$4 = _State_8._0;
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$7, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$4, "code"), 503]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_stop.val, []);
        let _tmp$27;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$27 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$27, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__7(_cont_param$5, bindings$7, v_assert$6, v_account_active$6, v_result$9, v_boot$2, v_api$6, v_socket$5, v_saved$6, v_ac$6, v_bc$4, v_ac2$7, v_au$6, _cont$7, _err_cont$7));
            let _tmp$28;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$28 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$29 = _tmp$28;
            if (_tmp$29.$tag === 1) {
              const _Some = _tmp$29;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$28;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$28 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__7(_payload, bindings$7, v_assert$6, v_account_active$6, v_result$9, v_boot$2, v_api$6, v_socket$5, v_saved$6, v_ac$6, v_bc$4, v_ac2$7, v_au$6, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _arg$8 = _State_9._17;
        const _err_cont$8 = _State_9._16;
        const _cont$8 = _State_9._15;
        const v_au$7 = _State_9._14;
        const v_fail = _State_9._13;
        const v_ac2$8 = _State_9._12;
        const v_bc$5 = _State_9._11;
        const v_ac$7 = _State_9._10;
        const v_saved$7 = _State_9._9;
        const v_socket$6 = _State_9._8;
        const v_api$7 = _State_9._7;
        const v_stop$2 = _State_9._6;
        const v_boot$3 = _State_9._5;
        const v_result$10 = _State_9._4;
        const v_account_active$7 = _State_9._3;
        const v_assert$7 = _State_9._2;
        const bindings$8 = _State_9._1;
        const _cont_param$5 = _State_9._0;
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$8, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$5, "code"), 409]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _arg$9 = v_assert$7.val;
        const _tmp$30 = v_api$7.val;
        const _p$6 = "visit";
        const _p$7 = "NoFallback";
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$30, [v_fail, _p$6, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$7 }], 1))]);
        let _tmp$31;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$31 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$31, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__8(_cont_param$6, bindings$8, v_assert$7, v_account_active$7, v_result$10, v_boot$3, v_stop$2, v_api$7, v_socket$6, v_saved$7, v_ac$7, v_bc$5, v_ac2$8, v_au$7, _cont$8, _err_cont$8, _arg$9));
            let _tmp$32;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$32 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$33 = _tmp$32;
            if (_tmp$33.$tag === 1) {
              const _Some = _tmp$33;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$32;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$32 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__8(_payload, bindings$8, v_assert$7, v_account_active$7, v_result$10, v_boot$3, v_stop$2, v_api$7, v_socket$6, v_saved$7, v_ac$7, v_bc$5, v_ac2$8, v_au$7, _cont$8, _err_cont$8, _arg$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _arg$10 = _State_10._17;
        const _err_cont$9 = _State_10._16;
        const _cont$9 = _State_10._15;
        const v_au$8 = _State_10._14;
        const v_fail$2 = _State_10._13;
        const v_ac2$9 = _State_10._12;
        const v_bc$6 = _State_10._11;
        const v_ac$8 = _State_10._10;
        const v_saved$8 = _State_10._9;
        const v_socket$7 = _State_10._8;
        const v_api$8 = _State_10._7;
        const v_stop$3 = _State_10._6;
        const v_boot$4 = _State_10._5;
        const v_result$11 = _State_10._4;
        const v_account_active$8 = _State_10._3;
        const v_assert$8 = _State_10._2;
        const bindings$9 = _State_10._1;
        const _cont_param$6 = _State_10._0;
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$10, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$6, "code"), 200]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _arg$11 = v_assert$8.val;
        const _tmp$34 = v_api$8.val;
        const _p$8 = "save";
        const object_5827 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5827, v_saved$8]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_5827, "session", _M0FP36vectie14moontown_2dweb6bridge3get(v_au$8, "id"));
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$34, [v_bc$6, _p$8, object_5827]);
        let _tmp$35;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$35 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$35, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__9(_cont_param$7, bindings$9, v_assert$8, v_account_active$8, v_result$11, v_boot$4, v_stop$3, v_api$8, v_socket$7, v_saved$8, v_ac$8, v_bc$6, v_ac2$9, v_fail$2, v_au$8, _cont$9, _err_cont$9, _arg$11));
            let _tmp$36;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$36 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$37 = _tmp$36;
            if (_tmp$37.$tag === 1) {
              const _Some = _tmp$37;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$36;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$36 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$37 = _tmp$36;
        if (_tmp$37.$tag === 1) {
          const _Some = _tmp$37;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__9(_payload, bindings$9, v_assert$8, v_account_active$8, v_result$11, v_boot$4, v_stop$3, v_api$8, v_socket$7, v_saved$8, v_ac$8, v_bc$6, v_ac2$9, v_fail$2, v_au$8, _cont$9, _err_cont$9, _arg$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 11: {
        const _State_11 = _state$2;
        const _arg$12 = _State_11._17;
        const _err_cont$10 = _State_11._16;
        const _cont$10 = _State_11._15;
        const v_au$9 = _State_11._14;
        const v_fail$3 = _State_11._13;
        const v_ac2$10 = _State_11._12;
        const v_bc$7 = _State_11._11;
        const v_ac$9 = _State_11._10;
        const v_saved$9 = _State_11._9;
        const v_socket$8 = _State_11._8;
        const v_api$9 = _State_11._7;
        const v_stop$4 = _State_11._6;
        const v_boot$5 = _State_11._5;
        const v_result$12 = _State_11._4;
        const v_account_active$9 = _State_11._3;
        const v_assert$9 = _State_11._2;
        const bindings$10 = _State_11._1;
        const _cont_param$7 = _State_11._0;
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$12, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$7, "player"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_au$9, "id")]);
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _ok._0;
        } else {
          return _bind$29;
        }
        const _arg$13 = v_assert$9.val;
        const _tmp$38 = v_api$9.val;
        const _p$9 = "save";
        const object_5751 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5751, v_saved$9]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_5751, "session", _M0FP36vectie14moontown_2dweb6bridge3get(v_au$9, "id"));
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$38, [v_ac$9, _p$9, object_5751]);
        let _tmp$39;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$39 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$39, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__10(_cont_param$8, bindings$10, v_assert$9, v_account_active$9, v_result$12, v_boot$5, v_stop$4, v_api$9, v_socket$8, v_saved$9, v_ac$9, v_bc$7, v_ac2$10, v_fail$3, v_au$9, _cont$10, _err_cont$10, _arg$13));
            let _tmp$40;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$40 = _ok._0;
            } else {
              const _err$2 = _bind$32;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$41 = _tmp$40;
            if (_tmp$41.$tag === 1) {
              const _Some = _tmp$41;
              const _payload = _Some._0;
              _cont$10(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$40;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$40 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$41 = _tmp$40;
        if (_tmp$41.$tag === 1) {
          const _Some = _tmp$41;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__10(_payload, bindings$10, v_assert$9, v_account_active$9, v_result$12, v_boot$5, v_stop$4, v_api$9, v_socket$8, v_saved$9, v_ac$9, v_bc$7, v_ac2$10, v_fail$3, v_au$9, _cont$10, _err_cont$10, _arg$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$11 = _State_12._16;
        const _cont$11 = _State_12._15;
        const v_au$10 = _State_12._14;
        const v_fail$4 = _State_12._13;
        const v_ac2$11 = _State_12._12;
        const v_bc$8 = _State_12._11;
        const v_ac$10 = _State_12._10;
        const v_saved$10 = _State_12._9;
        const v_socket$9 = _State_12._8;
        const v_api$10 = _State_12._7;
        const v_stop$5 = _State_12._6;
        const v_boot$6 = _State_12._5;
        const v_result$13 = _State_12._4;
        const v_account_active$10 = _State_12._3;
        const v_assert$10 = _State_12._2;
        const bindings$11 = _State_12._1;
        const _cont_param$8 = _State_12._0;
        const v_bu = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$8, "player");
        const _tmp$42 = v_assert$10.val;
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(v_au$10, "kind");
        const _p$10 = "account";
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$42, "equal", [_tmp$43, _p$10]);
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$10.val, "notEqual", [_M0FP36vectie14moontown_2dweb6bridge3get(v_au$10, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_bu, "id")]);
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _ok._0;
        } else {
          return _bind$33;
        }
        const _arg$14 = v_assert$10.val;
        const _tmp$44 = v_api$10.val;
        const _p$11 = "session";
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$44, [v_ac2$11, _p$11]);
        let _tmp$45;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$45 = _ok._0;
        } else {
          return _bind$34;
        }
        const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$45, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$36 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__11(_cont_param$9, bindings$11, v_assert$10, v_account_active$10, v_result$13, v_boot$6, v_stop$5, v_api$10, v_socket$9, v_saved$10, v_ac$10, v_bc$8, v_ac2$11, v_fail$4, v_au$10, _cont$11, _err_cont$11, _arg$14));
            let _tmp$46;
            if (_bind$36.$tag === 1) {
              const _ok = _bind$36;
              _tmp$46 = _ok._0;
            } else {
              const _err$2 = _bind$36;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$47 = _tmp$46;
            if (_tmp$47.$tag === 1) {
              const _Some = _tmp$47;
              const _payload = _Some._0;
              _cont$11(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$46;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$46 = _ok._0;
        } else {
          return _bind$35;
        }
        const _tmp$47 = _tmp$46;
        if (_tmp$47.$tag === 1) {
          const _Some = _tmp$47;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__11(_payload, bindings$11, v_assert$10, v_account_active$10, v_result$13, v_boot$6, v_stop$5, v_api$10, v_socket$9, v_saved$10, v_ac$10, v_bc$8, v_ac2$11, v_fail$4, v_au$10, _cont$11, _err_cont$11, _arg$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$12 = _State_13._15;
        const _cont$12 = _State_13._14;
        const v_fail$5 = _State_13._13;
        const v_ac2$12 = _State_13._12;
        const v_bc$9 = _State_13._11;
        const v_ac$11 = _State_13._10;
        const v_saved$11 = _State_13._9;
        const v_socket$10 = _State_13._8;
        const v_api$11 = _State_13._7;
        const v_stop$6 = _State_13._6;
        const v_boot$7 = _State_13._5;
        const v_result$14 = _State_13._4;
        const v_account_active$11 = _State_13._3;
        const v_assert$11 = _State_13._2;
        const bindings$12 = _State_13._1;
        const _cont_param$9 = _State_13._0;
        const v_au$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$9, "player");
        const _tmp$48 = v_api$11.val;
        const _p$12 = "visit";
        const _p$13 = "AccountB";
        const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$48, [v_bc$9, _p$12, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$13 }], 1))]);
        let _tmp$49;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$49 = _ok._0;
        } else {
          return _bind$36;
        }
        const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$49, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$38 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__12(_cont_param$10, bindings$12, v_assert$11, v_account_active$11, v_result$14, v_boot$7, v_stop$6, v_api$11, v_socket$10, v_saved$11, v_ac$11, v_bc$9, v_ac2$12, v_fail$5, v_au$11, _cont$12, _err_cont$12));
            let _tmp$50;
            if (_bind$38.$tag === 1) {
              const _ok = _bind$38;
              _tmp$50 = _ok._0;
            } else {
              const _err$2 = _bind$38;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$51 = _tmp$50;
            if (_tmp$51.$tag === 1) {
              const _Some = _tmp$51;
              const _payload = _Some._0;
              _cont$12(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$50;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$50 = _ok._0;
        } else {
          return _bind$37;
        }
        const _tmp$51 = _tmp$50;
        if (_tmp$51.$tag === 1) {
          const _Some = _tmp$51;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__12(_payload, bindings$12, v_assert$11, v_account_active$11, v_result$14, v_boot$7, v_stop$6, v_api$11, v_socket$10, v_saved$11, v_ac$11, v_bc$9, v_ac2$12, v_fail$5, v_au$11, _cont$12, _err_cont$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 14: {
        const _State_14 = _state$2;
        const _err_cont$13 = _State_14._14;
        const _cont$13 = _State_14._13;
        const v_ac2$13 = _State_14._12;
        const v_bc$10 = _State_14._11;
        const v_ac$12 = _State_14._10;
        const v_saved$12 = _State_14._9;
        const v_socket$11 = _State_14._8;
        const v_api$12 = _State_14._7;
        const v_stop$7 = _State_14._6;
        const v_boot$8 = _State_14._5;
        const v_result$15 = _State_14._4;
        const v_account_active$12 = _State_14._3;
        const v_assert$12 = _State_14._2;
        const bindings$13 = _State_14._1;
        const _cont_param$10 = _State_14._0;
        const _tmp$52 = v_api$12.val;
        const _p$14 = "visit";
        const _p$15 = "AccountA";
        const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$52, [v_ac$12, _p$14, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$15 }], 1))]);
        let _tmp$53;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$53 = _ok._0;
        } else {
          return _bind$38;
        }
        const _bind$39 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$53, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$40 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__13(_cont_param$11, bindings$13, v_assert$12, v_account_active$12, v_result$15, v_boot$8, v_stop$7, v_api$12, v_socket$11, v_saved$12, v_ac$12, v_bc$10, v_ac2$13, _cont_param$10, _cont$13, _err_cont$13));
            let _tmp$54;
            if (_bind$40.$tag === 1) {
              const _ok = _bind$40;
              _tmp$54 = _ok._0;
            } else {
              const _err$2 = _bind$40;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$55 = _tmp$54;
            if (_tmp$55.$tag === 1) {
              const _Some = _tmp$55;
              const _payload = _Some._0;
              _cont$13(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$54;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$54 = _ok._0;
        } else {
          return _bind$39;
        }
        const _tmp$55 = _tmp$54;
        if (_tmp$55.$tag === 1) {
          const _Some = _tmp$55;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__13(_payload, bindings$13, v_assert$12, v_account_active$12, v_result$15, v_boot$8, v_stop$7, v_api$12, v_socket$11, v_saved$12, v_ac$12, v_bc$10, v_ac2$13, _cont_param$10, _cont$13, _err_cont$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$14 = _State_15._14;
        const _cont$14 = _State_15._13;
        const v_bc$11 = _State_15._12;
        const v_ac$13 = _State_15._11;
        const v_saved$13 = _State_15._10;
        const v_socket$12 = _State_15._9;
        const v_api$13 = _State_15._8;
        const v_tab = _State_15._7;
        const v_stop$8 = _State_15._6;
        const v_boot$9 = _State_15._5;
        const v_result$16 = _State_15._4;
        const v_account_active$13 = _State_15._3;
        const v_assert$13 = _State_15._2;
        const bindings$14 = _State_15._1;
        const _cont_param$11 = _State_15._0;
        const _tmp$56 = v_tab.val;
        const _p$16 = "FAIL";
        const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$56, [_p$16]);
        let _tmp$57;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$57 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$57, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$42 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__14(_cont_param$12, bindings$14, v_assert$13, v_account_active$13, v_result$16, v_boot$9, v_stop$8, v_api$13, v_socket$12, v_saved$13, v_ac$13, v_bc$11, _cont_param$11, _cont$14, _err_cont$14));
            let _tmp$58;
            if (_bind$42.$tag === 1) {
              const _ok = _bind$42;
              _tmp$58 = _ok._0;
            } else {
              const _err$2 = _bind$42;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$59 = _tmp$58;
            if (_tmp$59.$tag === 1) {
              const _Some = _tmp$59;
              const _payload = _Some._0;
              _cont$14(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$14(_err);
        }, _err_cont$14);
        let _tmp$58;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$58 = _ok._0;
        } else {
          return _bind$41;
        }
        const _tmp$59 = _tmp$58;
        if (_tmp$59.$tag === 1) {
          const _Some = _tmp$59;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__14(_payload, bindings$14, v_assert$13, v_account_active$13, v_result$16, v_boot$9, v_stop$8, v_api$13, v_socket$12, v_saved$13, v_ac$13, v_bc$11, _cont_param$11, _cont$14, _err_cont$14);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$15 = _State_16._13;
        const _cont$15 = _State_16._12;
        const v_ac$14 = _State_16._11;
        const v_saved$14 = _State_16._10;
        const v_socket$13 = _State_16._9;
        const v_api$14 = _State_16._8;
        const v_tab$2 = _State_16._7;
        const v_stop$9 = _State_16._6;
        const v_boot$10 = _State_16._5;
        const v_result$17 = _State_16._4;
        const v_account_active$14 = _State_16._3;
        const v_assert$14 = _State_16._2;
        const bindings$15 = _State_16._1;
        const _cont_param$12 = _State_16._0;
        const _tmp$60 = v_tab$2.val;
        const _p$17 = "A";
        const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$60, [_p$17]);
        let _tmp$61;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$61 = _ok._0;
        } else {
          return _bind$42;
        }
        const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$61, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$44 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__15(_cont_param$13, bindings$15, v_assert$14, v_account_active$14, v_result$17, v_boot$10, v_stop$9, v_tab$2, v_api$14, v_socket$13, v_saved$14, v_ac$14, _cont_param$12, _cont$15, _err_cont$15));
            let _tmp$62;
            if (_bind$44.$tag === 1) {
              const _ok = _bind$44;
              _tmp$62 = _ok._0;
            } else {
              const _err$2 = _bind$44;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$63 = _tmp$62;
            if (_tmp$63.$tag === 1) {
              const _Some = _tmp$63;
              const _payload = _Some._0;
              _cont$15(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$15(_err);
        }, _err_cont$15);
        let _tmp$62;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$62 = _ok._0;
        } else {
          return _bind$43;
        }
        const _tmp$63 = _tmp$62;
        if (_tmp$63.$tag === 1) {
          const _Some = _tmp$63;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__15(_payload, bindings$15, v_assert$14, v_account_active$14, v_result$17, v_boot$10, v_stop$9, v_tab$2, v_api$14, v_socket$13, v_saved$14, v_ac$14, _cont_param$12, _cont$15, _err_cont$15);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 17: {
        const _State_17 = _state$2;
        const _err_cont$16 = _State_17._12;
        const _cont$16 = _State_17._11;
        const v_saved$15 = _State_17._10;
        const v_socket$14 = _State_17._9;
        const v_api$15 = _State_17._8;
        const v_tab$3 = _State_17._7;
        const v_stop$10 = _State_17._6;
        const v_boot$11 = _State_17._5;
        const v_result$18 = _State_17._4;
        const v_account_active$15 = _State_17._3;
        const v_assert$15 = _State_17._2;
        const bindings$16 = _State_17._1;
        const _cont_param$13 = _State_17._0;
        const _tmp$64 = v_tab$3.val;
        const _p$18 = "B";
        const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$64, [_p$18]);
        let _tmp$65;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$65 = _ok._0;
        } else {
          return _bind$44;
        }
        const _bind$45 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$65, (_cont_param$14) => {
          let _err;
          _L$2: {
            const _bind$46 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__16(_cont_param$14, bindings$16, v_assert$15, v_account_active$15, v_result$18, v_boot$11, v_stop$10, v_tab$3, v_api$15, v_socket$14, v_saved$15, _cont_param$13, _cont$16, _err_cont$16));
            let _tmp$66;
            if (_bind$46.$tag === 1) {
              const _ok = _bind$46;
              _tmp$66 = _ok._0;
            } else {
              const _err$2 = _bind$46;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$67 = _tmp$66;
            if (_tmp$67.$tag === 1) {
              const _Some = _tmp$67;
              const _payload = _Some._0;
              _cont$16(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$16(_err);
        }, _err_cont$16);
        let _tmp$66;
        if (_bind$45.$tag === 1) {
          const _ok = _bind$45;
          _tmp$66 = _ok._0;
        } else {
          return _bind$45;
        }
        const _tmp$67 = _tmp$66;
        if (_tmp$67.$tag === 1) {
          const _Some = _tmp$67;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__16(_payload, bindings$16, v_assert$15, v_account_active$15, v_result$18, v_boot$11, v_stop$10, v_tab$3, v_api$15, v_socket$14, v_saved$15, _cont_param$13, _cont$16, _err_cont$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 18: {
        const _State_18 = _state$2;
        const _err_cont$17 = _State_18._13;
        const _cont$17 = _State_18._12;
        const v_saved$16 = _State_18._11;
        const v_socket$15 = _State_18._10;
        const v_api$16 = _State_18._9;
        const v_tab$4 = _State_18._8;
        const v_stop$11 = _State_18._7;
        const v_boot$12 = _State_18._6;
        const v_result$19 = _State_18._5;
        const v_account_active$16 = _State_18._4;
        const v_local = _State_18._3;
        const v_assert$16 = _State_18._2;
        const bindings$17 = _State_18._1;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_local.val)) {
          const _tmp$68 = v_tab$4.val;
          const _p$19 = "A";
          const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$68, [_p$19]);
          let _tmp$69;
          if (_bind$46.$tag === 1) {
            const _ok = _bind$46;
            _tmp$69 = _ok._0;
          } else {
            return _bind$46;
          }
          const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$69, (_cont_param$14) => {
            let _err;
            _L$2: {
              const _bind$48 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__17(_cont_param$14, bindings$17, v_assert$16, v_account_active$16, v_result$19, v_boot$12, v_stop$11, v_tab$4, v_api$16, v_socket$15, v_saved$16, _cont$17, _err_cont$17));
              let _tmp$70;
              if (_bind$48.$tag === 1) {
                const _ok = _bind$48;
                _tmp$70 = _ok._0;
              } else {
                const _err$2 = _bind$48;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$71 = _tmp$70;
              if (_tmp$71.$tag === 1) {
                const _Some = _tmp$71;
                const _payload = _Some._0;
                _cont$17(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$17(_err);
          }, _err_cont$17);
          let _tmp$70;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _tmp$70 = _ok._0;
          } else {
            return _bind$47;
          }
          const _tmp$71 = _tmp$70;
          if (_tmp$71.$tag === 1) {
            const _Some = _tmp$71;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__17(_payload, bindings$17, v_assert$16, v_account_active$16, v_result$19, v_boot$12, v_stop$11, v_tab$4, v_api$16, v_socket$15, v_saved$16, _cont$17, _err_cont$17);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2518State__0(undefined, v_result$19);
          continue _L;
        }
      }
      case 19: {
        const _State_19 = _state$2;
        const _arg$15 = _State_19._15;
        const _err_cont$18 = _State_19._14;
        const _cont$18 = _State_19._13;
        const v_saved$17 = _State_19._12;
        const v_pa = _State_19._11;
        const v_socket$16 = _State_19._10;
        const v_api$17 = _State_19._9;
        const v_tab$5 = _State_19._8;
        const v_stop$12 = _State_19._7;
        const v_boot$13 = _State_19._6;
        const v_result$20 = _State_19._5;
        const v_account_active$17 = _State_19._4;
        const v_local$2 = _State_19._3;
        const v_assert$17 = _State_19._2;
        const bindings$18 = _State_19._1;
        const _cont_param$14 = _State_19._0;
        const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$15, "parse", [_cont_param$14]);
        let v_recovered;
        if (_bind$46.$tag === 1) {
          const _ok = _bind$46;
          v_recovered = _ok._0;
        } else {
          return _bind$46;
        }
        const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$17.val, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_recovered, "player"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_pa, "id")]);
        if (_bind$47.$tag === 1) {
          const _ok = _bind$47;
          _ok._0;
        } else {
          return _bind$47;
        }
        const _bind$48 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$17.val, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_recovered, "player"), "pos"), "x"), 321]);
        if (_bind$48.$tag === 1) {
          const _ok = _bind$48;
          _ok._0;
        } else {
          return _bind$48;
        }
        const _tmp$68 = v_result$20.val;
        const _p$19 = "live Kubernetes pod replacement retained the visitor save";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$68, "persistence", _p$19);
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__18(undefined, bindings$18, v_assert$17, v_local$2, v_account_active$17, v_result$20, v_boot$13, v_stop$12, v_tab$5, v_api$17, v_socket$16, v_saved$17, _cont$18, _err_cont$18);
        continue _L;
      }
      case 20: {
        const _State_20 = _state$2;
        const _err_cont$19 = _State_20._15;
        const _cont$19 = _State_20._14;
        const v_restored = _State_20._13;
        const v_saved$18 = _State_20._12;
        const v_pa$2 = _State_20._11;
        const v_socket$17 = _State_20._10;
        const v_api$18 = _State_20._9;
        const v_tab$6 = _State_20._8;
        const v_stop$13 = _State_20._7;
        const v_boot$14 = _State_20._6;
        const v_result$21 = _State_20._5;
        const v_account_active$18 = _State_20._4;
        const v_local$3 = _State_20._3;
        const v_assert$18 = _State_20._2;
        const bindings$19 = _State_20._1;
        const _arg$16 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _p$20 = "body";
        const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_restored, "locator", [_p$20]);
        let _tmp$69;
        if (_bind$49.$tag === 1) {
          const _ok = _bind$49;
          _tmp$69 = _ok._0;
        } else {
          return _bind$49;
        }
        const _bind$50 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$69, "innerText", []);
        let _tmp$70;
        if (_bind$50.$tag === 1) {
          const _ok = _bind$50;
          _tmp$70 = _ok._0;
        } else {
          return _bind$50;
        }
        const _bind$51 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$70, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$52 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__19(_cont_param$15, bindings$19, v_assert$18, v_local$3, v_account_active$18, v_result$21, v_boot$14, v_stop$13, v_tab$6, v_api$18, v_socket$17, v_pa$2, v_saved$18, _cont$19, _err_cont$19, _arg$16));
            let _tmp$71;
            if (_bind$52.$tag === 1) {
              const _ok = _bind$52;
              _tmp$71 = _ok._0;
            } else {
              const _err$2 = _bind$52;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$72 = _tmp$71;
            if (_tmp$72.$tag === 1) {
              const _Some = _tmp$72;
              const _payload = _Some._0;
              _cont$19(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$19(_err);
        }, _err_cont$19);
        let _tmp$71;
        if (_bind$51.$tag === 1) {
          const _ok = _bind$51;
          _tmp$71 = _ok._0;
        } else {
          return _bind$51;
        }
        const _tmp$72 = _tmp$71;
        if (_tmp$72.$tag === 1) {
          const _Some = _tmp$72;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__19(_payload, bindings$19, v_assert$18, v_local$3, v_account_active$18, v_result$21, v_boot$14, v_stop$13, v_tab$6, v_api$18, v_socket$17, v_pa$2, v_saved$18, _cont$19, _err_cont$19, _arg$16);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 21: {
        const _$42$while_21 = _state$2;
        const _err_cont$20 = _$42$while_21._18;
        const _cont$20 = _$42$while_21._17;
        const first_4978 = _$42$while_21._16;
        const v_attempt = _$42$while_21._15;
        const v_restored$2 = _$42$while_21._14;
        const v_saved$19 = _$42$while_21._13;
        const v_pa$3 = _$42$while_21._12;
        const v_socket$18 = _$42$while_21._11;
        const v_api$19 = _$42$while_21._10;
        const v_tab$7 = _$42$while_21._9;
        const v_stop$14 = _$42$while_21._8;
        const v_boot$15 = _$42$while_21._7;
        const v_sleep = _$42$while_21._6;
        const v_result$22 = _$42$while_21._5;
        const v_account_active$19 = _$42$while_21._4;
        const v_local$4 = _$42$while_21._3;
        const v_base = _$42$while_21._2;
        const v_assert$19 = _$42$while_21._1;
        const bindings$20 = _$42$while_21._0;
        if (first_4978.val) {
          first_4978.val = false;
        } else {
          v_attempt.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_attempt.val, 1);
          v_attempt.val;
        }
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_attempt.val, 30, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__20(undefined, bindings$20, v_assert$19, v_local$4, v_account_active$19, v_result$22, v_boot$15, v_stop$14, v_tab$7, v_api$19, v_socket$18, v_pa$3, v_saved$19, v_restored$2, _cont$20, _err_cont$20);
          continue _L;
        }
        const _tmp$73 = v_base.val;
        const _p$22 = "/wlxk/api/session";
        const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_restored$2, "goto", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$73, _p$22)]);
        let _tmp$74;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$74 = _ok._0;
        } else {
          return _bind$52;
        }
        const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$74, (_cont_param$15) => {
          let _err;
          _L$2: {
            const _bind$54 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__23(_cont_param$15, bindings$20, v_assert$19, v_base, v_local$4, v_account_active$19, v_result$22, v_sleep, v_boot$15, v_stop$14, v_tab$7, v_api$19, v_socket$18, v_pa$3, v_saved$19, v_restored$2, v_attempt, first_4978, _cont$20, _err_cont$20));
            let _tmp$75;
            if (_bind$54.$tag === 1) {
              const _ok = _bind$54;
              _tmp$75 = _ok._0;
            } else {
              const _err$2 = _bind$54;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$76 = _tmp$75;
            if (_tmp$76.$tag === 1) {
              const _Some = _tmp$76;
              const _payload = _Some._0;
              _cont$20(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$20(_err);
        }, _err_cont$20);
        let _tmp$75;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$75 = _ok._0;
        } else {
          return _bind$53;
        }
        const _tmp$76 = _tmp$75;
        if (_tmp$76.$tag === 1) {
          const _Some = _tmp$76;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__23(_payload, bindings$20, v_assert$19, v_base, v_local$4, v_account_active$19, v_result$22, v_sleep, v_boot$15, v_stop$14, v_tab$7, v_api$19, v_socket$18, v_pa$3, v_saved$19, v_restored$2, v_attempt, first_4978, _cont$20, _err_cont$20);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 22: {
        const _State_22 = _state$2;
        const _err_cont$21 = _State_22._19;
        const _cont$21 = _State_22._18;
        const first_4978$2 = _State_22._17;
        const v_attempt$2 = _State_22._16;
        const v_restored$3 = _State_22._15;
        const v_saved$20 = _State_22._14;
        const v_pa$4 = _State_22._13;
        const v_socket$19 = _State_22._12;
        const v_api$20 = _State_22._11;
        const v_tab$8 = _State_22._10;
        const v_stop$15 = _State_22._9;
        const v_boot$16 = _State_22._8;
        const v_sleep$2 = _State_22._7;
        const v_result$23 = _State_22._6;
        const v_account_active$20 = _State_22._5;
        const v_local$5 = _State_22._4;
        const v_base$2 = _State_22._3;
        const v_assert$20 = _State_22._2;
        const bindings$21 = _State_22._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS25112_2awhile__21(bindings$21, v_assert$20, v_base$2, v_local$5, v_account_active$20, v_result$23, v_sleep$2, v_boot$16, v_stop$15, v_tab$8, v_api$20, v_socket$19, v_pa$4, v_saved$20, v_restored$3, v_attempt$2, first_4978$2, _cont$21, _err_cont$21);
        continue _L;
      }
      case 23: {
        const _State_23 = _state$2;
        const _err_cont$22 = _State_23._19;
        const _cont$22 = _State_23._18;
        const first_4978$3 = _State_23._17;
        const v_attempt$3 = _State_23._16;
        const v_restored$4 = _State_23._15;
        const v_saved$21 = _State_23._14;
        const v_pa$5 = _State_23._13;
        const v_socket$20 = _State_23._12;
        const v_api$21 = _State_23._11;
        const v_tab$9 = _State_23._10;
        const v_stop$16 = _State_23._9;
        const v_boot$17 = _State_23._8;
        const v_sleep$3 = _State_23._7;
        const v_result$24 = _State_23._6;
        const v_account_active$21 = _State_23._5;
        const v_local$6 = _State_23._4;
        const v_base$3 = _State_23._3;
        const v_assert$21 = _State_23._2;
        const bindings$22 = _State_23._1;
        const _cont_param$15 = _State_23._0;
        const _bind$54 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$15, "ok", []);
        let _tmp$77;
        if (_bind$54.$tag === 1) {
          const _ok = _bind$54;
          _tmp$77 = _ok._0;
        } else {
          return _bind$54;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$77)) {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__20(undefined, bindings$22, v_assert$21, v_local$6, v_account_active$21, v_result$24, v_boot$17, v_stop$16, v_tab$9, v_api$21, v_socket$20, v_pa$5, v_saved$21, v_restored$4, _cont$22, _err_cont$22);
          continue _L;
        }
        const _bind$55 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_sleep$3.val, [500]);
        let _tmp$78;
        if (_bind$55.$tag === 1) {
          const _ok = _bind$55;
          _tmp$78 = _ok._0;
        } else {
          return _bind$55;
        }
        const _bind$56 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$78, (_cont_param$16) => {
          let _err;
          _L$2: {
            const _bind$57 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__22(_cont_param$16, bindings$22, v_assert$21, v_base$3, v_local$6, v_account_active$21, v_result$24, v_sleep$3, v_boot$17, v_stop$16, v_tab$9, v_api$21, v_socket$20, v_pa$5, v_saved$21, v_restored$4, v_attempt$3, first_4978$3, _cont$22, _err_cont$22));
            let _tmp$79;
            if (_bind$57.$tag === 1) {
              const _ok = _bind$57;
              _tmp$79 = _ok._0;
            } else {
              const _err$2 = _bind$57;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$80 = _tmp$79;
            if (_tmp$80.$tag === 1) {
              const _Some = _tmp$80;
              const _payload = _Some._0;
              _cont$22(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$22(_err);
        }, _err_cont$22);
        let _tmp$79;
        if (_bind$56.$tag === 1) {
          const _ok = _bind$56;
          _tmp$79 = _ok._0;
        } else {
          return _bind$56;
        }
        const _tmp$80 = _tmp$79;
        if (_tmp$80.$tag === 1) {
          const _Some = _tmp$80;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__22(_payload, bindings$22, v_assert$21, v_base$3, v_local$6, v_account_active$21, v_result$24, v_sleep$3, v_boot$17, v_stop$16, v_tab$9, v_api$21, v_socket$20, v_pa$5, v_saved$21, v_restored$4, v_attempt$3, first_4978$3, _cont$22, _err_cont$22);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 24: {
        const _State_24 = _state$2;
        const _err_cont$23 = _State_24._16;
        const _cont$23 = _State_24._15;
        const v_saved$22 = _State_24._14;
        const v_pa$6 = _State_24._13;
        const v_socket$21 = _State_24._12;
        const v_api$22 = _State_24._11;
        const v_tab$10 = _State_24._10;
        const v_stop$17 = _State_24._9;
        const v_boot$18 = _State_24._8;
        const v_sleep$4 = _State_24._7;
        const v_result$25 = _State_24._6;
        const v_account_active$22 = _State_24._5;
        const v_local$7 = _State_24._4;
        const v_base$4 = _State_24._3;
        const v_assert$22 = _State_24._2;
        const bindings$23 = _State_24._1;
        const _cont_param$16 = _State_24._0;
        const v_attempt$4 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        const first_4978$4 = new _M0TPB8MutLocalGbE(true);
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS25112_2awhile__21(bindings$23, v_assert$22, v_base$4, v_local$7, v_account_active$22, v_result$25, v_sleep$4, v_boot$18, v_stop$17, v_tab$10, v_api$22, v_socket$21, v_pa$6, v_saved$22, _cont_param$16, v_attempt$4, first_4978$4, _cont$23, _err_cont$23);
        continue _L;
      }
      case 25: {
        const _State_25 = _state$2;
        const _err_cont$24 = _State_25._18;
        const _cont$24 = _State_25._17;
        const v_saved$23 = _State_25._16;
        const v_pa$7 = _State_25._15;
        const v_a = _State_25._14;
        const v_socket$22 = _State_25._13;
        const v_api$23 = _State_25._12;
        const v_tab$11 = _State_25._11;
        const v_stop$18 = _State_25._10;
        const v_boot$19 = _State_25._9;
        const v_sleep$5 = _State_25._8;
        const v_result$26 = _State_25._7;
        const v_account_active$23 = _State_25._6;
        const v_local$8 = _State_25._5;
        const v_base$5 = _State_25._4;
        const v_exec_file_sync = _State_25._3;
        const v_assert$23 = _State_25._2;
        const bindings$24 = _State_25._1;
        const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_local$8.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$23, () => {
          const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "WLXK_RESTART_CHECK");
          const _p$24 = "1";
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$81, _p$24);
          return _p$25;
        }))) {
          const _tmp$81 = v_exec_file_sync.val;
          const _p$24 = "ssh";
          const _p$25 = "-o";
          const _p$26 = "BatchMode=yes";
          const _p$27 = "-p";
          const _p$28 = "32123";
          const _p$29 = "HwHiAiUser@106.39.18.146";
          const _p$30 = "kubectl --kubeconfig /home/HwHiAiUser/.kube/lunanexa-management -n aigc-acceptance-20260915 rollout restart deployment/wlxk-realtime";
          const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, _p$26, _p$27, _p$28, _p$29, _p$30]);
          const _p$31 = "inherit";
          const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$81, [_p$24, _tmp$82, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stdio", _1: _p$31 }], 1))]);
          if (_bind$57.$tag === 1) {
            const _ok = _bind$57;
            _ok._0;
          } else {
            return _bind$57;
          }
          const _tmp$83 = v_exec_file_sync.val;
          const _p$32 = "ssh";
          const _p$33 = "-o";
          const _p$34 = "BatchMode=yes";
          const _p$35 = "-p";
          const _p$36 = "32123";
          const _p$37 = "HwHiAiUser@106.39.18.146";
          const _p$38 = "kubectl --kubeconfig /home/HwHiAiUser/.kube/lunanexa-management -n aigc-acceptance-20260915 rollout status deployment/wlxk-realtime --timeout=180s";
          const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34, _p$35, _p$36, _p$37, _p$38]);
          const _p$39 = "inherit";
          const _bind$58 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$83, [_p$32, _tmp$84, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stdio", _1: _p$39 }], 1))]);
          if (_bind$58.$tag === 1) {
            const _ok = _bind$58;
            _ok._0;
          } else {
            return _bind$58;
          }
          const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_a, "context", []);
          let _tmp$85;
          if (_bind$59.$tag === 1) {
            const _ok = _bind$59;
            _tmp$85 = _ok._0;
          } else {
            return _bind$59;
          }
          const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$85, "newPage", []);
          let _tmp$86;
          if (_bind$60.$tag === 1) {
            const _ok = _bind$60;
            _tmp$86 = _ok._0;
          } else {
            return _bind$60;
          }
          const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$86, (_cont_param$17) => {
            let _err;
            _L$2: {
              const _bind$62 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__24(_cont_param$17, bindings$24, v_assert$23, v_base$5, v_local$8, v_account_active$23, v_result$26, v_sleep$5, v_boot$19, v_stop$18, v_tab$11, v_api$23, v_socket$22, v_pa$7, v_saved$23, _cont$24, _err_cont$24));
              let _tmp$87;
              if (_bind$62.$tag === 1) {
                const _ok = _bind$62;
                _tmp$87 = _ok._0;
              } else {
                const _err$2 = _bind$62;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$88 = _tmp$87;
              if (_tmp$88.$tag === 1) {
                const _Some = _tmp$88;
                const _payload = _Some._0;
                _cont$24(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$24(_err);
          }, _err_cont$24);
          let _tmp$87;
          if (_bind$61.$tag === 1) {
            const _ok = _bind$61;
            _tmp$87 = _ok._0;
          } else {
            return _bind$61;
          }
          const _tmp$88 = _tmp$87;
          if (_tmp$88.$tag === 1) {
            const _Some = _tmp$88;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__24(_payload, bindings$24, v_assert$23, v_base$5, v_local$8, v_account_active$23, v_result$26, v_sleep$5, v_boot$19, v_stop$18, v_tab$11, v_api$23, v_socket$22, v_pa$7, v_saved$23, _cont$24, _err_cont$24);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__18(undefined, bindings$24, v_assert$23, v_local$8, v_account_active$23, v_result$26, v_boot$19, v_stop$18, v_tab$11, v_api$23, v_socket$22, v_saved$23, _cont$24, _err_cont$24);
          continue _L;
        }
      }
      case 26: {
        const _State_26 = _state$2;
        const _err_cont$25 = _State_26._19;
        const _cont$25 = _State_26._18;
        const v_saved$24 = _State_26._17;
        const v_pa$8 = _State_26._16;
        const v_none = _State_26._15;
        const v_a$2 = _State_26._14;
        const v_socket$23 = _State_26._13;
        const v_api$24 = _State_26._12;
        const v_tab$12 = _State_26._11;
        const v_stop$19 = _State_26._10;
        const v_boot$20 = _State_26._9;
        const v_sleep$6 = _State_26._8;
        const v_result$27 = _State_26._7;
        const v_account_active$24 = _State_26._6;
        const v_local$9 = _State_26._5;
        const v_base$6 = _State_26._4;
        const v_exec_file_sync$2 = _State_26._3;
        const v_assert$24 = _State_26._2;
        const bindings$25 = _State_26._1;
        const _bind$57 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_none, "close", []);
        let _tmp$81;
        if (_bind$57.$tag === 1) {
          const _ok = _bind$57;
          _tmp$81 = _ok._0;
        } else {
          return _bind$57;
        }
        const _bind$58 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$81, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$59 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__25(_cont_param$17, bindings$25, v_assert$24, v_exec_file_sync$2, v_base$6, v_local$9, v_account_active$24, v_result$27, v_sleep$6, v_boot$20, v_stop$19, v_tab$12, v_api$24, v_socket$23, v_a$2, v_pa$8, v_saved$24, _cont$25, _err_cont$25));
            let _tmp$82;
            if (_bind$59.$tag === 1) {
              const _ok = _bind$59;
              _tmp$82 = _ok._0;
            } else {
              const _err$2 = _bind$59;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$83 = _tmp$82;
            if (_tmp$83.$tag === 1) {
              const _Some = _tmp$83;
              const _payload = _Some._0;
              _cont$25(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$25(_err);
        }, _err_cont$25);
        let _tmp$82;
        if (_bind$58.$tag === 1) {
          const _ok = _bind$58;
          _tmp$82 = _ok._0;
        } else {
          return _bind$58;
        }
        const _tmp$83 = _tmp$82;
        if (_tmp$83.$tag === 1) {
          const _Some = _tmp$83;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__25(_payload, bindings$25, v_assert$24, v_exec_file_sync$2, v_base$6, v_local$9, v_account_active$24, v_result$27, v_sleep$6, v_boot$20, v_stop$19, v_tab$12, v_api$24, v_socket$23, v_a$2, v_pa$8, v_saved$24, _cont$25, _err_cont$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 27: {
        const _State_27 = _state$2;
        const _err_cont$26 = _State_27._20;
        const _cont$26 = _State_27._19;
        const v_saved$25 = _State_27._18;
        const v_pa$9 = _State_27._17;
        const v_none$2 = _State_27._16;
        const v_b = _State_27._15;
        const v_a$3 = _State_27._14;
        const v_socket$24 = _State_27._13;
        const v_api$25 = _State_27._12;
        const v_tab$13 = _State_27._11;
        const v_stop$20 = _State_27._10;
        const v_boot$21 = _State_27._9;
        const v_sleep$7 = _State_27._8;
        const v_result$28 = _State_27._7;
        const v_account_active$25 = _State_27._6;
        const v_local$10 = _State_27._5;
        const v_base$7 = _State_27._4;
        const v_exec_file_sync$3 = _State_27._3;
        const v_assert$25 = _State_27._2;
        const bindings$26 = _State_27._1;
        const _bind$59 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_b, "close", []);
        let _tmp$84;
        if (_bind$59.$tag === 1) {
          const _ok = _bind$59;
          _tmp$84 = _ok._0;
        } else {
          return _bind$59;
        }
        const _bind$60 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$84, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$61 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__26(_cont_param$17, bindings$26, v_assert$25, v_exec_file_sync$3, v_base$7, v_local$10, v_account_active$25, v_result$28, v_sleep$7, v_boot$21, v_stop$20, v_tab$13, v_api$25, v_socket$24, v_a$3, v_none$2, v_pa$9, v_saved$25, _cont$26, _err_cont$26));
            let _tmp$85;
            if (_bind$61.$tag === 1) {
              const _ok = _bind$61;
              _tmp$85 = _ok._0;
            } else {
              const _err$2 = _bind$61;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$86 = _tmp$85;
            if (_tmp$86.$tag === 1) {
              const _Some = _tmp$86;
              const _payload = _Some._0;
              _cont$26(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$26(_err);
        }, _err_cont$26);
        let _tmp$85;
        if (_bind$60.$tag === 1) {
          const _ok = _bind$60;
          _tmp$85 = _ok._0;
        } else {
          return _bind$60;
        }
        const _tmp$86 = _tmp$85;
        if (_tmp$86.$tag === 1) {
          const _Some = _tmp$86;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__26(_payload, bindings$26, v_assert$25, v_exec_file_sync$3, v_base$7, v_local$10, v_account_active$25, v_result$28, v_sleep$7, v_boot$21, v_stop$20, v_tab$13, v_api$25, v_socket$24, v_a$3, v_none$2, v_pa$9, v_saved$25, _cont$26, _err_cont$26);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 28: {
        const _State_28 = _state$2;
        const _err_cont$27 = _State_28._20;
        const _cont$27 = _State_28._19;
        const v_saved$26 = _State_28._18;
        const v_pa$10 = _State_28._17;
        const v_none$3 = _State_28._16;
        const v_b$2 = _State_28._15;
        const v_a$4 = _State_28._14;
        const v_socket$25 = _State_28._13;
        const v_api$26 = _State_28._12;
        const v_tab$14 = _State_28._11;
        const v_stop$21 = _State_28._10;
        const v_boot$22 = _State_28._9;
        const v_sleep$8 = _State_28._8;
        const v_result$29 = _State_28._7;
        const v_account_active$26 = _State_28._6;
        const v_local$11 = _State_28._5;
        const v_base$8 = _State_28._4;
        const v_exec_file_sync$4 = _State_28._3;
        const v_assert$26 = _State_28._2;
        const bindings$27 = _State_28._1;
        const _bind$61 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_a$4, "close", []);
        let _tmp$87;
        if (_bind$61.$tag === 1) {
          const _ok = _bind$61;
          _tmp$87 = _ok._0;
        } else {
          return _bind$61;
        }
        const _bind$62 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$87, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$63 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__27(_cont_param$17, bindings$27, v_assert$26, v_exec_file_sync$4, v_base$8, v_local$11, v_account_active$26, v_result$29, v_sleep$8, v_boot$22, v_stop$21, v_tab$14, v_api$26, v_socket$25, v_a$4, v_b$2, v_none$3, v_pa$10, v_saved$26, _cont$27, _err_cont$27));
            let _tmp$88;
            if (_bind$63.$tag === 1) {
              const _ok = _bind$63;
              _tmp$88 = _ok._0;
            } else {
              const _err$2 = _bind$63;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$89 = _tmp$88;
            if (_tmp$89.$tag === 1) {
              const _Some = _tmp$89;
              const _payload = _Some._0;
              _cont$27(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$27(_err);
        }, _err_cont$27);
        let _tmp$88;
        if (_bind$62.$tag === 1) {
          const _ok = _bind$62;
          _tmp$88 = _ok._0;
        } else {
          return _bind$62;
        }
        const _tmp$89 = _tmp$88;
        if (_tmp$89.$tag === 1) {
          const _Some = _tmp$89;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__27(_payload, bindings$27, v_assert$26, v_exec_file_sync$4, v_base$8, v_local$11, v_account_active$26, v_result$29, v_sleep$8, v_boot$22, v_stop$21, v_tab$14, v_api$26, v_socket$25, v_a$4, v_b$2, v_none$3, v_pa$10, v_saved$26, _cont$27, _err_cont$27);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 29: {
        const _State_29 = _state$2;
        const _err_cont$28 = _State_29._21;
        const _cont$28 = _State_29._20;
        const v_duplicate = _State_29._19;
        const v_saved$27 = _State_29._18;
        const v_pa$11 = _State_29._17;
        const v_none$4 = _State_29._16;
        const v_b$3 = _State_29._15;
        const v_a$5 = _State_29._14;
        const v_socket$26 = _State_29._13;
        const v_api$27 = _State_29._12;
        const v_tab$15 = _State_29._11;
        const v_stop$22 = _State_29._10;
        const v_boot$23 = _State_29._9;
        const v_sleep$9 = _State_29._8;
        const v_result$30 = _State_29._7;
        const v_account_active$27 = _State_29._6;
        const v_local$12 = _State_29._5;
        const v_base$9 = _State_29._4;
        const v_exec_file_sync$5 = _State_29._3;
        const v_assert$27 = _State_29._2;
        const bindings$28 = _State_29._1;
        const _bind$63 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_duplicate, "close", []);
        let _tmp$90;
        if (_bind$63.$tag === 1) {
          const _ok = _bind$63;
          _tmp$90 = _ok._0;
        } else {
          return _bind$63;
        }
        const _bind$64 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$90, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$65 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__28(_cont_param$17, bindings$28, v_assert$27, v_exec_file_sync$5, v_base$9, v_local$12, v_account_active$27, v_result$30, v_sleep$9, v_boot$23, v_stop$22, v_tab$15, v_api$27, v_socket$26, v_a$5, v_b$3, v_none$4, v_pa$11, v_saved$27, _cont$28, _err_cont$28));
            let _tmp$91;
            if (_bind$65.$tag === 1) {
              const _ok = _bind$65;
              _tmp$91 = _ok._0;
            } else {
              const _err$2 = _bind$65;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$92 = _tmp$91;
            if (_tmp$92.$tag === 1) {
              const _Some = _tmp$92;
              const _payload = _Some._0;
              _cont$28(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$28(_err);
        }, _err_cont$28);
        let _tmp$91;
        if (_bind$64.$tag === 1) {
          const _ok = _bind$64;
          _tmp$91 = _ok._0;
        } else {
          return _bind$64;
        }
        const _tmp$92 = _tmp$91;
        if (_tmp$92.$tag === 1) {
          const _Some = _tmp$92;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__28(_payload, bindings$28, v_assert$27, v_exec_file_sync$5, v_base$9, v_local$12, v_account_active$27, v_result$30, v_sleep$9, v_boot$23, v_stop$22, v_tab$15, v_api$27, v_socket$26, v_a$5, v_b$3, v_none$4, v_pa$11, v_saved$27, _cont$28, _err_cont$28);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 30: {
        const _State_30 = _state$2;
        const _err_cont$29 = _State_30._21;
        const _cont$29 = _State_30._20;
        const v_duplicate$2 = _State_30._19;
        const v_saved$28 = _State_30._18;
        const v_pa$12 = _State_30._17;
        const v_none$5 = _State_30._16;
        const v_b$4 = _State_30._15;
        const v_a$6 = _State_30._14;
        const v_socket$27 = _State_30._13;
        const v_api$28 = _State_30._12;
        const v_tab$16 = _State_30._11;
        const v_stop$23 = _State_30._10;
        const v_boot$24 = _State_30._9;
        const v_sleep$10 = _State_30._8;
        const v_result$31 = _State_30._7;
        const v_account_active$28 = _State_30._6;
        const v_local$13 = _State_30._5;
        const v_base$10 = _State_30._4;
        const v_exec_file_sync$6 = _State_30._3;
        const v_assert$28 = _State_30._2;
        const bindings$29 = _State_30._1;
        const _bind$65 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_a$6, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$29, "probes"), "probe8")]);
        let _tmp$93;
        if (_bind$65.$tag === 1) {
          const _ok = _bind$65;
          _tmp$93 = _ok._0;
        } else {
          return _bind$65;
        }
        const _bind$66 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$93, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$67 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__29(_cont_param$17, bindings$29, v_assert$28, v_exec_file_sync$6, v_base$10, v_local$13, v_account_active$28, v_result$31, v_sleep$10, v_boot$24, v_stop$23, v_tab$16, v_api$28, v_socket$27, v_a$6, v_b$4, v_none$5, v_pa$12, v_saved$28, v_duplicate$2, _cont$29, _err_cont$29));
            let _tmp$94;
            if (_bind$67.$tag === 1) {
              const _ok = _bind$67;
              _tmp$94 = _ok._0;
            } else {
              const _err$2 = _bind$67;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$95 = _tmp$94;
            if (_tmp$95.$tag === 1) {
              const _Some = _tmp$95;
              const _payload = _Some._0;
              _cont$29(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$29(_err);
        }, _err_cont$29);
        let _tmp$94;
        if (_bind$66.$tag === 1) {
          const _ok = _bind$66;
          _tmp$94 = _ok._0;
        } else {
          return _bind$66;
        }
        const _tmp$95 = _tmp$94;
        if (_tmp$95.$tag === 1) {
          const _Some = _tmp$95;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__29(_payload, bindings$29, v_assert$28, v_exec_file_sync$6, v_base$10, v_local$13, v_account_active$28, v_result$31, v_sleep$10, v_boot$24, v_stop$23, v_tab$16, v_api$28, v_socket$27, v_a$6, v_b$4, v_none$5, v_pa$12, v_saved$28, v_duplicate$2, _cont$29, _err_cont$29);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 31: {
        const _State_31 = _state$2;
        const _err_cont$30 = _State_31._21;
        const _cont$30 = _State_31._20;
        const v_duplicate$3 = _State_31._19;
        const v_saved$29 = _State_31._18;
        const v_pa$13 = _State_31._17;
        const v_none$6 = _State_31._16;
        const v_b$5 = _State_31._15;
        const v_a$7 = _State_31._14;
        const v_socket$28 = _State_31._13;
        const v_api$29 = _State_31._12;
        const v_tab$17 = _State_31._11;
        const v_stop$24 = _State_31._10;
        const v_boot$25 = _State_31._9;
        const v_sleep$11 = _State_31._8;
        const v_result$32 = _State_31._7;
        const v_account_active$29 = _State_31._6;
        const v_local$14 = _State_31._5;
        const v_base$11 = _State_31._4;
        const v_exec_file_sync$7 = _State_31._3;
        const v_assert$29 = _State_31._2;
        const bindings$30 = _State_31._1;
        const _bind$67 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_socket$28.val, [v_duplicate$3, _M0FP36vectie14moontown_2dweb6bridge3get(v_pa$13, "id")]);
        let _tmp$96;
        if (_bind$67.$tag === 1) {
          const _ok = _bind$67;
          _tmp$96 = _ok._0;
        } else {
          return _bind$67;
        }
        const _bind$68 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$96, (_cont_param$17) => {
          let _err;
          _L$2: {
            const _bind$69 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__30(_cont_param$17, bindings$30, v_assert$29, v_exec_file_sync$7, v_base$11, v_local$14, v_account_active$29, v_result$32, v_sleep$11, v_boot$25, v_stop$24, v_tab$17, v_api$29, v_socket$28, v_a$7, v_b$5, v_none$6, v_pa$13, v_saved$29, v_duplicate$3, _cont$30, _err_cont$30));
            let _tmp$97;
            if (_bind$69.$tag === 1) {
              const _ok = _bind$69;
              _tmp$97 = _ok._0;
            } else {
              const _err$2 = _bind$69;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$98 = _tmp$97;
            if (_tmp$98.$tag === 1) {
              const _Some = _tmp$98;
              const _payload = _Some._0;
              _cont$30(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$30(_err);
        }, _err_cont$30);
        let _tmp$97;
        if (_bind$68.$tag === 1) {
          const _ok = _bind$68;
          _tmp$97 = _ok._0;
        } else {
          return _bind$68;
        }
        const _tmp$98 = _tmp$97;
        if (_tmp$98.$tag === 1) {
          const _Some = _tmp$98;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__30(_payload, bindings$30, v_assert$29, v_exec_file_sync$7, v_base$11, v_local$14, v_account_active$29, v_result$32, v_sleep$11, v_boot$25, v_stop$24, v_tab$17, v_api$29, v_socket$28, v_a$7, v_b$5, v_none$6, v_pa$13, v_saved$29, v_duplicate$3, _cont$30, _err_cont$30);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 32: {
        const _State_32 = _state$2;
        const _err_cont$31 = _State_32._20;
        const _cont$31 = _State_32._19;
        const v_saved$30 = _State_32._18;
        const v_pa$14 = _State_32._17;
        const v_none$7 = _State_32._16;
        const v_b$6 = _State_32._15;
        const v_a$8 = _State_32._14;
        const v_socket$29 = _State_32._13;
        const v_api$30 = _State_32._12;
        const v_tab$18 = _State_32._11;
        const v_stop$25 = _State_32._10;
        const v_boot$26 = _State_32._9;
        const v_sleep$12 = _State_32._8;
        const v_result$33 = _State_32._7;
        const v_account_active$30 = _State_32._6;
        const v_local$15 = _State_32._5;
        const v_base$12 = _State_32._4;
        const v_exec_file_sync$8 = _State_32._3;
        const v_assert$30 = _State_32._2;
        const bindings$31 = _State_32._1;
        const _cont_param$17 = _State_32._0;
        const _tmp$99 = v_base$12.val;
        const _p$24 = "/wlxk/api/health";
        const _bind$69 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$17, "goto", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$99, _p$24)]);
        let _tmp$100;
        if (_bind$69.$tag === 1) {
          const _ok = _bind$69;
          _tmp$100 = _ok._0;
        } else {
          return _bind$69;
        }
        const _bind$70 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$100, (_cont_param$18) => {
          let _err;
          _L$2: {
            const _bind$71 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__31(_cont_param$18, bindings$31, v_assert$30, v_exec_file_sync$8, v_base$12, v_local$15, v_account_active$30, v_result$33, v_sleep$12, v_boot$26, v_stop$25, v_tab$18, v_api$30, v_socket$29, v_a$8, v_b$6, v_none$7, v_pa$14, v_saved$30, _cont_param$17, _cont$31, _err_cont$31));
            let _tmp$101;
            if (_bind$71.$tag === 1) {
              const _ok = _bind$71;
              _tmp$101 = _ok._0;
            } else {
              const _err$2 = _bind$71;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$102 = _tmp$101;
            if (_tmp$102.$tag === 1) {
              const _Some = _tmp$102;
              const _payload = _Some._0;
              _cont$31(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$31(_err);
        }, _err_cont$31);
        let _tmp$101;
        if (_bind$70.$tag === 1) {
          const _ok = _bind$70;
          _tmp$101 = _ok._0;
        } else {
          return _bind$70;
        }
        const _tmp$102 = _tmp$101;
        if (_tmp$102.$tag === 1) {
          const _Some = _tmp$102;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__31(_payload, bindings$31, v_assert$30, v_exec_file_sync$8, v_base$12, v_local$15, v_account_active$30, v_result$33, v_sleep$12, v_boot$26, v_stop$25, v_tab$18, v_api$30, v_socket$29, v_a$8, v_b$6, v_none$7, v_pa$14, v_saved$30, _cont_param$17, _cont$31, _err_cont$31);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 33: {
        const _State_33 = _state$2;
        const _arg$17 = _State_33._21;
        const _err_cont$32 = _State_33._20;
        const _cont$32 = _State_33._19;
        const v_saved$31 = _State_33._18;
        const v_pa$15 = _State_33._17;
        const v_none$8 = _State_33._16;
        const v_b$7 = _State_33._15;
        const v_a$9 = _State_33._14;
        const v_socket$30 = _State_33._13;
        const v_api$31 = _State_33._12;
        const v_tab$19 = _State_33._11;
        const v_stop$26 = _State_33._10;
        const v_boot$27 = _State_33._9;
        const v_sleep$13 = _State_33._8;
        const v_result$34 = _State_33._7;
        const v_account_active$31 = _State_33._6;
        const v_local$16 = _State_33._5;
        const v_base$13 = _State_33._4;
        const v_exec_file_sync$9 = _State_33._3;
        const v_assert$31 = _State_33._2;
        const bindings$32 = _State_33._1;
        const _cont_param$18 = _State_33._0;
        const _bind$71 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$17, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$18, "player"), "pos"), "x"), 321]);
        if (_bind$71.$tag === 1) {
          const _ok = _bind$71;
          _ok._0;
        } else {
          return _bind$71;
        }
        const _tmp$103 = v_result$34.val;
        const _p$25 = "two isolated saves, forbidden spoof, origin check, join, position, WS save passed";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$103, "visitors", _p$25);
        const _bind$72 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_a$9, "context", []);
        let _tmp$104;
        if (_bind$72.$tag === 1) {
          const _ok = _bind$72;
          _tmp$104 = _ok._0;
        } else {
          return _bind$72;
        }
        const _bind$73 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$104, "newPage", []);
        let _tmp$105;
        if (_bind$73.$tag === 1) {
          const _ok = _bind$73;
          _tmp$105 = _ok._0;
        } else {
          return _bind$73;
        }
        const _bind$74 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$105, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$75 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__32(_cont_param$19, bindings$32, v_assert$31, v_exec_file_sync$9, v_base$13, v_local$16, v_account_active$31, v_result$34, v_sleep$13, v_boot$27, v_stop$26, v_tab$19, v_api$31, v_socket$30, v_a$9, v_b$7, v_none$8, v_pa$15, v_saved$31, _cont$32, _err_cont$32));
            let _tmp$106;
            if (_bind$75.$tag === 1) {
              const _ok = _bind$75;
              _tmp$106 = _ok._0;
            } else {
              const _err$2 = _bind$75;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$107 = _tmp$106;
            if (_tmp$107.$tag === 1) {
              const _Some = _tmp$107;
              const _payload = _Some._0;
              _cont$32(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$32(_err);
        }, _err_cont$32);
        let _tmp$106;
        if (_bind$74.$tag === 1) {
          const _ok = _bind$74;
          _tmp$106 = _ok._0;
        } else {
          return _bind$74;
        }
        const _tmp$107 = _tmp$106;
        if (_tmp$107.$tag === 1) {
          const _Some = _tmp$107;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__32(_payload, bindings$32, v_assert$31, v_exec_file_sync$9, v_base$13, v_local$16, v_account_active$31, v_result$34, v_sleep$13, v_boot$27, v_stop$26, v_tab$19, v_api$31, v_socket$30, v_a$9, v_b$7, v_none$8, v_pa$15, v_saved$31, _cont$32, _err_cont$32);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 34: {
        const _State_34 = _state$2;
        const _err_cont$33 = _State_34._20;
        const _cont$33 = _State_34._19;
        const v_saved$32 = _State_34._18;
        const v_pa$16 = _State_34._17;
        const v_none$9 = _State_34._16;
        const v_b$8 = _State_34._15;
        const v_a$10 = _State_34._14;
        const v_socket$31 = _State_34._13;
        const v_api$32 = _State_34._12;
        const v_tab$20 = _State_34._11;
        const v_stop$27 = _State_34._10;
        const v_boot$28 = _State_34._9;
        const v_sleep$14 = _State_34._8;
        const v_result$35 = _State_34._7;
        const v_account_active$32 = _State_34._6;
        const v_local$17 = _State_34._5;
        const v_base$14 = _State_34._4;
        const v_exec_file_sync$10 = _State_34._3;
        const v_assert$32 = _State_34._2;
        const bindings$33 = _State_34._1;
        const _arg$18 = v_assert$32.val;
        const _tmp$108 = v_api$32.val;
        const _p$26 = "session";
        const _bind$75 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$108, [v_a$10, _p$26]);
        let _tmp$109;
        if (_bind$75.$tag === 1) {
          const _ok = _bind$75;
          _tmp$109 = _ok._0;
        } else {
          return _bind$75;
        }
        const _bind$76 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$109, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$77 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__33(_cont_param$19, bindings$33, v_assert$32, v_exec_file_sync$10, v_base$14, v_local$17, v_account_active$32, v_result$35, v_sleep$14, v_boot$28, v_stop$27, v_tab$20, v_api$32, v_socket$31, v_a$10, v_b$8, v_none$9, v_pa$16, v_saved$32, _cont$33, _err_cont$33, _arg$18));
            let _tmp$110;
            if (_bind$77.$tag === 1) {
              const _ok = _bind$77;
              _tmp$110 = _ok._0;
            } else {
              const _err$2 = _bind$77;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$111 = _tmp$110;
            if (_tmp$111.$tag === 1) {
              const _Some = _tmp$111;
              const _payload = _Some._0;
              _cont$33(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$33(_err);
        }, _err_cont$33);
        let _tmp$110;
        if (_bind$76.$tag === 1) {
          const _ok = _bind$76;
          _tmp$110 = _ok._0;
        } else {
          return _bind$76;
        }
        const _tmp$111 = _tmp$110;
        if (_tmp$111.$tag === 1) {
          const _Some = _tmp$111;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__33(_payload, bindings$33, v_assert$32, v_exec_file_sync$10, v_base$14, v_local$17, v_account_active$32, v_result$35, v_sleep$14, v_boot$28, v_stop$27, v_tab$20, v_api$32, v_socket$31, v_a$10, v_b$8, v_none$9, v_pa$16, v_saved$32, _cont$33, _err_cont$33, _arg$18);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 35: {
        const _State_35 = _state$2;
        const _err_cont$34 = _State_35._20;
        const _cont$34 = _State_35._19;
        const v_saved$33 = _State_35._18;
        const v_pa$17 = _State_35._17;
        const v_none$10 = _State_35._16;
        const v_b$9 = _State_35._15;
        const v_a$11 = _State_35._14;
        const v_socket$32 = _State_35._13;
        const v_api$33 = _State_35._12;
        const v_tab$21 = _State_35._11;
        const v_stop$28 = _State_35._10;
        const v_boot$29 = _State_35._9;
        const v_sleep$15 = _State_35._8;
        const v_result$36 = _State_35._7;
        const v_account_active$33 = _State_35._6;
        const v_local$18 = _State_35._5;
        const v_base$15 = _State_35._4;
        const v_exec_file_sync$11 = _State_35._3;
        const v_assert$33 = _State_35._2;
        const bindings$34 = _State_35._1;
        const _bind$77 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_a$11, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$34, "probes"), "probe7")]);
        let _tmp$112;
        if (_bind$77.$tag === 1) {
          const _ok = _bind$77;
          _tmp$112 = _ok._0;
        } else {
          return _bind$77;
        }
        const _bind$78 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$112, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$79 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__34(_cont_param$19, bindings$34, v_assert$33, v_exec_file_sync$11, v_base$15, v_local$18, v_account_active$33, v_result$36, v_sleep$15, v_boot$29, v_stop$28, v_tab$21, v_api$33, v_socket$32, v_a$11, v_b$9, v_none$10, v_pa$17, v_saved$33, _cont$34, _err_cont$34));
            let _tmp$113;
            if (_bind$79.$tag === 1) {
              const _ok = _bind$79;
              _tmp$113 = _ok._0;
            } else {
              const _err$2 = _bind$79;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$114 = _tmp$113;
            if (_tmp$114.$tag === 1) {
              const _Some = _tmp$114;
              const _payload = _Some._0;
              _cont$34(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$34(_err);
        }, _err_cont$34);
        let _tmp$113;
        if (_bind$78.$tag === 1) {
          const _ok = _bind$78;
          _tmp$113 = _ok._0;
        } else {
          return _bind$78;
        }
        const _tmp$114 = _tmp$113;
        if (_tmp$114.$tag === 1) {
          const _Some = _tmp$114;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__34(_payload, bindings$34, v_assert$33, v_exec_file_sync$11, v_base$15, v_local$18, v_account_active$33, v_result$36, v_sleep$15, v_boot$29, v_stop$28, v_tab$21, v_api$33, v_socket$32, v_a$11, v_b$9, v_none$10, v_pa$17, v_saved$33, _cont$34, _err_cont$34);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 36: {
        const _State_36 = _state$2;
        const _err_cont$35 = _State_36._20;
        const _cont$35 = _State_36._19;
        const v_saved$34 = _State_36._18;
        const v_pa$18 = _State_36._17;
        const v_none$11 = _State_36._16;
        const v_b$10 = _State_36._15;
        const v_a$12 = _State_36._14;
        const v_socket$33 = _State_36._13;
        const v_api$34 = _State_36._12;
        const v_tab$22 = _State_36._11;
        const v_stop$29 = _State_36._10;
        const v_boot$30 = _State_36._9;
        const v_sleep$16 = _State_36._8;
        const v_result$37 = _State_36._7;
        const v_account_active$34 = _State_36._6;
        const v_local$19 = _State_36._5;
        const v_base$16 = _State_36._4;
        const v_exec_file_sync$12 = _State_36._3;
        const v_assert$34 = _State_36._2;
        const bindings$35 = _State_36._1;
        const _bind$79 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_a$12, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$35, "probes"), "probe6")]);
        let _tmp$115;
        if (_bind$79.$tag === 1) {
          const _ok = _bind$79;
          _tmp$115 = _ok._0;
        } else {
          return _bind$79;
        }
        const _bind$80 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$115, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$81 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__35(_cont_param$19, bindings$35, v_assert$34, v_exec_file_sync$12, v_base$16, v_local$19, v_account_active$34, v_result$37, v_sleep$16, v_boot$30, v_stop$29, v_tab$22, v_api$34, v_socket$33, v_a$12, v_b$10, v_none$11, v_pa$18, v_saved$34, _cont$35, _err_cont$35));
            let _tmp$116;
            if (_bind$81.$tag === 1) {
              const _ok = _bind$81;
              _tmp$116 = _ok._0;
            } else {
              const _err$2 = _bind$81;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$117 = _tmp$116;
            if (_tmp$117.$tag === 1) {
              const _Some = _tmp$117;
              const _payload = _Some._0;
              _cont$35(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$35(_err);
        }, _err_cont$35);
        let _tmp$116;
        if (_bind$80.$tag === 1) {
          const _ok = _bind$80;
          _tmp$116 = _ok._0;
        } else {
          return _bind$80;
        }
        const _tmp$117 = _tmp$116;
        if (_tmp$117.$tag === 1) {
          const _Some = _tmp$117;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__35(_payload, bindings$35, v_assert$34, v_exec_file_sync$12, v_base$16, v_local$19, v_account_active$34, v_result$37, v_sleep$16, v_boot$30, v_stop$29, v_tab$22, v_api$34, v_socket$33, v_a$12, v_b$10, v_none$11, v_pa$18, v_saved$34, _cont$35, _err_cont$35);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 37: {
        const _State_37 = _state$2;
        const _err_cont$36 = _State_37._20;
        const _cont$36 = _State_37._19;
        const v_saved$35 = _State_37._18;
        const v_pa$19 = _State_37._17;
        const v_none$12 = _State_37._16;
        const v_b$11 = _State_37._15;
        const v_a$13 = _State_37._14;
        const v_socket$34 = _State_37._13;
        const v_api$35 = _State_37._12;
        const v_tab$23 = _State_37._11;
        const v_stop$30 = _State_37._10;
        const v_boot$31 = _State_37._9;
        const v_sleep$17 = _State_37._8;
        const v_result$38 = _State_37._7;
        const v_account_active$35 = _State_37._6;
        const v_local$20 = _State_37._5;
        const v_base$17 = _State_37._4;
        const v_exec_file_sync$13 = _State_37._3;
        const v_assert$35 = _State_37._2;
        const bindings$36 = _State_37._1;
        const _bind$81 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_b$11, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$36, "probes"), "probe5"), _M0FP36vectie14moontown_2dweb6bridge3get(v_pa$19, "id")]);
        let _tmp$118;
        if (_bind$81.$tag === 1) {
          const _ok = _bind$81;
          _tmp$118 = _ok._0;
        } else {
          return _bind$81;
        }
        const _bind$82 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$118, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$83 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__36(_cont_param$19, bindings$36, v_assert$35, v_exec_file_sync$13, v_base$17, v_local$20, v_account_active$35, v_result$38, v_sleep$17, v_boot$31, v_stop$30, v_tab$23, v_api$35, v_socket$34, v_a$13, v_b$11, v_none$12, v_pa$19, v_saved$35, _cont$36, _err_cont$36));
            let _tmp$119;
            if (_bind$83.$tag === 1) {
              const _ok = _bind$83;
              _tmp$119 = _ok._0;
            } else {
              const _err$2 = _bind$83;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$120 = _tmp$119;
            if (_tmp$120.$tag === 1) {
              const _Some = _tmp$120;
              const _payload = _Some._0;
              _cont$36(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$36(_err);
        }, _err_cont$36);
        let _tmp$119;
        if (_bind$82.$tag === 1) {
          const _ok = _bind$82;
          _tmp$119 = _ok._0;
        } else {
          return _bind$82;
        }
        const _tmp$120 = _tmp$119;
        if (_tmp$120.$tag === 1) {
          const _Some = _tmp$120;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__36(_payload, bindings$36, v_assert$35, v_exec_file_sync$13, v_base$17, v_local$20, v_account_active$35, v_result$38, v_sleep$17, v_boot$31, v_stop$30, v_tab$23, v_api$35, v_socket$34, v_a$13, v_b$11, v_none$12, v_pa$19, v_saved$35, _cont$36, _err_cont$36);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 38: {
        const _State_38 = _state$2;
        const _err_cont$37 = _State_38._20;
        const _cont$37 = _State_38._19;
        const v_saved$36 = _State_38._18;
        const v_pa$20 = _State_38._17;
        const v_none$13 = _State_38._16;
        const v_b$12 = _State_38._15;
        const v_a$14 = _State_38._14;
        const v_socket$35 = _State_38._13;
        const v_api$36 = _State_38._12;
        const v_tab$24 = _State_38._11;
        const v_stop$31 = _State_38._10;
        const v_boot$32 = _State_38._9;
        const v_sleep$18 = _State_38._8;
        const v_result$39 = _State_38._7;
        const v_account_active$36 = _State_38._6;
        const v_local$21 = _State_38._5;
        const v_base$18 = _State_38._4;
        const v_exec_file_sync$14 = _State_38._3;
        const v_assert$36 = _State_38._2;
        const bindings$37 = _State_38._1;
        const _bind$83 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_a$14, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$37, "probes"), "probe4")]);
        let _tmp$121;
        if (_bind$83.$tag === 1) {
          const _ok = _bind$83;
          _tmp$121 = _ok._0;
        } else {
          return _bind$83;
        }
        const _bind$84 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$121, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$85 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__37(_cont_param$19, bindings$37, v_assert$36, v_exec_file_sync$14, v_base$18, v_local$21, v_account_active$36, v_result$39, v_sleep$18, v_boot$32, v_stop$31, v_tab$24, v_api$36, v_socket$35, v_a$14, v_b$12, v_none$13, v_pa$20, v_saved$36, _cont$37, _err_cont$37));
            let _tmp$122;
            if (_bind$85.$tag === 1) {
              const _ok = _bind$85;
              _tmp$122 = _ok._0;
            } else {
              const _err$2 = _bind$85;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$123 = _tmp$122;
            if (_tmp$123.$tag === 1) {
              const _Some = _tmp$123;
              const _payload = _Some._0;
              _cont$37(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$37(_err);
        }, _err_cont$37);
        let _tmp$122;
        if (_bind$84.$tag === 1) {
          const _ok = _bind$84;
          _tmp$122 = _ok._0;
        } else {
          return _bind$84;
        }
        const _tmp$123 = _tmp$122;
        if (_tmp$123.$tag === 1) {
          const _Some = _tmp$123;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__37(_payload, bindings$37, v_assert$36, v_exec_file_sync$14, v_base$18, v_local$21, v_account_active$36, v_result$39, v_sleep$18, v_boot$32, v_stop$31, v_tab$24, v_api$36, v_socket$35, v_a$14, v_b$12, v_none$13, v_pa$20, v_saved$36, _cont$37, _err_cont$37);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 39: {
        const _State_39 = _state$2;
        const _err_cont$38 = _State_39._21;
        const _cont$38 = _State_39._20;
        const v_saved$37 = _State_39._19;
        const v_pb = _State_39._18;
        const v_pa$21 = _State_39._17;
        const v_none$14 = _State_39._16;
        const v_b$13 = _State_39._15;
        const v_a$15 = _State_39._14;
        const v_socket$36 = _State_39._13;
        const v_api$37 = _State_39._12;
        const v_tab$25 = _State_39._11;
        const v_stop$32 = _State_39._10;
        const v_boot$33 = _State_39._9;
        const v_sleep$19 = _State_39._8;
        const v_result$40 = _State_39._7;
        const v_account_active$37 = _State_39._6;
        const v_local$22 = _State_39._5;
        const v_base$19 = _State_39._4;
        const v_exec_file_sync$15 = _State_39._3;
        const v_assert$37 = _State_39._2;
        const bindings$38 = _State_39._1;
        const _bind$85 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_a$15, "waitForFunction", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$38, "probes"), "probe3"), _M0FP36vectie14moontown_2dweb6bridge3get(v_pb, "id")]);
        let _tmp$124;
        if (_bind$85.$tag === 1) {
          const _ok = _bind$85;
          _tmp$124 = _ok._0;
        } else {
          return _bind$85;
        }
        const _bind$86 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$124, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$87 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__38(_cont_param$19, bindings$38, v_assert$37, v_exec_file_sync$15, v_base$19, v_local$22, v_account_active$37, v_result$40, v_sleep$19, v_boot$33, v_stop$32, v_tab$25, v_api$37, v_socket$36, v_a$15, v_b$13, v_none$14, v_pa$21, v_saved$37, _cont$38, _err_cont$38));
            let _tmp$125;
            if (_bind$87.$tag === 1) {
              const _ok = _bind$87;
              _tmp$125 = _ok._0;
            } else {
              const _err$2 = _bind$87;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$126 = _tmp$125;
            if (_tmp$126.$tag === 1) {
              const _Some = _tmp$126;
              const _payload = _Some._0;
              _cont$38(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$38(_err);
        }, _err_cont$38);
        let _tmp$125;
        if (_bind$86.$tag === 1) {
          const _ok = _bind$86;
          _tmp$125 = _ok._0;
        } else {
          return _bind$86;
        }
        const _tmp$126 = _tmp$125;
        if (_tmp$126.$tag === 1) {
          const _Some = _tmp$126;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__38(_payload, bindings$38, v_assert$37, v_exec_file_sync$15, v_base$19, v_local$22, v_account_active$37, v_result$40, v_sleep$19, v_boot$33, v_stop$32, v_tab$25, v_api$37, v_socket$36, v_a$15, v_b$13, v_none$14, v_pa$21, v_saved$37, _cont$38, _err_cont$38);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 40: {
        const _State_40 = _state$2;
        const _err_cont$39 = _State_40._21;
        const _cont$39 = _State_40._20;
        const v_saved$38 = _State_40._19;
        const v_pb$2 = _State_40._18;
        const v_pa$22 = _State_40._17;
        const v_none$15 = _State_40._16;
        const v_b$14 = _State_40._15;
        const v_a$16 = _State_40._14;
        const v_socket$37 = _State_40._13;
        const v_api$38 = _State_40._12;
        const v_tab$26 = _State_40._11;
        const v_stop$33 = _State_40._10;
        const v_boot$34 = _State_40._9;
        const v_sleep$20 = _State_40._8;
        const v_result$41 = _State_40._7;
        const v_account_active$38 = _State_40._6;
        const v_local$23 = _State_40._5;
        const v_base$20 = _State_40._4;
        const v_exec_file_sync$16 = _State_40._3;
        const v_assert$38 = _State_40._2;
        const bindings$39 = _State_40._1;
        const _bind$87 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_socket$37.val, [v_b$14, _M0FP36vectie14moontown_2dweb6bridge3get(v_pb$2, "id")]);
        let _tmp$127;
        if (_bind$87.$tag === 1) {
          const _ok = _bind$87;
          _tmp$127 = _ok._0;
        } else {
          return _bind$87;
        }
        const _bind$88 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$127, (_cont_param$19) => {
          let _err;
          _L$2: {
            const _bind$89 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__39(_cont_param$19, bindings$39, v_assert$38, v_exec_file_sync$16, v_base$20, v_local$23, v_account_active$38, v_result$41, v_sleep$20, v_boot$34, v_stop$33, v_tab$26, v_api$38, v_socket$37, v_a$16, v_b$14, v_none$15, v_pa$22, v_pb$2, v_saved$38, _cont$39, _err_cont$39));
            let _tmp$128;
            if (_bind$89.$tag === 1) {
              const _ok = _bind$89;
              _tmp$128 = _ok._0;
            } else {
              const _err$2 = _bind$89;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$129 = _tmp$128;
            if (_tmp$129.$tag === 1) {
              const _Some = _tmp$129;
              const _payload = _Some._0;
              _cont$39(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$39(_err);
        }, _err_cont$39);
        let _tmp$128;
        if (_bind$88.$tag === 1) {
          const _ok = _bind$88;
          _tmp$128 = _ok._0;
        } else {
          return _bind$88;
        }
        const _tmp$129 = _tmp$128;
        if (_tmp$129.$tag === 1) {
          const _Some = _tmp$129;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__39(_payload, bindings$39, v_assert$38, v_exec_file_sync$16, v_base$20, v_local$23, v_account_active$38, v_result$41, v_sleep$20, v_boot$34, v_stop$33, v_tab$26, v_api$38, v_socket$37, v_a$16, v_b$14, v_none$15, v_pa$22, v_pb$2, v_saved$38, _cont$39, _err_cont$39);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 41: {
        const _State_41 = _state$2;
        const _arg$19 = _State_41._22;
        const _err_cont$40 = _State_41._21;
        const _cont$40 = _State_41._20;
        const v_saved$39 = _State_41._19;
        const v_pb$3 = _State_41._18;
        const v_pa$23 = _State_41._17;
        const v_none$16 = _State_41._16;
        const v_b$15 = _State_41._15;
        const v_a$17 = _State_41._14;
        const v_socket$38 = _State_41._13;
        const v_api$39 = _State_41._12;
        const v_tab$27 = _State_41._11;
        const v_stop$34 = _State_41._10;
        const v_boot$35 = _State_41._9;
        const v_sleep$21 = _State_41._8;
        const v_result$42 = _State_41._7;
        const v_account_active$39 = _State_41._6;
        const v_local$24 = _State_41._5;
        const v_base$21 = _State_41._4;
        const v_exec_file_sync$17 = _State_41._3;
        const v_assert$39 = _State_41._2;
        const bindings$40 = _State_41._1;
        const _cont_param$19 = _State_41._0;
        const _bind$89 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$19, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$19, "status"), 403]);
        if (_bind$89.$tag === 1) {
          const _ok = _bind$89;
          _ok._0;
        } else {
          return _bind$89;
        }
        const _bind$90 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_socket$38.val, [v_a$17, _M0FP36vectie14moontown_2dweb6bridge3get(v_pa$23, "id")]);
        let _tmp$130;
        if (_bind$90.$tag === 1) {
          const _ok = _bind$90;
          _tmp$130 = _ok._0;
        } else {
          return _bind$90;
        }
        const _bind$91 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$130, (_cont_param$20) => {
          let _err;
          _L$2: {
            const _bind$92 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__40(_cont_param$20, bindings$40, v_assert$39, v_exec_file_sync$17, v_base$21, v_local$24, v_account_active$39, v_result$42, v_sleep$21, v_boot$35, v_stop$34, v_tab$27, v_api$39, v_socket$38, v_a$17, v_b$15, v_none$16, v_pa$23, v_pb$3, v_saved$39, _cont$40, _err_cont$40));
            let _tmp$131;
            if (_bind$92.$tag === 1) {
              const _ok = _bind$92;
              _tmp$131 = _ok._0;
            } else {
              const _err$2 = _bind$92;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$132 = _tmp$131;
            if (_tmp$132.$tag === 1) {
              const _Some = _tmp$132;
              const _payload = _Some._0;
              _cont$40(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$40(_err);
        }, _err_cont$40);
        let _tmp$131;
        if (_bind$91.$tag === 1) {
          const _ok = _bind$91;
          _tmp$131 = _ok._0;
        } else {
          return _bind$91;
        }
        const _tmp$132 = _tmp$131;
        if (_tmp$132.$tag === 1) {
          const _Some = _tmp$132;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__40(_payload, bindings$40, v_assert$39, v_exec_file_sync$17, v_base$21, v_local$24, v_account_active$39, v_result$42, v_sleep$21, v_boot$35, v_stop$34, v_tab$27, v_api$39, v_socket$38, v_a$17, v_b$15, v_none$16, v_pa$23, v_pb$3, v_saved$39, _cont$40, _err_cont$40);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 42: {
        const _State_42 = _state$2;
        const _arg$20 = _State_42._22;
        const _err_cont$41 = _State_42._21;
        const _cont$41 = _State_42._20;
        const v_saved$40 = _State_42._19;
        const v_pb$4 = _State_42._18;
        const v_pa$24 = _State_42._17;
        const v_none$17 = _State_42._16;
        const v_b$16 = _State_42._15;
        const v_a$18 = _State_42._14;
        const v_socket$39 = _State_42._13;
        const v_api$40 = _State_42._12;
        const v_tab$28 = _State_42._11;
        const v_stop$35 = _State_42._10;
        const v_boot$36 = _State_42._9;
        const v_sleep$22 = _State_42._8;
        const v_result$43 = _State_42._7;
        const v_account_active$40 = _State_42._6;
        const v_local$25 = _State_42._5;
        const v_base$22 = _State_42._4;
        const v_exec_file_sync$18 = _State_42._3;
        const v_assert$40 = _State_42._2;
        const bindings$41 = _State_42._1;
        const _cont_param$20 = _State_42._0;
        const _bind$92 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$20, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$20, "player"), "pos"), "x"), 123]);
        if (_bind$92.$tag === 1) {
          const _ok = _bind$92;
          _ok._0;
        } else {
          return _bind$92;
        }
        const _arg$21 = v_assert$40.val;
        const _tmp$133 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
        const _tmp$134 = v_base$22.val;
        const _p$27 = "/wlxk/api/visit";
        const _tmp$135 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$134, _p$27);
        const _p$28 = "POST";
        const _tmp$136 = { _0: "method", _1: _p$28 };
        const _p$29 = "https://unrelated.example";
        const _tmp$137 = { _0: "Origin", _1: _p$29 };
        const _p$30 = "application/json";
        const _tmp$138 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$137, { _0: "Content-Type", _1: _p$30 }], 2)) };
        const _p$31 = "{\"name\":\"Nope\"}";
        const _bind$93 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$133, [_tmp$135, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$136, _tmp$138, { _0: "body", _1: _p$31 }], 3))]);
        let _tmp$139;
        if (_bind$93.$tag === 1) {
          const _ok = _bind$93;
          _tmp$139 = _ok._0;
        } else {
          return _bind$93;
        }
        const _bind$94 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$139, (_cont_param$21) => {
          let _err;
          _L$2: {
            const _bind$95 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__41(_cont_param$21, bindings$41, v_assert$40, v_exec_file_sync$18, v_base$22, v_local$25, v_account_active$40, v_result$43, v_sleep$22, v_boot$36, v_stop$35, v_tab$28, v_api$40, v_socket$39, v_a$18, v_b$16, v_none$17, v_pa$24, v_pb$4, v_saved$40, _cont$41, _err_cont$41, _arg$21));
            let _tmp$140;
            if (_bind$95.$tag === 1) {
              const _ok = _bind$95;
              _tmp$140 = _ok._0;
            } else {
              const _err$2 = _bind$95;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$141 = _tmp$140;
            if (_tmp$141.$tag === 1) {
              const _Some = _tmp$141;
              const _payload = _Some._0;
              _cont$41(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$41(_err);
        }, _err_cont$41);
        let _tmp$140;
        if (_bind$94.$tag === 1) {
          const _ok = _bind$94;
          _tmp$140 = _ok._0;
        } else {
          return _bind$94;
        }
        const _tmp$141 = _tmp$140;
        if (_tmp$141.$tag === 1) {
          const _Some = _tmp$141;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__41(_payload, bindings$41, v_assert$40, v_exec_file_sync$18, v_base$22, v_local$25, v_account_active$40, v_result$43, v_sleep$22, v_boot$36, v_stop$35, v_tab$28, v_api$40, v_socket$39, v_a$18, v_b$16, v_none$17, v_pa$24, v_pb$4, v_saved$40, _cont$41, _err_cont$41, _arg$21);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 43: {
        const _State_43 = _state$2;
        const _arg$22 = _State_43._22;
        const _err_cont$42 = _State_43._21;
        const _cont$42 = _State_43._20;
        const v_saved$41 = _State_43._19;
        const v_pb$5 = _State_43._18;
        const v_pa$25 = _State_43._17;
        const v_none$18 = _State_43._16;
        const v_b$17 = _State_43._15;
        const v_a$19 = _State_43._14;
        const v_socket$40 = _State_43._13;
        const v_api$41 = _State_43._12;
        const v_tab$29 = _State_43._11;
        const v_stop$36 = _State_43._10;
        const v_boot$37 = _State_43._9;
        const v_sleep$23 = _State_43._8;
        const v_result$44 = _State_43._7;
        const v_account_active$41 = _State_43._6;
        const v_local$26 = _State_43._5;
        const v_base$23 = _State_43._4;
        const v_exec_file_sync$19 = _State_43._3;
        const v_assert$41 = _State_43._2;
        const bindings$42 = _State_43._1;
        const _cont_param$21 = _State_43._0;
        const _bind$95 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$22, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$21, "player"), "pos"), _M0FP36vectie14moontown_2dweb6bridge11null__value]);
        if (_bind$95.$tag === 1) {
          const _ok = _bind$95;
          _ok._0;
        } else {
          return _bind$95;
        }
        const _arg$23 = v_assert$41.val;
        const _tmp$142 = v_api$41.val;
        const _p$32 = "session";
        const _bind$96 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$142, [v_a$19, _p$32]);
        let _tmp$143;
        if (_bind$96.$tag === 1) {
          const _ok = _bind$96;
          _tmp$143 = _ok._0;
        } else {
          return _bind$96;
        }
        const _bind$97 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$143, (_cont_param$22) => {
          let _err;
          _L$2: {
            const _bind$98 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__42(_cont_param$22, bindings$42, v_assert$41, v_exec_file_sync$19, v_base$23, v_local$26, v_account_active$41, v_result$44, v_sleep$23, v_boot$37, v_stop$36, v_tab$29, v_api$41, v_socket$40, v_a$19, v_b$17, v_none$18, v_pa$25, v_pb$5, v_saved$41, _cont$42, _err_cont$42, _arg$23));
            let _tmp$144;
            if (_bind$98.$tag === 1) {
              const _ok = _bind$98;
              _tmp$144 = _ok._0;
            } else {
              const _err$2 = _bind$98;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$145 = _tmp$144;
            if (_tmp$145.$tag === 1) {
              const _Some = _tmp$145;
              const _payload = _Some._0;
              _cont$42(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$42(_err);
        }, _err_cont$42);
        let _tmp$144;
        if (_bind$97.$tag === 1) {
          const _ok = _bind$97;
          _tmp$144 = _ok._0;
        } else {
          return _bind$97;
        }
        const _tmp$145 = _tmp$144;
        if (_tmp$145.$tag === 1) {
          const _Some = _tmp$145;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__42(_payload, bindings$42, v_assert$41, v_exec_file_sync$19, v_base$23, v_local$26, v_account_active$41, v_result$44, v_sleep$23, v_boot$37, v_stop$36, v_tab$29, v_api$41, v_socket$40, v_a$19, v_b$17, v_none$18, v_pa$25, v_pb$5, v_saved$41, _cont$42, _err_cont$42, _arg$23);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 44: {
        const _State_44 = _state$2;
        const _arg$24 = _State_44._22;
        const _err_cont$43 = _State_44._21;
        const _cont$43 = _State_44._20;
        const v_saved$42 = _State_44._19;
        const v_pb$6 = _State_44._18;
        const v_pa$26 = _State_44._17;
        const v_none$19 = _State_44._16;
        const v_b$18 = _State_44._15;
        const v_a$20 = _State_44._14;
        const v_socket$41 = _State_44._13;
        const v_api$42 = _State_44._12;
        const v_tab$30 = _State_44._11;
        const v_stop$37 = _State_44._10;
        const v_boot$38 = _State_44._9;
        const v_sleep$24 = _State_44._8;
        const v_result$45 = _State_44._7;
        const v_account_active$42 = _State_44._6;
        const v_local$27 = _State_44._5;
        const v_base$24 = _State_44._4;
        const v_exec_file_sync$20 = _State_44._3;
        const v_assert$42 = _State_44._2;
        const bindings$43 = _State_44._1;
        const _cont_param$22 = _State_44._0;
        const _bind$98 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$24, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$22, "code"), 401]);
        if (_bind$98.$tag === 1) {
          const _ok = _bind$98;
          _ok._0;
        } else {
          return _bind$98;
        }
        const _arg$25 = v_assert$42.val;
        const _tmp$146 = v_api$42.val;
        const _p$33 = "session";
        const _bind$99 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$146, [v_b$18, _p$33]);
        let _tmp$147;
        if (_bind$99.$tag === 1) {
          const _ok = _bind$99;
          _tmp$147 = _ok._0;
        } else {
          return _bind$99;
        }
        const _bind$100 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$147, (_cont_param$23) => {
          let _err;
          _L$2: {
            const _bind$101 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__43(_cont_param$23, bindings$43, v_assert$42, v_exec_file_sync$20, v_base$24, v_local$27, v_account_active$42, v_result$45, v_sleep$24, v_boot$38, v_stop$37, v_tab$30, v_api$42, v_socket$41, v_a$20, v_b$18, v_none$19, v_pa$26, v_pb$6, v_saved$42, _cont$43, _err_cont$43, _arg$25));
            let _tmp$148;
            if (_bind$101.$tag === 1) {
              const _ok = _bind$101;
              _tmp$148 = _ok._0;
            } else {
              const _err$2 = _bind$101;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$149 = _tmp$148;
            if (_tmp$149.$tag === 1) {
              const _Some = _tmp$149;
              const _payload = _Some._0;
              _cont$43(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$43(_err);
        }, _err_cont$43);
        let _tmp$148;
        if (_bind$100.$tag === 1) {
          const _ok = _bind$100;
          _tmp$148 = _ok._0;
        } else {
          return _bind$100;
        }
        const _tmp$149 = _tmp$148;
        if (_tmp$149.$tag === 1) {
          const _Some = _tmp$149;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__43(_payload, bindings$43, v_assert$42, v_exec_file_sync$20, v_base$24, v_local$27, v_account_active$42, v_result$45, v_sleep$24, v_boot$38, v_stop$37, v_tab$30, v_api$42, v_socket$41, v_a$20, v_b$18, v_none$19, v_pa$26, v_pb$6, v_saved$42, _cont$43, _err_cont$43, _arg$25);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 45: {
        const _State_45 = _state$2;
        const _arg$26 = _State_45._22;
        const _err_cont$44 = _State_45._21;
        const _cont$44 = _State_45._20;
        const v_saved$43 = _State_45._19;
        const v_pb$7 = _State_45._18;
        const v_pa$27 = _State_45._17;
        const v_none$20 = _State_45._16;
        const v_b$19 = _State_45._15;
        const v_a$21 = _State_45._14;
        const v_socket$42 = _State_45._13;
        const v_api$43 = _State_45._12;
        const v_tab$31 = _State_45._11;
        const v_stop$38 = _State_45._10;
        const v_boot$39 = _State_45._9;
        const v_sleep$25 = _State_45._8;
        const v_result$46 = _State_45._7;
        const v_account_active$43 = _State_45._6;
        const v_local$28 = _State_45._5;
        const v_base$25 = _State_45._4;
        const v_exec_file_sync$21 = _State_45._3;
        const v_assert$43 = _State_45._2;
        const bindings$44 = _State_45._1;
        const _cont_param$23 = _State_45._0;
        const _bind$101 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$26, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$23, "code"), 409]);
        if (_bind$101.$tag === 1) {
          const _ok = _bind$101;
          _ok._0;
        } else {
          return _bind$101;
        }
        const _arg$27 = v_assert$43.val;
        const _tmp$150 = v_api$43.val;
        const _p$34 = "save";
        const _bind$102 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$150, [v_none$20, _p$34, v_saved$43]);
        let _tmp$151;
        if (_bind$102.$tag === 1) {
          const _ok = _bind$102;
          _tmp$151 = _ok._0;
        } else {
          return _bind$102;
        }
        const _bind$103 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$151, (_cont_param$24) => {
          let _err;
          _L$2: {
            const _bind$104 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__44(_cont_param$24, bindings$44, v_assert$43, v_exec_file_sync$21, v_base$25, v_local$28, v_account_active$43, v_result$46, v_sleep$25, v_boot$39, v_stop$38, v_tab$31, v_api$43, v_socket$42, v_a$21, v_b$19, v_none$20, v_pa$27, v_pb$7, v_saved$43, _cont$44, _err_cont$44, _arg$27));
            let _tmp$152;
            if (_bind$104.$tag === 1) {
              const _ok = _bind$104;
              _tmp$152 = _ok._0;
            } else {
              const _err$2 = _bind$104;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$153 = _tmp$152;
            if (_tmp$153.$tag === 1) {
              const _Some = _tmp$153;
              const _payload = _Some._0;
              _cont$44(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$44(_err);
        }, _err_cont$44);
        let _tmp$152;
        if (_bind$103.$tag === 1) {
          const _ok = _bind$103;
          _tmp$152 = _ok._0;
        } else {
          return _bind$103;
        }
        const _tmp$153 = _tmp$152;
        if (_tmp$153.$tag === 1) {
          const _Some = _tmp$153;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__44(_payload, bindings$44, v_assert$43, v_exec_file_sync$21, v_base$25, v_local$28, v_account_active$43, v_result$46, v_sleep$25, v_boot$39, v_stop$38, v_tab$31, v_api$43, v_socket$42, v_a$21, v_b$19, v_none$20, v_pa$27, v_pb$7, v_saved$43, _cont$44, _err_cont$44, _arg$27);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 46: {
        const _State_46 = _state$2;
        const _arg$28 = _State_46._22;
        const _err_cont$45 = _State_46._21;
        const _cont$45 = _State_46._20;
        const v_saved$44 = _State_46._19;
        const v_pb$8 = _State_46._18;
        const v_pa$28 = _State_46._17;
        const v_none$21 = _State_46._16;
        const v_b$20 = _State_46._15;
        const v_a$22 = _State_46._14;
        const v_socket$43 = _State_46._13;
        const v_api$44 = _State_46._12;
        const v_tab$32 = _State_46._11;
        const v_stop$39 = _State_46._10;
        const v_boot$40 = _State_46._9;
        const v_sleep$26 = _State_46._8;
        const v_result$47 = _State_46._7;
        const v_account_active$44 = _State_46._6;
        const v_local$29 = _State_46._5;
        const v_base$26 = _State_46._4;
        const v_exec_file_sync$22 = _State_46._3;
        const v_assert$44 = _State_46._2;
        const bindings$45 = _State_46._1;
        const _cont_param$24 = _State_46._0;
        const _bind$104 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg$28, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$24, "code"), 200]);
        if (_bind$104.$tag === 1) {
          const _ok = _bind$104;
          _ok._0;
        } else {
          return _bind$104;
        }
        const _arg$29 = v_assert$44.val;
        const _tmp$154 = v_api$44.val;
        const _p$35 = "save";
        const _bind$105 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$154, [v_b$20, _p$35, v_saved$44]);
        let _tmp$155;
        if (_bind$105.$tag === 1) {
          const _ok = _bind$105;
          _tmp$155 = _ok._0;
        } else {
          return _bind$105;
        }
        const _bind$106 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$155, (_cont_param$25) => {
          let _err;
          _L$2: {
            const _bind$107 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__45(_cont_param$25, bindings$45, v_assert$44, v_exec_file_sync$22, v_base$26, v_local$29, v_account_active$44, v_result$47, v_sleep$26, v_boot$40, v_stop$39, v_tab$32, v_api$44, v_socket$43, v_a$22, v_b$20, v_none$21, v_pa$28, v_pb$8, v_saved$44, _cont$45, _err_cont$45, _arg$29));
            let _tmp$156;
            if (_bind$107.$tag === 1) {
              const _ok = _bind$107;
              _tmp$156 = _ok._0;
            } else {
              const _err$2 = _bind$107;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$157 = _tmp$156;
            if (_tmp$157.$tag === 1) {
              const _Some = _tmp$157;
              const _payload = _Some._0;
              _cont$45(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$45(_err);
        }, _err_cont$45);
        let _tmp$156;
        if (_bind$106.$tag === 1) {
          const _ok = _bind$106;
          _tmp$156 = _ok._0;
        } else {
          return _bind$106;
        }
        const _tmp$157 = _tmp$156;
        if (_tmp$157.$tag === 1) {
          const _Some = _tmp$157;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__45(_payload, bindings$45, v_assert$44, v_exec_file_sync$22, v_base$26, v_local$29, v_account_active$44, v_result$47, v_sleep$26, v_boot$40, v_stop$39, v_tab$32, v_api$44, v_socket$43, v_a$22, v_b$20, v_none$21, v_pa$28, v_pb$8, v_saved$44, _cont$45, _err_cont$45, _arg$29);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 47: {
        const _State_47 = _state$2;
        const _err_cont$46 = _State_47._19;
        const _cont$46 = _State_47._18;
        const v_pa$29 = _State_47._17;
        const v_none$22 = _State_47._16;
        const v_b$21 = _State_47._15;
        const v_a$23 = _State_47._14;
        const v_socket$44 = _State_47._13;
        const v_api$45 = _State_47._12;
        const v_tab$33 = _State_47._11;
        const v_stop$40 = _State_47._10;
        const v_boot$41 = _State_47._9;
        const v_sleep$27 = _State_47._8;
        const v_result$48 = _State_47._7;
        const v_account_active$45 = _State_47._6;
        const v_local$30 = _State_47._5;
        const v_base$27 = _State_47._4;
        const v_exec_file_sync$23 = _State_47._3;
        const v_assert$45 = _State_47._2;
        const bindings$46 = _State_47._1;
        const _cont_param$25 = _State_47._0;
        const v_pb$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$25, "player");
        const _bind$107 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_assert$45.val, "ok", [_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_pa$29, "id"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_pb$9, "id")), () => {
          const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_pa$29, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_pb$9, "id"));
          return _p$36;
        })]);
        if (_bind$107.$tag === 1) {
          const _ok = _bind$107;
          _ok._0;
        } else {
          return _bind$107;
        }
        const _tmp$158 = { _0: "session", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_pa$29, "id") };
        const _tmp$159 = { _0: "pos", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: 123 }, { _0: "z", _1: 456 }, { _0: "yaw", _1: 0.5 }], 3)) };
        const _p$36 = "test-place";
        const _tmp$160 = { _0: "visited", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$36]) };
        const _tmp$161 = { _0: "metGuide", _1: true };
        const _p$37 = "#ff0000";
        const v_saved$45 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$158, _tmp$159, _tmp$160, _tmp$161, { _0: "look", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "shirt", _1: _p$37 }], 1)) }], 5));
        const _arg$30 = v_assert$45.val;
        const _tmp$162 = v_api$45.val;
        const _p$38 = "save";
        const _bind$108 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$162, [v_a$23, _p$38, v_saved$45]);
        let _tmp$163;
        if (_bind$108.$tag === 1) {
          const _ok = _bind$108;
          _tmp$163 = _ok._0;
        } else {
          return _bind$108;
        }
        const _bind$109 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$163, (_cont_param$26) => {
          let _err;
          _L$2: {
            const _bind$110 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__46(_cont_param$26, bindings$46, v_assert$45, v_exec_file_sync$23, v_base$27, v_local$30, v_account_active$45, v_result$48, v_sleep$27, v_boot$41, v_stop$40, v_tab$33, v_api$45, v_socket$44, v_a$23, v_b$21, v_none$22, v_pa$29, v_pb$9, v_saved$45, _cont$46, _err_cont$46, _arg$30));
            let _tmp$164;
            if (_bind$110.$tag === 1) {
              const _ok = _bind$110;
              _tmp$164 = _ok._0;
            } else {
              const _err$2 = _bind$110;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$165 = _tmp$164;
            if (_tmp$165.$tag === 1) {
              const _Some = _tmp$165;
              const _payload = _Some._0;
              _cont$46(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$46(_err);
        }, _err_cont$46);
        let _tmp$164;
        if (_bind$109.$tag === 1) {
          const _ok = _bind$109;
          _tmp$164 = _ok._0;
        } else {
          return _bind$109;
        }
        const _tmp$165 = _tmp$164;
        if (_tmp$165.$tag === 1) {
          const _Some = _tmp$165;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__46(_payload, bindings$46, v_assert$45, v_exec_file_sync$23, v_base$27, v_local$30, v_account_active$45, v_result$48, v_sleep$27, v_boot$41, v_stop$40, v_tab$33, v_api$45, v_socket$44, v_a$23, v_b$21, v_none$22, v_pa$29, v_pb$9, v_saved$45, _cont$46, _err_cont$46, _arg$30);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 48: {
        const _State_48 = _state$2;
        const _err_cont$47 = _State_48._18;
        const _cont$47 = _State_48._17;
        const v_none$23 = _State_48._16;
        const v_b$22 = _State_48._15;
        const v_a$24 = _State_48._14;
        const v_socket$45 = _State_48._13;
        const v_api$46 = _State_48._12;
        const v_tab$34 = _State_48._11;
        const v_stop$41 = _State_48._10;
        const v_boot$42 = _State_48._9;
        const v_sleep$28 = _State_48._8;
        const v_result$49 = _State_48._7;
        const v_account_active$46 = _State_48._6;
        const v_local$31 = _State_48._5;
        const v_base$28 = _State_48._4;
        const v_exec_file_sync$24 = _State_48._3;
        const v_assert$46 = _State_48._2;
        const bindings$47 = _State_48._1;
        const _cont_param$26 = _State_48._0;
        const v_pa$30 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$26, "player");
        const _tmp$166 = v_api$46.val;
        const _p$39 = "visit";
        const _p$40 = "ProbeB";
        const _tmp$167 = { _0: "name", _1: _p$40 };
        const _p$41 = "#0000ff";
        const _bind$110 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$166, [v_b$22, _p$39, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$167, { _0: "look", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "shirt", _1: _p$41 }], 1)) }], 2))]);
        let _tmp$168;
        if (_bind$110.$tag === 1) {
          const _ok = _bind$110;
          _tmp$168 = _ok._0;
        } else {
          return _bind$110;
        }
        const _bind$111 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$168, (_cont_param$27) => {
          let _err;
          _L$2: {
            const _bind$112 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__47(_cont_param$27, bindings$47, v_assert$46, v_exec_file_sync$24, v_base$28, v_local$31, v_account_active$46, v_result$49, v_sleep$28, v_boot$42, v_stop$41, v_tab$34, v_api$46, v_socket$45, v_a$24, v_b$22, v_none$23, v_pa$30, _cont$47, _err_cont$47));
            let _tmp$169;
            if (_bind$112.$tag === 1) {
              const _ok = _bind$112;
              _tmp$169 = _ok._0;
            } else {
              const _err$2 = _bind$112;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$170 = _tmp$169;
            if (_tmp$170.$tag === 1) {
              const _Some = _tmp$170;
              const _payload = _Some._0;
              _cont$47(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$47(_err);
        }, _err_cont$47);
        let _tmp$169;
        if (_bind$111.$tag === 1) {
          const _ok = _bind$111;
          _tmp$169 = _ok._0;
        } else {
          return _bind$111;
        }
        const _tmp$170 = _tmp$169;
        if (_tmp$170.$tag === 1) {
          const _Some = _tmp$170;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__47(_payload, bindings$47, v_assert$46, v_exec_file_sync$24, v_base$28, v_local$31, v_account_active$46, v_result$49, v_sleep$28, v_boot$42, v_stop$41, v_tab$34, v_api$46, v_socket$45, v_a$24, v_b$22, v_none$23, v_pa$30, _cont$47, _err_cont$47);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 49: {
        const _State_49 = _state$2;
        const _err_cont$48 = _State_49._17;
        const _cont$48 = _State_49._16;
        const v_b$23 = _State_49._15;
        const v_a$25 = _State_49._14;
        const v_socket$46 = _State_49._13;
        const v_api$47 = _State_49._12;
        const v_tab$35 = _State_49._11;
        const v_stop$42 = _State_49._10;
        const v_boot$43 = _State_49._9;
        const v_sleep$29 = _State_49._8;
        const v_result$50 = _State_49._7;
        const v_account_active$47 = _State_49._6;
        const v_local$32 = _State_49._5;
        const v_base$29 = _State_49._4;
        const v_exec_file_sync$25 = _State_49._3;
        const v_assert$47 = _State_49._2;
        const bindings$48 = _State_49._1;
        const _cont_param$27 = _State_49._0;
        const _tmp$171 = v_api$47.val;
        const _p$42 = "visit";
        const _p$43 = "ProbeA";
        const _tmp$172 = { _0: "name", _1: _p$43 };
        const _p$44 = "#ff0000";
        const _bind$112 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$171, [v_a$25, _p$42, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$172, { _0: "look", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "shirt", _1: _p$44 }], 1)) }], 2))]);
        let _tmp$173;
        if (_bind$112.$tag === 1) {
          const _ok = _bind$112;
          _tmp$173 = _ok._0;
        } else {
          return _bind$112;
        }
        const _bind$113 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$173, (_cont_param$28) => {
          let _err;
          _L$2: {
            const _bind$114 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__48(_cont_param$28, bindings$48, v_assert$47, v_exec_file_sync$25, v_base$29, v_local$32, v_account_active$47, v_result$50, v_sleep$29, v_boot$43, v_stop$42, v_tab$35, v_api$47, v_socket$46, v_a$25, v_b$23, _cont_param$27, _cont$48, _err_cont$48));
            let _tmp$174;
            if (_bind$114.$tag === 1) {
              const _ok = _bind$114;
              _tmp$174 = _ok._0;
            } else {
              const _err$2 = _bind$114;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$175 = _tmp$174;
            if (_tmp$175.$tag === 1) {
              const _Some = _tmp$175;
              const _payload = _Some._0;
              _cont$48(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$48(_err);
        }, _err_cont$48);
        let _tmp$174;
        if (_bind$113.$tag === 1) {
          const _ok = _bind$113;
          _tmp$174 = _ok._0;
        } else {
          return _bind$113;
        }
        const _tmp$175 = _tmp$174;
        if (_tmp$175.$tag === 1) {
          const _Some = _tmp$175;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__48(_payload, bindings$48, v_assert$47, v_exec_file_sync$25, v_base$29, v_local$32, v_account_active$47, v_result$50, v_sleep$29, v_boot$43, v_stop$42, v_tab$35, v_api$47, v_socket$46, v_a$25, v_b$23, _cont_param$27, _cont$48, _err_cont$48);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 50: {
        const _State_50 = _state$2;
        const _err_cont$49 = _State_50._16;
        const _cont$49 = _State_50._15;
        const v_a$26 = _State_50._14;
        const v_socket$47 = _State_50._13;
        const v_api$48 = _State_50._12;
        const v_tab$36 = _State_50._11;
        const v_stop$43 = _State_50._10;
        const v_boot$44 = _State_50._9;
        const v_sleep$30 = _State_50._8;
        const v_result$51 = _State_50._7;
        const v_account_active$48 = _State_50._6;
        const v_local$33 = _State_50._5;
        const v_base$30 = _State_50._4;
        const v_exec_file_sync$26 = _State_50._3;
        const v_assert$48 = _State_50._2;
        const bindings$49 = _State_50._1;
        const _cont_param$28 = _State_50._0;
        const _bind$114 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_tab$36.val, []);
        let _tmp$176;
        if (_bind$114.$tag === 1) {
          const _ok = _bind$114;
          _tmp$176 = _ok._0;
        } else {
          return _bind$114;
        }
        const _bind$115 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$176, (_cont_param$29) => {
          let _err;
          _L$2: {
            const _bind$116 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__49(_cont_param$29, bindings$49, v_assert$48, v_exec_file_sync$26, v_base$30, v_local$33, v_account_active$48, v_result$51, v_sleep$30, v_boot$44, v_stop$43, v_tab$36, v_api$48, v_socket$47, v_a$26, _cont_param$28, _cont$49, _err_cont$49));
            let _tmp$177;
            if (_bind$116.$tag === 1) {
              const _ok = _bind$116;
              _tmp$177 = _ok._0;
            } else {
              const _err$2 = _bind$116;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$178 = _tmp$177;
            if (_tmp$178.$tag === 1) {
              const _Some = _tmp$178;
              const _payload = _Some._0;
              _cont$49(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$49(_err);
        }, _err_cont$49);
        let _tmp$177;
        if (_bind$115.$tag === 1) {
          const _ok = _bind$115;
          _tmp$177 = _ok._0;
        } else {
          return _bind$115;
        }
        const _tmp$178 = _tmp$177;
        if (_tmp$178.$tag === 1) {
          const _Some = _tmp$178;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__49(_payload, bindings$49, v_assert$48, v_exec_file_sync$26, v_base$30, v_local$33, v_account_active$48, v_result$51, v_sleep$30, v_boot$44, v_stop$43, v_tab$36, v_api$48, v_socket$47, v_a$26, _cont_param$28, _cont$49, _err_cont$49);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 51: {
        const _State_51 = _state$2;
        const _err_cont$50 = _State_51._15;
        const _cont$50 = _State_51._14;
        const v_socket$48 = _State_51._13;
        const v_api$49 = _State_51._12;
        const v_tab$37 = _State_51._11;
        const v_stop$44 = _State_51._10;
        const v_boot$45 = _State_51._9;
        const v_sleep$31 = _State_51._8;
        const v_result$52 = _State_51._7;
        const v_account_active$49 = _State_51._6;
        const v_local$34 = _State_51._5;
        const v_base$31 = _State_51._4;
        const v_exec_file_sync$27 = _State_51._3;
        const v_assert$49 = _State_51._2;
        const bindings$50 = _State_51._1;
        const _cont_param$29 = _State_51._0;
        const _bind$116 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_tab$37.val, []);
        let _tmp$179;
        if (_bind$116.$tag === 1) {
          const _ok = _bind$116;
          _tmp$179 = _ok._0;
        } else {
          return _bind$116;
        }
        const _bind$117 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$179, (_cont_param$30) => {
          let _err;
          _L$2: {
            const _bind$118 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__50(_cont_param$30, bindings$50, v_assert$49, v_exec_file_sync$27, v_base$31, v_local$34, v_account_active$49, v_result$52, v_sleep$31, v_boot$45, v_stop$44, v_tab$37, v_api$49, v_socket$48, _cont_param$29, _cont$50, _err_cont$50));
            let _tmp$180;
            if (_bind$118.$tag === 1) {
              const _ok = _bind$118;
              _tmp$180 = _ok._0;
            } else {
              const _err$2 = _bind$118;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$181 = _tmp$180;
            if (_tmp$181.$tag === 1) {
              const _Some = _tmp$181;
              const _payload = _Some._0;
              _cont$50(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$50(_err);
        }, _err_cont$50);
        let _tmp$180;
        if (_bind$117.$tag === 1) {
          const _ok = _bind$117;
          _tmp$180 = _ok._0;
        } else {
          return _bind$117;
        }
        const _tmp$181 = _tmp$180;
        if (_tmp$181.$tag === 1) {
          const _Some = _tmp$181;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__50(_payload, bindings$50, v_assert$49, v_exec_file_sync$27, v_base$31, v_local$34, v_account_active$49, v_result$52, v_sleep$31, v_boot$45, v_stop$44, v_tab$37, v_api$49, v_socket$48, _cont_param$29, _cont$50, _err_cont$50);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 52: {
        const _State_52 = _state$2;
        const _err_cont$51 = _State_52._16;
        const _cont$51 = _State_52._15;
        const v_socket$49 = _State_52._14;
        const v_api$50 = _State_52._13;
        const v_tab$38 = _State_52._12;
        const v_stop$45 = _State_52._11;
        const v_boot$46 = _State_52._10;
        const v_sleep$32 = _State_52._9;
        const v_result$53 = _State_52._8;
        const v_account_active$50 = _State_52._7;
        const v_browser = _State_52._6;
        const v_local$35 = _State_52._5;
        const v_base$32 = _State_52._4;
        const v_exec_file_sync$28 = _State_52._3;
        const v_assert$50 = _State_52._2;
        const bindings$51 = _State_52._1;
        const _cont_param$30 = _State_52._0;
        v_browser.val = _cont_param$30;
        const _bind$118 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_tab$38.val, []);
        let _tmp$182;
        if (_bind$118.$tag === 1) {
          const _ok = _bind$118;
          _tmp$182 = _ok._0;
        } else {
          return _bind$118;
        }
        const _bind$119 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$182, (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$120 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__51(_cont_param$31, bindings$51, v_assert$50, v_exec_file_sync$28, v_base$32, v_local$35, v_account_active$50, v_result$53, v_sleep$32, v_boot$46, v_stop$45, v_tab$38, v_api$50, v_socket$49, _cont$51, _err_cont$51));
            let _tmp$183;
            if (_bind$120.$tag === 1) {
              const _ok = _bind$120;
              _tmp$183 = _ok._0;
            } else {
              const _err$2 = _bind$120;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$184 = _tmp$183;
            if (_tmp$184.$tag === 1) {
              const _Some = _tmp$184;
              const _payload = _Some._0;
              _cont$51(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$51(_err);
        }, _err_cont$51);
        let _tmp$183;
        if (_bind$119.$tag === 1) {
          const _ok = _bind$119;
          _tmp$183 = _ok._0;
        } else {
          return _bind$119;
        }
        const _tmp$184 = _tmp$183;
        if (_tmp$184.$tag === 1) {
          const _Some = _tmp$184;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__51(_payload, bindings$51, v_assert$50, v_exec_file_sync$28, v_base$32, v_local$35, v_account_active$50, v_result$53, v_sleep$32, v_boot$46, v_stop$45, v_tab$38, v_api$50, v_socket$49, _cont$51, _err_cont$51);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 53: {
        const _State_53 = _state$2;
        const _err_cont$52 = _State_53._17;
        const _cont$52 = _State_53._16;
        const v_socket$50 = _State_53._15;
        const v_api$51 = _State_53._14;
        const v_tab$39 = _State_53._13;
        const v_stop$46 = _State_53._12;
        const v_boot$47 = _State_53._11;
        const v_sleep$33 = _State_53._10;
        const v_result$54 = _State_53._9;
        const v_account_active$51 = _State_53._8;
        const v_browser$2 = _State_53._7;
        const v_local$36 = _State_53._6;
        const v_base$33 = _State_53._5;
        const v_chromium = _State_53._4;
        const v_exec_file_sync$29 = _State_53._3;
        const v_assert$51 = _State_53._2;
        const bindings$52 = _State_53._1;
        const _tmp$185 = v_chromium.val;
        const _p$45 = "chrome";
        const _tmp$186 = { _0: "channel", _1: _p$45 };
        const _tmp$187 = { _0: "headless", _1: true };
        const _p$46 = "--use-angle=swiftshader";
        const _p$47 = "--enable-unsafe-swiftshader";
        const _bind$120 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$185, "launch", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$186, _tmp$187, { _0: "args", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, _p$47]) }], 3))]);
        let _tmp$188;
        if (_bind$120.$tag === 1) {
          const _ok = _bind$120;
          _tmp$188 = _ok._0;
        } else {
          return _bind$120;
        }
        const _bind$121 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$188, (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$122 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__52(_cont_param$31, bindings$52, v_assert$51, v_exec_file_sync$29, v_base$33, v_local$36, v_browser$2, v_account_active$51, v_result$54, v_sleep$33, v_boot$47, v_stop$46, v_tab$39, v_api$51, v_socket$50, _cont$52, _err_cont$52));
            let _tmp$189;
            if (_bind$122.$tag === 1) {
              const _ok = _bind$122;
              _tmp$189 = _ok._0;
            } else {
              const _err$2 = _bind$122;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$190 = _tmp$189;
            if (_tmp$190.$tag === 1) {
              const _Some = _tmp$190;
              const _payload = _Some._0;
              _cont$52(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$52(_err);
        }, _err_cont$52);
        let _tmp$189;
        if (_bind$121.$tag === 1) {
          const _ok = _bind$121;
          _tmp$189 = _ok._0;
        } else {
          return _bind$121;
        }
        const _tmp$190 = _tmp$189;
        if (_tmp$190.$tag === 1) {
          const _Some = _tmp$190;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__52(_payload, bindings$52, v_assert$51, v_exec_file_sync$29, v_base$33, v_local$36, v_browser$2, v_account_active$51, v_result$54, v_sleep$33, v_boot$47, v_stop$46, v_tab$39, v_api$51, v_socket$50, _cont$52, _err_cont$52);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 54: {
        const _State_54 = _state$2;
        const _err_cont$53 = _State_54._17;
        const _cont$53 = _State_54._16;
        const v_socket$51 = _State_54._15;
        const v_api$52 = _State_54._14;
        const v_tab$40 = _State_54._13;
        const v_stop$47 = _State_54._12;
        const v_boot$48 = _State_54._11;
        const v_sleep$34 = _State_54._10;
        const v_result$55 = _State_54._9;
        const v_account_active$52 = _State_54._8;
        const v_browser$3 = _State_54._7;
        const v_local$37 = _State_54._6;
        const v_base$34 = _State_54._5;
        const v_chromium$2 = _State_54._4;
        const v_exec_file_sync$30 = _State_54._3;
        const v_assert$52 = _State_54._2;
        const bindings$53 = _State_54._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__53(undefined, bindings$53, v_assert$52, v_exec_file_sync$30, v_chromium$2, v_base$34, v_local$37, v_browser$3, v_account_active$52, v_result$55, v_sleep$34, v_boot$48, v_stop$47, v_tab$40, v_api$52, v_socket$51, _cont$53, _err_cont$53);
        continue _L;
      }
      default: {
        const _State_55 = _state$2;
        const _err_cont$54 = _State_55._17;
        const _cont$54 = _State_55._16;
        const v_socket$52 = _State_55._15;
        const v_api$53 = _State_55._14;
        const v_tab$41 = _State_55._13;
        const v_stop$48 = _State_55._12;
        const v_boot$49 = _State_55._11;
        const v_sleep$35 = _State_55._10;
        const v_result$56 = _State_55._9;
        const v_account_active$53 = _State_55._8;
        const v_browser$4 = _State_55._7;
        const v_local$38 = _State_55._6;
        const v_base$35 = _State_55._5;
        const v_chromium$3 = _State_55._4;
        const v_exec_file_sync$31 = _State_55._3;
        const v_assert$53 = _State_55._2;
        const bindings$54 = _State_55._1;
        const _bind$122 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_boot$49.val, []);
        let _tmp$191;
        if (_bind$122.$tag === 1) {
          const _ok = _bind$122;
          _tmp$191 = _ok._0;
        } else {
          return _bind$122;
        }
        const _bind$123 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$191, (_cont_param$31) => {
          let _err;
          _L$2: {
            const _bind$124 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__54(_cont_param$31, bindings$54, v_assert$53, v_exec_file_sync$31, v_chromium$3, v_base$35, v_local$38, v_browser$4, v_account_active$53, v_result$56, v_sleep$35, v_boot$49, v_stop$48, v_tab$41, v_api$53, v_socket$52, _cont$54, _err_cont$54));
            let _tmp$192;
            if (_bind$124.$tag === 1) {
              const _ok = _bind$124;
              _tmp$192 = _ok._0;
            } else {
              const _err$2 = _bind$124;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$193 = _tmp$192;
            if (_tmp$193.$tag === 1) {
              const _Some = _tmp$193;
              const _payload = _Some._0;
              _cont$54(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$54(_err);
        }, _err_cont$54);
        let _tmp$192;
        if (_bind$123.$tag === 1) {
          const _ok = _bind$123;
          _tmp$192 = _ok._0;
        } else {
          return _bind$123;
        }
        const _tmp$193 = _tmp$192;
        if (_tmp$193.$tag === 1) {
          const _Some = _tmp$193;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__54(_payload, bindings$54, v_assert$53, v_exec_file_sync$31, v_chromium$3, v_base$35, v_local$38, v_browser$4, v_account_active$53, v_result$56, v_sleep$35, v_boot$49, v_stop$48, v_tab$41, v_api$53, v_socket$52, _cont$54, _err_cont$54);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS863(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_identity = _State_0._1;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_identity.val)) {
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_identity.val, "close", []);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const v_stop = _State_1._2;
        const v_identity$2 = _State_1._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_stop.val, []);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__0(_cont_param, v_identity$2));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__0(_payload, v_identity$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const v_stop$2 = _State_2._2;
        const v_identity$3 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__1(undefined, v_identity$3, v_stop$2, _cont$2, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initialize(bindings) {
  const v_assert = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_http = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_spawn = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_exec_file_sync = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_chromium = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_base = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_local = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_data_dir = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_process_handle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_browser = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_identity = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_account_active = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_result = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sleep = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_boot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tab = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_api = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_socket = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_main = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = v_spawn.val;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "cwd", []);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$4 = _tmp$3;
    const _p$3 = "/src/wlxk_server/_build/native/release/build/main/main.exe";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$3);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const object_962 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_962, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_962, "WLXK_STATE_DIR", v_data_dir.val);
    const _p$4 = "127.0.0.1:17888";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_962, "WLXK_BIND", _p$4);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_962, "WLXK_ORIGIN", v_base.val);
    const _p$5 = "http://127.0.0.1:17889/self";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_962, "WLXK_IDENTITY_URL", _p$5);
    const _tmp$7 = { _0: "env", _1: object_962 };
    const _p$6 = "ignore";
    const _p$7 = "pipe";
    const _p$8 = "pipe";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "stdio", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$6, _p$7, _p$8]) }], 2))]);
    let _tmp$8;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$8 = _ok._0;
    } else {
      return _bind$4;
    }
    v_process_handle.val = _tmp$8;
    v_process_handle.val;
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_process_handle.val, "stderr");
    const _p$9 = "data";
    const _p$10 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "stderr"), "write", [v_d]);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "on", [_p$9, _p$10]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const first_1194 = new _M0TPB8MutLocalGbE(true);
    return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS858(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS8611_2awhile__1(v_base, v_sleep, v_i, first_1194, _cont, _err_cont));
  });
  v_boot.val = _p$2;
  const _p$3 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_process_handle.val)) {
      const v_p = v_process_handle.val;
      v_process_handle.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_process_handle.val;
      const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "exitCode"), _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _p$5 = "SIGTERM";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_p, "kill", [_p$5]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
      const _p$6 = (v_r) => {
        const _p$7 = "exit";
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_p, "once", [_p$7, v_r]);
      };
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$2, [_p$6]);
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1448State__1(_cont_param));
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
        return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1448State__1(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    } else {
      return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS859(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1448State__0(undefined));
    }
  });
  v_stop.val = _p$3;
  const _p$4 = (v_cookie) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_browser.val, "newContext", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ignoreHTTPSErrors", _1: true }], 1))]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__4(_cont_param, v_base, v_cookie, _cont, _err_cont));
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
      return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS860(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS1608State__4(_payload, v_base, v_cookie, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_tab.val = _p$4;
  const _p$5 = (v_page, v_path, v_body) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "probes"), "probe0"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: v_path }, { _0: "body", _1: v_body }], 2))]);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  });
  v_api.val = _p$5;
  const _p$6 = (v_page, v_id) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_page, "evaluate", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "probes"), "probe1"), v_id]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2248State__1(_cont_param, bindings, v_page, _cont, _err_cont));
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
      return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS861(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2248State__1(_payload, bindings, v_page, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_socket.val = _p$6;
  const _p$7 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_local.val)) {
      const _tmp$2 = v_http.val;
      const _p$8 = (v_req, v_res) => {
        const v_match = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_req, "headers"), "cookie");
        const _p$9 = "=FAIL";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$9]))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "writeHead", [503]);
          const _p$10 = "{}";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "end", [_p$10]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_req, "headers"), "cookie");
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$10 = "lunanexa_http_enterprise_oidc=([AB])";
        const _p$11 = "";
        v_match.val = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$4, "match", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$10, _p$11])]);
        const _p$12 = "Content-Type";
        const _p$13 = "application/json";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "setHeader", [_p$12, _p$13]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        let _tmp$7;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_match.val, () => v_account_active.val))) {
          const _p$14 = "bound";
          const _tmp$8 = { _0: "state", _1: _p$14 };
          const _p$15 = "fixture-";
          _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "account", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "user_id", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_p$15, _M0FP36vectie14moontown_2dweb6bridge3get(v_match.val, _M0FP36vectie14moontown_2dweb6bridge4text(1))) }], 1)) }], 2));
        } else {
          const _p$14 = "sign-in-required";
          _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "state", _1: _p$14 }, { _0: "account", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }], 2));
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "end", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "stringify", [_tmp$7])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "createServer", [_p$8]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      v_identity.val = _tmp$3;
      v_identity.val;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
      const _p$9 = (v_r) => {
        const _tmp$5 = v_identity.val;
        const _p$10 = "127.0.0.1";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "listen", [17889, _p$10, v_r]);
      };
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$4, [_p$9]);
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__55(_cont_param, bindings, v_assert, v_exec_file_sync, v_chromium, v_base, v_local, v_browser, v_account_active, v_result, v_sleep, v_boot, v_stop, v_tab, v_api, v_socket, _cont, _err_cont));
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
        return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__55(_payload, bindings, v_assert, v_exec_file_sync, v_chromium, v_base, v_local, v_browser, v_account_active, v_result, v_sleep, v_boot, v_stop, v_tab, v_api, v_socket, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    } else {
      return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS862(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS2519State__53(undefined, bindings, v_assert, v_exec_file_sync, v_chromium, v_base, v_local, v_browser, v_account_active, v_result, v_sleep, v_boot, v_stop, v_tab, v_api, v_socket, _cont, _err_cont));
    }
  });
  v_main.val = _p$7;
  const v_require = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "loadRequires"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
  const _p$8 = "node:assert/strict";
  v_assert.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$8]);
  const _p$9 = "node:fs";
  const v_fs = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$9]);
  const _p$10 = "node:os";
  const v_os = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$10]);
  const _p$11 = "node:http";
  v_http.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$11]);
  const _p$12 = "node:child_process";
  const group_307 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_p$12]);
  v_spawn.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_307, "spawn");
  v_exec_file_sync.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_307, "execFileSync");
  const group_367 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "PLAYWRIGHT_MODULE"), () => {
    const _p$13 = "/Users/kq/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright";
    return _p$13;
  })]);
  v_chromium.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_367, "chromium");
  v_base.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "WLXK_TEST_URL"), () => {
    const _p$13 = "http://127.0.0.1:17888";
    return _p$13;
  });
  const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "WLXK_TEST_URL"));
  v_local.val = _p$13;
  let _tmp$2;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_local.val)) {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(v_os, "tmpdir", []);
    const _p$14 = "/wlxk-test-";
    _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_fs, "mkdtempSync", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$14)]);
  } else {
    _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge11null__value;
  }
  v_data_dir.val = _tmp$2;
  v_process_handle.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_browser.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_identity.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_account_active.val = true;
  v_result.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  const _p$14 = (v_ms) => {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
    const _p$15 = (v_r) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setTimeout"), [v_r, v_ms]);
    return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$15]);
  };
  v_sleep.val = _p$14;
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_main.val, []);
  const _p$15 = (v_e) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [v_e]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "exitCode", 1);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "catch", [_p$15]);
  const _p$16 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_browser.val)) {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_browser.val, "close", []);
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__2(_cont_param, v_identity, v_stop, _cont, _err_cont));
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
        return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__2(_payload, v_identity, v_stop, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    } else {
      return _M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initializeN16_2aasync__driverS863(new _M0DTP36vectie14moontown_2dweb23test__wlxk__server__mjs65_24vectie_2fmoontown_2dweb_2ftest__wlxk__server__mjs_2einitializeL5StateS16868State__1(undefined, v_identity, v_stop, _cont, _err_cont));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "finally", [_p$16]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb23test__wlxk__server__mjs10initialize({meta: import.meta, "probes": townImport0, "loadRequires": townImport1["createRequire"]});
