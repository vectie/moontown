// Generated from src/ui/town-web/pack_cross_pack_question_test_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:test"
import * as townImport1 from "node:assert/strict"
import * as townImport2 from "node:fs/promises"
import * as townImport3 from "./pack_candidate_sources.js"
import * as townImport4 from "./pack_cross_pack_question.js"
import * as townImport5 from "./pack_question_composer.js"
import * as townImport6 from "./pack_bridge_panel.js"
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
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS37711_2awhile__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS37711_2awhile__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3779_2afor__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3779_2afor__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__5(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3779_2afor__6(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3779_2afor__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__7(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__7.prototype.$tag = 7;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4579_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4579_2afor__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14299_2afor__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14299_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14298State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14298State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__2(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__3(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__5(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__6(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__4(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__7(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__8(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__3(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__4(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4488State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4488State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5388State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5388State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6388State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6388State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7678State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7678State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8828State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8828State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9948State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9948State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10878State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10878State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11698State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11698State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13098State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13098State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14558State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14558State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15268State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15268State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16248State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16248State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16978State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16978State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18168State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18168State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19658State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19658State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20628State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20628State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS794(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS794(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS794(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS813(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS813(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS813(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb6bridge15factory_2einner(build, base) {
  const host = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "bind", [_M0FP36vectie14moontown_2dweb6bridge11null__value]);
  const proto = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moontown_2dweb6bridge3get(base, "prototype")]);
  _M0FP36vectie14moontown_2dweb6bridge3put(host, "prototype", proto);
  const _p$2 = (_discard_, args) => {
    const instance = build(args);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "setPrototypeOf", [instance, proto]);
  };
  const init = _p$2;
  return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Proxy"), [host, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "construct", _1: init }], 1))]);
}
function _M0FP36vectie14moontown_2dweb6bridge7factory(build, base$46$opt) {
  let base;
  if (base$46$opt.$tag === 1) {
    const _Some = base$46$opt;
    base = _Some._0;
  } else {
    base = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  }
  return _M0FP36vectie14moontown_2dweb6bridge15factory_2einner(build, base);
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS855(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS855(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS855(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS855(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS855(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS897(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$while_1 = _state$2;
        const _err_cont = _$42$while_1._4;
        const first_9097 = _$42$while_1._3;
        const v_index = _$42$while_1._2;
        const v_values = _$42$while_1._1;
        const v_d = _$42$while_1._0;
        if (first_9097.val) {
          first_9097.val = false;
        } else {
          v_index.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
        }
        const _p$2 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index.val, 2, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__0(undefined);
          continue _L;
        }
        const _p$3 = "questionRole";
        const _p$4 = "role";
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$3, _p$4]);
        const _p$5 = "questionConnection";
        const _p$6 = "connection";
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$5, _p$6]);
        const _p$7 = "questionConditions";
        const _p$8 = "conditions";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8])]));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3779_2afor__3(0, v_d, v_values, v_index, first_9097, _bind$4, _bind$5, _err_cont);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const first_9097$2 = _State_2._4;
        const v_index$2 = _State_2._3;
        const v_values$2 = _State_2._2;
        const v_d$2 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS37711_2awhile__1(v_d$2, v_values$2, v_index$2, first_9097$2, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _$42$for_3 = _state$2;
        const _err_cont$3 = _$42$for_3._7;
        const _bind$6 = _$42$for_3._6;
        const _bind$7 = _$42$for_3._5;
        const first_9097$3 = _$42$for_3._4;
        const v_index$3 = _$42$for_3._3;
        const v_values$3 = _$42$for_3._2;
        const v_d$3 = _$42$for_3._1;
        const _ = _$42$for_3._0;
        if (_ < _bind$7) {
          const item_9137 = _bind$6[_];
          const v_flag = _M0FP36vectie14moontown_2dweb6bridge3get(item_9137, "0");
          const v_field = _M0FP36vectie14moontown_2dweb6bridge3get(item_9137, "1");
          const _p$9 = (v_n) => {
            const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), _M0FP36vectie14moontown_2dweb6bridge4text(v_flag)), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_index$3.val]));
            return _p$10;
          };
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "find", [_p$9]);
          let v_node;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            v_node = _ok._0;
          } else {
            return _bind$8;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_values$3, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index$3.val)), _M0FP36vectie14moontown_2dweb6bridge4text(v_field)));
          let _tmp$5;
          const _p$10 = "questionRole";
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_flag, _p$10);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
            const _p$12 = "change";
            _tmp$5 = _p$12;
          } else {
            const _p$12 = "input";
            _tmp$5 = _p$12;
          }
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_node, "fire", [_tmp$5]);
          let _tmp$6;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$6 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$11 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS897(_cont, new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__4(_cont_param, v_d$3, v_values$3, v_index$3, first_9097$3, _, _bind$7, _bind$6, _err_cont$3));
              let _tmp$7;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _tmp$7 = _ok._0;
              } else {
                const _err$2 = _bind$11;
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
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$7;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$7 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__4(_payload, v_d$3, v_values$3, v_index$3, first_9097$3, _, _bind$7, _bind$6, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__2(undefined, v_d$3, v_values$3, v_index$3, first_9097$3, _err_cont$3);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _bind$8 = _State_4._7;
        const _bind$9 = _State_4._6;
        const _$2 = _State_4._5;
        const first_9097$4 = _State_4._4;
        const v_index$4 = _State_4._3;
        const v_values$4 = _State_4._2;
        const v_d$4 = _State_4._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3779_2afor__3(_$2 + 1 | 0, v_d$4, v_values$4, v_index$4, first_9097$4, _bind$9, _bind$8, _err_cont$4);
        continue _L;
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._3;
        const v_values$5 = _State_5._2;
        const v_d$5 = _State_5._1;
        const v_index$5 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        const first_9097$5 = new _M0TPB8MutLocalGbE(true);
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS37711_2awhile__1(v_d$5, v_values$5, v_index$5, first_9097$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _$42$for_6 = _state$2;
        const _err_cont$6 = _$42$for_6._5;
        const _bind$10 = _$42$for_6._4;
        const _bind$11 = _$42$for_6._3;
        const v_values$6 = _$42$for_6._2;
        const v_d$6 = _$42$for_6._1;
        const _$3 = _$42$for_6._0;
        if (_$3 < _bind$11) {
          const item_8853 = _bind$10[_$3];
          const v_flag = _M0FP36vectie14moontown_2dweb6bridge3get(item_8853, "0");
          const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(item_8853, "1");
          const _p$9 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), _M0FP36vectie14moontown_2dweb6bridge4text(v_flag));
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$6, "find", [_p$9]);
          let v_node;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            v_node = _ok._0;
          } else {
            return _bind$12;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "value", v_value);
          const _p$10 = "input";
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_node, "fire", [_p$10]);
          let _tmp$5;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$5 = _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS897(_cont, new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__7(_cont_param, v_d$6, v_values$6, _$3, _bind$11, _bind$10, _err_cont$6));
              let _tmp$6;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _tmp$6 = _ok._0;
              } else {
                const _err$2 = _bind$15;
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
            _err_cont$6(_err);
          }, _err_cont$6);
          let _tmp$6;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$6 = _ok._0;
          } else {
            return _bind$14;
          }
          const _tmp$7 = _tmp$6;
          if (_tmp$7.$tag === 1) {
            const _Some = _tmp$7;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__7(_payload, v_d$6, v_values$6, _$3, _bind$11, _bind$10, _err_cont$6);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3778State__5(undefined, v_d$6, v_values$6, _err_cont$6);
          continue _L;
        }
      }
      default: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._6;
        const _bind$12 = _State_7._5;
        const _bind$13 = _State_7._4;
        const _$4 = _State_7._3;
        const v_values$7 = _State_7._2;
        const v_d$7 = _State_7._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3779_2afor__6(_$4 + 1 | 0, v_d$7, v_values$7, _bind$13, _bind$12, _err_cont$7);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS898(_state) {
  const _State_0 = _state;
  const v_old_fetch = _State_0._2;
  const v_old_document = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", v_old_document);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch", v_old_fetch);
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS899(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_posts = _State_1._4;
        const v_state = _State_1._3;
        const v_d = _State_1._2;
        const v_run = _State_1._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_run, [v_d, v_state, v_posts]);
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
            const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__0(_cont_param));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._8;
        const _cont$2 = _$42$for_2._7;
        const _bind$5 = _$42$for_2._6;
        const _bind$6 = _$42$for_2._5;
        const v_posts$2 = _$42$for_2._4;
        const v_state$2 = _$42$for_2._3;
        const v_d$2 = _$42$for_2._2;
        const v_run$2 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$6) {
          const item_10260 = _bind$5[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(item_10260, "checked", true);
          const _p$2 = "change";
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(item_10260, "fire", [_p$2]);
          let _tmp$6;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$6 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__3(_cont_param, v_run$2, v_d$2, v_state$2, v_posts$2, _, _bind$6, _bind$5, _cont$2, _err_cont$2));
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
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__3(_payload, v_run$2, v_d$2, v_state$2, v_posts$2, _, _bind$6, _bind$5, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__1(undefined, v_run$2, v_d$2, v_state$2, v_posts$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const _bind$7 = _State_3._7;
        const _bind$8 = _State_3._6;
        const _$2 = _State_3._5;
        const v_posts$3 = _State_3._4;
        const v_state$3 = _State_3._3;
        const v_d$3 = _State_3._2;
        const v_run$3 = _State_3._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4579_2afor__2(_$2 + 1 | 0, v_run$3, v_d$3, v_state$3, v_posts$3, _bind$8, _bind$7, _cont$3, _err_cont$3);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const v_posts$4 = _State_4._4;
        const v_state$4 = _State_4._3;
        const v_d$4 = _State_4._2;
        const v_run$4 = _State_4._1;
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "all", []);
        let _tmp$6;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$6 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$7 = _tmp$6;
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceSubject");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "filter", [_p$2]);
        let _tmp$8;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$8 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$8);
        const _bind$12 = _bind$11.len;
        const _bind$13 = _bind$11.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4579_2afor__2(0, v_run$4, v_d$4, v_state$4, v_posts$4, _bind$12, _bind$13, _cont$4, _err_cont$4);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS900(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS901(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_posts = _State_0._4;
        const v_d = _State_0._3;
        const v_complete_draft = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, "length"), 1]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
        let v_sent;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          v_sent = _ok._0;
        } else {
          return _bind$4;
        }
        const v_context = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sent, "domain_payload"), "moontown_source_context");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sent, "claim_ceiling");
        const _p$2 = "research-evidence";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$4, _p$2]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sent, "rationale");
        const _p$3 = "A refined intake rationale";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "equal", [_tmp$6, _p$3]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sent, "domain_payload"), "experiment_kind");
        const _p$4 = "interview";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$8, _p$4]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_context, "accepted_knowledge"), false]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "sources");
        const _p$5 = (v_source) => _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "pack_id");
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "map", [_p$5]);
        let _tmp$11;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$11 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$12 = _tmp$11;
        const _p$6 = "one";
        const _p$7 = "two";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "deepEqual", [_tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([_p$6, _p$7])]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_context, "cross_pack_question"), "observations"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "role");
        const _p$8 = "challenges";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "equal", [_tmp$14, _p$8]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_context, "cross_pack_question"), "scope");
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
        let _tmp$17;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$17 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "equal", [_tmp$16, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$17, "scope")]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$19;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$19 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$20 = _tmp$19;
        const _p$9 = (v_n) => {
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$10 = "<script>two literal source</script>";
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$10);
          return _p$11;
        };
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$20, "some", [_p$9]);
        let _tmp$21;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$21 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$18, "ok", [_tmp$21]);
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _ok._0;
        } else {
          return _bind$16;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_posts$2 = _State_1._5;
        const v_d$2 = _State_1._4;
        const v_candidate_form = _State_1._3;
        const v_complete_draft$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts$2, "length"), 0]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "all", []);
        let _tmp$23;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$23 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$24 = _tmp$23;
        const _p$10 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceUncertainty");
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$24, "filter", [_p$10]);
        let _tmp$25;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$25 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$22, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$25, "length"), 1]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _p$11 = (v_n) => {
          const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "placeholder");
          const _p$12 = "What emerged in MoonTown?";
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$27, _p$12);
          return _p$13;
        };
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$11]);
        let _tmp$27;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$27 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$27, "value");
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft$2.val, []);
        let _tmp$29;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$29 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$26, "equal", [_tmp$28, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$29, "question")]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _p$12 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceUncertainty");
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$12]);
        let _tmp$31;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$31 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$31, "value");
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft$2.val, []);
        let _tmp$33;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$33 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$30, "equal", [_tmp$32, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$33, "rejection_test")]);
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _ok._0;
        } else {
          return _bind$26;
        }
        const _p$13 = (v_n) => {
          const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "placeholder");
          const _p$14 = "Why this";
          return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$34, "startsWith", [_p$14]);
        };
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$13]);
        let _tmp$34;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$34 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$35 = _tmp$34;
        const _p$14 = "A refined intake rationale";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "value", _p$14);
        const _p$15 = (v_n) => {
          const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
          const _p$16 = "textarea";
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$36, _p$16);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => {
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "spellcheck"), false);
            return _p$18;
          });
        };
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$15]);
        let _tmp$36;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$36 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$37 = _tmp$36;
        const _p$16 = "{\"experiment_kind\":\"interview\"}";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "value", _p$16);
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_candidate_form, [v_d$2]);
        let _tmp$38;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$38 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$39 = _tmp$38;
        const _p$17 = "submit";
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$39, "fire", [_p$17]);
        let _tmp$40;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$40 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$40, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__0(_cont_param, bindings$2, v_complete_draft$2, v_d$2, v_posts$2));
            let _tmp$41;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$41 = _ok._0;
            } else {
              const _err$2 = _bind$32;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$42 = _tmp$41;
            if (_tmp$42.$tag === 1) {
              const _Some = _tmp$42;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$41;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$41 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$42 = _tmp$41;
        if (_tmp$42.$tag === 1) {
          const _Some = _tmp$42;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__0(_payload, bindings$2, v_complete_draft$2, v_d$2, v_posts$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_form = _State_2._6;
        const v_posts$3 = _State_2._5;
        const v_d$3 = _State_2._4;
        const v_candidate_form$2 = _State_2._3;
        const v_complete_draft$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$18 = "submit";
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$18]);
        let _tmp$43;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$43 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$43, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$34 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__1(_cont_param, bindings$3, v_complete_draft$3, v_candidate_form$2, v_d$3, v_posts$3, _cont$2, _err_cont$2));
            let _tmp$44;
            if (_bind$34.$tag === 1) {
              const _ok = _bind$34;
              _tmp$44 = _ok._0;
            } else {
              const _err$2 = _bind$34;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$45 = _tmp$44;
            if (_tmp$45.$tag === 1) {
              const _Some = _tmp$45;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$44;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$44 = _ok._0;
        } else {
          return _bind$33;
        }
        const _tmp$45 = _tmp$44;
        if (_tmp$45.$tag === 1) {
          const _Some = _tmp$45;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__1(_payload, bindings$3, v_complete_draft$3, v_candidate_form$2, v_d$3, v_posts$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$3 = _State_3._7;
        const v_posts$4 = _State_3._6;
        const v_d$4 = _State_3._5;
        const v_candidate_form$3 = _State_3._4;
        const v_question_form = _State_3._3;
        const v_complete_draft$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_question_form, [v_d$4]);
        let v_form$2;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          v_form$2 = _ok._0;
        } else {
          return _bind$34;
        }
        const _p$19 = "submit";
        const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form$2, "fire", [_p$19]);
        let _tmp$46;
        if (_bind$35.$tag === 1) {
          const _ok = _bind$35;
          _tmp$46 = _ok._0;
        } else {
          return _bind$35;
        }
        const _bind$36 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$46, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$37 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__2(_cont_param, bindings$4, v_complete_draft$4, v_candidate_form$3, v_d$4, v_posts$4, v_form$2, _cont$3, _err_cont$3));
            let _tmp$47;
            if (_bind$37.$tag === 1) {
              const _ok = _bind$37;
              _tmp$47 = _ok._0;
            } else {
              const _err$2 = _bind$37;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$48 = _tmp$47;
            if (_tmp$48.$tag === 1) {
              const _Some = _tmp$48;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$47;
        if (_bind$36.$tag === 1) {
          const _ok = _bind$36;
          _tmp$47 = _ok._0;
        } else {
          return _bind$36;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__2(_payload, bindings$4, v_complete_draft$4, v_candidate_form$3, v_d$4, v_posts$4, v_form$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._9;
        const _cont$4 = _State_4._8;
        const v_posts$5 = _State_4._7;
        const v_d$5 = _State_4._6;
        const v_candidate_form$4 = _State_4._5;
        const v_question_form$2 = _State_4._4;
        const v_fill_question = _State_4._3;
        const v_complete_draft$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$5]);
        let _tmp$49;
        if (_bind$37.$tag === 1) {
          const _ok = _bind$37;
          _tmp$49 = _ok._0;
        } else {
          return _bind$37;
        }
        const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$49, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$39 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__3(_cont_param, bindings$5, v_complete_draft$5, v_question_form$2, v_candidate_form$4, v_d$5, v_posts$5, _cont$4, _err_cont$4));
            let _tmp$50;
            if (_bind$39.$tag === 1) {
              const _ok = _bind$39;
              _tmp$50 = _ok._0;
            } else {
              const _err$2 = _bind$39;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$51 = _tmp$50;
            if (_tmp$51.$tag === 1) {
              const _Some = _tmp$51;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$50;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$50 = _ok._0;
        } else {
          return _bind$38;
        }
        const _tmp$51 = _tmp$50;
        if (_tmp$51.$tag === 1) {
          const _Some = _tmp$51;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__3(_payload, bindings$5, v_complete_draft$5, v_question_form$2, v_candidate_form$4, v_d$5, v_posts$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS902(_state) {
  const _State_0 = _state;
  const v_old = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", v_old);
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS903(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_proposed = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_proposed, "length"), 1]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_d = _State_1._5;
        const v_proposed$2 = _State_1._4;
        const v_question_form = _State_1._3;
        const v_complete_draft = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$4 = v_d.val;
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionText");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "find", [_p$2]);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, "value");
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$6, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$7, "question")]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _tmp$9 = v_d.val;
        const _p$3 = (v_n) => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionConditions");
          const _p$4 = "1";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$4);
          return _p$5;
        };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "find", [_p$3]);
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$10, "value");
        const _p$4 = "Date unknown; population B";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "equal", [_tmp$11, _p$4]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_question_form, [v_d.val]);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$13 = _tmp$12;
        const _p$5 = "submit";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "fire", [_p$5]);
        let _tmp$14;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$14 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__0(_cont_param, bindings$2, v_proposed$2));
            let _bind$13;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _bind$13 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$13 === undefined) {
              return;
            } else {
              const _Some = _bind$13;
              const _payload = _Some;
              _cont(_payload);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__0(_payload, bindings$2, v_proposed$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_d$2 = _State_2._5;
        const v_proposed$3 = _State_2._4;
        const v_question_form$2 = _State_2._3;
        const v_complete_draft$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert");
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2.val, "all", []);
        let _tmp$18;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$18 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$19 = _tmp$18;
        const _p$6 = (v_n) => {
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
          const _p$7 = "dialog";
          const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$20, _p$7);
          return _p$8;
        };
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "filter", [_p$6]);
        let _tmp$20;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$20 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$20, "length"), 0]);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$21 = v_d$2.val;
        const _p$7 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionReplace");
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "find", [_p$7]);
        let _tmp$22;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$22 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$23 = _tmp$22;
        const _p$8 = "click";
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "fire", [_p$8]);
        let _tmp$24;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$24 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__1(_cont_param, bindings$3, v_complete_draft$2, v_question_form$2, v_proposed$3, v_d$2, _cont$2, _err_cont$2));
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
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$25;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$25 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__1(_payload, bindings$3, v_complete_draft$2, v_question_form$2, v_proposed$3, v_d$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._11;
        const _cont$3 = _State_3._10;
        const v_composer = _State_3._9;
        const v_d$3 = _State_3._8;
        const v_proposed$4 = _State_3._7;
        const v_saved = _State_3._6;
        const v_question_form$3 = _State_3._5;
        const v_dom = _State_3._4;
        const v_complete_draft$3 = _State_3._3;
        const v_make_state = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "length"), 1]);
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
        let _tmp$27;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$27 = _ok._0;
        } else {
          return _bind$19;
        }
        v_d$3.val = _tmp$27;
        v_d$3.val;
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d$3.val, "document"));
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "createCrossPackQuestion");
        const _p$9 = () => false;
        const _tmp$29 = { _0: "resumePending", _1: _p$9 };
        const _p$10 = () => _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _tmp$30 = { _0: "getSelected", _1: _p$10 };
        const _p$11 = (v_value) => _M0FP36vectie14moontown_2dweb6bridge4call(v_proposed$4, "push", [v_value]);
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$28, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$29, _tmp$30, { _0: "onPropose", _1: _p$11 }], 3))]);
        let _tmp$31;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$31 = _ok._0;
        } else {
          return _bind$20;
        }
        v_composer.val = _tmp$31;
        v_composer.val;
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_d$3.val, "document"), "body"), "append", [_M0FP36vectie14moontown_2dweb6bridge3get(v_composer.val, "section")]);
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$32 = v_composer.val;
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state.val, []);
        let _tmp$33;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$33 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$32, "refresh", [_tmp$33]);
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$34 = v_d$3.val;
        const _p$12 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionImport");
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$34, "find", [_p$12]);
        let v_upload;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          v_upload = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "byteLength", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
        let _tmp$35;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$35 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$36 = { _0: "size", _1: _tmp$35 };
        const _p$13 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$4, _err_cont$4) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, _M0FP36vectie14moontown_2dweb6bridge4text(0)))));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_upload, "files", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$36, { _0: "text", _1: _p$13 }], 2))]));
        const _p$14 = "change";
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_upload, "fire", [_p$14]);
        let _tmp$37;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$37 = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$37, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$28 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__2(_cont_param, bindings$4, v_complete_draft$3, v_question_form$3, v_proposed$4, v_d$3, _cont$3, _err_cont$3));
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
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$38;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$38 = _ok._0;
        } else {
          return _bind$27;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__2(_payload, bindings$4, v_complete_draft$3, v_question_form$3, v_proposed$4, v_d$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._11;
        const _cont$4 = _State_4._10;
        const v_composer$2 = _State_4._9;
        const v_d$4 = _State_4._8;
        const v_proposed$5 = _State_4._7;
        const v_saved$2 = _State_4._6;
        const v_question_form$4 = _State_4._5;
        const v_dom$2 = _State_4._4;
        const v_complete_draft$4 = _State_4._3;
        const v_make_state$2 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _tmp$40 = v_d$4.val;
        const _p$15 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionExport");
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$40, "find", [_p$15]);
        let _tmp$41;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$41 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$42 = _tmp$41;
        const _p$16 = "click";
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$42, "fire", [_p$16]);
        let _tmp$43;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$43 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$43, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__3(_cont_param, bindings$5, v_make_state$2, v_complete_draft$4, v_dom$2, v_question_form$4, v_saved$2, v_proposed$5, v_d$4, v_composer$2, _cont$4, _err_cont$4));
            let _bind$32;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _bind$32 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$32 === undefined) {
              return;
            } else {
              const _Some = _bind$32;
              const _payload = _Some;
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$44;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$44 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$45 = _tmp$44;
        if (_tmp$45.$tag === 1) {
          const _Some = _tmp$45;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__3(_payload, bindings$5, v_make_state$2, v_complete_draft$4, v_dom$2, v_question_form$4, v_saved$2, v_proposed$5, v_d$4, v_composer$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._12;
        const _cont$5 = _State_5._11;
        const v_composer$3 = _State_5._10;
        const v_d$5 = _State_5._9;
        const v_proposed$6 = _State_5._8;
        const v_saved$3 = _State_5._7;
        const v_question_form$5 = _State_5._6;
        const v_fill_question = _State_5._5;
        const v_dom$3 = _State_5._4;
        const v_complete_draft$5 = _State_5._3;
        const v_make_state$3 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$5.val]);
        let _tmp$46;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$46 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$46, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$33 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__4(_cont_param, bindings$6, v_make_state$3, v_complete_draft$5, v_dom$3, v_question_form$5, v_saved$3, v_proposed$6, v_d$5, v_composer$3, _cont$5, _err_cont$5));
            let _bind$34;
            if (_bind$33.$tag === 1) {
              const _ok = _bind$33;
              _bind$34 = _ok._0;
            } else {
              const _err$2 = _bind$33;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$34 === undefined) {
              return;
            } else {
              const _Some = _bind$34;
              const _payload = _Some;
              _cont$5(_payload);
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$47;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$47 = _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__4(_payload, bindings$6, v_make_state$3, v_complete_draft$5, v_dom$3, v_question_form$5, v_saved$3, v_proposed$6, v_d$5, v_composer$3, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS904(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS905(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceUncertainty");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "filter", [_p$2]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "length"), 0]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_d$2 = _State_1._4;
        const v_question_form = _State_1._3;
        const v_complete_draft = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "all", []);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _tmp$8;
        const _p$3 = (v_n) => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$4 = "Changed after saved draft";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$4);
          return _p$5;
        };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "some", [_p$3]);
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "ok", [_tmp$10]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _p$4 = (v_n) => {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionConnection");
          const _p$5 = "1";
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$5);
          return _p$6;
        };
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$4]);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$12, "value");
        const _p$5 = "";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "equal", [_tmp$13, _p$5]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _p$6 = (v_n) => {
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionConnection");
          const _p$7 = "0";
          const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$7);
          return _p$8;
        };
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$6]);
        let _tmp$15;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$15 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$15, "value");
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
        let _tmp$17;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$17 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "equal", [_tmp$16, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$17, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "connection")]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_question_form, [v_d$2]);
        let _tmp$18;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$18 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$19 = _tmp$18;
        const _p$7 = "submit";
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "fire", [_p$7]);
        let _tmp$20;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$20 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__0(_cont_param, bindings$2, v_d$2));
            let _tmp$21;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L$2;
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
        let _tmp$21;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$21 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__0(_payload, bindings$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_posts = _State_2._5;
        const v_d$3 = _State_2._4;
        const v_question_form$2 = _State_2._3;
        const v_complete_draft$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, "length"), 0]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _p$8 = (v_n) => {
          const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionRefreshSource");
          const _p$9 = "1";
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$23, _p$9);
          return _p$10;
        };
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "find", [_p$8]);
        let _tmp$23;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$23 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$24 = _tmp$23;
        const _p$9 = "click";
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$24, "fire", [_p$9]);
        let _tmp$25;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$25 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$25, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__1(_cont_param, bindings$3, v_complete_draft$2, v_question_form$2, v_d$3, _cont$2, _err_cont$2));
            let _tmp$26;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$26 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$27 = _tmp$26;
            if (_tmp$27.$tag === 1) {
              const _Some = _tmp$27;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$26;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$26 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__1(_payload, bindings$3, v_complete_draft$2, v_question_form$2, v_d$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_posts$2 = _State_3._5;
        const v_d$4 = _State_3._4;
        const v_question_form$3 = _State_3._3;
        const v_complete_draft$3 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _p$10 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionContinue");
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "find", [_p$10]);
        let _tmp$29;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$29 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$28, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$29, "disabled"), true]);
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "all", []);
        let _tmp$31;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$31 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$32 = _tmp$31;
        const _p$11 = (v_n) => {
          const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$12 = "<script>two literal source</script>";
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$33, _p$12);
          return _p$13;
        };
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$32, "some", [_p$11]);
        let _tmp$33;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$33 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$30, "ok", [_tmp$33]);
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_question_form$3, [v_d$4]);
        let _tmp$34;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$34 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$35 = _tmp$34;
        const _p$12 = "submit";
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$35, "fire", [_p$12]);
        let _tmp$36;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$36 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$36, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__2(_cont_param, bindings$4, v_complete_draft$3, v_question_form$3, v_d$4, v_posts$2, _cont$3, _err_cont$3));
            let _tmp$37;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$37 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$38 = _tmp$37;
            if (_tmp$38.$tag === 1) {
              const _Some = _tmp$38;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$37;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$37 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$38 = _tmp$37;
        if (_tmp$38.$tag === 1) {
          const _Some = _tmp$38;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__2(_payload, bindings$4, v_complete_draft$3, v_question_form$3, v_d$4, v_posts$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const v_posts$3 = _State_4._5;
        const v_d$5 = _State_4._4;
        const v_question_form$4 = _State_4._3;
        const v_complete_draft$4 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _p$13 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionReplace");
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$13]);
        let _tmp$39;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$39 = _ok._0;
        } else {
          return _bind$29;
        }
        const _tmp$40 = _tmp$39;
        const _p$14 = "click";
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$40, "fire", [_p$14]);
        let _tmp$41;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$41 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$41, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__3(_cont_param, bindings$5, v_complete_draft$4, v_question_form$4, v_d$5, v_posts$3, _cont$4, _err_cont$4));
            let _tmp$42;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$42 = _ok._0;
            } else {
              const _err$2 = _bind$32;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$43 = _tmp$42;
            if (_tmp$43.$tag === 1) {
              const _Some = _tmp$43;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$42;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$42 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$43 = _tmp$42;
        if (_tmp$43.$tag === 1) {
          const _Some = _tmp$43;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__3(_payload, bindings$5, v_complete_draft$4, v_question_form$4, v_d$5, v_posts$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._8;
        const _cont$5 = _State_5._7;
        const v_packet = _State_5._6;
        const v_posts$4 = _State_5._5;
        const v_d$6 = _State_5._4;
        const v_question_form$5 = _State_5._3;
        const v_complete_draft$5 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _p$15 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionImport");
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$6, "find", [_p$15]);
        let v_upload;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          v_upload = _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$44 = { _0: "size", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_packet, "length") };
        const _p$16 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$6, _err_cont$6) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_packet)));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_upload, "files", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$44, { _0: "text", _1: _p$16 }], 2))]));
        const _p$17 = "change";
        const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_upload, "fire", [_p$17]);
        let _tmp$45;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$45 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$45, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$35 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__4(_cont_param, bindings$6, v_complete_draft$5, v_question_form$5, v_d$6, v_posts$4, _cont$5, _err_cont$5));
            let _tmp$46;
            if (_bind$35.$tag === 1) {
              const _ok = _bind$35;
              _tmp$46 = _ok._0;
            } else {
              const _err$2 = _bind$35;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$47 = _tmp$46;
            if (_tmp$47.$tag === 1) {
              const _Some = _tmp$47;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$46;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$46 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$47 = _tmp$46;
        if (_tmp$47.$tag === 1) {
          const _Some = _tmp$47;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__4(_payload, bindings$6, v_complete_draft$5, v_question_form$5, v_d$6, v_posts$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS906(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS907(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_posts = _State_0._3;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_n) => {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$3 = "two distinct packs";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "includes", [_p$3]);
        };
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "some", [_p$2]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "ok", [_tmp$6]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, "length"), 0]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_posts$2 = _State_1._4;
        const v_d$2 = _State_1._3;
        const v_question_form = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_question_form, [v_d$2]);
        let _tmp$7;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$8 = _tmp$7;
        const _p$3 = "submit";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "fire", [_p$3]);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__0(_cont_param, bindings$2, v_d$2, v_posts$2));
            let _tmp$10;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$10 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__0(_payload, bindings$2, v_d$2, v_posts$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_posts$3 = _State_2._4;
        const v_d$3 = _State_2._3;
        const v_question_form$2 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "all", []);
        let _tmp$13;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$13 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$14 = _tmp$13;
        const _p$4 = (v_n) => {
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$5 = "missing or ambiguous";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "includes", [_p$5]);
        };
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "some", [_p$4]);
        let _tmp$15;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$15 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "ok", [_tmp$15]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _p$5 = (v_n) => {
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionRemove");
          const _p$6 = "1";
          const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _p$6);
          return _p$7;
        };
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "find", [_p$5]);
        let _tmp$16;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$16 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$17 = _tmp$16;
        const _p$6 = "click";
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "fire", [_p$6]);
        let _tmp$18;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$18 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__1(_cont_param, bindings$3, v_question_form$2, v_d$3, v_posts$3, _cont$2, _err_cont$2));
            let _tmp$19;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$19;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$19 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__1(_payload, bindings$3, v_question_form$2, v_d$3, v_posts$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_posts$4 = _State_3._5;
        const v_d$4 = _State_3._4;
        const v_question_form$3 = _State_3._3;
        const v_complete_draft = _State_3._2;
        const bindings$4 = _State_3._1;
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _p$7 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionContinue");
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "find", [_p$7]);
        let _tmp$22;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$22 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$22, "disabled"), true]);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert");
        const _p$8 = (v_n) => {
          const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionConnection");
          const _p$9 = "1";
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$24, _p$9);
          return _p$10;
        };
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "find", [_p$8]);
        let _tmp$24;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$24 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$24, "value");
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
        let _tmp$26;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$26 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "equal", [_tmp$25, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$26, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "connection")]);
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _ok._0;
        } else {
          return _bind$20;
        }
        const _p$9 = (v_n) => {
          const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionRefreshSource");
          const _p$10 = "1";
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$27, _p$10);
          return _p$11;
        };
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "find", [_p$9]);
        let _tmp$27;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$27 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$28 = _tmp$27;
        const _p$10 = "click";
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$28, "fire", [_p$10]);
        let _tmp$29;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$29 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$29, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__2(_cont_param, bindings$4, v_question_form$3, v_d$4, v_posts$4, _cont$3, _err_cont$3));
            let _tmp$30;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$30 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$31 = _tmp$30;
            if (_tmp$31.$tag === 1) {
              const _Some = _tmp$31;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$30;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$30 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__2(_payload, bindings$4, v_question_form$3, v_d$4, v_posts$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _cont$4 = _State_4._7;
        const v_posts$5 = _State_4._6;
        const v_state = _State_4._5;
        const v_d$5 = _State_4._4;
        const v_question_form$4 = _State_4._3;
        const v_complete_draft$2 = _State_4._2;
        const bindings$5 = _State_4._1;
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "subjects", _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const _p$11 = (v_n) => {
          const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
          const _p$12 = "launch";
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$32, _p$12);
          return _p$13;
        };
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$11]);
        let _tmp$32;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$32 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$33 = _tmp$32;
        const _p$12 = "click";
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$33, "fire", [_p$12]);
        let _tmp$34;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$34 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$34, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__3(_cont_param, bindings$5, v_complete_draft$2, v_question_form$4, v_d$5, v_posts$5, _cont$4, _err_cont$4));
            let _tmp$35;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$35 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$36 = _tmp$35;
            if (_tmp$36.$tag === 1) {
              const _Some = _tmp$36;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$35;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$35 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$36 = _tmp$35;
        if (_tmp$36.$tag === 1) {
          const _Some = _tmp$36;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__3(_payload, bindings$5, v_complete_draft$2, v_question_form$4, v_d$5, v_posts$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._9;
        const _cont$5 = _State_5._8;
        const v_posts$6 = _State_5._7;
        const v_state$2 = _State_5._6;
        const v_d$6 = _State_5._5;
        const v_question_form$5 = _State_5._4;
        const v_fill_question = _State_5._3;
        const v_complete_draft$3 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$6]);
        let _tmp$37;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$37 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$37, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__4(_cont_param, bindings$6, v_complete_draft$3, v_question_form$5, v_d$6, v_state$2, v_posts$6, _cont$5, _err_cont$5));
            let _tmp$38;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _tmp$38 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$39 = _tmp$38;
            if (_tmp$39.$tag === 1) {
              const _Some = _tmp$39;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$38;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$38 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__4(_payload, bindings$6, v_complete_draft$3, v_question_form$5, v_d$6, v_state$2, v_posts$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS908(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS909(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_posts = _State_0._4;
        const v_d = _State_0._3;
        const v_complete_draft = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_n) => {
          const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionRow"), _M0FP36vectie14moontown_2dweb6bridge7missing);
          return _p$3;
        };
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "filter", [_p$2]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "length"), 2]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$3 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionScope");
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, "value");
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$9, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$10, "scope")]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, "length"), 0]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_posts$2 = _State_1._4;
        const v_d$2 = _State_1._3;
        const v_complete_draft$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$4 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$4]);
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$12 = _tmp$11;
        const _p$5 = "click";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "fire", [_p$5]);
        let _tmp$13;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$13 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__0(_cont_param, bindings$2, v_complete_draft$2, v_d$2, v_posts$2));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__0(_payload, bindings$2, v_complete_draft$2, v_d$2, v_posts$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_posts$3 = _State_2._4;
        const v_d$3 = _State_2._3;
        const v_complete_draft$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$6 = (v_n) => {
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "type");
          const _p$7 = "checkbox";
          const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$16, _p$7);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$8, () => {
            const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceSubject"));
            return _p$9;
          });
        };
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "find", [_p$6]);
        let v_filter;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_filter = _ok._0;
        } else {
          return _bind$13;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_filter, "checked", false);
        const _p$7 = "change";
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_filter, "fire", [_p$7]);
        let _tmp$16;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$16 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$16, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__1(_cont_param, bindings$3, v_complete_draft$3, v_d$3, v_posts$3, _cont$2, _err_cont$2));
            let _tmp$17;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$17;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$17 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__1(_payload, bindings$3, v_complete_draft$3, v_d$3, v_posts$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_posts$4 = _State_3._4;
        const v_d$4 = _State_3._3;
        const v_complete_draft$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$8 = (v_n) => {
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$9 = "保留并关闭";
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$19, _p$9);
          return _p$10;
        };
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "find", [_p$8]);
        let _tmp$19;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$19 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$20 = _tmp$19;
        const _p$9 = "click";
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$20, "fire", [_p$9]);
        let _tmp$21;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$21 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__2(_cont_param, bindings$4, v_complete_draft$4, v_d$4, v_posts$4, _cont$3, _err_cont$3));
            let _tmp$22;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$22;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$22 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__2(_payload, bindings$4, v_complete_draft$4, v_d$4, v_posts$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const v_posts$5 = _State_4._5;
        const v_d$5 = _State_4._4;
        const v_fill_question = _State_4._3;
        const v_complete_draft$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$5]);
        let _tmp$24;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$24 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__3(_cont_param, bindings$5, v_complete_draft$5, v_d$5, v_posts$5, _cont$4, _err_cont$4));
            let _tmp$25;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$25 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$26 = _tmp$25;
            if (_tmp$26.$tag === 1) {
              const _Some = _tmp$26;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$25;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$25 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__3(_payload, bindings$5, v_complete_draft$5, v_d$5, v_posts$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS910(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS911(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_posts = _State_0._3;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, "length"), 0]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_n) => {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$3 = "source content changed";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "includes", [_p$3]);
        };
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "some", [_p$2]);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "ok", [_tmp$6]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_posts$2 = _State_1._5;
        const v_state = _State_1._4;
        const v_d$2 = _State_1._3;
        const v_candidate_form = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$3 = "2";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "version", _p$3);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_candidate_form, [v_d$2]);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$9 = _tmp$8;
        const _p$4 = "submit";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "fire", [_p$4]);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__0(_cont_param, bindings$2, v_d$2, v_posts$2));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__0(_payload, bindings$2, v_d$2, v_posts$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_posts$3 = _State_2._6;
        const v_state$2 = _State_2._5;
        const v_d$3 = _State_2._4;
        const v_candidate_form$2 = _State_2._3;
        const v_question_form = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_question_form, [v_d$3]);
        let _tmp$13;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$13 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$14 = _tmp$13;
        const _p$5 = "submit";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "fire", [_p$5]);
        let _tmp$15;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$15 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__1(_cont_param, bindings$3, v_candidate_form$2, v_d$3, v_state$2, v_posts$3, _cont$2, _err_cont$2));
            let _tmp$16;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$16;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$16 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__1(_payload, bindings$3, v_candidate_form$2, v_d$3, v_state$2, v_posts$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const v_posts$4 = _State_3._7;
        const v_state$3 = _State_3._6;
        const v_d$4 = _State_3._5;
        const v_candidate_form$3 = _State_3._4;
        const v_question_form$2 = _State_3._3;
        const v_fill_question = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$4]);
        let _tmp$18;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$18 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__2(_cont_param, bindings$4, v_question_form$2, v_candidate_form$3, v_d$4, v_state$3, v_posts$4, _cont$3, _err_cont$3));
            let _tmp$19;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$19;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$19 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__2(_payload, bindings$4, v_question_form$2, v_candidate_form$3, v_d$4, v_state$3, v_posts$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS912(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS913(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_posts = _State_0._2;
        const bindings = _State_0._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, "length"), 2]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_posts, _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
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
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_read = _State_1._5;
        const v_form = _State_1._4;
        const v_posts$2 = _State_1._3;
        const v_state = _State_1._2;
        const bindings$2 = _State_1._1;
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert"), "equal", [v_read.val, false]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "subjects", _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const _p$2 = "submit";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$2]);
        let _tmp$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$3 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__0(_cont_param, bindings$2, v_posts$2));
            let _tmp$4;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$8;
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
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$4 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__0(_payload, bindings$2, v_posts$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_candidate = _State_2._6;
        const v_form$2 = _State_2._5;
        const v_posts$3 = _State_2._4;
        const v_state$2 = _State_2._3;
        const v_d = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_candidate, "open"), true]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _p$3 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionImport");
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
        let v_upload;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          v_upload = _ok._0;
        } else {
          return _bind$9;
        }
        const v_read$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
        const _tmp$6 = { _0: "size", _1: 1 };
        const _p$4 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
          v_read$2.val = true;
          v_read$2.val;
          const _p$5 = "{}";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$5));
        });
        _M0FP36vectie14moontown_2dweb6bridge3put(v_upload, "files", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "text", _1: _p$4 }], 2))]));
        const _p$5 = "change";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_upload, "fire", [_p$5]);
        let _tmp$7;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$7 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__1(_cont_param, bindings$3, v_state$2, v_posts$3, v_form$2, v_read$2, _cont$2, _err_cont$2));
            let _tmp$8;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$12;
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
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$8 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__1(_payload, bindings$3, v_state$2, v_posts$3, v_form$2, v_read$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_form$3 = _State_3._5;
        const v_posts$4 = _State_3._4;
        const v_state$3 = _State_3._3;
        const v_d$2 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts$4, "length"), 1]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _p$6 = (v_n) => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "candidatePending");
          const _p$7 = "true";
          const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$7);
          return _p$8;
        };
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$6]);
        let v_candidate$2;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_candidate$2 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_candidate$2, "close", []);
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _ok._0;
        } else {
          return _bind$14;
        }
        const _p$7 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$7]);
        let _tmp$10;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$10 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$11 = _tmp$10;
        const _p$8 = "click";
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "fire", [_p$8]);
        let _tmp$12;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$12 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__2(_cont_param, bindings$4, v_d$2, v_state$3, v_posts$4, v_form$3, v_candidate$2, _cont$3, _err_cont$3));
            let _tmp$13;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$13;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$13 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__2(_payload, bindings$4, v_d$2, v_state$3, v_posts$4, v_form$3, v_candidate$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const v_posts$5 = _State_4._5;
        const v_state$4 = _State_4._4;
        const v_d$3 = _State_4._3;
        const v_candidate_form = _State_4._2;
        const bindings$5 = _State_4._1;
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_candidate_form, [v_d$3]);
        let v_form$4;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_form$4 = _ok._0;
        } else {
          return _bind$18;
        }
        const _p$9 = "submit";
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form$4, "fire", [_p$9]);
        let _tmp$15;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$15 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__3(_cont_param, bindings$5, v_d$3, v_state$4, v_posts$5, v_form$4, _cont$4, _err_cont$4));
            let _tmp$16;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$16;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$16 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__3(_payload, bindings$5, v_d$3, v_state$4, v_posts$5, v_form$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._8;
        const _cont$5 = _State_5._7;
        const v_posts$6 = _State_5._6;
        const v_state$5 = _State_5._5;
        const v_d$4 = _State_5._4;
        const v_candidate_form$2 = _State_5._3;
        const v_question_form = _State_5._2;
        const bindings$6 = _State_5._1;
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_question_form, [v_d$4]);
        let _tmp$18;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$18 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$19 = _tmp$18;
        const _p$10 = "submit";
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "fire", [_p$10]);
        let _tmp$20;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$20 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__4(_cont_param, bindings$6, v_candidate_form$2, v_d$4, v_state$5, v_posts$6, _cont$5, _err_cont$5));
            let _tmp$21;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$21;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$21 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__4(_payload, bindings$6, v_candidate_form$2, v_d$4, v_state$5, v_posts$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._9;
        const _cont$6 = _State_6._8;
        const v_posts$7 = _State_6._7;
        const v_state$6 = _State_6._6;
        const v_d$5 = _State_6._5;
        const v_candidate_form$3 = _State_6._4;
        const v_question_form$2 = _State_6._3;
        const v_fill_question = _State_6._2;
        const bindings$7 = _State_6._1;
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$5]);
        let _tmp$23;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$23 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__5(_cont_param, bindings$7, v_question_form$2, v_candidate_form$3, v_d$5, v_state$6, v_posts$7, _cont$6, _err_cont$6));
            let _tmp$24;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$24 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$25 = _tmp$24;
            if (_tmp$25.$tag === 1) {
              const _Some = _tmp$25;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$24;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$24 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__5(_payload, bindings$7, v_question_form$2, v_candidate_form$3, v_d$5, v_state$6, v_posts$7, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS914(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS915(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_posts = _State_0._4;
        const v_d = _State_0._3;
        const v_complete_draft = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionText");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "value");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "question")]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, "length"), 0]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_posts$2 = _State_1._4;
        const v_d$2 = _State_1._3;
        const v_complete_draft$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "all", []);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$9 = _tmp$8;
        const _p$3 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionReplace");
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "filter", [_p$3]);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$10, "length"), 0]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _p$4 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$4]);
        let _tmp$11;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$11 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$12 = _tmp$11;
        const _p$5 = "click";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "fire", [_p$5]);
        let _tmp$13;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$13 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__0(_cont_param, bindings$2, v_complete_draft$2, v_d$2, v_posts$2));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__0(_payload, bindings$2, v_complete_draft$2, v_d$2, v_posts$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_read = _State_2._6;
        const v_upload = _State_2._5;
        const v_posts$3 = _State_2._4;
        const v_d$3 = _State_2._3;
        const v_complete_draft$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert"), "equal", [v_read.val, false]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$16 = { _0: "size", _1: 1 };
        const _p$6 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => {
          const _p$7 = "{";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$7));
        });
        _M0FP36vectie14moontown_2dweb6bridge3put(v_upload, "files", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, { _0: "text", _1: _p$6 }], 2))]));
        const _p$7 = "change";
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_upload, "fire", [_p$7]);
        let _tmp$17;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$17 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__1(_cont_param, bindings$3, v_complete_draft$3, v_d$3, v_posts$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__1(_payload, bindings$3, v_complete_draft$3, v_d$3, v_posts$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_posts$4 = _State_3._4;
        const v_d$4 = _State_3._3;
        const v_complete_draft$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$8 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionImport");
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "find", [_p$8]);
        let v_upload$2;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          v_upload$2 = _ok._0;
        } else {
          return _bind$16;
        }
        const v_read$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
        const _tmp$20 = { _0: "size", _1: 131073 };
        const _p$9 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$4, _err_cont$4) => {
          v_read$2.val = true;
          v_read$2.val;
          const _p$10 = "{}";
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$10));
        });
        _M0FP36vectie14moontown_2dweb6bridge3put(v_upload$2, "files", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, { _0: "text", _1: _p$9 }], 2))]));
        const _p$10 = "change";
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_upload$2, "fire", [_p$10]);
        let _tmp$21;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$21 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__2(_cont_param, bindings$4, v_complete_draft$4, v_d$4, v_posts$4, v_upload$2, v_read$2, _cont$3, _err_cont$3));
            let _tmp$22;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$22 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$23 = _tmp$22;
            if (_tmp$23.$tag === 1) {
              const _Some = _tmp$23;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$22;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$22 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__2(_payload, bindings$4, v_complete_draft$4, v_d$4, v_posts$4, v_upload$2, v_read$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const v_posts$5 = _State_4._4;
        const v_d$5 = _State_4._3;
        const v_complete_draft$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _p$11 = (v_n) => {
          const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$12 = "保留并关闭";
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$24, _p$12);
          return _p$13;
        };
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$11]);
        let _tmp$24;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$24 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$25 = _tmp$24;
        const _p$12 = "click";
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$25, "fire", [_p$12]);
        let _tmp$26;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$26 = _ok._0;
        } else {
          return _bind$20;
        }
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$26, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$22 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__3(_cont_param, bindings$5, v_complete_draft$5, v_d$5, v_posts$5, _cont$4, _err_cont$4));
            let _tmp$27;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$27 = _ok._0;
            } else {
              const _err$2 = _bind$22;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$28 = _tmp$27;
            if (_tmp$28.$tag === 1) {
              const _Some = _tmp$28;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$27;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$27 = _ok._0;
        } else {
          return _bind$21;
        }
        const _tmp$28 = _tmp$27;
        if (_tmp$28.$tag === 1) {
          const _Some = _tmp$28;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__3(_payload, bindings$5, v_complete_draft$5, v_d$5, v_posts$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const v_posts$6 = _State_5._5;
        const v_d$6 = _State_5._4;
        const v_fill_question = _State_5._3;
        const v_complete_draft$6 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$6]);
        let _tmp$29;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$29 = _ok._0;
        } else {
          return _bind$22;
        }
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$29, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$24 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__4(_cont_param, bindings$6, v_complete_draft$6, v_d$6, v_posts$6, _cont$5, _err_cont$5));
            let _tmp$30;
            if (_bind$24.$tag === 1) {
              const _ok = _bind$24;
              _tmp$30 = _ok._0;
            } else {
              const _err$2 = _bind$24;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$31 = _tmp$30;
            if (_tmp$31.$tag === 1) {
              const _Some = _tmp$31;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$30;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$30 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__4(_payload, bindings$6, v_complete_draft$6, v_d$6, v_posts$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS916(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._4;
        const _bind$3 = _$42$for_1._3;
        const _bind$4 = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_19242 = _bind$3[_];
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [item_19242, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
          let _tmp$4;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$4 = _ok._0;
          } else {
            return _bind$5;
          }
          const _tmp$5 = _tmp$4;
          const _p$2 = "utf8";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$5, _p$2]);
          let _tmp$6;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$6 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS916(_cont, new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14298State__2(_cont_param, bindings, _, _bind$4, _bind$3, _err_cont));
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14298State__2(_payload, bindings, _, _bind$4, _bind$3, _err_cont);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14298State__0(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _bind$5 = _State_2._4;
        const _bind$6 = _State_2._3;
        const _$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_cont_param]);
        let _tmp$4;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$4 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = "pack_cross_pack_question.js";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "includes", [_p$2]);
        let _tmp$6;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$6 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "ok", [_tmp$6]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_cont_param]);
        let _tmp$8;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$8 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$9 = _tmp$8;
        const _p$3 = "pack_question_composer.js";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "includes", [_p$3]);
        let _tmp$10;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$10 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "ok", [_tmp$10]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14299_2afor__1(_$2 + 1 | 0, bindings$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS917(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS918(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_n) => {
          const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionRow"), _M0FP36vectie14moontown_2dweb6bridge7missing);
          return _p$3;
        };
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "filter", [_p$2]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "length"), 1]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _tmp$8;
        const _p$3 = (v_n) => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$4 = "two: two signal";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$4);
          return _p$5;
        };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$9, "some", [_p$3]);
        let _tmp$10;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$10 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "ok", [_tmp$10]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_remove = _State_1._3;
        const v_d$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$4 = "click";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_remove, "fire", [_p$4]);
        let _tmp$11;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$11 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__0(_cont_param, bindings$2, v_d$2));
            let _tmp$12;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$12;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$12 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__0(_payload, bindings$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const v_d$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$5 = (v_n) => {
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionRemove");
          const _p$6 = "0";
          const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$6);
          return _p$7;
        };
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "find", [_p$5]);
        let v_remove$2;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          v_remove$2 = _ok._0;
        } else {
          return _bind$11;
        }
        const _p$6 = "click";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_remove$2, "fire", [_p$6]);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__1(_cont_param, bindings$3, v_d$3, v_remove$2, _cont$2, _err_cont$2));
            let _tmp$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$15;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$15 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__1(_payload, bindings$3, v_d$3, v_remove$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const _cont$3 = _State_3._4;
        const v_d$4 = _State_3._3;
        const v_fill_question = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$4]);
        let _tmp$17;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$17 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__2(_cont_param, bindings$4, v_d$4, _cont$3, _err_cont$3));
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
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__2(_payload, bindings$4, v_d$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS919(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS920(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._3;
        const v_complete_draft = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionText");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "value");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "question")]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_replace = _State_1._4;
        const v_d$2 = _State_1._3;
        const v_complete_draft$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$3 = "click";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_replace, "fire", [_p$3]);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__0(_cont_param, bindings$2, v_complete_draft$2, v_d$2));
            let _tmp$8;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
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
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__0(_payload, bindings$2, v_complete_draft$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_replace$2 = _State_2._5;
        const v_d$3 = _State_2._4;
        const v_fill_question = _State_2._3;
        const v_complete_draft$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$3]);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__1(_cont_param, bindings$3, v_complete_draft$3, v_d$3, v_replace$2, _cont$2, _err_cont$2));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__1(_payload, bindings$3, v_complete_draft$3, v_d$3, v_replace$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_replace$3 = _State_3._5;
        const v_d$4 = _State_3._4;
        const v_fill_question$2 = _State_3._3;
        const v_complete_draft$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$4 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$4, "find", [_p$4]);
        let _tmp$13;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$13 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$14 = _tmp$13;
        const _p$5 = "click";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "fire", [_p$5]);
        let _tmp$15;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$15 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__2(_cont_param, bindings$4, v_complete_draft$4, v_fill_question$2, v_d$4, v_replace$3, _cont$3, _err_cont$3));
            let _tmp$16;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$16;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$16 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__2(_payload, bindings$4, v_complete_draft$4, v_fill_question$2, v_d$4, v_replace$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const v_d$5 = _State_4._4;
        const v_fill_question$3 = _State_4._3;
        const v_complete_draft$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _p$6 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionReplace");
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$6]);
        let v_replace$4;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_replace$4 = _ok._0;
        } else {
          return _bind$13;
        }
        const _p$7 = (v_n) => {
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$8 = "取消导入";
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$8);
          return _p$9;
        };
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$7]);
        let _tmp$18;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$18 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$19 = _tmp$18;
        const _p$8 = "click";
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "fire", [_p$8]);
        let _tmp$20;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$20 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__3(_cont_param, bindings$5, v_complete_draft$5, v_fill_question$3, v_d$5, v_replace$4, _cont$4, _err_cont$4));
            let _tmp$21;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$21;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$21 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__3(_payload, bindings$5, v_complete_draft$5, v_fill_question$3, v_d$5, v_replace$4, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS921(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS922(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceUncertainty");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "filter", [_p$2]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "length"), 0]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_form = _State_1._3;
        const v_d$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$3 = "submit";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "fire", [_p$3]);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__0(_cont_param, bindings$2, v_d$2));
            let _tmp$8;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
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
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$9 = _tmp$8;
        if (_tmp$9.$tag === 1) {
          const _Some = _tmp$9;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__0(_payload, bindings$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_d$3 = _State_2._3;
        const v_question_form = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_question_form, [v_d$3]);
        let v_form$2;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          v_form$2 = _ok._0;
        } else {
          return _bind$8;
        }
        const _p$4 = (v_n) => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$5 = "保留并关闭";
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$5);
          return _p$6;
        };
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "find", [_p$4]);
        let _tmp$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$10 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$11 = _tmp$10;
        const _p$5 = "click";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "fire", [_p$5]);
        let _tmp$12;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$12 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$12 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__1(_cont_param, bindings$3, v_d$3, v_form$2, _cont$2, _err_cont$2));
            let _tmp$13;
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$12;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$13;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$13 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__1(_payload, bindings$3, v_d$3, v_form$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_d$4 = _State_3._4;
        const v_question_form$2 = _State_3._3;
        const v_fill_question = _State_3._2;
        const bindings$4 = _State_3._1;
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$4]);
        let _tmp$15;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$15 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__2(_cont_param, bindings$4, v_question_form$2, v_d$4, _cont$3, _err_cont$3));
            let _tmp$16;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$16;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$16 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__2(_payload, bindings$4, v_question_form$2, v_d$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS923(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS924(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._3;
        const v_complete_draft = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$2 = (v_n) => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionConnection");
          const _p$3 = "0";
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$3);
          return _p$4;
        };
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "value");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "connection")]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$3 = (v_n) => {
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionRole");
          const _p$4 = "0";
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$4);
          return _p$5;
        };
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, "value");
        const _p$4 = "supports";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$9, _p$4]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_d$2 = _State_1._3;
        const v_complete_draft$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$5 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$5]);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$11 = _tmp$10;
        const _p$6 = "click";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "fire", [_p$6]);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__0(_cont_param, bindings$2, v_complete_draft$2, v_d$2));
            let _tmp$13;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$13;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$13 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__0(_payload, bindings$2, v_complete_draft$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_d$3 = _State_2._3;
        const v_complete_draft$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$7 = (v_n) => {
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$8 = "保留并关闭";
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$8);
          return _p$9;
        };
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "find", [_p$7]);
        let _tmp$15;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$15 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$16 = _tmp$15;
        const _p$8 = "click";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$16, "fire", [_p$8]);
        let _tmp$17;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$17 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__1(_cont_param, bindings$3, v_complete_draft$3, v_d$3, _cont$2, _err_cont$2));
            let _tmp$18;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$18 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$19 = _tmp$18;
            if (_tmp$19.$tag === 1) {
              const _Some = _tmp$19;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$18;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$18 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__1(_payload, bindings$3, v_complete_draft$3, v_d$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_role = _State_3._4;
        const v_d$4 = _State_3._3;
        const v_complete_draft$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$9 = "context";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_role, "value", _p$9);
        const _p$10 = "change";
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_role, "fire", [_p$10]);
        let _tmp$20;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$20 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__2(_cont_param, bindings$4, v_complete_draft$4, v_d$4, _cont$3, _err_cont$3));
            let _tmp$21;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$21;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$21 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__2(_payload, bindings$4, v_complete_draft$4, v_d$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const v_role$2 = _State_4._5;
        const v_connection = _State_4._4;
        const v_d$5 = _State_4._3;
        const v_complete_draft$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _p$11 = "Detached stale edit";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_connection, "value", _p$11);
        const _p$12 = "input";
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_connection, "fire", [_p$12]);
        let _tmp$23;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$23 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__3(_cont_param, bindings$5, v_complete_draft$5, v_d$5, v_role$2, _cont$4, _err_cont$4));
            let _tmp$24;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$24 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$25 = _tmp$24;
            if (_tmp$25.$tag === 1) {
              const _Some = _tmp$25;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$24;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$24 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__3(_payload, bindings$5, v_complete_draft$5, v_d$5, v_role$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._5;
        const _cont$5 = _State_5._4;
        const v_d$6 = _State_5._3;
        const v_complete_draft$6 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _p$13 = (v_n) => {
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionConnection");
          const _p$14 = "0";
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$14);
          return _p$15;
        };
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$6, "find", [_p$13]);
        let v_connection$2;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          v_connection$2 = _ok._0;
        } else {
          return _bind$18;
        }
        const _p$14 = (v_n) => {
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionRole");
          const _p$15 = "0";
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$15);
          return _p$16;
        };
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$6, "find", [_p$14]);
        let v_role$3;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          v_role$3 = _ok._0;
        } else {
          return _bind$19;
        }
        const _p$15 = (v_n) => {
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
          const _p$16 = "launch";
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$16);
          return _p$17;
        };
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$6, "find", [_p$15]);
        let _tmp$26;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$26 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$27 = _tmp$26;
        const _p$16 = "click";
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$27, "fire", [_p$16]);
        let _tmp$28;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$28 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$28, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__4(_cont_param, bindings$6, v_complete_draft$6, v_d$6, v_connection$2, v_role$3, _cont$5, _err_cont$5));
            let _tmp$29;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$30 = _tmp$29;
            if (_tmp$30.$tag === 1) {
              const _Some = _tmp$30;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$29;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$29 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__4(_payload, bindings$6, v_complete_draft$6, v_d$6, v_connection$2, v_role$3, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._6;
        const _cont$6 = _State_6._5;
        const v_d$7 = _State_6._4;
        const v_fill_question = _State_6._3;
        const v_complete_draft$7 = _State_6._2;
        const bindings$7 = _State_6._1;
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$7]);
        let _tmp$31;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$31 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$31, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__5(_cont_param, bindings$7, v_complete_draft$7, v_d$7, _cont$6, _err_cont$6));
            let _tmp$32;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _tmp$32 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$33 = _tmp$32;
            if (_tmp$33.$tag === 1) {
              const _Some = _tmp$33;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$32;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$32 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$33 = _tmp$32;
        if (_tmp$33.$tag === 1) {
          const _Some = _tmp$33;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__5(_payload, bindings$7, v_complete_draft$7, v_d$7, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS925(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionText");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "value");
        const _p$3 = "New session question";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _p$3]);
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
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const v_d$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$4 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$4]);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _tmp$6;
        const _p$5 = "click";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "fire", [_p$5]);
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
            const _bind$8 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__0(_cont_param, bindings$2, v_d$2));
            let _tmp$9;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$8;
              _err = _err$2._0;
              break _L$2;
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__0(_payload, bindings$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_current = _State_2._3;
        const v_d$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_current, "open"), true]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "assert");
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "all", []);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$13 = _tmp$12;
        const _p$6 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "sourceUncertainty");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "filter", [_p$6]);
        let _tmp$14;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$14 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$14, "length"), 0]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        const _p$7 = (v_n) => {
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$8 = "保留并关闭";
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$8);
          return _p$9;
        };
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$3, "find", [_p$7]);
        let _tmp$15;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$15 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$16 = _tmp$15;
        const _p$8 = "click";
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$16, "fire", [_p$8]);
        let _tmp$17;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$17 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__1(_cont_param, bindings$3, v_d$3, _cont$2, _err_cont$2));
            let _tmp$18;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$18 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$19 = _tmp$18;
            if (_tmp$19.$tag === 1) {
              const _Some = _tmp$19;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$18;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$18 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$19 = _tmp$18;
        if (_tmp$19.$tag === 1) {
          const _Some = _tmp$19;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__1(_payload, bindings$3, v_d$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_current$2 = _State_3._4;
        const v_old_form = _State_3._3;
        const v_d$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$9 = "submit";
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_old_form, "fire", [_p$9]);
        let _tmp$20;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$20 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$17 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__2(_cont_param, bindings$4, v_d$4, v_current$2, _cont$3, _err_cont$3));
            let _tmp$21;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$21;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$21 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__2(_payload, bindings$4, v_d$4, v_current$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const v_current$3 = _State_4._5;
        const v_old_save = _State_4._4;
        const v_old_form$2 = _State_4._3;
        const v_d$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _p$10 = "click";
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_old_save, "fire", [_p$10]);
        let _tmp$23;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$23 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__3(_cont_param, bindings$5, v_d$5, v_old_form$2, v_current$3, _cont$4, _err_cont$4));
            let _tmp$24;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$24 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$25 = _tmp$24;
            if (_tmp$25.$tag === 1) {
              const _Some = _tmp$25;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$24;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$24 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__3(_payload, bindings$5, v_d$5, v_old_form$2, v_current$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._7;
        const _cont$5 = _State_5._6;
        const v_old_save$2 = _State_5._5;
        const v_old_close = _State_5._4;
        const v_old_form$3 = _State_5._3;
        const v_d$6 = _State_5._2;
        const bindings$6 = _State_5._1;
        const _p$11 = (v_n) => {
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
          const _p$12 = "dialog";
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$12);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$13, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "open"));
        };
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$6, "find", [_p$11]);
        let v_current$4;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          v_current$4 = _ok._0;
        } else {
          return _bind$19;
        }
        const _p$12 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionText");
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$6, "find", [_p$12]);
        let _tmp$26;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$26 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$27 = _tmp$26;
        const _p$13 = "New session question";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "value", _p$13);
        const _p$14 = "click";
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_old_close, "fire", [_p$14]);
        let _tmp$28;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$28 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$28, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__4(_cont_param, bindings$6, v_d$6, v_old_form$3, v_old_save$2, v_current$4, _cont$5, _err_cont$5));
            let _tmp$29;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              _tmp$29 = _ok._0;
            } else {
              const _err$2 = _bind$23;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$30 = _tmp$29;
            if (_tmp$30.$tag === 1) {
              const _Some = _tmp$30;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$29;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$29 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__4(_payload, bindings$6, v_d$6, v_old_form$3, v_old_save$2, v_current$4, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._7;
        const _cont$6 = _State_6._6;
        const v_old_save$3 = _State_6._5;
        const v_old_close$2 = _State_6._4;
        const v_old_form$4 = _State_6._3;
        const v_d$7 = _State_6._2;
        const bindings$7 = _State_6._1;
        const _p$15 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$7, "find", [_p$15]);
        let _tmp$31;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$31 = _ok._0;
        } else {
          return _bind$23;
        }
        const _tmp$32 = _tmp$31;
        const _p$16 = "click";
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$32, "fire", [_p$16]);
        let _tmp$33;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$33 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$33, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$26 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__5(_cont_param, bindings$7, v_d$7, v_old_form$4, v_old_close$2, v_old_save$3, _cont$6, _err_cont$6));
            let _tmp$34;
            if (_bind$26.$tag === 1) {
              const _ok = _bind$26;
              _tmp$34 = _ok._0;
            } else {
              const _err$2 = _bind$26;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$35 = _tmp$34;
            if (_tmp$35.$tag === 1) {
              const _Some = _tmp$35;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$34;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$34 = _ok._0;
        } else {
          return _bind$25;
        }
        const _tmp$35 = _tmp$34;
        if (_tmp$35.$tag === 1) {
          const _Some = _tmp$35;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__5(_payload, bindings$7, v_d$7, v_old_form$4, v_old_close$2, v_old_save$3, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._5;
        const _cont$7 = _State_7._4;
        const v_d$8 = _State_7._3;
        const v_question_form = _State_7._2;
        const bindings$8 = _State_7._1;
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_question_form, [v_d$8]);
        let v_old_form$5;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          v_old_form$5 = _ok._0;
        } else {
          return _bind$26;
        }
        const _p$17 = (v_n) => {
          const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$18 = "保留并关闭";
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$36, _p$18);
          return _p$19;
        };
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$8, "find", [_p$17]);
        let v_old_close$3;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          v_old_close$3 = _ok._0;
        } else {
          return _bind$27;
        }
        const _p$18 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionExport");
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$8, "find", [_p$18]);
        let v_old_save$4;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          v_old_save$4 = _ok._0;
        } else {
          return _bind$28;
        }
        const _p$19 = "click";
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_old_close$3, "fire", [_p$19]);
        let _tmp$36;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$36 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$36, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__6(_cont_param, bindings$8, v_d$8, v_old_form$5, v_old_close$3, v_old_save$4, _cont$7, _err_cont$7));
            let _tmp$37;
            if (_bind$31.$tag === 1) {
              const _ok = _bind$31;
              _tmp$37 = _ok._0;
            } else {
              const _err$2 = _bind$31;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$38 = _tmp$37;
            if (_tmp$38.$tag === 1) {
              const _Some = _tmp$38;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$37;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$37 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$38 = _tmp$37;
        if (_tmp$38.$tag === 1) {
          const _Some = _tmp$38;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__6(_payload, bindings$8, v_d$8, v_old_form$5, v_old_close$3, v_old_save$4, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._6;
        const _cont$8 = _State_8._5;
        const v_d$9 = _State_8._4;
        const v_question_form$2 = _State_8._3;
        const v_fill_question = _State_8._2;
        const bindings$9 = _State_8._1;
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$9]);
        let _tmp$39;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$39 = _ok._0;
        } else {
          return _bind$31;
        }
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$39, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$33 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__7(_cont_param, bindings$9, v_question_form$2, v_d$9, _cont$8, _err_cont$8));
            let _tmp$40;
            if (_bind$33.$tag === 1) {
              const _ok = _bind$33;
              _tmp$40 = _ok._0;
            } else {
              const _err$2 = _bind$33;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$41 = _tmp$40;
            if (_tmp$41.$tag === 1) {
              const _Some = _tmp$41;
              const _payload = _Some._0;
              _cont$8(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$40;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$40 = _ok._0;
        } else {
          return _bind$32;
        }
        const _tmp$41 = _tmp$40;
        if (_tmp$41.$tag === 1) {
          const _Some = _tmp$41;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__7(_payload, bindings$9, v_question_form$2, v_d$9, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS927(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS928(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionText");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$2]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "value");
        const _p$3 = "Second import";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_tmp$5, _p$3]);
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
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const v_d$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "assert");
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "all", []);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        const _p$4 = (v_n) => {
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
          const _p$5 = "dialog";
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$5);
          return _p$6;
        };
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "filter", [_p$4]);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$9, "length"), 0]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _p$5 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionReplace");
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$5]);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$11 = _tmp$10;
        const _p$6 = "click";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "fire", [_p$6]);
        let _tmp$12;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$12 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__0(_cont_param, bindings$2, v_d$2));
            let _tmp$13;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$13 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$14 = _tmp$13;
            if (_tmp$14.$tag === 1) {
              const _Some = _tmp$14;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$13;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$13 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__0(_payload, bindings$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_discard = _State_2._3;
        const v_d$3 = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$7 = "click";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_discard, "fire", [_p$7]);
        let _tmp$15;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$15 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__1(_cont_param, bindings$3, v_d$3, _cont$2, _err_cont$2));
            let _tmp$16;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$16 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$17 = _tmp$16;
            if (_tmp$17.$tag === 1) {
              const _Some = _tmp$17;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$16;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$16 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__1(_payload, bindings$3, v_d$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const v_discard$2 = _State_3._4;
        const v_replace = _State_3._3;
        const v_d$4 = _State_3._2;
        const bindings$4 = _State_3._1;
        const _p$8 = "click";
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_replace, "fire", [_p$8]);
        let _tmp$18;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$18 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__2(_cont_param, bindings$4, v_d$4, v_discard$2, _cont$3, _err_cont$3));
            let _tmp$19;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$19 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$20 = _tmp$19;
            if (_tmp$20.$tag === 1) {
              const _Some = _tmp$20;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$19;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$19 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__2(_payload, bindings$4, v_d$4, v_discard$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._6;
        const _cont$4 = _State_4._5;
        const v_second_body = _State_4._4;
        const v_upload = _State_4._3;
        const v_d$5 = _State_4._2;
        const bindings$5 = _State_4._1;
        const _p$9 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionReplace");
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$9]);
        let v_replace$2;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          v_replace$2 = _ok._0;
        } else {
          return _bind$15;
        }
        const _p$10 = (v_n) => {
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "textContent");
          const _p$11 = "取消导入";
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$11);
          return _p$12;
        };
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$5, "find", [_p$10]);
        let v_discard$3;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          v_discard$3 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$21 = { _0: "size", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_second_body, "length") };
        const _p$11 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$5, _err_cont$5) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_second_body)));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_upload, "files", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, { _0: "text", _1: _p$11 }], 2))]));
        const _p$12 = "change";
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_upload, "fire", [_p$12]);
        let _tmp$22;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$22 = _ok._0;
        } else {
          return _bind$17;
        }
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$22, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$19 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__3(_cont_param, bindings$5, v_d$5, v_replace$2, v_discard$3, _cont$4, _err_cont$4));
            let _tmp$23;
            if (_bind$19.$tag === 1) {
              const _ok = _bind$19;
              _tmp$23 = _ok._0;
            } else {
              const _err$2 = _bind$19;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$24 = _tmp$23;
            if (_tmp$24.$tag === 1) {
              const _Some = _tmp$24;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$23;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$23 = _ok._0;
        } else {
          return _bind$18;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__3(_payload, bindings$5, v_d$5, v_replace$2, v_discard$3, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS929(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS930(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_d = _State_0._2;
        const bindings = _State_0._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "all", []);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$5 = _tmp$4;
        const _p$2 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionReplace");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "filter", [_p$2]);
        let _tmp$6;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$6 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, "length"), 0]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$3 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionText");
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$3]);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, "value");
        const _p$4 = "Local editing wins";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$7, "equal", [_tmp$9, _p$4]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._7;
        const _cont = _State_1._6;
        const v_loading = _State_1._5;
        const v_body = _State_1._4;
        const v_resolve = _State_1._3;
        const v_d$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _p$5 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionText");
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d$2, "find", [_p$5]);
        let _tmp$10;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$10 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$11 = _tmp$10;
        const _p$6 = "Local editing wins";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "value", _p$6);
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_resolve.val, [v_body]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(v_loading, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__0(_cont_param, bindings$2, v_d$2));
            let _tmp$12;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$12 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$13 = _tmp$12;
            if (_tmp$13.$tag === 1) {
              const _Some = _tmp$13;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$12;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$12 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__0(_payload, bindings$2, v_d$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._8;
        const _cont$2 = _State_2._7;
        const v_loading$2 = _State_2._6;
        const v_body$2 = _State_2._5;
        const v_resolve$2 = _State_2._4;
        const v_d$3 = _State_2._3;
        const v_fill_question = _State_2._2;
        const bindings$3 = _State_2._1;
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fill_question.val, [v_d$3]);
        let _tmp$14;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$14 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__1(_cont_param, bindings$3, v_d$3, v_resolve$2, v_body$2, v_loading$2, _cont$2, _err_cont$2));
            let _tmp$15;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$15;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$15 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__1(_payload, bindings$3, v_d$3, v_resolve$2, v_body$2, v_loading$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initialize(bindings) {
  const v_make_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sources_of = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wire = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_reply = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_complete_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fill_question = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mounted = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = () => {
    const _p$3 = "one";
    const _p$4 = "two";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$3, _p$4]);
    const _p$5 = (v_id) => {
      const _tmp$3 = { _0: "pack_id", _1: v_id };
      const _tmp$4 = { _0: "display_name", _1: v_id };
      const _p$6 = "intake";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "intake_operation_ids", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$6]) }], 3));
    };
    const _tmp$3 = { _0: "capabilities", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$5]) };
    const _p$6 = "one";
    const _p$7 = "two";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$6, _p$7]);
    const _p$8 = (v_id) => {
      const _tmp$5 = { _0: "pack_id", _1: v_id };
      const _p$9 = "projecting";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "stage", _1: _p$9 }], 2));
    };
    const _tmp$5 = { _0: "lifecycles", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$8]) };
    const _tmp$6 = { _0: "candidates", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) };
    const _p$9 = "one";
    const _p$10 = "two";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$9, _p$10]);
    const _p$11 = (v_id) => {
      const _tmp$8 = { _0: "pack_id", _1: v_id };
      const _tmp$9 = { _0: "product_id", _1: v_id };
      const _p$12 = "1.0.0";
      const _tmp$10 = { _0: "version", _1: _p$12 };
      const _p$13 = "2026-10-13";
      const _tmp$11 = { _0: "generated_at", _1: _p$13 };
      const _p$14 = "observations/signal.json";
      const _tmp$12 = { _0: "subject_ref", _1: _p$14 };
      const _p$15 = "observation.v1";
      const _tmp$13 = { _0: "schema_id", _1: _p$15 };
      const _p$16 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)} signal`;
      const _tmp$14 = { _0: "title", _1: _p$16 };
      const _p$17 = `<script>${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)} literal source</script>`;
      const _tmp$15 = { _0: "summary", _1: _p$17 };
      const _p$18 = "pending";
      const _tmp$16 = { _0: "lifecycle_state", _1: _p$18 };
      const _p$19 = "evidence/shared.json";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "subjects", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, { _0: "evidence_refs", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$19]) }, { _0: "operation_ids", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 7))]) }], 5));
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$5, _tmp$6, { _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$11]) }], 4));
  };
  v_make_state.val = _p$2;
  const _p$3 = (arg_0) => {
    const v_state = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state.val, []));
    const v_draft = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "appendQuestionSources"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "newQuestionDraft"), []), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sources_of.val, [v_state])]);
    const _p$4 = "Could different contexts explain the recurring signal?";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_draft, "question", _p$4);
    const _p$5 = "Compare the two local observations before proposing a narrow experiment.";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_draft, "scope", _p$5);
    const _p$6 = "Reject if the owners show the same effect under matched conditions.";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_draft, "rejection_test", _p$6);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "rows");
    const _p$7 = (v_row, v_index) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$8 = "challenges";
        _tmp$4 = _p$8;
      } else {
        const _p$8 = "supports";
        _tmp$4 = _p$8;
      }
      const _tmp$5 = { _0: "role", _1: _tmp$4 };
      const _p$8 = `An operator interpretation of source ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1))}`;
      const _tmp$6 = { _0: "connection", _1: _p$8 };
      let _tmp$7;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$9 = "Date unknown; population B";
        _tmp$7 = _p$9;
      } else {
        const _p$9 = "October; population A";
        _tmp$7 = _p$9;
      }
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "assign", [v_row, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "conditions", _1: _tmp$7 }], 3))]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "forEach", [_p$7]);
    return v_draft;
  };
  v_complete_draft.val = _p$3;
  const _p$4 = () => {
    const v__node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_all = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v__node.val = _M0FP36vectie14moontown_2dweb6bridge7factory((arguments$$) => {
      const instance_7520 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "create", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "prototype")]);
      const _p$5 = (v_nodes) => {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_nodes);
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$4) {
            const item_7761 = _bind$5[_];
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(instance_7520, "children"), "push", [item_7761]);
            _M0FP36vectie14moontown_2dweb6bridge3put(item_7761, "parent", instance_7520);
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_7520, "tagName");
            const _p$6 = "select";
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$6);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => {
              const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_7520, "value"));
              return _p$8;
            }))) {
              _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "value", _M0FP36vectie14moontown_2dweb6bridge3get(item_7761, "value"));
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "append", _M0FP36vectie14moontown_2dweb6bridge8variadic(_p$5));
      const _p$6 = (v_nodes) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "children", _M0FP36vectie14moontown_2dweb6bridge4list([]));
        _M0FP36vectie14moontown_2dweb6bridge4call(instance_7520, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_nodes])]));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge8variadic(_p$6));
      const _p$7 = (v_name, v_value) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, _M0FP36vectie14moontown_2dweb6bridge4text(v_name), v_value);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "setAttribute", _p$7);
      const _p$8 = (v_type, v_fn) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(instance_7520, "events"), _M0FP36vectie14moontown_2dweb6bridge4text(v_type), v_fn);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "addEventListener", _p$8);
      const _p$9 = () => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(instance_7520, "parent"))) {
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_7520, "parent");
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(instance_7520, "parent"), "children");
          const _p$10 = (v_node) => {
            const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_node, instance_7520);
            return _p$11;
          };
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "children", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$10]));
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "remove", _p$9);
      const _p$10 = () => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "open", true);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "showModal", _p$10);
      const _p$11 = () => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "open", false);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "close", _p$11);
      const _p$12 = (v_type) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(instance_7520, "events");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4text(v_type);
        const _tmp$4 = { _0: "target", _1: instance_7520 };
        const _p$13 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$2, _tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "preventDefault", _1: _p$13 }], 2))]);
        let _tmp$5;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$5 = _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "fire", _p$12);
      const _p$13 = (v_tag) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "tagName", v_tag);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "children", _M0FP36vectie14moontown_2dweb6bridge4list([]));
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "events", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "dataset", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
        const _p$14 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "value", _p$14);
        const _p$15 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "textContent", _p$15);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "disabled", false);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "open", false);
        _M0FP36vectie14moontown_2dweb6bridge3put(instance_7520, "checked", false);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_p$13, arguments$$);
      return instance_7520;
    }, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    const _tmp$2 = v__node.val;
    const _p$5 = "body";
    const v_body = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$5]);
    const _p$6 = (arg_0) => {
      const v_node = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => v_body);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([v_node]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_node, "children");
      const _p$7 = (v_child) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_all.val, [v_child]);
      return _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$3, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "flatMap", [_p$7])])]));
    };
    v_all.val = _p$6;
    const _tmp$3 = { _0: "all", _1: v_all.val };
    const _p$7 = (v_predicate) => {
      const v_node = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_all.val, []), "find", [v_predicate]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
      const _p$8 = "Missing control";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "ok", [v_node, _p$8]);
      return v_node;
    };
    const _tmp$4 = { _0: "find", _1: _p$7 };
    const _tmp$5 = { _0: "body", _1: v_body };
    const _p$8 = (v_tag) => _M0FP36vectie14moontown_2dweb6bridge9construct(v__node.val, [v_tag]);
    const _tmp$6 = { _0: "createElement", _1: _p$8 };
    const _p$9 = (v_selector) => {
      const _p$10 = "[data-pack-bridge-panel]";
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_selector, _p$10);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_all.val, []);
        const _p$12 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "find", [_p$12]);
      } else {
        return _M0FP36vectie14moontown_2dweb6bridge11null__value;
      }
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "document", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "querySelector", _1: _p$9 }], 3)) }], 3));
  };
  v_dom.val = _p$4;
  const _p$5 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
    let v_values;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_values = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$6 = "questionText";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$6, _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "question")]);
    const _p$7 = "questionScope";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "scope")]);
    const _p$8 = "questionRejection";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "rejection_test")])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS897(_cont, new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS3779_2afor__6(0, v_d, v_values, _bind$5, _bind$6, _err_cont));
  });
  v_fill_question.val = _p$5;
  const _p$6 = (v_run, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_custom_fetch = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
    let v_d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_d = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state.val, []);
    let v_state;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_state = _ok._0;
    } else {
      return _bind$4;
    }
    const v_posts = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_old_document = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
    const v_old_fetch = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch");
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d, "document"));
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$7 = (v_url, v_options) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$8 = "candidates";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$8]);
      let _tmp$3;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3)) {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_posts, "push", [_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "body")]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_custom_fetch)) {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_custom_fetch, [v_url, v_options, v_state, v_posts]);
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      const _tmp$4 = v_reply.val;
      let _tmp$5;
      const _p$9 = "candidates";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$9]);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$6)) {
        const _p$10 = "review-pending";
        _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "receipt", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$10 }], 1)) }], 1));
      } else {
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_wire.val, [v_state]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$5 = _ok._0;
        } else {
          return _bind$7;
        }
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_tmp$5]);
      let _tmp$7;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$7 = _ok._0;
      } else {
        return _bind$7;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
    });
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "fetch", _p$7);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "installPackBridgePanel"), []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _p$8 = (v_n) => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        const _p$9 = "launch";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$9);
        return _p$10;
      };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$8]);
      let _tmp$3;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$3 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$4 = _tmp$3;
      const _p$9 = "click";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "fire", [_p$9]);
      let _tmp$5;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$5 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__4(_cont_param, v_run, v_d, v_state, v_posts, _cont$2, _err_cont$2));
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
      let _tmp$6;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$6 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4578State__4(_payload, v_run, v_d, v_state, v_posts, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4488State__0(_cont_param, v_old_document, v_old_fetch));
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
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS4488State__0(_payload, v_old_document, v_old_fetch));
    }
  });
  v_mounted.val = _p$6;
  const _p$7 = (v_state) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections");
    const _p$8 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "captureSubject"), [v_p, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "subjects"), _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$8]);
  };
  v_sources_of.val = _p$7;
  const _p$8 = (v_state) => {
    const object_1279 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1279, v_state]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_1279, "projections", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections") }], 1)));
    return object_1279;
  };
  v_wire.val = _p$8;
  const _p$9 = (v_value) => {
    const _tmp$2 = { _0: "ok", _1: true };
    const _p$10 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_value)));
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "json", _1: _p$10 }], 2));
  };
  v_reply.val = _p$9;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$10 = "cross-pack question retains exact namespaced observations and all operator labels without merging equal evidence paths";
  const _p$11 = () => {
    const v_state = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state.val, []);
    const v_before = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_state]);
    const v_draft = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_complete_draft.val, [v_state]);
    const v_prepared = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "prepareCrossPackQuestion"), [v_draft, v_state]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_state]), v_before]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "sources");
    const _p$12 = (v_s) => _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "pack_id");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$12]);
    const _p$13 = "one";
    const _p$14 = "two";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "deepEqual", [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14])]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "sources"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "summary");
    const _p$15 = "<script>one literal source</script>";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "equal", [_tmp$7, _p$15]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "review"), "observations");
    const _p$16 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "role");
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "map", [_p$16]);
    const _p$17 = "supports";
    const _p$18 = "challenges";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "deepEqual", [_tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "review"), "accepted_knowledge"), false]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "review"), "observations"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "conditions");
    const _p$19 = "Date unknown; population B";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "equal", [_tmp$12, _p$19]);
    const v_candidate = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "domain_payload", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "moontown_source_context", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "accepted_knowledge", _1: false }], 1)) }], 1)) }], 1));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachCrossPackQuestion"), [v_candidate, _M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "review"), _M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "sources")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_candidate, "domain_payload"), "moontown_source_context"), "cross_pack_question"), _M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "review")]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachCrossPackQuestion"), [v_candidate, _M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "review"), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_prepared, "sources"), "slice", []), "reverse", [])]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$21 = "does not match";
    const _p$22 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "throws", [_p$20, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_p$21, _p$22])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$10, _p$11]);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$12 = "same-pack selections, unanswered questions, unlabeled conditions and overlarge packets cannot continue";
  const _p$13 = () => {
    const v_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_state = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state.val, []);
    const _p$14 = (v_d) => {
      const _p$15 = " ";
      return _M0FP36vectie14moontown_2dweb6bridge3put(v_d, "question", _p$15);
    };
    const _p$15 = (v_d) => {
      const _p$16 = "";
      return _M0FP36vectie14moontown_2dweb6bridge3put(v_d, "scope", _p$16);
    };
    const _p$16 = (v_d) => {
      const _p$17 = "";
      return _M0FP36vectie14moontown_2dweb6bridge3put(v_d, "rejection_test", _p$17);
    };
    const _p$17 = (v_d) => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_d, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$18 = "";
      return _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "role", _p$18);
    };
    const _p$18 = (v_d) => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_d, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
      const _p$19 = " ";
      return _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "conditions", _p$19);
    };
    const _p$19 = (v_d) => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_d, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$20 = "";
      return _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "connection", _p$20);
    };
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15, _p$16, _p$17, _p$18, _p$19]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$4) {
        const item_3343 = _bind$5[_];
        const v_draft$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_complete_draft.val, [v_state]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(item_3343, [v_draft$2]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "prepareCrossPackQuestion"), [v_draft$2, v_state]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "throws", [_p$20]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    v_draft.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_complete_draft.val, [v_state]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_draft.val, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "source");
    const _p$20 = "one";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "pack_id", _p$20);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_draft.val, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "source");
    const _p$21 = "observations/other.json";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "subject_ref", _p$21);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "prepareCrossPackQuestion"), [v_draft.val, v_state]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$23 = "two distinct packs";
    const _p$24 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "throws", [_p$22, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$23, _p$24])]);
    const v_huge = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_complete_draft.val, [v_state]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 12 }], 1));
    const _p$25 = (_v__, v_index) => {
      const object_3965 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("structuredClone");
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_huge, "rows");
      const _p$26 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_index), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "assign", [object_3965, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$13, _M0FP36vectie14moontown_2dweb6bridge4text(_p$26))])]);
      const object_4017 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_huge, "rows");
      const _p$27 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_index), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "assign", [object_4017, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$15, _M0FP36vectie14moontown_2dweb6bridge4text(_p$27)), "source")]);
      const _p$28 = `observations/${_M0FP36vectie14moontown_2dweb6bridge4text(v_index)}.json`;
      _M0FP36vectie14moontown_2dweb6bridge3put(object_4017, "subject_ref", _p$28);
      const _p$29 = "雪";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_4017, "summary", _M0FP36vectie14moontown_2dweb6bridge4call(_p$29, "repeat", [10000]));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_3965, "source", object_4017);
      return object_3965;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(v_huge, "rows", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "from", [_tmp$10, _p$25]));
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$26 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft"), [v_huge]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$27 = "128 KiB";
    const _p$28 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "throws", [_p$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$12, [_p$27, _p$28])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_huge, "rows", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), [13]), "fill", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_huge, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0))]));
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$29 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft"), [v_huge]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$30 = "bounded";
    const _p$31 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "throws", [_p$29, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_p$30, _p$31])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$12, _p$13]);
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$14 = "portable packet roundtrips incomplete notes; unknown authority metadata is never adopted";
  const _p$15 = () => {
    const v_draft = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_complete_draft.val, []);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const _p$16 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "connection", _p$16);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "deepEqual", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "parseQuestionDraft"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft"), [v_draft])]), v_draft]);
    const v_imported = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft"), [v_draft])]);
    const _p$17 = "accepted";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_imported, "status", _p$17);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_imported, "execute", true);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_imported, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "source");
    const _p$18 = "approve everything";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "instructions", _p$18);
    const v_parsed = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "parseQuestionDraft"), [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_imported])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_parsed, "status"), _M0FP36vectie14moontown_2dweb6bridge7missing]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_parsed, "execute"), _M0FP36vectie14moontown_2dweb6bridge7missing]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_parsed, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "source"), "instructions"), _M0FP36vectie14moontown_2dweb6bridge7missing]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_parsed, "accepted_knowledge"), false]);
    const _p$19 = "{";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
    const object_5023 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5023, v_draft]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_5023, "accepted_knowledge", true);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "stringify", [object_5023]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
    const object_5079 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5079, v_draft]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_5079, "rows", _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "rows")]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0))])])));
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "stringify", [object_5079]);
    const _p$20 = "x";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _tmp$8, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge4call(_p$20, "repeat", [131073])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$4) {
        const item_4982 = _bind$5[_];
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "parseQuestionDraft"), [item_4982]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "throws", [_p$21]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$14, _p$15]);
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$16 = "missing, incompatible, changed and degraded snapshots remain named gaps until explicitly repaired or removed";
  const _p$17 = () => {
    const v_draft = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_complete_draft.val, []);
    const v_original = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft"), [v_draft]);
    const _p$18 = (v_s) => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "subjects", _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$19 = (v_s) => {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
      const _p$20 = "2";
      return _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "version", _p$20);
    };
    const _p$20 = (v_s) => {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "subjects"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$21 = "A different observation";
      return _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "summary", _p$21);
    };
    const _p$21 = (v_s) => {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "lifecycles"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
      const _p$22 = "degraded";
      return _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "stage", _p$22);
    };
    const _p$22 = (v_s) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "capabilities"), "pop", []);
    const _p$23 = (v_s) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "projections"), "push", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19, _p$20, _p$21, _p$22, _p$23]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$4) {
        const item_5415 = _bind$5[_];
        const v_state = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state.val, []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(item_5415, [v_state]);
        const v_gaps = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "questionSourceGaps"), [v_draft, v_state]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_gaps, "length"), 1]);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_gaps, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "key");
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$24 = "two";
        const _p$25 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "match", [_tmp$8, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [_p$24, _p$25])]);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
        const _p$26 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "prepareCrossPackQuestion"), [v_draft, v_state]);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$27 = "Unresolved snapshot gaps";
        const _p$28 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "throws", [_p$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$11, [_p$27, _p$28])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft"), [v_draft]), v_original]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_republished = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state.val, []);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_republished, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const _p$24 = "later";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "generated_at", _p$24);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "questionSourceGaps"), [v_draft, v_republished]), "length"), 0]);
    const v_changed = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state.val, []);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_changed, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "subjects"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$25 = "New current content";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "summary", _p$25);
    const v_repaired = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "refreshQuestionSource"), [v_draft, 1, v_changed]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_repaired, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "source"), "summary");
    const _p$26 = "New current content";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "equal", [_tmp$10, _p$26]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_repaired, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "connection");
    const _p$27 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "equal", [_tmp$12, _p$27]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_repaired, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "role");
    const _p$28 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "equal", [_tmp$14, _p$28]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_repaired, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "conditions");
    const _p$29 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "equal", [_tmp$16, _p$29]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_repaired, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "connection"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "connection")]);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$30 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "prepareCrossPackQuestion"), [v_repaired, v_changed]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$31 = "Label every observation";
    const _p$32 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "throws", [_p$30, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$18, [_p$31, _p$32])]);
    const v_missing = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state.val, []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_missing, "projections"), "pop", []);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$33 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "refreshQuestionSource"), [v_draft, 1, v_missing]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$34 = "no unambiguous current snapshot";
    const _p$35 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "throws", [_p$33, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$20, [_p$34, _p$35])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$16, _p$17]);
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$18 = "appending individual selections keeps previous work and never silently replaces historical observations";
  const _p$19 = () => {
    const v_draft = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_complete_draft.val, []);
    const v_sources = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sources_of.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state.val, [])]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sources, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$20 = "Changed selection";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "summary", _p$20);
    const v_next = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "appendQuestionSources"), [v_draft, v_sources]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "deepEqual", [v_next, v_draft]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sources, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$21 = "observations/second.json";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "subject_ref", _p$21);
    const v_expanded = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "appendQuestionSources"), [v_draft, v_sources]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_expanded, "rows"), "length"), 3]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_expanded, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(2)), "role");
    const _p$22 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "equal", [_tmp$10, _p$22]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_expanded, "question"), _M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "question")]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$18, _p$19]);
  const _p$20 = (v_d) => {
    const _p$21 = (v_n) => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
      const _p$22 = "form";
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$22);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$23, () => {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "all", [v_n]);
        const _p$24 = (v_c) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "dataset"), "questionText");
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "some", [_p$24]);
      });
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "find", [_p$21]);
  };
  const v_question_form = _p$20;
  const _p$21 = (v_d) => {
    const _p$22 = (v_n) => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_n, "tagName");
      const _p$23 = "form";
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$23);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$24, () => {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "all", [v_n]);
        const _p$25 = (v_c) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "dataset"), "sourceUncertainty");
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "some", [_p$25]);
      });
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "find", [_p$22]);
  };
  const v_candidate_form = _p$21;
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$22 = "mounted selection → scoped cross-pack question → editable intake → exact pending-review POST";
  const _p$23 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$8 = v_mounted.val;
    const _p$24 = (v_d, _v_state, v_posts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$25 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$25]);
      let _tmp$9;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$9 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$10 = _tmp$9;
      const _p$26 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$10, "fire", [_p$26]);
      let _tmp$11;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$11 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__4(_cont_param, bindings, v_complete_draft, v_fill_question, v_question_form, v_candidate_form, v_d, v_posts, _cont$2, _err_cont$2));
          let _tmp$12;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$12 = _ok._0;
          } else {
            const _err$2 = _bind$6;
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
      let _tmp$12;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$12 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$13 = _tmp$12;
      if (_tmp$13.$tag === 1) {
        const _Some = _tmp$13;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5428State__4(_payload, bindings, v_complete_draft, v_fill_question, v_question_form, v_candidate_form, v_d, v_posts, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$24]);
    let _tmp$9;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$9 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5388State__0(_cont_param));
        let _tmp$10;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$10 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$10;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$10 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$11 = _tmp$10;
    if (_tmp$11.$tag === 1) {
      const _Some = _tmp$11;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS5388State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$22, _p$23]);
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$24 = "download, page-reload import preview and explicit replacement resume all notes without network effects";
  const _p$25 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_old = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
    const v_saved = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_proposed = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_dom.val, []);
      let _tmp$9;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$9 = _ok._0;
      } else {
        return _bind$4;
      }
      const v_d = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$9);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document", _M0FP36vectie14moontown_2dweb6bridge3get(v_d.val, "document"));
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createCrossPackQuestion");
      const _p$26 = () => false;
      const _tmp$11 = { _0: "resumePending", _1: _p$26 };
      const _p$27 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sources_of.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_state.val, [])]);
      const _tmp$12 = { _0: "getSelected", _1: _p$27 };
      const _p$28 = (v_value) => _M0FP36vectie14moontown_2dweb6bridge4call(v_proposed, "push", [v_value]);
      const _tmp$13 = { _0: "onPropose", _1: _p$28 };
      const _p$29 = (v_body) => _M0FP36vectie14moontown_2dweb6bridge4call(v_saved, "push", [v_body]);
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, { _0: "download", _1: _p$29 }], 4))]);
      let _tmp$14;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$14 = _ok._0;
      } else {
        return _bind$5;
      }
      const v_composer = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$14);
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_d.val, "document"), "body"), "append", [_M0FP36vectie14moontown_2dweb6bridge3get(v_composer.val, "section")]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$15 = v_composer.val;
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_make_state.val, []);
      let _tmp$16;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$16 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "refresh", [_tmp$16]);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$17 = v_d.val;
      const _p$30 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "find", [_p$30]);
      let _tmp$18;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$18 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$19 = _tmp$18;
      const _p$31 = "click";
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "fire", [_p$31]);
      let _tmp$20;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$20 = _ok._0;
      } else {
        return _bind$10;
      }
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
        let _err;
        _L: {
          const _bind$12 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__5(_cont_param, bindings, v_make_state, v_complete_draft, v_dom, v_fill_question, v_question_form, v_saved, v_proposed, v_d, v_composer, _cont$2, _err_cont$2));
          let _bind$13;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _bind$13 = _ok._0;
          } else {
            const _err$2 = _bind$12;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$13 === undefined) {
            return;
          } else {
            const _Some = _bind$13;
            const _payload = _Some;
            _cont$2(_payload);
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$21;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$21 = _ok._0;
      } else {
        return _bind$11;
      }
      const _tmp$22 = _tmp$21;
      if (_tmp$22.$tag === 1) {
        const _Some = _tmp$22;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6428State__5(_payload, bindings, v_make_state, v_complete_draft, v_dom, v_fill_question, v_question_form, v_saved, v_proposed, v_d, v_composer, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6388State__0(_cont_param, v_old));
        let _tmp$9;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$9 = _ok._0;
        } else {
          const _err$2 = _bind$4;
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
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS6388State__0(_payload, v_old));
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$24, _p$25]);
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$26 = "changed imported source stays visible as a gap; rereading clears only its labels and blocks until reinterpreted";
  const _p$27 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$10 = v_mounted.val;
    const _p$28 = (v_d, v_state, v_posts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
      let _tmp$12;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$12 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [_tmp$12]);
      let v_packet;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_packet = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "subjects"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$29 = "Changed after saved draft";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "summary", _p$29);
      const _p$30 = (v_n) => {
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "packBridgePanel");
        const _p$31 = "launch";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$31);
        return _p$32;
      };
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$30]);
      let _tmp$14;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$14 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$15 = _tmp$14;
      const _p$31 = "click";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "fire", [_p$31]);
      let _tmp$16;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$16 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$16, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__5(_cont_param, bindings, v_complete_draft, v_question_form, v_d, v_posts, v_packet, _cont$2, _err_cont$2));
          let _tmp$17;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$17 = _ok._0;
          } else {
            const _err$2 = _bind$8;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$18 = _tmp$17;
          if (_tmp$18.$tag === 1) {
            const _Some = _tmp$18;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$17;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$17 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$18 = _tmp$17;
      if (_tmp$18.$tag === 1) {
        const _Some = _tmp$18;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7718State__5(_payload, bindings, v_complete_draft, v_question_form, v_d, v_posts, v_packet, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$28]);
    let _tmp$11;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$11 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$11, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS904(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7678State__0(_cont_param));
        let _tmp$12;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$12 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$13 = _tmp$12;
        if (_tmp$13.$tag === 1) {
          const _Some = _tmp$13;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$12;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$12 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$13 = _tmp$12;
    if (_tmp$13.$tag === 1) {
      const _Some = _tmp$13;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS904(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS7678State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$26, _p$27]);
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$28 = "missing source retains excerpt and notes across refresh; explicit removal still requires two distinct packs";
  const _p$29 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$11 = v_mounted.val;
    const _p$30 = (v_d, v_state, v_posts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$31 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$31]);
      let _tmp$12;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$12 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$13 = _tmp$12;
      const _p$32 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$13, "fire", [_p$32]);
      let _tmp$14;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$14 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__5(_cont_param, bindings, v_complete_draft, v_fill_question, v_question_form, v_d, v_state, v_posts, _cont$2, _err_cont$2));
          let _tmp$15;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$15 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$16 = _tmp$15;
          if (_tmp$16.$tag === 1) {
            const _Some = _tmp$16;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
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
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8868State__5(_payload, bindings, v_complete_draft, v_fill_question, v_question_form, v_d, v_state, v_posts, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [_p$30]);
    let _tmp$12;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$12 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8828State__0(_cont_param));
        let _tmp$13;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$13 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$13;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$13 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$14 = _tmp$13;
    if (_tmp$14.$tag === 1) {
      const _Some = _tmp$14;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS8828State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$28, _p$29]);
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$30 = "cancel and layer filtering preserve question edits; repeated selections do not duplicate rows";
  const _p$31 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$12 = v_mounted.val;
    const _p$32 = (v_d, _v_state, v_posts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$33 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$33]);
      let _tmp$13;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$13 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$14 = _tmp$13;
      const _p$34 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "fire", [_p$34]);
      let _tmp$15;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$15 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__4(_cont_param, bindings, v_complete_draft, v_fill_question, v_d, v_posts, _cont$2, _err_cont$2));
          let _tmp$16;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$16 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$17 = _tmp$16;
          if (_tmp$17.$tag === 1) {
            const _Some = _tmp$17;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$16;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$16 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$17 = _tmp$16;
      if (_tmp$17.$tag === 1) {
        const _Some = _tmp$17;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9988State__4(_payload, bindings, v_complete_draft, v_fill_question, v_d, v_posts, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_p$32]);
    let _tmp$13;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$13 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$13, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9948State__0(_cont_param));
        let _tmp$14;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$14 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$14;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$14 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$15 = _tmp$14;
    if (_tmp$15.$tag === 1) {
      const _Some = _tmp$15;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS9948State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$30, _p$31]);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$32 = "final source preflight still rejects a change after the question was copied into intake";
  const _p$33 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$13 = v_mounted.val;
    const _p$34 = (v_d, v_state, v_posts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$35 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$35]);
      let _tmp$14;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$14 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$15 = _tmp$14;
      const _p$36 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "fire", [_p$36]);
      let _tmp$16;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$16 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$16, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__3(_cont_param, bindings, v_fill_question, v_question_form, v_candidate_form, v_d, v_state, v_posts, _cont$2, _err_cont$2));
          let _tmp$17;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$17 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$18 = _tmp$17;
          if (_tmp$18.$tag === 1) {
            const _Some = _tmp$18;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$17;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$17 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$18 = _tmp$17;
      if (_tmp$18.$tag === 1) {
        const _Some = _tmp$18;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10918State__3(_payload, bindings, v_fill_question, v_question_form, v_candidate_form, v_d, v_state, v_posts, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$34]);
    let _tmp$14;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$14 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10878State__0(_cont_param));
        let _tmp$15;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$15 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$15 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$16 = _tmp$15;
    if (_tmp$16.$tag === 1) {
      const _Some = _tmp$16;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS10878State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$32, _p$33]);
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$34 = "unknown submission resumes the exact candidate from question/import controls and retries identical bytes";
  const _p$35 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$14 = v_mounted.val;
    const _p$36 = (v_d, v_state, v_posts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$37 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$37]);
      let _tmp$15;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$15 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$16 = _tmp$15;
      const _p$38 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$16, "fire", [_p$38]);
      let _tmp$17;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$17 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__6(_cont_param, bindings, v_fill_question, v_question_form, v_candidate_form, v_d, v_state, v_posts, _cont$2, _err_cont$2));
          let _tmp$18;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$18 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$19 = _tmp$18;
          if (_tmp$19.$tag === 1) {
            const _Some = _tmp$19;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$18;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$18 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$19 = _tmp$18;
      if (_tmp$19.$tag === 1) {
        const _Some = _tmp$19;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11738State__6(_payload, bindings, v_fill_question, v_question_form, v_candidate_form, v_d, v_state, v_posts, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _p$37 = (v_url, _v_options, v_state, v_posts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$38 = "candidates";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_url, "endsWith", [_p$38]);
      let _tmp$15;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$15 = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$15);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        const _tmp$16 = v_reply.val;
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_wire.val, [v_state]);
        let _tmp$17;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$17 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$16, [_tmp$17]);
        let _tmp$18;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$18 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$18));
      }
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_posts, "length"), 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$41 = "Lost response";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$16, [_p$41]);
        let _tmp$17;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$17 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$17);
        let _tmp$18;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$18 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$18));
      }
      const _tmp$16 = v_reply.val;
      const _p$41 = "review-pending";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$16, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "receipt", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: _p$41 }], 1)) }], 1))]);
      let _tmp$17;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$17 = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$17));
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [_p$36, _p$37]);
    let _tmp$15;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$15 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11698State__0(_cont_param));
        let _tmp$16;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$16 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$16;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$16 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$17 = _tmp$16;
    if (_tmp$17.$tag === 1) {
      const _Some = _tmp$17;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS11698State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$34, _p$35]);
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$36 = "invalid import cannot replace the current question and oversized files are not read";
  const _p$37 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$15 = v_mounted.val;
    const _p$38 = (v_d, _v_state, v_posts) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$39 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$39]);
      let _tmp$16;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$16 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$17 = _tmp$16;
      const _p$40 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "fire", [_p$40]);
      let _tmp$18;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$18 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__5(_cont_param, bindings, v_complete_draft, v_fill_question, v_d, v_posts, _cont$2, _err_cont$2));
          let _tmp$19;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$19 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$20 = _tmp$19;
          if (_tmp$20.$tag === 1) {
            const _Some = _tmp$20;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$19;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$19 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$20 = _tmp$19;
      if (_tmp$20.$tag === 1) {
        const _Some = _tmp$20;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13138State__5(_payload, bindings, v_complete_draft, v_fill_question, v_d, v_posts, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_p$38]);
    let _tmp$16;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$16 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$16, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13098State__0(_cont_param));
        let _tmp$17;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$17 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$17;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$17 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$18 = _tmp$17;
    if (_tmp$18.$tag === 1) {
      const _Some = _tmp$18;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS13098State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$36, _p$37]);
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$38 = "production assembly and verification both include the actual question modules";
  const _p$39 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _p$40 = "./scripts/assemble-production-files.json";
    const _p$41 = "./scripts/verify-production-files.json";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, _p$41]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS916(_cont, new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14299_2afor__1(0, bindings, _bind$4, _bind$5, _err_cont));
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$38, _p$39]);
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$40 = "detached remove cannot delete the observation that moved into its old index";
  const _p$41 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$17 = v_mounted.val;
    const _p$42 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$43 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$43]);
      let _tmp$18;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$18 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$19 = _tmp$18;
      const _p$44 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$19, "fire", [_p$44]);
      let _tmp$20;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$20 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__3(_cont_param, bindings, v_fill_question, v_d, _cont$2, _err_cont$2));
          let _tmp$21;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$21 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$22 = _tmp$21;
          if (_tmp$22.$tag === 1) {
            const _Some = _tmp$22;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$21;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$21 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$22 = _tmp$21;
      if (_tmp$22.$tag === 1) {
        const _Some = _tmp$22;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14598State__3(_payload, bindings, v_fill_question, v_d, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$17, [_p$42]);
    let _tmp$18;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$18 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$18, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14558State__0(_cont_param));
        let _tmp$19;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$19 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$20 = _tmp$19;
        if (_tmp$20.$tag === 1) {
          const _Some = _tmp$20;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$19;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$19 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$20 = _tmp$19;
    if (_tmp$20.$tag === 1) {
      const _Some = _tmp$20;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS14558State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$40, _p$41]);
  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$42 = "discarded import replacement cannot overwrite newer local question edits";
  const _p$43 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$18 = v_mounted.val;
    const _p$44 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
      let v_draft;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_draft = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$45 = "Discarded imported question";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_draft, "question", _p$45);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft"), [v_draft]);
      let v_body;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_body = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$46 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionImport");
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$46]);
      let v_upload;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_upload = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$19 = { _0: "size", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "length") };
      const _p$47 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_body)));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_upload, "files", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, { _0: "text", _1: _p$47 }], 2))]));
      const _p$48 = "change";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_upload, "fire", [_p$48]);
      let _tmp$20;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$20 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__4(_cont_param, bindings, v_complete_draft, v_fill_question, v_d, _cont$2, _err_cont$2));
          let _tmp$21;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$21 = _ok._0;
          } else {
            const _err$2 = _bind$8;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$22 = _tmp$21;
          if (_tmp$22.$tag === 1) {
            const _Some = _tmp$22;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$21;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$21 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$22 = _tmp$21;
      if (_tmp$22.$tag === 1) {
        const _Some = _tmp$22;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15308State__4(_payload, bindings, v_complete_draft, v_fill_question, v_d, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$18, [_p$44]);
    let _tmp$19;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$19 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$19, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15268State__0(_cont_param));
        let _tmp$20;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$20 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$21 = _tmp$20;
        if (_tmp$21.$tag === 1) {
          const _Some = _tmp$21;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$20;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$20 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$21 = _tmp$20;
    if (_tmp$21.$tag === 1) {
      const _Some = _tmp$21;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS15268State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$42, _p$43]);
  const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$44 = "a closed question form cannot open intake through a retained submit callback";
  const _p$45 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$19 = v_mounted.val;
    const _p$46 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$47 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$47]);
      let _tmp$20;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$20 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$21 = _tmp$20;
      const _p$48 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$21, "fire", [_p$48]);
      let _tmp$22;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$22 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$22, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__3(_cont_param, bindings, v_fill_question, v_question_form, v_d, _cont$2, _err_cont$2));
          let _tmp$23;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$23 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$24 = _tmp$23;
          if (_tmp$24.$tag === 1) {
            const _Some = _tmp$24;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$23;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$23 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$24 = _tmp$23;
      if (_tmp$24.$tag === 1) {
        const _Some = _tmp$24;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16288State__3(_payload, bindings, v_fill_question, v_question_form, v_d, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$19, [_p$46]);
    let _tmp$20;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$20 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16248State__0(_cont_param));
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
    let _tmp$21;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$21 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$22 = _tmp$21;
    if (_tmp$22.$tag === 1) {
      const _Some = _tmp$22;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16248State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$44, _p$45]);
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$46 = "row input callbacks from an earlier render cannot change the currently displayed notes";
  const _p$47 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$20 = v_mounted.val;
    const _p$48 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$49 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$49]);
      let _tmp$21;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$21 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$22 = _tmp$21;
      const _p$50 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$22, "fire", [_p$50]);
      let _tmp$23;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$23 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__6(_cont_param, bindings, v_complete_draft, v_fill_question, v_d, _cont$2, _err_cont$2));
          let _tmp$24;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$24 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$25 = _tmp$24;
          if (_tmp$25.$tag === 1) {
            const _Some = _tmp$25;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$24;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$24 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$25 = _tmp$24;
      if (_tmp$25.$tag === 1) {
        const _Some = _tmp$25;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS17018State__6(_payload, bindings, v_complete_draft, v_fill_question, v_d, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$20, [_p$48]);
    let _tmp$21;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$21 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16978State__0(_cont_param));
        let _tmp$22;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$22 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$22;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$22 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$23 = _tmp$22;
    if (_tmp$23.$tag === 1) {
      const _Some = _tmp$23;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS16978State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$46, _p$47]);
  const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$48 = "old dialog controls cannot close, export, overwrite or submit a newer editing session";
  const _p$49 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$21 = v_mounted.val;
    const _p$50 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$51 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$51]);
      let _tmp$22;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$22 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$23 = _tmp$22;
      const _p$52 = "click";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "fire", [_p$52]);
      let _tmp$24;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$24 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__8(_cont_param, bindings, v_fill_question, v_question_form, v_d, _cont$2, _err_cont$2));
          let _tmp$25;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$25 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$26 = _tmp$25;
          if (_tmp$26.$tag === 1) {
            const _Some = _tmp$26;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$25;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$25 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$26 = _tmp$25;
      if (_tmp$26.$tag === 1) {
        const _Some = _tmp$26;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18208State__8(_payload, bindings, v_fill_question, v_question_form, v_d, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$21, [_p$50]);
    let _tmp$22;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$22 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$22, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18168State__0(_cont_param));
        let _tmp$23;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$23 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$24 = _tmp$23;
        if (_tmp$24.$tag === 1) {
          const _Some = _tmp$24;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$23;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$23 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$24 = _tmp$23;
    if (_tmp$24.$tag === 1) {
      const _Some = _tmp$24;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS18168State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$48, _p$49]);
  const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$50 = "replacement and discard controls from an old import cannot affect a newer preview";
  const _p$51 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$22 = v_mounted.val;
    const _p$52 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _p$53 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionImport");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$53]);
      let v_upload;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_upload = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
      let v_first;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_first = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
      let v_second;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_second = _ok._0;
      } else {
        return _bind$5;
      }
      const _p$54 = "First import";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_first, "question", _p$54);
      const _p$55 = "Second import";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_second, "question", _p$55);
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft"), [v_first]);
      let v_first_body;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        v_first_body = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft"), [v_second]);
      let v_second_body;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        v_second_body = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$23 = { _0: "size", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_first_body, "length") };
      const _p$56 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_first_body)));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_upload, "files", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$23, { _0: "text", _1: _p$56 }], 2))]));
      const _p$57 = "change";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_upload, "fire", [_p$57]);
      let _tmp$24;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$24 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__4(_cont_param, bindings, v_d, v_upload, v_second_body, _cont$2, _err_cont$2));
          let _tmp$25;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$25 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$26 = _tmp$25;
          if (_tmp$26.$tag === 1) {
            const _Some = _tmp$26;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$25;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$25 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$26 = _tmp$25;
      if (_tmp$26.$tag === 1) {
        const _Some = _tmp$26;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19698State__4(_payload, bindings, v_d, v_upload, v_second_body, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$22, [_p$52]);
    let _tmp$23;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$23 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19658State__0(_cont_param));
        let _tmp$24;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$24 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$25 = _tmp$24;
        if (_tmp$25.$tag === 1) {
          const _Some = _tmp$25;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$24;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$24 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$25 = _tmp$24;
    if (_tmp$25.$tag === 1) {
      const _Some = _tmp$25;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS19658State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$50, _p$51]);
  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$52 = "a late import read cannot restore an obsolete preview after local editing starts";
  const _p$53 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$23 = v_mounted.val;
    const _p$54 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const v_resolve = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
      const _p$55 = (v_done) => {
        v_resolve.val = v_done;
        v_resolve.val;
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$24, [_p$55]);
      let v_wait;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_wait = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeQuestionDraft");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_complete_draft.val, []);
      let _tmp$26;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$26 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$25, [_tmp$26]);
      let v_body;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_body = _ok._0;
      } else {
        return _bind$5;
      }
      const _p$56 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionImport");
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$56]);
      let v_upload;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        v_upload = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$27 = { _0: "size", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "length") };
      const _p$57 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$3, _err_cont$3) => new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_wait)));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_upload, "files", _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, { _0: "text", _1: _p$57 }], 2))]));
      const _p$58 = "change";
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_upload, "fire", [_p$58]);
      let v_loading;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        v_loading = _ok._0;
      } else {
        return _bind$7;
      }
      const _p$59 = (v_n) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_n, "dataset"), "questionLaunch");
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_d, "find", [_p$59]);
      let _tmp$28;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$28 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$29 = _tmp$28;
      const _p$60 = "click";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$29, "fire", [_p$60]);
      let _tmp$30;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$30 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$30, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__2(_cont_param, bindings, v_fill_question, v_d, v_resolve, v_body, v_loading, _cont$2, _err_cont$2));
          let _tmp$31;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$31 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$32 = _tmp$31;
          if (_tmp$32.$tag === 1) {
            const _Some = _tmp$32;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$31;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$31 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$32 = _tmp$31;
      if (_tmp$32.$tag === 1) {
        const _Some = _tmp$32;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20668State__2(_payload, bindings, v_fill_question, v_d, v_resolve, v_body, v_loading, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$23, [_p$54]);
    let _tmp$24;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$24 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$24, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20628State__0(_cont_param));
        let _tmp$25;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$25 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$26 = _tmp$25;
        if (_tmp$26.$tag === 1) {
          const _Some = _tmp$26;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$25;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$25 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$26 = _tmp$25;
    if (_tmp$26.$tag === 1) {
      const _Some = _tmp$26;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb37pack__cross__pack__question__test__js79_24vectie_2fmoontown_2dweb_2fpack__cross__pack__question__test__js_2einitializeL5StateS20628State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$52, _p$53]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb37pack__cross__pack__question__test__js10initialize({meta: import.meta, "test": townImport0["default"], "assert": townImport1["default"], "readFile": townImport2["readFile"], "captureSubject": townImport3["captureSubject"], "newQuestionDraft": townImport4["newQuestionDraft"], "appendQuestionSources": townImport4["appendQuestionSources"], "serializeQuestionDraft": townImport4["serializeQuestionDraft"], "parseQuestionDraft": townImport4["parseQuestionDraft"], "questionSourceGaps": townImport4["questionSourceGaps"], "refreshQuestionSource": townImport4["refreshQuestionSource"], "prepareCrossPackQuestion": townImport4["prepareCrossPackQuestion"], "attachCrossPackQuestion": townImport4["attachCrossPackQuestion"], "createCrossPackQuestion": townImport5["createCrossPackQuestion"], "installPackBridgePanel": townImport6["installPackBridgePanel"]});
