// Generated from src/ui/town-web/pack_bridge_panel_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./pack_candidate_sources.js"
import * as townImport1 from "./pack_material_groups.js"
import * as townImport2 from "./pack_material_review.js"
import * as townImport3 from "./pack_cross_pack_question.js"
import * as townImport4 from "./pack_question_composer.js"
import * as townImport5 from "./pack_observation_changes.js"
import * as townImport6 from "./pack_observation_review.js"
import * as townImport7 from "./pack_vocabulary.js"
import * as townImport8 from "./pack_vocabulary_explorer.js"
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
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3368State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3368State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3368State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3368State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3658State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3658State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS36519_2adefer__try_2f276(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS36519_2adefer__try_2f276.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3658State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3658State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3778State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3778State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__2(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__7.prototype.$tag = 7;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5618State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5618State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5578State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5578State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5948State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5948State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS819(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS819(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS819(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS838(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS838(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS838(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS868(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS910(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_bridge_state = _State_0._2;
      const v_bridge_access_error = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "capabilities")]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_p$2, () => {
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "lifecycles")]);
        let _tmp$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$4 = _ok._0;
        } else {
          return _bind$5;
        }
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$4);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
      });
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_tmp$4, () => {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "projections"), "projections")]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$5);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
      });
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$5)) {
        const _tmp$6 = v_bridge_access_error.val;
        const _p$3 = "invalid-response";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$3]);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$7);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_bridge_state.val, [_cont_param]);
      let _tmp$6;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$6 = _ok._0;
      } else {
        return _bind$6;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_bridge_state = _State_1._2;
      const v_bridge_access_error = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_bridge_access_error.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "status")]);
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3368State__0(_cont_param$2, v_bridge_access_error, v_bridge_state));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3368State__0(_payload, v_bridge_access_error, v_bridge_state);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS911(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$276 = _state$2;
        const _defer = _$42$defer_try$47$276._1;
        const _err = _$42$defer_try$47$276._0;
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
        const _defer$2 = _State_2._3;
        const v_pending = _State_2._2;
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
          const _tmp$3 = v_status.val;
          let _tmp$4;
          let _err$2;
          _L$2: {
            _L$3: {
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), () => _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_failure]));
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$4 = _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS36519_2adefer__try_2f276(_err$2, _defer$2);
            continue _L;
          }
          const _tmp$5 = _tmp$4;
          let _tmp$6;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending.val)) {
            const _p$2 = " The same candidate is retained; retry to reconcile. Do not submit a new copy while its outcome is unknown.";
            _tmp$6 = _p$2;
          } else {
            const _p$2 = "";
            _tmp$6 = _p$2;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _tmp$6));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3658State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS912(_state) {
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS913(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_status = _State_0._1;
        const _cont_param = _State_0._0;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _tmp$3 = v_status.val;
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_status.val, "textContent");
          const _p$2 = " Refresh Pack layers to view the saved receipt.";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$2));
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._8;
        const _cont = _State_1._7;
        const v_response = _State_1._6;
        const v_dialog = _State_1._5;
        const v_completed = _State_1._4;
        const v_pending = _State_1._3;
        const v_status$2 = _State_1._2;
        const v_on_submitted = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"), 413);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$2, () => {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$2, "error");
          const _p$3 = "request body too large";
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$3);
          return _p$4;
        }))) {
          v_pending.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
          v_pending.val;
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "dataset");
          const _p$3 = "false";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "candidatePending", _p$3);
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$4 = "The native request-size guard rejected this candidate before intake. Reduce its content and submit again.";
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$4]);
          let _tmp$5;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$5 = _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$5);
          let _tmp$6;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$6 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
        }
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "ok"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Error"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$2, "error"), () => {
            const _p$4 = "Candidate routing failed.";
            return _p$4;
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
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
        }
        v_completed.val = true;
        v_completed.val;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "dataset");
        const _p$4 = "false";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "candidatePending", _p$4);
        const _tmp$4 = v_status$2.val;
        const _p$5 = `Routed as ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$2, "receipt"), "status"), () => {
          const _p$6 = "submitted";
          return _p$6;
        }))}; no downstream action was authorized.`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$5);
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_on_submitted, []);
          let _tmp$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$5 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3778State__0(_cont_param$3));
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
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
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
            return _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3778State__0(_payload));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$4 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__0(_cont_param$3, v_status$2));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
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
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__0(_payload, v_status$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_dialog$2 = _State_2._5;
        const v_completed$2 = _State_2._4;
        const v_pending$2 = _State_2._3;
        const v_status$3 = _State_2._2;
        const v_on_submitted$2 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$3, "json", []);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__1(_cont_param$4, v_on_submitted$2, v_status$3, v_pending$2, v_completed$2, v_dialog$2, _cont_param$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__1(_payload, v_on_submitted$2, v_status$3, v_pending$2, v_completed$2, v_dialog$2, _cont_param$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._12;
        const _cont$3 = _State_3._11;
        const v_candidate = _State_3._10;
        const v_dialog$3 = _State_3._9;
        const v_completed$3 = _State_3._8;
        const v_pending$3 = _State_3._7;
        const v_status$4 = _State_3._6;
        const v_fetcher = _State_3._5;
        const v_on_submitted$3 = _State_3._4;
        const v_pack_product_path = _State_3._3;
        const v__c_a_n_d_i_d_a_t_e__u_r_l = _State_3._2;
        const bindings = _State_3._1;
        v_pending$3.val = v_candidate.val;
        v_pending$3.val;
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog$3, "dataset");
        const _p$6 = "true";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "candidatePending", _p$6);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_pack_product_path.val, [v__c_a_n_d_i_d_a_t_e__u_r_l.val]);
        let _tmp$9;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$9 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$10 = _tmp$9;
        const _p$7 = "POST";
        const _tmp$11 = { _0: "method", _1: _p$7 };
        const _p$8 = "same-origin";
        const _tmp$12 = { _0: "credentials", _1: _p$8 };
        const _p$9 = "application/json";
        const _tmp$13 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$9 }], 1)) };
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeCandidate"), [v_candidate.val]);
        let _tmp$14;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$14 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fetcher, [_tmp$10, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, { _0: "body", _1: _tmp$14 }], 4))]);
        let _tmp$15;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$15 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$15, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__2(_cont_param$4, v_on_submitted$3, v_status$4, v_pending$3, v_completed$3, v_dialog$3, _cont$3, _err_cont$3));
            let _bind$12;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _bind$12 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$12 === undefined) {
              return;
            } else {
              const _Some = _bind$12;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$16;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$16 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$17 = _tmp$16;
        if (_tmp$17.$tag === 1) {
          const _Some = _tmp$17;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__2(_payload, v_on_submitted$3, v_status$4, v_pending$3, v_completed$3, v_dialog$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._13;
        const _cont$4 = _State_4._12;
        const v_current = _State_4._11;
        const v_candidate$2 = _State_4._10;
        const v_dialog$4 = _State_4._9;
        const v_completed$4 = _State_4._8;
        const v_pending$4 = _State_4._7;
        const v_status$5 = _State_4._6;
        const v_fetcher$2 = _State_4._5;
        const v_on_submitted$4 = _State_4._4;
        const v_pack_product_path$2 = _State_4._3;
        const v__c_a_n_d_i_d_a_t_e__u_r_l$2 = _State_4._2;
        const bindings$2 = _State_4._1;
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_current, "capabilities");
        const _p$10 = (v_item) => {
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_candidate$2.val, "target_pack_id"));
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$11, () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "intake_operation_ids"), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_candidate$2.val, "intake_operation_id")]));
        };
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$18, "some", [_p$10]);
        let _tmp$19;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$19 = _ok._0;
        } else {
          return _bind$11;
        }
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$19);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$12 = "The selected destination is no longer available.";
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$20, [_p$12]);
          let _tmp$21;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _tmp$21 = _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$21);
          let _tmp$22;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$22 = _ok._0;
          } else {
            return _bind$13;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$22));
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__3(undefined, bindings$2, v__c_a_n_d_i_d_a_t_e__u_r_l$2, v_pack_product_path$2, v_on_submitted$4, v_fetcher$2, v_status$5, v_pending$4, v_completed$4, v_dialog$4, v_candidate$2, _cont$4, _err_cont$4);
          continue _L;
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._13;
        const _cont$5 = _State_5._12;
        const v_current$2 = _State_5._11;
        const v_candidate$3 = _State_5._10;
        const v_dialog$5 = _State_5._9;
        const v_completed$5 = _State_5._8;
        const v_pending$5 = _State_5._7;
        const v_status$6 = _State_5._6;
        const v_fetcher$3 = _State_5._5;
        const v_on_submitted$5 = _State_5._4;
        const v_pack_product_path$3 = _State_5._3;
        const v__c_a_n_d_i_d_a_t_e__u_r_l$3 = _State_5._2;
        const bindings$3 = _State_5._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__4(undefined, bindings$3, v__c_a_n_d_i_d_a_t_e__u_r_l$3, v_pack_product_path$3, v_on_submitted$5, v_fetcher$3, v_status$6, v_pending$5, v_completed$5, v_dialog$5, v_candidate$3, v_current$2, _cont$5, _err_cont$5);
        continue _L;
      }
      case 6: {
        const _State_6 = _state$2;
        const _arg = _State_6._15;
        const _err_cont$6 = _State_6._14;
        const _cont$6 = _State_6._13;
        const v_candidate$4 = _State_6._12;
        const v_dialog$6 = _State_6._11;
        const v_completed$6 = _State_6._10;
        const v_pending$6 = _State_6._9;
        const v_status$7 = _State_6._8;
        const v_material_review = _State_6._7;
        const v_fetcher$4 = _State_6._6;
        const v_sources = _State_6._5;
        const v_on_submitted$6 = _State_6._4;
        const v_pack_product_path$4 = _State_6._3;
        const v__c_a_n_d_i_d_a_t_e__u_r_l$4 = _State_6._2;
        const bindings$4 = _State_6._1;
        const _cont_param$4 = _State_6._0;
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_arg, [_cont_param$4]);
        let v_current$3;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          v_current$3 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assertCurrentSources"), [v_sources, v_current$3]);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_material_review)) {
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "assertCurrentMaterialReview"), [v_material_review, v_current$3]);
          let _tmp$20;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$20 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$16 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__5(_cont_param$5, bindings$4, v__c_a_n_d_i_d_a_t_e__u_r_l$4, v_pack_product_path$4, v_on_submitted$6, v_fetcher$4, v_status$7, v_pending$6, v_completed$6, v_dialog$6, v_candidate$4, v_current$3, _cont$6, _err_cont$6));
              let _bind$17;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _bind$17 = _ok._0;
              } else {
                const _err$2 = _bind$16;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$17 === undefined) {
                return;
              } else {
                const _Some = _bind$17;
                const _payload = _Some;
                _cont$6(_payload);
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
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
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__5(_payload, bindings$4, v__c_a_n_d_i_d_a_t_e__u_r_l$4, v_pack_product_path$4, v_on_submitted$6, v_fetcher$4, v_status$7, v_pending$6, v_completed$6, v_dialog$6, v_candidate$4, v_current$3, _cont$6, _err_cont$6);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__4(undefined, bindings$4, v__c_a_n_d_i_d_a_t_e__u_r_l$4, v_pack_product_path$4, v_on_submitted$6, v_fetcher$4, v_status$7, v_pending$6, v_completed$6, v_dialog$6, v_candidate$4, v_current$3, _cont$6, _err_cont$6);
          continue _L;
        }
      }
      default: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._15;
        const _cont$7 = _State_7._14;
        const v_candidate$5 = _State_7._13;
        const v_dialog$7 = _State_7._12;
        const v_completed$7 = _State_7._11;
        const v_pending$7 = _State_7._10;
        const v_status$8 = _State_7._9;
        const v_material_review$2 = _State_7._8;
        const v_fetcher$5 = _State_7._7;
        const v_sources$2 = _State_7._6;
        const v_on_submitted$7 = _State_7._5;
        const v_bridge_state = _State_7._4;
        const v_pack_product_path$5 = _State_7._3;
        const v__c_a_n_d_i_d_a_t_e__u_r_l$5 = _State_7._2;
        const bindings$5 = _State_7._1;
        const _cont_param$5 = _State_7._0;
        const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$5, "ok"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$13 = "Could not recheck the selected sources. No candidate was sent.";
          const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$20, [_p$13]);
          let _tmp$21;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$21 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$21);
          let _tmp$22;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$22 = _ok._0;
          } else {
            return _bind$15;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$22));
        }
        const _arg$2 = v_bridge_state.val;
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$5, "json", []);
        let _tmp$20;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$20 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__6(_cont_param$6, bindings$5, v__c_a_n_d_i_d_a_t_e__u_r_l$5, v_pack_product_path$5, v_on_submitted$7, v_sources$2, v_fetcher$5, v_material_review$2, v_status$8, v_pending$7, v_completed$7, v_dialog$7, v_candidate$5, _cont$7, _err_cont$7, _arg$2));
            let _bind$17;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _bind$17 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$17 === undefined) {
              return;
            } else {
              const _Some = _bind$17;
              const _payload = _Some;
              _cont$7(_payload);
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__6(_payload, bindings$5, v__c_a_n_d_i_d_a_t_e__u_r_l$5, v_pack_product_path$5, v_on_submitted$7, v_sources$2, v_fetcher$5, v_material_review$2, v_status$8, v_pending$7, v_completed$7, v_dialog$7, v_candidate$5, _cont$7, _err_cont$7, _arg$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS914(_state) {
  const _State_0 = _state;
  const v_generation = _State_0._3;
  const v_unavailable = _State_0._2;
  const v_refresh_generation = _State_0._1;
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
    const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_generation, v_refresh_generation.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    }
    const _tmp$2 = v_unavailable.val;
    let _tmp$3;
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), 401);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$3, () => {
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), 403);
      return _p$4;
    }))) {
      const _p$4 = "auth";
      _tmp$3 = _p$4;
    } else {
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), 404);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        const _p$5 = "missing";
        _tmp$3 = _p$5;
      } else {
        const _p$5 = "offline";
        _tmp$3 = _p$5;
      }
    }
    const _tmp$4 = _tmp$3;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), () => _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_failure]));
    let _tmp$5;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$5 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$4, _tmp$5]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS915(_state) {
  const _State_0 = _state;
  const v_generation = _State_0._6;
  const v_render = _State_0._5;
  const v_unavailable = _State_0._4;
  const v_refresh_generation = _State_0._3;
  const v_proposal_sources = _State_0._2;
  const v_state = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_generation, v_refresh_generation.val);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  v_state.val = _cont_param;
  v_state.val;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_proposal_sources.val, "clear", []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "capabilities"), "length"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
    const _tmp$2 = v_unavailable.val;
    const _p$4 = "empty";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$4]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, []);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS916(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initialize(bindings) {
  const v__s_n_a_p_s_h_o_t__u_r_l = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__c_a_n_d_i_d_a_t_e__u_r_l = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pack_product_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_element = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_advanced = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_hosted_town = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bridge_access_error = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_slug = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bridge_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fetch_snapshot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lifecycle_for = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_projection_for = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pack_operation_href = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pack_filter = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_subject_card = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_candidate_row = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_candidate_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_install_pack_bridge_panel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_route) => {
    const v_pathname = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_BASE_PATH"), () => {
      const _p$3 = "";
      return _p$3;
    })]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$3 = "\\/$";
    const _p$4 = "";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$3, _p$4]);
    const _p$5 = "";
    const v_base = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "replace", [_tmp$4, _p$5]);
    const _p$6 = "/pack-apps/moontown";
    const v_prefix = _p$6;
    v_pathname.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location"), "pathname"), () => {
      const _p$7 = "/";
      return _p$7;
    })]);
    const v_mount = _M0FP36vectie14moontown_2dweb6bridge11alternative(v_base, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_pathname.val, v_prefix);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
        const _tmp$5 = v_pathname.val;
        const _p$8 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_prefix)}/`;
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "startsWith", [_p$8]);
      }))) {
        return v_prefix;
      } else {
        const _p$8 = "";
        return _p$8;
      }
    });
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4text(v_mount);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_route]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$7 = "^\\/+";
    const _p$8 = "";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_p$7, _p$8]);
    const _p$9 = "";
    const _p$10 = `${_tmp$5}/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "replace", [_tmp$8, _p$9]))}`;
    return _p$10;
  };
  v_pack_product_path.val = _p$2;
  const _p$3 = (v_tag, arg_1, arg_2) => {
    const v_class_name = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
      const _p$4 = "";
      return _p$4;
    });
    const v_text = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
      const _p$4 = "";
      return _p$4;
    });
    const v_node = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createElement", [v_tag]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_class_name)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "className", v_class_name);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_text)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "textContent", v_text);
    }
    return v_node;
  };
  v_element.val = _p$3;
  const _p$4 = (all_args) => {
    const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(all_args, "0");
    const v_children = _M0FP36vectie14moontown_2dweb6bridge4call(all_args, "slice", [1]);
    const _tmp$2 = v_element.val;
    const _p$5 = "details";
    const _p$6 = "town-advanced";
    const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$5, _p$6]);
    const _tmp$3 = v_element.val;
    const _p$7 = "summary";
    const _p$8 = "";
    const _p$9 = `高级 · ${_M0FP36vectie14moontown_2dweb6bridge4text(v_label)}`;
    const v_summary = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$7, _p$8, _p$9]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_summary]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_children])]));
    return v_details;
  };
  v_advanced.val = _M0FP36vectie14moontown_2dweb6bridge8variadic(_p$4);
  const _p$5 = () => {
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_PUBLIC_PLATFORM"), true);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$7 = "^\\/moontown(?:\\/|$)";
      const _p$8 = "";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$7, _p$8]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_BASE_PATH"), () => {
        const _p$9 = "";
        return _p$9;
      })]);
    });
  };
  v_hosted_town.val = _p$5;
  const _p$6 = (v_status) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
    const _p$7 = `Pack Bridge unavailable (${_M0FP36vectie14moontown_2dweb6bridge4text(v_status)})`;
    const v_error = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$7]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_error, "status", v_status);
    return v_error;
  };
  v_bridge_access_error.val = _p$6;
  const _p$7 = (v_value) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_value, () => {
      const _p$8 = "";
      return _p$8;
    })]), "toLowerCase", []);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$8 = "[^a-z0-9]+";
    const _p$9 = "g";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$8, _p$9]);
    const _p$10 = "-";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "replace", [_tmp$4, _p$10]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$11 = "^-+|-+$";
    const _p$12 = "g";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$11, _p$12]);
    const _p$13 = "";
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "replace", [_tmp$7, _p$13]), "slice", [0, 72]), () => {
      const _p$14 = "candidate";
      return _p$14;
    });
  };
  v_slug.val = _p$7;
  const _p$8 = (v_snapshot) => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "capabilities", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "capabilities")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "capabilities") : _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "lifecycles", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "lifecycles")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "lifecycles") : _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "candidates", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "candidates")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "candidates") : _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "projections", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "projections"), "projections")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "projections"), "projections") : _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 4));
  v_bridge_state.val = _p$8;
  const _p$9 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_pack_product_path.val, [v__s_n_a_p_s_h_o_t__u_r_l.val]);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$4 = _tmp$3;
    const _p$10 = "no-store";
    const _tmp$5 = { _0: "cache", _1: _p$10 };
    const _p$11 = "same-origin";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "credentials", _1: _p$11 }], 2))]);
    let _tmp$6;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$6 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3368State__1(_cont_param, v_bridge_access_error, v_bridge_state, _cont, _err_cont));
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
      return _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3368State__1(_payload, v_bridge_access_error, v_bridge_state, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_fetch_snapshot.val = _p$9;
  const _p$10 = (v_state, v_pack_id) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "lifecycles");
    const _p$11 = (v_item) => {
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "pack_id"), v_pack_id);
      return _p$12;
    };
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$11]), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
  };
  v_lifecycle_for.val = _p$10;
  const _p$11 = (v_state, v_pack_id) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections");
    const _p$12 = (v_item) => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "pack_id"), v_pack_id);
      return _p$13;
    };
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$12]), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
  };
  v_projection_for.val = _p$11;
  const _p$12 = (v_pack_id, v_subject_ref, v_operation_id) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams");
    const _tmp$3 = { _0: "subject", _1: v_subject_ref };
    const _tmp$4 = { _0: "operation", _1: v_operation_id };
    const _p$13 = "moontown-pack-bridge";
    const v_query = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "source", _1: _p$13 }], 3))]);
    const _p$14 = `/pack-apps/${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [v_pack_id]))}/?${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(v_query, "toString", []))}`;
    return _p$14;
  };
  v_pack_operation_href.val = _p$12;
  const _p$13 = (v_capability, v_selected, v_on_change) => {
    const _tmp$2 = v_element.val;
    const _p$14 = "label";
    const _p$15 = "pack-layer-filter";
    const v_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$14, _p$15]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "input";
    const v_input = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$16]);
    const _p$17 = "checkbox";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "type", _p$17);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "checked", _M0FP36vectie14moontown_2dweb6bridge4call(v_selected, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id")]));
    const _p$18 = "change";
    const _p$19 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on_change, [_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_input, "checked")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_input, "addEventListener", [_p$18, _p$19]);
    const _tmp$4 = v_element.val;
    const _p$20 = "span";
    const _p$21 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_label, "append", [v_input, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$20, _p$21, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "display_name"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id"))])]);
    return v_label;
  };
  v_pack_filter.val = _p$13;
  const _p$14 = (v_pack, v_subject, v_status, v_selected, v_on_select) => {
    const v_attention = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp$2 = v_element.val;
    const _p$15 = "article";
    const _p$16 = "pack-layer-subject";
    const v_card = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$15, _p$16]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "dataset"), "packId", _M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "pack_id"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "dataset"), "subjectRef", _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "subject_ref"));
    const _tmp$3 = v_element.val;
    const _p$17 = "header";
    const _p$18 = "pack-layer-subject-head";
    const v_heading = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$17, _p$18]);
    const _tmp$4 = v_element.val;
    const _p$19 = "div";
    const v_identity = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$19]);
    const _tmp$5 = v_element.val;
    const _p$20 = "small";
    const _p$21 = "";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$20, _p$21, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "display_name"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "pack_id"))]);
    const _tmp$7 = v_element.val;
    const _p$22 = "h3";
    const _p$23 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_identity, "append", [_tmp$6, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$22, _p$23, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "title"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "subject_ref"))])]);
    const _tmp$8 = v_element.val;
    const _p$24 = "span";
    const _p$25 = `pack-layer-attention ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "attention"), () => {
      const _p$26 = "notice";
      return _p$26;
    }))}`;
    v_attention.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$24, _p$25, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "attention"), () => {
      const _p$26 = "notice";
      return _p$26;
    })]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_heading, "append", [v_identity, v_attention.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_heading]);
    const _tmp$9 = v_element.val;
    const _p$26 = "p";
    const _p$27 = "pack-layer-summary";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$26, _p$27, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "summary"), () => {
      const _p$28 = "暂无摘要。";
      return _p$28;
    })])]);
    const _tmp$10 = v_element.val;
    const _p$28 = "input";
    const v_choose = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$28]);
    const _p$29 = "checkbox";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_choose, "type", _p$29);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_choose, "checked", v_selected);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_choose, "dataset"), "sourceSubject", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "subjectKey"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "subject_ref")]));
    const _p$30 = "change";
    const _p$31 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on_select, [v_choose]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_choose, "addEventListener", [_p$30, _p$31]);
    const _tmp$11 = v_element.val;
    const _p$32 = "label";
    const _p$33 = "pack-layer-filter";
    const v_source_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$32, _p$33]);
    const _tmp$12 = v_element.val;
    const _p$34 = "span";
    const _p$35 = "";
    const _p$36 = "选作资料";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_source_label, "append", [v_choose, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$34, _p$35, _p$36])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_source_label]);
    const _tmp$13 = v_element.val;
    const _p$37 = "div";
    const _p$38 = "pack-layer-meta";
    const v_meta = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$37, _p$38]);
    const _tmp$14 = v_element.val;
    const _p$39 = "span";
    const _p$40 = "";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$39, _p$40, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "schema_id"), () => {
      const _p$41 = "domain-record";
      return _p$41;
    })]);
    const _tmp$16 = v_element.val;
    const _p$41 = "span";
    const _p$42 = "";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$41, _p$42, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "lifecycle_state"), () => {
      const _p$43 = "unknown";
      return _p$43;
    })]);
    const _tmp$18 = v_element.val;
    const _p$43 = "span";
    const _p$44 = "";
    const _p$45 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "evidence_refs"), "length"), () => 0))} evidence`;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_meta, "append", [_tmp$15, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$43, _p$44, _p$45])]);
    const _tmp$19 = v_advanced.val;
    const _p$46 = "来源详情";
    const v_provenance = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$46, v_meta]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_provenance]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "operation_ids")]), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "operation_ids"), "length")))) {
      const _tmp$20 = v_element.val;
      const _p$47 = "div";
      const _p$48 = "pack-layer-actions";
      const v_actions = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$47, _p$48]);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "operation_ids");
      const _p$49 = (v_operation_id) => {
        const _tmp$22 = v_element.val;
        const _p$50 = "a";
        const _p$51 = "pack-layer-action";
        const v_action = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$50, _p$51, v_operation_id]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_action, "href", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pack_operation_href.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "subject_ref"), v_operation_id]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_action, "dataset"), "packOperation", v_operation_id);
        const _p$52 = "click";
        const _p$53 = () => {
          const _p$54 = `Opening ${_M0FP36vectie14moontown_2dweb6bridge4text(v_operation_id)} in ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "display_name"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "pack_id")))}. The pack’s reviewed workflow retains authority.`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_status, "textContent", _p$54);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_action, "addEventListener", [_p$52, _p$53]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [v_action]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "forEach", [_p$49]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_provenance, "append", [v_actions]);
    }
    return v_card;
  };
  v_subject_card.val = _p$14;
  const _p$15 = (v_receipt) => {
    const _tmp$2 = v_element.val;
    const _p$16 = "li";
    const _p$17 = "pack-candidate-row";
    const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$16, _p$17]);
    const _tmp$3 = v_element.val;
    const _p$18 = "div";
    const v_copy = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$18]);
    const _tmp$4 = v_element.val;
    const _p$19 = "strong";
    const _p$20 = "";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$19, _p$20, _M0FP36vectie14moontown_2dweb6bridge3get(v_receipt, "candidate_ref")]);
    const _tmp$6 = v_element.val;
    const _p$21 = "small";
    const _p$22 = "";
    const _p$23 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_receipt, "pack_id"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_receipt, "operation_id"))}`;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_copy, "append", [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$21, _p$22, _p$23])]);
    const _tmp$7 = v_element.val;
    const _p$24 = "span";
    const _p$25 = `candidate-status ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_receipt, "status"))}`;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [v_copy, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$24, _p$25, _M0FP36vectie14moontown_2dweb6bridge3get(v_receipt, "status")])]);
    return v_row;
  };
  v_candidate_row.val = _p$15;
  const _p$16 = (v_state, v_on_submitted, arg_2, arg_3) => {
    const v_sources = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const group_6847 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_fetcher = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_6847, "fetcher"), () => _M0FP36vectie14moontown_2dweb6bridge6global("fetch"));
    const v_material_review = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_6847, "materialReview"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
    const v_question_review = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_6847, "questionReview"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
    const v_change_review = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_6847, "changeReview"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
    const v_vocabulary_review = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_6847, "vocabularyReview"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
    const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_field = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$17 = (v_label_text, v_control, arg_2$2) => {
      const v_hint = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2$2, () => {
        const _p$18 = "";
        return _p$18;
      });
      const _tmp$2 = v_element.val;
      const _p$18 = "label";
      const _p$19 = "pack-candidate-field";
      const v_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$18, _p$19]);
      const _tmp$3 = v_element.val;
      const _p$20 = "span";
      const _p$21 = "";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_label, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$20, _p$21, v_label_text]), v_control]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_hint)) {
        const _tmp$4 = v_element.val;
        const _p$22 = "small";
        const _p$23 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_label, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$22, _p$23, v_hint])]);
      }
      return v_label;
    };
    v_field.val = _p$17;
    const v_busy = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const v_pending = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
    const v_completed = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const v_controls = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _tmp$2 = v_element.val;
    const _p$18 = "dialog";
    const _p$19 = "pack-candidate-dialog";
    const v_dialog = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$18, _p$19]);
    const _tmp$3 = v_element.val;
    const _p$20 = "form";
    const _p$21 = "pack-candidate-form";
    const v_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$20, _p$21]);
    const _p$22 = "dialog";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_form, "method", _p$22);
    const _tmp$4 = v_element.val;
    const _p$23 = "header";
    const v_heading = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$23]);
    const _tmp$5 = v_element.val;
    const _p$24 = "div";
    const v_heading_copy = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$24]);
    const _tmp$6 = v_element.val;
    const _p$25 = "small";
    const _p$26 = "";
    const _p$27 = "2 · 提出问题 → 3 · 提交审阅";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$25, _p$26, _p$27]);
    const _tmp$8 = v_element.val;
    const _p$28 = "h2";
    const _p$29 = "";
    const _p$30 = "整理问题与资料";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_heading_copy, "append", [_tmp$7, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$28, _p$29, _p$30])]);
    const _tmp$9 = v_element.val;
    const _p$31 = "button";
    const _p$32 = "pack-dialog-close";
    const _p$33 = "关闭";
    const v_close = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$31, _p$32, _p$33]);
    const _p$34 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_close, "type", _p$34);
    const _p$35 = "click";
    const _p$36 = () => {
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_busy.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "close", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_close, "addEventListener", [_p$35, _p$36]);
    const _p$37 = "cancel";
    const _p$38 = (v_event) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_busy.val)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "addEventListener", [_p$37, _p$38]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_heading, "append", [v_heading_copy, v_close]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$39 = "select";
    const v_pack_select = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "createElement", [_p$39]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pack_select, "required", true);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "capabilities");
    const _p$40 = (v_capability) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "intake_operation_ids"), "length");
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "filter", [_p$40]);
    const _p$41 = (v_capability) => {
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "intake_operation_ids");
      const _p$42 = (v_operation_id) => {
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$43 = "option";
        const v_option = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "createElement", [_p$43]);
        const _p$44 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id"))}\n${_M0FP36vectie14moontown_2dweb6bridge4text(v_operation_id)}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "value", _p$44);
        const _p$45 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "display_name"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id")))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(v_operation_id)}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "textContent", _p$45);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_pack_select, "append", [v_option]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "forEach", [_p$42]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "forEach", [_p$41]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$42 = "input";
    const v_title = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "createElement", [_p$42]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_title, "required", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_title, "maxLength", 140);
    const _p$43 = "What emerged in MoonTown?";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_title, "placeholder", _p$43);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_question_review)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_title, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_question_review, "question"));
    }
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$44 = "textarea";
    const v_rationale = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "createElement", [_p$44]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_rationale, "required", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_rationale, "maxLength", 2000);
    const _p$45 = "Why this deserves the pack’s reviewed workflow";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_rationale, "placeholder", _p$45);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_material_review)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rationale, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_material_review, "operator_hypothesis"));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vocabulary_review)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rationale, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "operator_hypothesis"));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_question_review)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rationale, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_question_review, "scope"));
    }
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$46 = "input";
    const v_evidence = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "createElement", [_p$46]);
    const _p$47 = "evidence/ref.json, evidence/other.json";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_evidence, "placeholder", _p$47);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$48 = "textarea";
    const v_payload = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "createElement", [_p$48]);
    const _p$49 = "{}";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, "value", _p$49);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, "spellcheck", false);
    const _tmp$17 = v_element.val;
    const _p$50 = "section";
    const _p$51 = "pack-candidate-sources";
    const v_source_fields = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$50, _p$51]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vocabulary_review)) {
      const _tmp$18 = v_element.val;
      const _p$52 = "h3";
      const _p$53 = "";
      const _p$54 = "Reviewed vocabulary discovery";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$52, _p$53, _p$54])]);
      const _tmp$20 = v_element.val;
      const _p$55 = "p";
      const _p$56 = "";
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "lens"), "label"));
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "lens"), "mode"), "toUpperCase", []));
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "lens"), "terms");
      const _p$57 = ", ";
      const _p$58 = `${_tmp$21} · ${_tmp$22}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "join", [_p$57]))}`;
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$55, _p$56, _p$58])]);
      const _tmp$25 = v_element.val;
      const _p$59 = "p";
      const _p$60 = "";
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "lens"), "scope_pack_ids");
      const _p$61 = ", ";
      const _p$62 = `Scope: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "join", [_p$61]))}`;
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$59, _p$60, _p$62])]);
      const _tmp$28 = v_element.val;
      const _p$63 = "p";
      const _p$64 = "";
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$63, _p$64, _M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "interpretation")])]);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "selected_matches");
      const _p$65 = (v_row) => {
        const _tmp$32 = v_element.val;
        const _p$66 = "p";
        const _p$67 = "pack-material-ref";
        const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "pack_id"));
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "subject_ref"));
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "matched_terms");
        const _p$68 = ", ";
        const _p$69 = `${_tmp$33}: ${_tmp$34} · matched ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "join", [_p$68]))}`;
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$66, _p$67, _p$69]);
      };
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "map", [_p$65])]);
      const _tmp$33 = v_element.val;
      const _p$66 = "p";
      const _p$67 = "";
      const _p$68 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "omitted_match_count"))} other matching observations not selected. ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "gaps"), "length"))} unavailable packs.`;
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$66, _p$67, _p$68])]);
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary_review, "gaps");
      const _p$69 = (v_gap) => {
        const _tmp$37 = v_element.val;
        const _p$70 = "p";
        const _p$71 = "pack-question-gap";
        const _p$72 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_gap, "pack_id"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_gap, "message"))}`;
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$70, _p$71, _p$72]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_source_fields, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$19, _tmp$24, _tmp$27, _tmp$29, _tmp$32, _tmp$34, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "map", [_p$69])])]));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_change_review)) {
      const _tmp$18 = v_element.val;
      const _p$52 = "h3";
      const _p$53 = "";
      const _p$54 = "Selected observation changes";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$52, _p$53, _p$54])]);
      const _tmp$20 = v_element.val;
      const _p$55 = "p";
      const _p$56 = "";
      const _p$57 = `Baseline: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_change_review, "baseline_label"))} · saved ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_change_review, "baseline_saved_at"))}`;
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$55, _p$56, _p$57])]);
      const _tmp$22 = v_element.val;
      const _p$58 = "p";
      const _p$59 = "";
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$58, _p$59, _M0FP36vectie14moontown_2dweb6bridge3get(v_change_review, "interpretation")])]);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_change_review, "selected_changes");
      const _p$60 = (v_row) => {
        const _tmp$26 = v_element.val;
        const _p$61 = "p";
        const _p$62 = "pack-material-ref";
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "after"), "pack_id"));
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "after"), "subject_ref"));
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "status"));
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "changed_fields");
        const _p$63 = ", ";
        const _p$64 = `${_tmp$27}: ${_tmp$28} · ${_tmp$29} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "join", [_p$63]))}`;
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$61, _p$62, _p$64]);
        const _tmp$32 = v_element.val;
        const _p$65 = "p";
        const _p$66 = "";
        let _tmp$33;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "before"))) {
          _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "before"), "summary");
        } else {
          const _p$67 = "Not present in the saved projection.";
          _tmp$33 = _p$67;
        }
        const _p$67 = `Before: ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$33)}`;
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$31, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$65, _p$66, _p$67])]);
      };
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "flatMap", [_p$60])]);
      const _tmp$27 = v_element.val;
      const _p$61 = "p";
      const _p$62 = "";
      const _p$63 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_change_review, "omitted_change_count"))} other changed observation(s) not selected. ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_change_review, "gaps"), "length"))} unavailable pack(s).`;
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$61, _p$62, _p$63])]);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(v_change_review, "gaps");
      const _p$64 = (v_gap) => {
        const _tmp$31 = v_element.val;
        const _p$65 = "p";
        const _p$66 = "pack-question-gap";
        const _p$67 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_gap, "pack_id"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_gap, "message"))}`;
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$65, _p$66, _p$67]);
      };
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "map", [_p$64])]);
      const _tmp$32 = v_element.val;
      const _p$65 = "p";
      const _p$66 = "";
      const _p$67 = "Explain why the selected changes deserve investigation. Historical excerpts are unverified baseline data and do not authorize action.";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_source_fields, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$19, _tmp$21, _tmp$23, _tmp$26, _tmp$28, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$65, _p$66, _p$67])])]));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_question_review)) {
      const _tmp$18 = v_element.val;
      const _p$52 = "h3";
      const _p$53 = "";
      const _p$54 = "Reviewed cross-pack question";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$52, _p$53, _p$54])]);
      const _tmp$20 = v_element.val;
      const _p$55 = "p";
      const _p$56 = "";
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$55, _p$56, _M0FP36vectie14moontown_2dweb6bridge3get(v_question_review, "question")])]);
      const _tmp$22 = v_element.val;
      const _p$57 = "p";
      const _p$58 = "";
      const _p$59 = `Scope: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_question_review, "scope"))}`;
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$57, _p$58, _p$59])]);
      const _tmp$24 = v_element.val;
      const _p$60 = "p";
      const _p$61 = "";
      const _p$62 = `Rejection test: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_question_review, "rejection_test"))}`;
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$60, _p$61, _p$62])]);
      const _tmp$26 = v_element.val;
      const _p$63 = "p";
      const _p$64 = "";
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$63, _p$64, _M0FP36vectie14moontown_2dweb6bridge3get(v_question_review, "interpretation")])]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_question_review, "observations");
      const _p$65 = (v_row) => {
        const _tmp$30 = v_element.val;
        const _p$66 = "p";
        const _p$67 = "pack-material-ref";
        const _p$68 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "pack_id"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "subject_ref"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "role"))} · conditions: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "conditions"))}`;
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$66, _p$67, _p$68]);
      };
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "map", [_p$65])]);
      const _tmp$31 = v_element.val;
      const _p$66 = "p";
      const _p$67 = "";
      const _p$68 = "The original question labels stay attached as reviewed context. You can refine the candidate title, rationale and source connections below.";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_source_fields, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$19, _tmp$21, _tmp$23, _tmp$25, _tmp$27, _tmp$30, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$66, _p$67, _p$68])])]));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_material_review)) {
      const _tmp$18 = v_element.val;
      const _p$52 = "h3";
      const _p$53 = "";
      const _p$54 = "Reviewed shared-material group";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$52, _p$53, _p$54]);
      const _tmp$20 = v_element.val;
      const _p$55 = "p";
      const _p$56 = "";
      const _p$57 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_material_review, "pack_id"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_material_review, "evidence_ref"))}`;
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$55, _p$56, _p$57]);
      const _tmp$22 = v_element.val;
      const _p$58 = "p";
      const _p$59 = "";
      const _p$60 = `Operator hypothesis: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_material_review, "operator_hypothesis"))}`;
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$58, _p$59, _p$60]);
      const _tmp$24 = v_element.val;
      const _p$61 = "p";
      const _p$62 = "";
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_material_review, "included_subject_refs");
      const _p$63 = ", ";
      const _p$64 = `Included: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "join", [_p$63]))}`;
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$61, _p$62, _p$64]);
      const _tmp$27 = v_element.val;
      const _p$65 = "p";
      const _p$66 = "";
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(v_material_review, "excluded_subject_refs");
      const _p$67 = ", ";
      const _p$68 = `Excluded: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "join", [_p$67]), () => {
        const _p$69 = "None";
        return _p$69;
      }))}`;
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$65, _p$66, _p$68]);
      const _tmp$30 = v_element.val;
      const _p$69 = "p";
      const _p$70 = "";
      const _p$71 = "Shared material is not independent corroboration. The hypothesis is your interpretation; source excerpts remain unchanged.";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_source_fields, "append", [_tmp$19, _tmp$21, _tmp$23, _tmp$26, _tmp$29, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$69, _p$70, _p$71])]);
    }
    const _p$52 = (v_source, v_index) => {
      const _tmp$18 = v_element.val;
      const _p$53 = "article";
      const v_box = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$53]);
      const _tmp$19 = v_element.val;
      const _p$54 = "textarea";
      const v_note = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$54]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_note, "required", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_note, "maxLength", 2000);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_note, "dataset"), "sourceConnection", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "subjectKey"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "subject_ref")]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_question_review)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_note, "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_question_review, "observations"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "connection"));
      }
      const _tmp$20 = v_element.val;
      const _p$55 = "h3";
      const _p$56 = "";
      const _p$57 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "pack_id"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "title"))}`;
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$55, _p$56, _p$57]);
      const _tmp$22 = v_element.val;
      const _p$58 = "p";
      const _p$59 = "";
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$58, _p$59, _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "summary")]);
      const _tmp$24 = v_element.val;
      const _p$60 = "p";
      const _p$61 = "";
      const _p$62 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "subject_ref"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "lifecycle_state"))} · observed ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "captured_generated_at"))}`;
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$60, _p$61, _p$62]);
      const _tmp$26 = v_element.val;
      const _p$63 = "p";
      const _p$64 = "";
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "evidence_refs");
      const _p$65 = ", ";
      const _p$66 = `Evidence: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "join", [_p$65]), () => {
        const _p$67 = "No evidence refs supplied by this subject";
        return _p$67;
      }))}`;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_box, "append", [_tmp$21, _tmp$23, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$63, _p$64, _p$66])]);
      const _tmp$28 = v_field.val;
      const _p$67 = "这份资料与问题有什么关系？";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_box, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$67, v_note])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_source_fields, "append", [v_box]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "push", [v_note]);
      return v_note;
    };
    const v_connections = _M0FP36vectie14moontown_2dweb6bridge4call(v_sources, "map", [_p$52]);
    const _tmp$18 = v_element.val;
    const _p$53 = "textarea";
    const v_uncertainty = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$53]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_uncertainty, "maxLength", 2000);
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, "length"), 0, ">");
    _M0FP36vectie14moontown_2dweb6bridge3put(v_uncertainty, "required", _p$54);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_uncertainty, "dataset");
    const _p$55 = "true";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "sourceUncertainty", _p$55);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_question_review)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_uncertainty, "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_question_review, "rejection_test"));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, "length"))) {
      const _tmp$20 = v_field.val;
      const _p$56 = "疑点或反证";
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$56, v_uncertainty]);
      const _tmp$22 = v_element.val;
      const _p$57 = "p";
      const _p$58 = "";
      const _p$59 = "引用只是待核实的观察，不代表认可或已接受的知识。";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_source_fields, "append", [_tmp$21, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$57, _p$58, _p$59])]);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "push", [v_pack_select, v_title, v_rationale, v_evidence, v_payload, v_uncertainty]);
    const _tmp$20 = v_element.val;
    const _p$56 = "p";
    const _p$57 = "pack-candidate-form-status";
    v_status.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$56, _p$57]);
    const _tmp$21 = v_element.val;
    const _p$58 = "button";
    const _p$59 = "pack-candidate-submit";
    const _p$60 = "提交审阅";
    const v_submit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$58, _p$59, _p$60]);
    const _p$61 = "submit";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "type", _p$61);
    const _tmp$22 = v_advanced.val;
    const _p$62 = "补充引用与领域参数";
    const _tmp$23 = v_field.val;
    const _p$63 = "Evidence references";
    const _p$64 = "Comma-separated, workspace-relative references.";
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$63, v_evidence, _p$64]);
    const _tmp$25 = v_field.val;
    const _p$65 = "Domain payload (JSON)";
    const _p$66 = "The receiving pack owns this vocabulary.";
    const v_technical = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$62, _tmp$24, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$65, v_payload, _p$66])]);
    const _tmp$26 = v_field.val;
    const _p$67 = "交给哪个领域审阅？";
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$67, v_pack_select]);
    const _tmp$28 = v_field.val;
    const _p$68 = "问题";
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$68, v_title]);
    const _tmp$30 = v_field.val;
    const _p$69 = "为什么值得研究？";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "append", [v_heading, _tmp$27, v_source_fields, _tmp$29, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$69, v_rationale]), v_technical, v_status.val, v_submit]);
    const _p$70 = "submit";
    const _p$71 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_busy.val, () => v_completed.val))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_PUBLIC_PLATFORM"), true);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_p$72, () => {
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_hosted_town.val, []);
        let _tmp$31;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$31 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie14moontown_2dweb6bridge9and__then(_tmp$31, () => {
          const _p$73 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_SCOPE_READY"), false);
          return _p$73;
        }));
      });
      let _tmp$31;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$31 = _ok._0;
      } else {
        return _bind$4;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$31)) {
        const _tmp$32 = v_status.val;
        const _p$73 = "当前是公共展示或账户尚未就绪。请从账户门户进入已授权工作区；没有发送候选。";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "textContent", _p$73);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pack_select, "value");
      const _p$73 = "\n";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$32, "split", [_p$73]);
      let group_14515;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        group_14515 = _ok._0;
      } else {
        return _bind$5;
      }
      const v_pack_id = _M0FP36vectie14moontown_2dweb6bridge3get(group_14515, "0");
      const v_operation_id = _M0FP36vectie14moontown_2dweb6bridge3get(group_14515, "1");
      const v_domain_payload = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
        v_domain_payload.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "value"), () => {
          const _p$74 = "{}";
          return _p$74;
        })]);
        v_domain_payload.val;
        const _p$74 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_domain_payload.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$74, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_domain_payload.val])), () => {
          const _p$75 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_domain_payload.val);
          const _p$76 = "object";
          const _p$77 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$75, _p$76);
          return _p$77;
        }))) {
          const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$75 = "Domain payload must be a JSON object.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$33, [_p$75])));
        }
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      });
      if (_bind$6.$tag === 1) {
        const _Ok = _bind$6;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
        }
      } else {
        const _Err = _bind$6;
        const _failure = _Err._0;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_technical, "open", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), () => {
          const _p$74 = "Invalid domain payload.";
          return _p$74;
        }));
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_slug.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_title, "value")]);
      let _tmp$33;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$33 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4text(_tmp$33);
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []);
      let _tmp$35;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$35 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$35, "toString", [36]);
      let _tmp$36;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$36 = _ok._0;
      } else {
        return _bind$9;
      }
      const _p$74 = `${_tmp$34}-${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$36)}`;
      const v_id = _p$74;
      const _p$75 = "moontown.pack-candidate-intake.v1";
      const _tmp$37 = { _0: "contract_id", _1: _p$75 };
      const _p$76 = `town/candidates/${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}`;
      const _tmp$38 = { _0: "candidate_ref", _1: _p$76 };
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_slug.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_title, "value")]);
      let _tmp$39;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$39 = _ok._0;
      } else {
        return _bind$10;
      }
      const _p$77 = `town/ideas/${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$39)}`;
      const _tmp$40 = { _0: "origin_ref", _1: _p$77 };
      const _tmp$41 = { _0: "target_pack_id", _1: v_pack_id };
      const _tmp$42 = { _0: "intake_operation_id", _1: v_operation_id };
      const _p$78 = "moontown-operator";
      const _tmp$43 = { _0: "submitted_by", _1: _p$78 };
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), []);
      let _tmp$44;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$44 = _ok._0;
      } else {
        return _bind$11;
      }
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$44, "toISOString", []);
      let _tmp$45;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$45 = _ok._0;
      } else {
        return _bind$12;
      }
      const _tmp$46 = { _0: "submitted_at", _1: _tmp$45 };
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_title, "value"), "trim", []);
      let _tmp$47;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$47 = _ok._0;
      } else {
        return _bind$13;
      }
      const _tmp$48 = { _0: "title", _1: _tmp$47 };
      const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_rationale, "value"), "trim", []);
      let _tmp$49;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$49 = _ok._0;
      } else {
        return _bind$14;
      }
      const _tmp$50 = { _0: "rationale", _1: _tmp$49 };
      const _p$79 = "research-evidence";
      const _tmp$51 = { _0: "claim_ceiling", _1: _p$79 };
      const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge3get(v_evidence, "value");
      const _p$80 = ",";
      const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$52, "split", [_p$80]);
      let _tmp$53;
      if (_bind$15.$tag === 1) {
        const _ok = _bind$15;
        _tmp$53 = _ok._0;
      } else {
        return _bind$15;
      }
      const _tmp$54 = _tmp$53;
      const _p$81 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_item, "trim", []);
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$54, "map", [_p$81]);
      let _tmp$55;
      if (_bind$16.$tag === 1) {
        const _ok = _bind$16;
        _tmp$55 = _ok._0;
      } else {
        return _bind$16;
      }
      const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$55, "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
      let _tmp$56;
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _tmp$56 = _ok._0;
      } else {
        return _bind$17;
      }
      const v_candidate = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$37, _tmp$38, _tmp$40, _tmp$41, _tmp$42, _tmp$43, _tmp$46, _tmp$48, _tmp$50, _tmp$51, { _0: "evidence_refs", _1: _tmp$56 }, { _0: "domain_payload", _1: v_domain_payload.val }], 12)));
      const _p$82 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$82)) {
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
          const _p$83 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_title, "value"), "trim", []));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$83, () => {
            const _p$84 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_rationale, "value"), "trim", []));
            return _p$84;
          }), () => {
            const _p$84 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_pack_id);
            return _p$84;
          }), () => {
            const _p$84 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_operation_id);
            return _p$84;
          }))) {
            const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
            const _p$84 = "Choose a destination and describe the idea and rationale.";
            return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$84])));
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, "length"))) {
            const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachSourceContext");
            const _tmp$58 = v_candidate.val;
            const _p$84 = (v_control) => _M0FP36vectie14moontown_2dweb6bridge3get(v_control, "value");
            v_candidate.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_tmp$58, v_sources, _M0FP36vectie14moontown_2dweb6bridge4call(v_connections, "map", [_p$84]), _M0FP36vectie14moontown_2dweb6bridge3get(v_uncertainty, "value")]);
            v_candidate.val;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_material_review)) {
            v_candidate.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachMaterialReview"), [v_candidate.val, v_material_review, v_sources]);
            v_candidate.val;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_question_review)) {
            v_candidate.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachCrossPackQuestion"), [v_candidate.val, v_question_review, v_sources]);
            v_candidate.val;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_change_review)) {
            v_candidate.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachObservationChanges"), [v_candidate.val, v_change_review, v_sources]);
            v_candidate.val;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vocabulary_review)) {
            v_candidate.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "attachVocabularyReview"), [v_candidate.val, v_vocabulary_review, v_sources]);
            v_candidate.val;
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "serializeCandidate"), [v_candidate.val]);
          return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
        });
        if (_bind$18.$tag === 1) {
          const _Ok = _bind$18;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _bind$18;
          const _failure = _Err._0;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"));
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
      } else {
        v_candidate.val = v_pending.val;
        v_candidate.val;
      }
      v_busy.val = true;
      v_busy.val;
      const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "dataset");
      const _p$83 = "true";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "candidateBusy", _p$83);
      const _p$84 = (v_control) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "disabled", true);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_controls, "forEach", [_p$84]);
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _ok._0;
      } else {
        return _bind$18;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "disabled", true);
      const _tmp$58 = v_status.val;
      const _p$85 = "正在提交审阅…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "textContent", _p$85);
      const _defer = () => {
        v_busy.val = false;
        v_busy.val;
        const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog, "dataset");
        const _p$86 = "false";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "candidateBusy", _p$86);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "disabled", v_completed.val);
        let _tmp$60;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_completed.val)) {
          const _p$87 = "已提交审阅";
          _tmp$60 = _p$87;
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending.val)) {
            const _p$87 = "核对并重试";
            _tmp$60 = _p$87;
          } else {
            const _p$87 = "提交审阅";
            _tmp$60 = _p$87;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "textContent", _tmp$60);
        const _p$87 = (v_control) => {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_pending.val]), () => v_completed.val));
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_controls, "forEach", [_p$87]);
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _ok._0;
        } else {
          return _bind$19;
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _p$86 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$86, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_sources, "length")))) {
            const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_pack_product_path.val, [v__s_n_a_p_s_h_o_t__u_r_l.val]);
            let _tmp$59;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$59 = _ok._0;
            } else {
              return _bind$20;
            }
            const _tmp$60 = _tmp$59;
            const _p$87 = "no-store";
            const _tmp$61 = { _0: "cache", _1: _p$87 };
            const _p$88 = "same-origin";
            const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fetcher, [_tmp$60, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$61, { _0: "credentials", _1: _p$88 }], 2))]);
            let _tmp$62;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$62 = _ok._0;
            } else {
              return _bind$21;
            }
            const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$62, (_cont_param) => {
              let _err$2;
              _L$2: {
                const _bind$23 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__7(_cont_param, bindings, v__c_a_n_d_i_d_a_t_e__u_r_l, v_pack_product_path, v_bridge_state, v_on_submitted, v_sources, v_fetcher, v_material_review, v_status, v_pending, v_completed, v_dialog, v_candidate, _cont$2, _err_cont$2));
                let _bind$24;
                if (_bind$23.$tag === 1) {
                  const _ok = _bind$23;
                  _bind$24 = _ok._0;
                } else {
                  const _err$3 = _bind$23;
                  _err$2 = _err$3._0;
                  break _L$2;
                }
                if (_bind$24 === undefined) {
                  return;
                } else {
                  const _Some = _bind$24;
                  const _payload = _Some;
                  _cont$2(_payload);
                  return;
                }
              }
              _err_cont$2(_err$2);
            }, _err_cont$2);
            let _tmp$63;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              _tmp$63 = _ok._0;
            } else {
              return _bind$22;
            }
            const _tmp$64 = _tmp$63;
            if (_tmp$64.$tag === 1) {
              const _Some = _tmp$64;
              const _payload = _Some._0;
              return _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__7(_payload, bindings, v__c_a_n_d_i_d_a_t_e__u_r_l, v_pack_product_path, v_bridge_state, v_on_submitted, v_sources, v_fetcher, v_material_review, v_status, v_pending, v_completed, v_dialog, v_candidate, _cont$2, _err_cont$2));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          } else {
            return _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3708State__3(undefined, bindings, v__c_a_n_d_i_d_a_t_e__u_r_l, v_pack_product_path, v_on_submitted, v_fetcher, v_status, v_pending, v_completed, v_dialog, v_candidate, _cont$2, _err_cont$2));
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$20 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3658State__2(_cont_param, v_status, v_pending, _defer));
            let _tmp$59;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$59 = _ok._0;
            } else {
              const _err$3 = _bind$20;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$60 = _tmp$59;
            if (_tmp$60.$tag === 1) {
              const _Some = _tmp$60;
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
            const _bind$20 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS36519_2adefer__try_2f276(_cont_param, _defer));
            let _tmp$59;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$59 = _ok._0;
            } else {
              const _err$3 = _bind$20;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$60 = _tmp$59;
            if (_tmp$60.$tag === 1) {
              const _Some = _tmp$60;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$20;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _bind$20 = _ok._0;
        } else {
          const _err$2 = _bind$19;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$20 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$20;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS3658State__2(_payload, v_status, v_pending, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS36519_2adefer__try_2f276(_err, _defer));
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "addEventListener", [_p$70, _p$71]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog, "append", [v_form]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "append", [v_dialog]);
    return v_dialog;
  };
  v_candidate_dialog.val = _p$16;
  const _p$17 = () => {
    const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_empty = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_workspace = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_filters = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_subjects = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_propose = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_candidates = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_manual = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_mode = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_mode_content = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_no_intake = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_selected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_proposal_sources = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_selection_initialized = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_refresh_generation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ready = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_explorers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_modes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_resume_pending = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open_candidate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ensure_explorers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_select_mode = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_refresh_explorers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_unavailable = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$18 = () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "dataset"), "candidatePending");
      const _p$19 = "true";
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$19);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$20, () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "dataset"), "candidateBusy");
        const _p$21 = "true";
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$21);
        return _p$22;
      }))) {
        const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "showModal", []);
        }
        return true;
      }
      return false;
    };
    v_resume_pending.val = _p$18;
    const _p$19 = (v_sources, arg_1) => {
      const v_options = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_resume_pending.val, []))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_ready.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$20, () => {
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_PUBLIC_PLATFORM"), true);
        return _p$21;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "capabilities");
      const _p$21 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "intake_operation_ids"), "length");
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "some", [_p$21]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        const _tmp$3 = v_status.val;
        const _p$23 = "资料可浏览，但当前工作区尚无可接收建议的审阅入口。";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$23);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_dialog.val, "remove", []);
      v_dialog.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_candidate_dialog.val, [v_state.val, v_refresh.val, v_sources, v_options]);
      v_dialog.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "showModal", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_open_candidate.val = _p$19;
    const _p$20 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_explorers.val)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createMaterialDiscovery");
      const _tmp$3 = { _0: "resumePending", _1: v_resume_pending.val };
      const _p$21 = (arg_0) => {
        const v_sources = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "sources");
        const v_review = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "review");
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_candidate.val, [v_sources, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "materialReview", _1: v_review }], 1))]);
      };
      const v_discovery = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "onPropose", _1: _p$21 }], 2))]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createCrossPackQuestion");
      const _tmp$5 = { _0: "resumePending", _1: v_resume_pending.val };
      const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_proposal_sources.val, "values", [])])]));
      const _tmp$6 = { _0: "getSelected", _1: _p$22 };
      const _p$23 = (arg_0) => {
        const v_sources = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "sources");
        const v_review = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "review");
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_candidate.val, [v_sources, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "questionReview", _1: v_review }], 1))]);
      };
      const v_question_composer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "onPropose", _1: _p$23 }], 3))]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createObservationChanges");
      const _tmp$8 = { _0: "resumePending", _1: v_resume_pending.val };
      const _p$24 = (arg_0) => {
        const v_sources = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "sources");
        const v_review = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "review");
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_candidate.val, [v_sources, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "changeReview", _1: v_review }], 1))]);
      };
      const v_changes = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "onPropose", _1: _p$24 }], 2))]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createVocabularyExplorer");
      const _tmp$10 = { _0: "resumePending", _1: v_resume_pending.val };
      const _p$25 = (arg_0) => {
        const v_sources = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "sources");
        const v_review = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "review");
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_candidate.val, [v_sources, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "vocabularyReview", _1: v_review }], 1))]);
      };
      const v_vocabulary = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, { _0: "onPropose", _1: _p$25 }], 2))]);
      v_explorers.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "discovery", _1: v_discovery }, { _0: "questionComposer", _1: v_question_composer }, { _0: "changes", _1: v_changes }, { _0: "vocabulary", _1: v_vocabulary }], 4));
      v_explorers.val;
      const _p$26 = "browse";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, v_manual.val]);
      const _p$27 = "vocabulary";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _M0FP36vectie14moontown_2dweb6bridge3get(v_vocabulary, "section")]);
      const _p$28 = "changes";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _M0FP36vectie14moontown_2dweb6bridge3get(v_changes, "section")]);
      const _p$29 = "shared";
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _M0FP36vectie14moontown_2dweb6bridge3get(v_discovery, "section")]);
      const _p$30 = "question";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$11, _tmp$12, _tmp$13, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _M0FP36vectie14moontown_2dweb6bridge3get(v_question_composer, "section")])]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$15 = 0;
      while (true) {
        const _ = _tmp$15;
        if (_ < _bind$4) {
          const item_23731 = _bind$5[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_23731, "0");
          const v_section = _M0FP36vectie14moontown_2dweb6bridge3get(item_23731, "1");
          const _tmp$16 = v_element.val;
          const _p$31 = "div";
          const v_wrapper = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$31]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_wrapper, "dataset"), "packDiscoveryPane", v_key);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_wrapper, "append", [v_section]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_modes.val, "set", [v_key, v_wrapper]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_mode_content.val, "append", [v_wrapper]);
          _tmp$15 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_mode.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_ensure_explorers.val = _p$20;
    const _p$21 = () => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_modes.val);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item_24141 = _bind$5[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_24141, "0");
          const v_wrapper = _M0FP36vectie14moontown_2dweb6bridge3get(item_24141, "1");
          const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _M0FP36vectie14moontown_2dweb6bridge3get(v_mode.val, "value"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_wrapper, "hidden", _p$22);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_select_mode.val = _p$21;
    const _p$22 = () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_explorers.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_explorers.val, "discovery"), "refresh", [v_state.val, v_selected.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_explorers.val, "questionComposer"), "refresh", [v_state.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_explorers.val, "changes"), "refresh", [v_state.val, v_selected.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_explorers.val, "vocabulary"), "refresh", [v_state.val, v_selected.val]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_refresh_explorers.val = _p$22;
    const _p$23 = (v_kind, arg_1) => {
      const v_detail = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
        const _p$24 = "";
        return _p$24;
      });
      v_ready.val = false;
      v_ready.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_workspace.val, "hidden", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_empty.val, "hidden", false);
      v_state.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bridge_state.val, [_M0FP36vectie14moontown_2dweb6bridge11null__value]);
      v_state.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_proposal_sources.val, "clear", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh_explorers.val, []);
      const _p$24 = "公共小镇仅供浏览";
      const _p$25 = "领域资料与提问需要在已授权的个人工作区中使用。登录账户不代表工作区已连接。";
      const _tmp$2 = { _0: "public", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25]) };
      const _p$26 = "请先确认工作区访问权限";
      const _p$27 = "登录已过期或当前账户无权读取这里的领域资料。登录后仍需进入已授权工作区。";
      const _tmp$3 = { _0: "auth", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27]) };
      const _p$28 = "账户连接尚未就绪";
      const _p$29 = "请重新载入页面，或从账户门户进入已授权工作区。";
      const _tmp$4 = { _0: "scope", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29]) };
      const _p$30 = "当前工作区尚未连接领域资料";
      const _p$31 = "资料服务未启用。请进入已配置的工作区；此处没有可提交的操作。";
      const _tmp$5 = { _0: "missing", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31]) };
      const _p$32 = "还没有已连接的领域资料";
      const _p$33 = "当前工作区没有可用的领域模块。连接完成后可在这里选择资料、提出问题。";
      const _tmp$6 = { _0: "empty", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _p$33]) };
      const _p$34 = "暂时无法读取领域资料";
      const _p$35 = "已有草稿仍保留在本页。连接恢复后重试，不会自动发送。";
      const v_copy = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "offline", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35]) }], 6)), _M0FP36vectie14moontown_2dweb6bridge4text(v_kind));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_copy, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _tmp$7 = v_empty.val;
      const _tmp$8 = v_element.val;
      const _p$36 = "p";
      const _p$37 = "pack-layer-summary";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$36, _p$37, _M0FP36vectie14moontown_2dweb6bridge3get(v_copy, _M0FP36vectie14moontown_2dweb6bridge4text(1))])]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_hosted_town.val, []))) {
        const _tmp$9 = v_element.val;
        const _p$38 = "a";
        const _p$39 = "pack-layer-action";
        const _p$40 = "打开账户门户";
        const v_account = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$38, _p$39, _p$40]);
        const _p$41 = "/user/";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_account, "href", _p$41);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_account, "dataset");
        const _p$42 = "true";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "packAccountLink", _p$42);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_empty.val, "append", [v_account]);
      }
      const _p$38 = "public";
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$38);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        const _tmp$9 = v_element.val;
        const _p$40 = "button";
        const _p$41 = "pack-candidate-open";
        let _tmp$10;
        const _p$42 = "scope";
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$42);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
          const _p$44 = "重新载入";
          _tmp$10 = _p$44;
        } else {
          const _p$44 = "重试连接";
          _tmp$10 = _p$44;
        }
        const v_retry = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$40, _p$41, _tmp$10]);
        const _p$44 = "button";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_retry, "type", _p$44);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_retry, "dataset");
        const _p$45 = "true";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "packBridgeRetry", _p$45);
        const _p$46 = "click";
        const _p$47 = () => {
          const _p$48 = "scope";
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$48);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
            return _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location"), "reload", []);
          } else {
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, []);
          }
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_retry, "addEventListener", [_p$46, _p$47]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_empty.val, "append", [v_retry]);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_detail)) {
        const _tmp$9 = v_empty.val;
        const _tmp$10 = v_advanced.val;
        const _p$40 = "连接详情";
        const _tmp$11 = v_element.val;
        const _p$41 = "p";
        const _p$42 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$40, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$41, _p$42, v_detail])])]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_unavailable.val = _p$23;
    const _p$24 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ensure_explorers.val, []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_filters.val, "replaceChildren", []);
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selection_initialized.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "capabilities");
        const _p$26 = (v_capability) => _M0FP36vectie14moontown_2dweb6bridge4call(v_selected.val, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "forEach", [_p$26]);
        v_selection_initialized.val = true;
        v_selection_initialized.val;
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "capabilities");
      const _p$26 = (v_capability) => {
        const _tmp$3 = v_filters.val;
        const _tmp$4 = v_pack_filter.val;
        const _tmp$5 = v_selected.val;
        const _p$27 = (v_pack_id, v_enabled) => {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_enabled)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_selected.val, "add", [v_pack_id]);
          } else {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_selected.val, "delete", [v_pack_id]);
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_capability, _tmp$5, _p$27])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "forEach", [_p$26]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh_explorers.val, []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_subjects.val, "replaceChildren", []);
      const v_count = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "capabilities");
      const _p$27 = (v_capability) => {
        const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_selected.val, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id")]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const v_projection = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_projection_for.val, [v_state.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id")]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_projection, "subjects"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const _p$29 = (v_subject) => {
          const _tmp$5 = v_subjects.val;
          const _tmp$6 = v_subject_card.val;
          const _tmp$7 = v_status.val;
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(v_proposal_sources.val, "has", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "subjectKey"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "subject_ref")])]);
          const _p$30 = (v_choose) => {
            const v_key = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "subjectKey"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_capability, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "subject_ref")]);
            const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_choose, "checked"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_proposal_sources.val, "delete", [v_key]);
            } else {
              const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
                const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_proposal_sources.val, "size"), 12, ">=");
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
                  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
                  const _p$33 = "Choose at most twelve subjects.";
                  return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$33])));
                }
                _M0FP36vectie14moontown_2dweb6bridge4call(v_proposal_sources.val, "set", [v_key, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "captureSubject"), [v_projection, v_subject])]);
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
                _M0FP36vectie14moontown_2dweb6bridge3put(v_choose, "checked", false);
                _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"));
                return _M0FP36vectie14moontown_2dweb6bridge7missing;
              }
            }
            const _tmp$9 = v_propose.val;
            let _tmp$10;
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_proposal_sources.val, "size"))) {
              const _p$32 = `整理问题 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_proposal_sources.val, "size"))} 份资料`;
              _tmp$10 = _p$32;
            } else {
              const _p$32 = "整理问题";
              _tmp$10 = _p$32;
            }
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _tmp$10);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_capability, v_subject, _tmp$7, _tmp$8, _p$30])]);
          v_count.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_count.val, 1);
          v_count.val;
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "forEach", [_p$29]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$27]);
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_count.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        const _tmp$4 = v_subjects.val;
        const _tmp$5 = v_element.val;
        const _p$29 = "p";
        const _p$30 = "pack-layer-empty";
        const _p$31 = "所选领域还没有可浏览的资料。";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$29, _p$30, _p$31])]);
      }
      const _tmp$4 = v_candidates.val;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "candidates");
      const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "slice", [_p$29]), "reverse", []), "map", [v_candidate_row.val])])]));
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "lifecycles");
      const _p$30 = (v_item) => {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "stage");
        const _p$31 = "projecting";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$31);
        return _p$32;
      };
      const v_projecting = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "filter", [_p$30]), "length");
      const _tmp$8 = v_status.val;
      const _p$31 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "capabilities"), "length"))} 个领域 · ${_M0FP36vectie14moontown_2dweb6bridge4text(v_count.val)} 条资料 · ${_M0FP36vectie14moontown_2dweb6bridge4text(v_projecting)} 个已连接`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "textContent", _p$31);
      const _tmp$9 = v_propose.val;
      let _tmp$10;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_proposal_sources.val, "size"))) {
        const _p$32 = `整理问题 · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_proposal_sources.val, "size"))} 份资料`;
        _tmp$10 = _p$32;
      } else {
        const _p$32 = "整理问题";
        _tmp$10 = _p$32;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _tmp$10);
      const _tmp$11 = v_propose.val;
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "capabilities");
      const _p$32 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "intake_operation_ids"), "length");
      const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "some", [_p$32]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "disabled", _p$33);
      const _tmp$13 = v_no_intake.val;
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_propose.val, "disabled"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "hidden", _p$34);
      const _tmp$14 = v_no_intake.val;
      const _p$35 = "当前领域仅提供资料浏览，尚无可接收建议的审阅入口。";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "textContent", _p$35);
      v_ready.val = true;
      v_ready.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_empty.val, "hidden", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_workspace.val, "hidden", false);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_mode.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render.val = _p$24;
    const _p$25 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      v_refresh_generation.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_refresh_generation.val, 1);
      const v_generation = v_refresh_generation.val;
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_PUBLIC_PLATFORM"), true);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        const _tmp$2 = v_unavailable.val;
        const _p$27 = "public";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$27]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_hosted_town.val, []);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_tmp$2, () => {
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_SCOPE_READY"), false);
        return _p$27;
      }))) {
        const _tmp$3 = v_unavailable.val;
        const _p$27 = "scope";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$27]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$3 = v_status.val;
      const _p$27 = "正在检查资料连接…";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _p$27);
      v_ready.val = false;
      v_ready.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_workspace.val, "hidden", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_empty.val, "hidden", true);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_fetch_snapshot.val, []);
        let _tmp$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$4 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
          let _err;
          _L: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5618State__0(_cont_param, v_state, v_proposal_sources, v_refresh_generation, v_unavailable, v_render, v_generation));
            let _bind$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _bind$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$8 === undefined) {
              return;
            } else {
              const _Some = _bind$8;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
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
          return _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5618State__0(_payload, v_state, v_proposal_sources, v_refresh_generation, v_unavailable, v_render, v_generation));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5578State__0(_cont_param, v_refresh_generation, v_unavailable, v_generation));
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
        return _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5578State__0(_payload, v_refresh_generation, v_unavailable, v_generation));
      }
    });
    v_refresh.val = _p$25;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$26 = "[data-pack-bridge-panel]";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$26]))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$3 = v_element.val;
    const _p$27 = "button";
    const _p$28 = "pack-bridge-launch";
    const _p$29 = "";
    const v_launch = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$27, _p$28, _p$29]);
    const _p$30 = "扩展工具（高级）";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "title", _p$30);
    const _p$31 = "aria-label";
    const _p$32 = "扩展工具（高级）";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_launch, "setAttribute", [_p$31, _p$32]);
    const _p$33 = "<svg aria-hidden=\"true\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 3v6m0 6v6M12 3v12m0 4v2M20 3v2m0 6v10M1 9h6v6H1zM9 15h6v4H9zM17 5h6v6h-6z\"/></svg>";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "innerHTML", _p$33);
    const _p$34 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "type", _p$34);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_launch, "dataset");
    const _p$35 = "launch";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "packBridgePanel", _p$35);
    const _tmp$5 = v_element.val;
    const _p$36 = "aside";
    const _p$37 = "pack-bridge-panel";
    const v_panel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$36, _p$37]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_panel, "dataset");
    const _p$38 = "panel";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "packBridgePanel", _p$38);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "hidden", true);
    const _tmp$7 = v_element.val;
    const _p$39 = "header";
    const _p$40 = "pack-bridge-header";
    const v_header = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$39, _p$40]);
    const _tmp$8 = v_element.val;
    const _p$41 = "div";
    const v_header_copy = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$41]);
    const _tmp$9 = v_element.val;
    const _p$42 = "small";
    const _p$43 = "";
    const _p$44 = "研究资料";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$42, _p$43, _p$44]);
    const _tmp$11 = v_element.val;
    const _p$45 = "h2";
    const _p$46 = "";
    const _p$47 = "领域资料";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_header_copy, "append", [_tmp$10, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$45, _p$46, _p$47])]);
    const _tmp$12 = v_element.val;
    const _p$48 = "button";
    const _p$49 = "pack-bridge-close";
    const _p$50 = "关闭";
    const v_close = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$48, _p$49, _p$50]);
    const _p$51 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_close, "type", _p$51);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_header, "append", [v_header_copy, v_close]);
    const _tmp$13 = v_element.val;
    const _p$52 = "p";
    const _p$53 = "pack-bridge-status";
    const _p$54 = "打开后检查当前工作区的资料连接。";
    v_status.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$52, _p$53, _p$54]);
    const _tmp$14 = v_status.val;
    const _p$55 = "role";
    const _p$56 = "status";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "setAttribute", [_p$55, _p$56]);
    const _tmp$15 = v_status.val;
    const _p$57 = "aria-live";
    const _p$58 = "polite";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "setAttribute", [_p$57, _p$58]);
    const _tmp$16 = v_element.val;
    const _p$59 = "section";
    const _p$60 = "pack-layer-empty";
    v_empty.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$59, _p$60]);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_empty.val, "dataset");
    const _p$61 = "true";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "packBridgeEmpty", _p$61);
    const _tmp$18 = v_element.val;
    const _p$62 = "div";
    v_workspace.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$62]);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_workspace.val, "dataset");
    const _p$63 = "true";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "packBridgeWorkspace", _p$63);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_workspace.val, "hidden", true);
    const _tmp$20 = v_element.val;
    const _p$64 = "div";
    const _p$65 = "pack-layer-filters";
    v_filters.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$64, _p$65]);
    const _tmp$21 = v_element.val;
    const _p$66 = "section";
    const _p$67 = "pack-layer-subjects";
    v_subjects.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$66, _p$67]);
    const _tmp$22 = v_element.val;
    const _p$68 = "header";
    const _p$69 = "pack-candidates-heading";
    const v_candidates_heading = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$68, _p$69]);
    const _tmp$23 = v_element.val;
    const _p$70 = "h3";
    const _p$71 = "";
    const _p$72 = "最近提交";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_candidates_heading, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$70, _p$71, _p$72])]);
    const _tmp$24 = v_element.val;
    const _p$73 = "button";
    const _p$74 = "pack-candidate-open";
    const _p$75 = "整理问题";
    v_propose.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$73, _p$74, _p$75]);
    const _tmp$25 = v_propose.val;
    const _p$76 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "type", _p$76);
    const _tmp$26 = v_element.val;
    const _p$77 = "ul";
    const _p$78 = "pack-candidate-list";
    v_candidates.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$77, _p$78]);
    const _tmp$27 = v_element.val;
    const _p$79 = "div";
    v_manual.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$79]);
    const _tmp$28 = v_manual.val;
    const _tmp$29 = v_element.val;
    const _p$80 = "p";
    const _p$81 = "pack-layer-summary";
    const _p$82 = "选择要引用的资料，再整理问题。提交只进入审阅，不自动执行。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$80, _p$81, _p$82]), v_subjects.val, v_propose.val]);
    const _tmp$30 = v_element.val;
    const _p$83 = "label";
    const _p$84 = "pack-candidate-field";
    const v_mode_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$83, _p$84]);
    const _tmp$31 = v_element.val;
    const _p$85 = "select";
    v_mode.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$85]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mode.val, "dataset");
    const _p$86 = "true";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "packDiscoveryMode", _p$86);
    const _tmp$33 = v_mode.val;
    const _p$87 = "aria-label";
    const _p$88 = "选择资料方式";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "setAttribute", [_p$87, _p$88]);
    const _p$89 = "browse";
    const _p$90 = "浏览资料";
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$89, _p$90]);
    const _p$91 = "vocabulary";
    const _p$92 = "相关词";
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$91, _p$92]);
    const _p$93 = "changes";
    const _p$94 = "查看变化";
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$93, _p$94]);
    const _p$95 = "shared";
    const _p$96 = "相同来源";
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$95, _p$96]);
    const _p$97 = "question";
    const _p$98 = "跨领域问题";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$34, _tmp$35, _tmp$36, _tmp$37, _M0FP36vectie14moontown_2dweb6bridge4list([_p$97, _p$98])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$38 = 0;
    while (true) {
      const _ = _tmp$38;
      if (_ < _bind$4) {
        const item_21206 = _bind$5[_];
        const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(item_21206, "0");
        const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_21206, "1");
        const _tmp$39 = v_element.val;
        const _p$99 = "option";
        const _p$100 = "";
        const v_option = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$99, _p$100, v_label]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "value", v_value);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_mode.val, "append", [v_option]);
        _tmp$38 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$39 = v_mode.val;
    const _p$99 = "browse";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "value", _p$99);
    const _tmp$40 = v_element.val;
    const _p$100 = "span";
    const _p$101 = "";
    const _p$102 = "1 · 选择资料";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_mode_label, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$100, _p$101, _p$102]), v_mode.val]);
    const _tmp$41 = v_element.val;
    const _p$103 = "div";
    v_mode_content.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$103]);
    const _tmp$42 = v_advanced.val;
    const _p$104 = "提交记录";
    const v_submitted = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$104, v_candidates_heading, v_candidates.val]);
    const _tmp$43 = v_element.val;
    const _p$105 = "p";
    const _p$106 = "pack-layer-summary";
    v_no_intake.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$105, _p$106]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_no_intake.val, "hidden", true);
    const _tmp$44 = v_workspace.val;
    const _tmp$45 = v_advanced.val;
    const _p$107 = "资料范围";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "append", [v_mode_label, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$107, v_filters.val]), v_no_intake.val, v_mode_content.val, v_submitted]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_panel, "append", [v_header, v_status.val, v_empty.val, v_workspace.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "append", [v_launch, v_panel]);
    v_state.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bridge_state.val, [_M0FP36vectie14moontown_2dweb6bridge11null__value]);
    v_selected.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    v_proposal_sources.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    v_selection_initialized.val = false;
    v_dialog.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_refresh_generation.val = 0;
    v_ready.val = false;
    v_explorers.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_modes.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _tmp$46 = v_mode.val;
    const _p$108 = "change";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "addEventListener", [_p$108, v_select_mode.val]);
    const _p$109 = "click";
    const _p$110 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "hidden", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "hidden", true);
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(v_close, "focus", []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_refresh.val, []);
      let _tmp$47;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$47 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$47, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5948State__0(_cont_param));
          let _tmp$48;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$48 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$49 = _tmp$48;
          if (_tmp$49.$tag === 1) {
            const _Some = _tmp$49;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$48;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$48 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$49 = _tmp$48;
      if (_tmp$49.$tag === 1) {
        const _Some = _tmp$49;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb23pack__bridge__panel__js65_24vectie_2fmoontown_2dweb_2fpack__bridge__panel__js_2einitializeL5StateS5948State__0(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(v_launch, "addEventListener", [_p$109, _p$110]);
    const _p$111 = "click";
    const _p$112 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "hidden", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "hidden", false);
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$113 = "#account-pack-tools-open";
      const v_origin = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "querySelector", [_p$113]), () => {
        const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$114 = "#town-pack-tools-open";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "querySelector", [_p$114]);
      }), () => v_launch);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_origin, "focus", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_close, "addEventListener", [_p$111, _p$112]);
    const _tmp$47 = v_propose.val;
    const _p$113 = "click";
    const _p$114 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_candidate.val, [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_proposal_sources.val, "values", [])])]))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "addEventListener", [_p$113, _p$114]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_install_pack_bridge_panel.val = _p$17;
  const _p$18 = "/api/pack-bridge";
  v__s_n_a_p_s_h_o_t__u_r_l.val = _p$18;
  const _p$19 = "/api/pack-bridge/candidates";
  v__c_a_n_d_i_d_a_t_e__u_r_l.val = _p$19;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "packProductPath", _1: v_pack_product_path.val }, { _0: "candidateDialog", _1: v_candidate_dialog.val }, { _0: "installPackBridgePanel", _1: v_install_pack_bridge_panel.val }], 3));
}

const townModule = _M0FP36vectie14moontown_2dweb23pack__bridge__panel__js10initialize({"captureSubject": townImport0["captureSubject"], "subjectKey": townImport0["subjectKey"], "assertCurrentSources": townImport0["assertCurrentSources"], "attachSourceContext": townImport0["attachSourceContext"], "serializeCandidate": townImport0["serializeCandidate"], "assertCurrentMaterialReview": townImport1["assertCurrentMaterialReview"], "attachMaterialReview": townImport1["attachMaterialReview"], "createMaterialDiscovery": townImport2["createMaterialDiscovery"], "attachCrossPackQuestion": townImport3["attachCrossPackQuestion"], "createCrossPackQuestion": townImport4["createCrossPackQuestion"], "attachObservationChanges": townImport5["attachObservationChanges"], "createObservationChanges": townImport6["createObservationChanges"], "attachVocabularyReview": townImport7["attachVocabularyReview"], "createVocabularyExplorer": townImport8["createVocabularyExplorer"]});
export const packProductPath = townModule["packProductPath"];
export const candidateDialog = townModule["candidateDialog"];
export const installPackBridgePanel = townModule["installPackBridgePanel"];
