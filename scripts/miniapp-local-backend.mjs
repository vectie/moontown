#!/usr/bin/env node
// Generated from src/ui/town-web/miniapp_local_backend_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:fs"
import * as townImport1 from "node:http"
import * as townImport2 from "node:os"
import * as townImport3 from "node:path"
import * as townImport4 from "node:url"
import * as townImport5 from "./miniapp-session-retention.mjs"
import * as townImport6 from "./miniapp-review-packet.mjs"
import * as townImport7 from "./miniapp-conversation-search.mjs"
import * as townImport8 from "./miniapp-run-inbox.mjs"
import * as townImport9 from "./miniapp-building-profile.mjs"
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
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3428State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3428State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3428State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3428State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__9.prototype.$tag = 9;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4039State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4039State__10.prototype.$tag = 10;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4039State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4039State__11.prototype.$tag = 11;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__2.prototype.$tag = 2;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3508State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3508State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3468State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3468State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3848State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3848State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS7498State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS7498State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS7638State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS7638State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item) : f();
}
function _M0FP36vectie14moontown_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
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
function _M0FP36vectie14moontown_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moontown_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS902(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_save_state = _State_0._5;
      const v_load_state = _State_0._4;
      const v_route_request = _State_0._3;
      const v_create_server = _State_0._2;
      const v_initial_state = _State_0._1;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "initialState", _1: v_initial_state.val }, { _0: "createServer", _1: v_create_server.val }, { _0: "routeRequest", _1: v_route_request.val }, { _0: "loadState", _1: v_load_state.val }, { _0: "saveState", _1: v_save_state.val }], 5))));
    } else {
      const _State_1 = _state$2;
      const v_save_state = _State_1._5;
      const v_load_state = _State_1._4;
      const v_route_request = _State_1._3;
      const v_create_server = _State_1._2;
      const v_initial_state = _State_1._1;
      _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3428State__0(undefined, v_initial_state, v_create_server, v_route_request, v_load_state, v_save_state);
      continue;
    }
  }
}
function _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS903(_state) {
  const _State_0 = _state;
  const v_res = _State_0._2;
  const v_send_json = _State_0._1;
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
    const _tmp$2 = v_send_json.val;
    const _tmp$3 = { _0: "ok", _1: false };
    const _p$2 = "server-error";
    const _tmp$4 = { _0: "kind", _1: _p$2 };
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_failure, () => _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"))) ? _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message") : _failure]);
    let _tmp$5;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$5 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [v_res, 500, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "error", _1: _tmp$5 }], 3))]);
    let _tmp$6;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$6 = _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS904(_state) {
  const _State_0 = _state;
  const v_url = _State_0._8;
  const v_res = _State_0._7;
  const v_req = _State_0._6;
  const v_persist_state = _State_0._5;
  const v_state = _State_0._4;
  const v_send_json = _State_0._3;
  const v_route_request = _State_0._2;
  const v_should_persist = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_route_request.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_req, "method"), () => {
    const _p$2 = "GET";
    return _p$2;
  }), v_url.val, _cont_param, _M0FP36vectie14moontown_2dweb6bridge3get(v_req, "headers")]);
  let v_response;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_response = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(v_persist_state, () => _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_should_persist.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_req, "method"), () => {
    const _p$2 = "GET";
    return _p$2;
  }), _M0FP36vectie14moontown_2dweb6bridge3get(v_url.val, "pathname"), v_response]));
  let _tmp$2;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$2 = _ok._0;
  } else {
    return _bind$4;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$2)) {
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_persist_state, [v_state]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "headers"))) {
    const _p$2 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "body"));
    const _p$3 = "string";
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$2, _p$3);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$4, () => {
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "isBuffer", [_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "body")]);
      let _tmp$3;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$3 = _ok._0;
      } else {
        return _bind$6;
      }
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3);
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$5);
    });
    let v_is_json;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_is_json = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status");
    const object_5071 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    let _tmp$5;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_is_json)) {
      const _p$5 = "application/json; charset=utf-8";
      _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$5 }], 1));
    } else {
      _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "assign", [object_5071, _tmp$5]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5071, _M0FP36vectie14moontown_2dweb6bridge3get(v_response, "headers")]);
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_res, "writeHead", [_tmp$3, object_5071]);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      return _bind$6;
    }
    let _tmp$6;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_is_json)) {
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "body")]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$6 = _ok._0;
      } else {
        return _bind$7;
      }
    } else {
      _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_response, "body");
    }
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_res, "end", [_tmp$6]);
    let _tmp$7;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$7 = _ok._0;
    } else {
      return _bind$7;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_send_json.val, [v_res, _M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"), _M0FP36vectie14moontown_2dweb6bridge3get(v_response, "body")]);
  let _tmp$3;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$3 = _ok._0;
  } else {
    return _bind$5;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
}
function _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS905(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "concat", [_cont_param]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$3 = _tmp$2;
  const _p$2 = "utf8";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "toString", [_p$2]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "trim", []);
  let v_text;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    v_text = _ok._0;
  } else {
    return _bind$5;
  }
  const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_text);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
  }
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [v_text])));
  if (_bind$6.$tag === 1) {
    const _Ok = _bind$6;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_user_b_search = _State_0._15;
        const v_user_b_login = _State_0._14;
        const v_published = _State_0._13;
        const v_shared_visible = _State_0._12;
        const v_shared = _State_0._11;
        const v_archived_hidden = _State_0._10;
        const v_archived = _State_0._9;
        const v_archive_created = _State_0._8;
        const v_created = _State_0._7;
        const v_snapshot_response = _State_0._6;
        const v_login = _State_0._5;
        const v_smoke_building_id = _State_0._4;
        const v_effective_state_path = _State_0._3;
        const v_port = _State_0._2;
        const v_load_state = _State_0._1;
        const _cont_param = _State_0._0;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_load_state.val, [v_effective_state_path]);
        let v_reloaded;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_reloaded = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_reloaded, "buildings");
        const _p$2 = (v_item) => {
          const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_smoke_building_id);
          return _p$3;
        };
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "some", [_p$2]);
        let v_persisted;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          v_persisted = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_user_b_search, "results");
        const _p$3 = (v_item) => {
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_smoke_building_id);
          return _p$4;
        };
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "some", [_p$3]);
        let v_discoverable;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_discoverable = _ok._0;
        } else {
          return _bind$5;
        }
        const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_login, "ok"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$4, () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot_response, "ok"));
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_created, "ok"));
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_archive_created, "ok"));
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_archived, "ok"));
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_archived_hidden);
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_shared, "ok"));
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_shared_visible);
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_published, "ok"));
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_user_b_login, "ok"));
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_discoverable);
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ok"));
          return _p$5;
        }), () => {
          const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_persisted);
          return _p$5;
        }))) {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$5 = "miniapp local backend smoke failed";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$5, [_p$5]);
          let _tmp$6;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$6 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$6);
          let _tmp$7;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$7 = _ok._0;
          } else {
            return _bind$7;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p$5 = `miniapp-local-backend-smoke=ok port=${_M0FP36vectie14moontown_2dweb6bridge4text(v_port)} buildings=${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot_response, "buildings"), "length"))} created=${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_created, "building"), "id"))} archived=${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_archived, "building"), "id"))} archivedHidden=${_M0FP36vectie14moontown_2dweb6bridge4text(v_archived_hidden)} shared=${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_shared, "building"), "id"))} sharedVisible=${_M0FP36vectie14moontown_2dweb6bridge4text(v_shared_visible)} published=${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_published, "building"), "id"))} discoverable=${_M0FP36vectie14moontown_2dweb6bridge4text(v_discoverable)} persisted=${_M0FP36vectie14moontown_2dweb6bridge4text(v_persisted)} run=${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "run"), "id"))}`;
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "log", [_p$5]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._19;
        const _cont = _State_1._18;
        const v_user_b_login$2 = _State_1._17;
        const v_published$2 = _State_1._16;
        const v_shared_visible$2 = _State_1._15;
        const v_shared$2 = _State_1._14;
        const v_archived_hidden$2 = _State_1._13;
        const v_archived$2 = _State_1._12;
        const v_archive_created$2 = _State_1._11;
        const v_created$2 = _State_1._10;
        const v_snapshot_response$2 = _State_1._9;
        const v_session_id = _State_1._8;
        const v_login$2 = _State_1._7;
        const v_base = _State_1._6;
        const v_smoke_building_id$2 = _State_1._5;
        const v_effective_state_path$2 = _State_1._4;
        const v_port$2 = _State_1._3;
        const v_post = _State_1._2;
        const v_load_state$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _tmp$6 = v_post.val;
        const _p$6 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base)}/miniapp/buildings/query`;
        const _tmp$7 = { _0: "sessionId", _1: v_session_id };
        const _p$7 = "private-lab";
        const _tmp$8 = { _0: "buildingId", _1: _p$7 };
        const _p$8 = "thread-private-lab";
        const _tmp$9 = { _0: "threadId", _1: _p$8 };
        const _p$9 = "run-smoke-chat";
        const _tmp$10 = { _0: "runId", _1: _p$9 };
        const _p$10 = "msg-smoke-chat";
        const _tmp$11 = { _0: "messageId", _1: _p$10 };
        const _p$11 = "Smoke test chat.";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$6, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "body", _1: _p$11 }], 6))]);
        let _tmp$12;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$12 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__0(_cont_param$3, v_load_state$2, v_port$2, v_effective_state_path$2, v_smoke_building_id$2, v_login$2, v_snapshot_response$2, v_created$2, v_archive_created$2, v_archived$2, v_archived_hidden$2, v_shared$2, v_shared_visible$2, v_published$2, v_user_b_login$2, _cont_param$2));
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
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$13;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$13 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$14 = _tmp$13;
        if (_tmp$14.$tag === 1) {
          const _Some = _tmp$14;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__0(_payload, v_load_state$2, v_port$2, v_effective_state_path$2, v_smoke_building_id$2, v_login$2, v_snapshot_response$2, v_created$2, v_archive_created$2, v_archived$2, v_archived_hidden$2, v_shared$2, v_shared_visible$2, v_published$2, v_user_b_login$2, _cont_param$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._19;
        const _cont$2 = _State_2._18;
        const v_published$3 = _State_2._17;
        const v_shared_visible$3 = _State_2._16;
        const v_shared$3 = _State_2._15;
        const v_archived_hidden$3 = _State_2._14;
        const v_archived$3 = _State_2._13;
        const v_archive_created$3 = _State_2._12;
        const v_created$3 = _State_2._11;
        const v_snapshot_response$3 = _State_2._10;
        const v_session_id$2 = _State_2._9;
        const v_login$3 = _State_2._8;
        const v_base$2 = _State_2._7;
        const v_smoke_building_id$3 = _State_2._6;
        const v_effective_state_path$3 = _State_2._5;
        const v_port$3 = _State_2._4;
        const v_post$2 = _State_2._3;
        const v_get = _State_2._2;
        const v_load_state$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        const _tmp$15 = v_get.val;
        const _p$12 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$2)}/miniapp/buildings/search?query=smoke`;
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_p$12, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x-miniapp-session", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$3, "session"), "id") }], 1))]);
        let _tmp$16;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$16 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$16, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$11 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__1(_cont_param$4, v_load_state$3, v_post$2, v_port$3, v_effective_state_path$3, v_smoke_building_id$3, v_base$2, v_login$3, v_session_id$2, v_snapshot_response$3, v_created$3, v_archive_created$3, v_archived$3, v_archived_hidden$3, v_shared$3, v_shared_visible$3, v_published$3, _cont_param$3, _cont$2, _err_cont$2));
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
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$17;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$17 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__1(_payload, v_load_state$3, v_post$2, v_port$3, v_effective_state_path$3, v_smoke_building_id$3, v_base$2, v_login$3, v_session_id$2, v_snapshot_response$3, v_created$3, v_archive_created$3, v_archived$3, v_archived_hidden$3, v_shared$3, v_shared_visible$3, v_published$3, _cont_param$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._18;
        const _cont$3 = _State_3._17;
        const v_shared_visible$4 = _State_3._16;
        const v_shared$4 = _State_3._15;
        const v_archived_hidden$4 = _State_3._14;
        const v_archived$4 = _State_3._13;
        const v_archive_created$4 = _State_3._12;
        const v_created$4 = _State_3._11;
        const v_snapshot_response$4 = _State_3._10;
        const v_session_id$3 = _State_3._9;
        const v_login$4 = _State_3._8;
        const v_base$3 = _State_3._7;
        const v_smoke_building_id$4 = _State_3._6;
        const v_effective_state_path$4 = _State_3._5;
        const v_port$4 = _State_3._4;
        const v_post$3 = _State_3._3;
        const v_get$2 = _State_3._2;
        const v_load_state$4 = _State_3._1;
        const _cont_param$4 = _State_3._0;
        const _tmp$19 = v_post$3.val;
        const _p$13 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$3)}/miniapp/auth/dev-login`;
        const _p$14 = "user-b";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$19, [_p$13, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "userId", _1: _p$14 }], 1))]);
        let _tmp$20;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$20 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$13 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__2(_cont_param$5, v_load_state$4, v_get$2, v_post$3, v_port$4, v_effective_state_path$4, v_smoke_building_id$4, v_base$3, v_login$4, v_session_id$3, v_snapshot_response$4, v_created$4, v_archive_created$4, v_archived$4, v_archived_hidden$4, v_shared$4, v_shared_visible$4, _cont_param$4, _cont$3, _err_cont$3));
            let _bind$14;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _bind$14 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$14 === undefined) {
              return;
            } else {
              const _Some = _bind$14;
              const _payload = _Some;
              _cont$3(_payload);
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$21;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$21 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__2(_payload, v_load_state$4, v_get$2, v_post$3, v_port$4, v_effective_state_path$4, v_smoke_building_id$4, v_base$3, v_login$4, v_session_id$3, v_snapshot_response$4, v_created$4, v_archive_created$4, v_archived$4, v_archived_hidden$4, v_shared$4, v_shared_visible$4, _cont_param$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._17;
        const _cont$4 = _State_4._16;
        const v_shared$5 = _State_4._15;
        const v_archived_hidden$5 = _State_4._14;
        const v_archived$5 = _State_4._13;
        const v_archive_created$5 = _State_4._12;
        const v_created$5 = _State_4._11;
        const v_snapshot_response$5 = _State_4._10;
        const v_session_id$4 = _State_4._9;
        const v_login$5 = _State_4._8;
        const v_base$4 = _State_4._7;
        const v_smoke_building_id$5 = _State_4._6;
        const v_effective_state_path$5 = _State_4._5;
        const v_port$5 = _State_4._4;
        const v_post$4 = _State_4._3;
        const v_get$3 = _State_4._2;
        const v_load_state$5 = _State_4._1;
        const _cont_param$5 = _State_4._0;
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$5, "buildings");
        const _p$15 = (v_item) => {
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_smoke_building_id$5);
          return _p$16;
        };
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "some", [_p$15]);
        let v_shared_visible$5;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          v_shared_visible$5 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$24 = v_post$4.val;
        const _p$16 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$4)}/miniapp/buildings/publish`;
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$24, [_p$16, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sessionId", _1: v_session_id$4 }, { _0: "buildingId", _1: v_smoke_building_id$5 }], 2))]);
        let _tmp$25;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$25 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$25, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__3(_cont_param$6, v_load_state$5, v_get$3, v_post$4, v_port$5, v_effective_state_path$5, v_smoke_building_id$5, v_base$4, v_login$5, v_session_id$4, v_snapshot_response$5, v_created$5, v_archive_created$5, v_archived$5, v_archived_hidden$5, v_shared$5, v_shared_visible$5, _cont$4, _err_cont$4));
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
              _cont$4(_payload);
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$26;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$26 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$27 = _tmp$26;
        if (_tmp$27.$tag === 1) {
          const _Some = _tmp$27;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__3(_payload, v_load_state$5, v_get$3, v_post$4, v_port$5, v_effective_state_path$5, v_smoke_building_id$5, v_base$4, v_login$5, v_session_id$4, v_snapshot_response$5, v_created$5, v_archive_created$5, v_archived$5, v_archived_hidden$5, v_shared$5, v_shared_visible$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._16;
        const _cont$5 = _State_5._15;
        const v_archived_hidden$6 = _State_5._14;
        const v_archived$6 = _State_5._13;
        const v_archive_created$6 = _State_5._12;
        const v_created$6 = _State_5._11;
        const v_snapshot_response$6 = _State_5._10;
        const v_session_id$5 = _State_5._9;
        const v_login$6 = _State_5._8;
        const v_base$5 = _State_5._7;
        const v_smoke_building_id$6 = _State_5._6;
        const v_effective_state_path$6 = _State_5._5;
        const v_port$6 = _State_5._4;
        const v_post$5 = _State_5._3;
        const v_get$4 = _State_5._2;
        const v_load_state$6 = _State_5._1;
        const _cont_param$6 = _State_5._0;
        const _tmp$28 = v_get$4.val;
        const _p$17 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$5)}/miniapp/town/snapshot?userId=user-b`;
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$28, [_p$17]);
        let _tmp$29;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$29 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$29, (_cont_param$7) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__4(_cont_param$7, v_load_state$6, v_get$4, v_post$5, v_port$6, v_effective_state_path$6, v_smoke_building_id$6, v_base$5, v_login$6, v_session_id$5, v_snapshot_response$6, v_created$6, v_archive_created$6, v_archived$6, v_archived_hidden$6, _cont_param$6, _cont$5, _err_cont$5));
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
              _cont$5(_payload);
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$30;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$30 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$31 = _tmp$30;
        if (_tmp$31.$tag === 1) {
          const _Some = _tmp$31;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__4(_payload, v_load_state$6, v_get$4, v_post$5, v_port$6, v_effective_state_path$6, v_smoke_building_id$6, v_base$5, v_login$6, v_session_id$5, v_snapshot_response$6, v_created$6, v_archive_created$6, v_archived$6, v_archived_hidden$6, _cont_param$6, _cont$5, _err_cont$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._16;
        const _cont$6 = _State_6._15;
        const v_archived$7 = _State_6._14;
        const v_archive_created$7 = _State_6._13;
        const v_created$7 = _State_6._12;
        const v_snapshot_response$7 = _State_6._11;
        const v_session_id$6 = _State_6._10;
        const v_login$7 = _State_6._9;
        const v_base$6 = _State_6._8;
        const v_archive_building_id = _State_6._7;
        const v_smoke_building_id$7 = _State_6._6;
        const v_effective_state_path$7 = _State_6._5;
        const v_port$7 = _State_6._4;
        const v_post$6 = _State_6._3;
        const v_get$5 = _State_6._2;
        const v_load_state$7 = _State_6._1;
        const _cont_param$7 = _State_6._0;
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$7, "buildings");
        const _p$18 = (v_item) => {
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_archive_building_id);
          return _p$19;
        };
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$32, "some", [_p$18]);
        let _tmp$33;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$33 = _ok._0;
        } else {
          return _bind$18;
        }
        const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$33);
        const v_archived_hidden$7 = _p$19;
        const _tmp$34 = v_post$6.val;
        const _p$20 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$6)}/miniapp/buildings/share`;
        const _tmp$35 = { _0: "sessionId", _1: v_session_id$6 };
        const _tmp$36 = { _0: "buildingId", _1: v_smoke_building_id$7 };
        const _p$21 = "user-b";
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$34, [_p$20, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$35, _tmp$36, { _0: "targetUserId", _1: _p$21 }], 3))]);
        let _tmp$37;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$37 = _ok._0;
        } else {
          return _bind$19;
        }
        const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$37, (_cont_param$8) => {
          let _err;
          _L$2: {
            const _bind$21 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__5(_cont_param$8, v_load_state$7, v_get$5, v_post$6, v_port$7, v_effective_state_path$7, v_smoke_building_id$7, v_base$6, v_login$7, v_session_id$6, v_snapshot_response$7, v_created$7, v_archive_created$7, v_archived$7, v_archived_hidden$7, _cont$6, _err_cont$6));
            let _bind$22;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _bind$22 = _ok._0;
            } else {
              const _err$2 = _bind$21;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$22 === undefined) {
              return;
            } else {
              const _Some = _bind$22;
              const _payload = _Some;
              _cont$6(_payload);
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$38;
        if (_bind$20.$tag === 1) {
          const _ok = _bind$20;
          _tmp$38 = _ok._0;
        } else {
          return _bind$20;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__5(_payload, v_load_state$7, v_get$5, v_post$6, v_port$7, v_effective_state_path$7, v_smoke_building_id$7, v_base$6, v_login$7, v_session_id$6, v_snapshot_response$7, v_created$7, v_archive_created$7, v_archived$7, v_archived_hidden$7, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._15;
        const _cont$7 = _State_7._14;
        const v_archive_created$8 = _State_7._13;
        const v_created$8 = _State_7._12;
        const v_snapshot_response$8 = _State_7._11;
        const v_session_id$7 = _State_7._10;
        const v_login$8 = _State_7._9;
        const v_base$7 = _State_7._8;
        const v_archive_building_id$2 = _State_7._7;
        const v_smoke_building_id$8 = _State_7._6;
        const v_effective_state_path$8 = _State_7._5;
        const v_port$8 = _State_7._4;
        const v_post$7 = _State_7._3;
        const v_get$6 = _State_7._2;
        const v_load_state$8 = _State_7._1;
        const _cont_param$8 = _State_7._0;
        const _tmp$40 = v_get$6.val;
        const _p$22 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$7)}/miniapp/town/snapshot`;
        const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$40, [_p$22, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x-miniapp-session", _1: v_session_id$7 }], 1))]);
        let _tmp$41;
        if (_bind$21.$tag === 1) {
          const _ok = _bind$21;
          _tmp$41 = _ok._0;
        } else {
          return _bind$21;
        }
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$41, (_cont_param$9) => {
          let _err;
          _L$2: {
            const _bind$23 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__6(_cont_param$9, v_load_state$8, v_get$6, v_post$7, v_port$8, v_effective_state_path$8, v_smoke_building_id$8, v_archive_building_id$2, v_base$7, v_login$8, v_session_id$7, v_snapshot_response$8, v_created$8, v_archive_created$8, _cont_param$8, _cont$7, _err_cont$7));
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
              _cont$7(_payload);
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$42;
        if (_bind$22.$tag === 1) {
          const _ok = _bind$22;
          _tmp$42 = _ok._0;
        } else {
          return _bind$22;
        }
        const _tmp$43 = _tmp$42;
        if (_tmp$43.$tag === 1) {
          const _Some = _tmp$43;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__6(_payload, v_load_state$8, v_get$6, v_post$7, v_port$8, v_effective_state_path$8, v_smoke_building_id$8, v_archive_building_id$2, v_base$7, v_login$8, v_session_id$7, v_snapshot_response$8, v_created$8, v_archive_created$8, _cont_param$8, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._14;
        const _cont$8 = _State_8._13;
        const v_created$9 = _State_8._12;
        const v_snapshot_response$9 = _State_8._11;
        const v_session_id$8 = _State_8._10;
        const v_login$9 = _State_8._9;
        const v_base$8 = _State_8._8;
        const v_archive_building_id$3 = _State_8._7;
        const v_smoke_building_id$9 = _State_8._6;
        const v_effective_state_path$9 = _State_8._5;
        const v_port$9 = _State_8._4;
        const v_post$8 = _State_8._3;
        const v_get$7 = _State_8._2;
        const v_load_state$9 = _State_8._1;
        const _cont_param$9 = _State_8._0;
        const _tmp$44 = v_post$8.val;
        const _p$23 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$8)}/miniapp/buildings/archive`;
        const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$44, [_p$23, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sessionId", _1: v_session_id$8 }, { _0: "buildingId", _1: v_archive_building_id$3 }], 2))]);
        let _tmp$45;
        if (_bind$23.$tag === 1) {
          const _ok = _bind$23;
          _tmp$45 = _ok._0;
        } else {
          return _bind$23;
        }
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$45, (_cont_param$10) => {
          let _err;
          _L$2: {
            const _bind$25 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__7(_cont_param$10, v_load_state$9, v_get$7, v_post$8, v_port$9, v_effective_state_path$9, v_smoke_building_id$9, v_archive_building_id$3, v_base$8, v_login$9, v_session_id$8, v_snapshot_response$9, v_created$9, _cont_param$9, _cont$8, _err_cont$8));
            let _bind$26;
            if (_bind$25.$tag === 1) {
              const _ok = _bind$25;
              _bind$26 = _ok._0;
            } else {
              const _err$2 = _bind$25;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$26 === undefined) {
              return;
            } else {
              const _Some = _bind$26;
              const _payload = _Some;
              _cont$8(_payload);
              return;
            }
          }
          _err_cont$8(_err);
        }, _err_cont$8);
        let _tmp$46;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$46 = _ok._0;
        } else {
          return _bind$24;
        }
        const _tmp$47 = _tmp$46;
        if (_tmp$47.$tag === 1) {
          const _Some = _tmp$47;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__7(_payload, v_load_state$9, v_get$7, v_post$8, v_port$9, v_effective_state_path$9, v_smoke_building_id$9, v_archive_building_id$3, v_base$8, v_login$9, v_session_id$8, v_snapshot_response$9, v_created$9, _cont_param$9, _cont$8, _err_cont$8);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._13;
        const _cont$9 = _State_9._12;
        const v_snapshot_response$10 = _State_9._11;
        const v_session_id$9 = _State_9._10;
        const v_login$10 = _State_9._9;
        const v_base$9 = _State_9._8;
        const v_archive_building_id$4 = _State_9._7;
        const v_smoke_building_id$10 = _State_9._6;
        const v_effective_state_path$10 = _State_9._5;
        const v_port$10 = _State_9._4;
        const v_post$9 = _State_9._3;
        const v_get$8 = _State_9._2;
        const v_load_state$10 = _State_9._1;
        const _cont_param$10 = _State_9._0;
        const _tmp$48 = v_post$9.val;
        const _p$24 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$9)}/miniapp/buildings`;
        const _tmp$49 = { _0: "sessionId", _1: v_session_id$9 };
        const _tmp$50 = { _0: "id", _1: v_archive_building_id$4 };
        const _p$25 = "Smoke Archived Building";
        const _tmp$51 = { _0: "title", _1: _p$25 };
        const _p$26 = "smoke";
        const _p$27 = "archive";
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$48, [_p$24, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$49, _tmp$50, _tmp$51, { _0: "tags", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27]) }], 4))]);
        let _tmp$52;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$52 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$52, (_cont_param$11) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__8(_cont_param$11, v_load_state$10, v_get$8, v_post$9, v_port$10, v_effective_state_path$10, v_smoke_building_id$10, v_archive_building_id$4, v_base$9, v_login$10, v_session_id$9, v_snapshot_response$10, _cont_param$10, _cont$9, _err_cont$9));
            let _bind$28;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _bind$28 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$28 === undefined) {
              return;
            } else {
              const _Some = _bind$28;
              const _payload = _Some;
              _cont$9(_payload);
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$53;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$53 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$54 = _tmp$53;
        if (_tmp$54.$tag === 1) {
          const _Some = _tmp$54;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__8(_payload, v_load_state$10, v_get$8, v_post$9, v_port$10, v_effective_state_path$10, v_smoke_building_id$10, v_archive_building_id$4, v_base$9, v_login$10, v_session_id$9, v_snapshot_response$10, _cont_param$10, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._12;
        const _cont$10 = _State_10._11;
        const v_session_id$10 = _State_10._10;
        const v_login$11 = _State_10._9;
        const v_base$10 = _State_10._8;
        const v_archive_building_id$5 = _State_10._7;
        const v_smoke_building_id$11 = _State_10._6;
        const v_effective_state_path$11 = _State_10._5;
        const v_port$11 = _State_10._4;
        const v_post$10 = _State_10._3;
        const v_get$9 = _State_10._2;
        const v_load_state$11 = _State_10._1;
        const _cont_param$11 = _State_10._0;
        const _tmp$55 = v_post$10.val;
        const _p$28 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$10)}/miniapp/buildings`;
        const _tmp$56 = { _0: "sessionId", _1: v_session_id$10 };
        const _tmp$57 = { _0: "id", _1: v_smoke_building_id$11 };
        const _p$29 = "Smoke Persisted Building";
        const _tmp$58 = { _0: "title", _1: _p$29 };
        const _p$30 = "smoke";
        const _p$31 = "local";
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$55, [_p$28, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$56, _tmp$57, _tmp$58, { _0: "tags", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31]) }], 4))]);
        let _tmp$59;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$59 = _ok._0;
        } else {
          return _bind$27;
        }
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$59, (_cont_param$12) => {
          let _err;
          _L$2: {
            const _bind$29 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__9(_cont_param$12, v_load_state$11, v_get$9, v_post$10, v_port$11, v_effective_state_path$11, v_smoke_building_id$11, v_archive_building_id$5, v_base$10, v_login$11, v_session_id$10, _cont_param$11, _cont$10, _err_cont$10));
            let _bind$30;
            if (_bind$29.$tag === 1) {
              const _ok = _bind$29;
              _bind$30 = _ok._0;
            } else {
              const _err$2 = _bind$29;
              _err = _err$2._0;
              break _L$2;
            }
            if (_bind$30 === undefined) {
              return;
            } else {
              const _Some = _bind$30;
              const _payload = _Some;
              _cont$10(_payload);
              return;
            }
          }
          _err_cont$10(_err);
        }, _err_cont$10);
        let _tmp$60;
        if (_bind$28.$tag === 1) {
          const _ok = _bind$28;
          _tmp$60 = _ok._0;
        } else {
          return _bind$28;
        }
        const _tmp$61 = _tmp$60;
        if (_tmp$61.$tag === 1) {
          const _Some = _tmp$61;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4038State__9(_payload, v_load_state$11, v_get$9, v_post$10, v_port$11, v_effective_state_path$11, v_smoke_building_id$11, v_archive_building_id$5, v_base$10, v_login$11, v_session_id$10, _cont_param$11, _cont$10, _err_cont$10);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
      default: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._10;
        const _cont$11 = _State_11._9;
        const v_base$11 = _State_11._8;
        const v_archive_building_id$6 = _State_11._7;
        const v_smoke_building_id$12 = _State_11._6;
        const v_effective_state_path$12 = _State_11._5;
        const v_port$12 = _State_11._4;
        const v_post$11 = _State_11._3;
        const v_get$10 = _State_11._2;
        const v_load_state$12 = _State_11._1;
        const _cont_param$12 = _State_11._0;
        const v_session_id$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$12, "session"), "id");
        const _tmp$62 = v_get$10.val;
        const _p$32 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base$11)}/miniapp/town/snapshot`;
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$62, [_p$32, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x-miniapp-session", _1: v_session_id$11 }], 1))]);
        let _tmp$63;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$63 = _ok._0;
        } else {
          return _bind$29;
        }
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$63, (_cont_param$13) => {
          let _err;
          _L$2: {
            const _bind$31 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4039State__10(_cont_param$13, v_load_state$12, v_get$10, v_post$11, v_port$12, v_effective_state_path$12, v_smoke_building_id$12, v_archive_building_id$6, v_base$11, _cont_param$12, v_session_id$11, _cont$11, _err_cont$11));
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
              _cont$11(_payload);
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$64;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$64 = _ok._0;
        } else {
          return _bind$30;
        }
        const _tmp$65 = _tmp$64;
        if (_tmp$65.$tag === 1) {
          const _Some = _tmp$65;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4039State__10(_payload, v_load_state$12, v_get$10, v_post$11, v_port$12, v_effective_state_path$12, v_smoke_building_id$12, v_archive_building_id$6, v_base$11, _cont_param$12, v_session_id$11, _cont$11, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS907(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const outcome = _State_0._4;
        const v_effective_state_path = _State_0._3;
        const v_state_path = _State_0._2;
        const bindings = _State_0._1;
        const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state_path);
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_p$2, () => _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fs"), "existsSync", [v_effective_state_path]));
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3)) {
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fs"), "unlinkSync", [v_effective_state_path]);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        if (outcome.$tag === 1) {
          const _Ok = outcome;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = outcome;
          const _failure = _Err._0;
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_failure);
          let _tmp$4;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$4 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const v_server = _State_1._4;
        const v_effective_state_path$2 = _State_1._3;
        const v_state_path$2 = _State_1._2;
        const bindings$2 = _State_1._1;
        const _cont_param = _State_1._0;
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
        const _p$3 = (v_resolve) => _M0FP36vectie14moontown_2dweb6bridge4call(v_server, "close", [v_resolve]);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$4, [_p$3]);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__0(_cont_param$2, bindings$2, v_state_path$2, v_effective_state_path$2, _cont_param));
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__0(_payload, bindings$2, v_state_path$2, v_effective_state_path$2, _cont_param);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._12;
        const _cont$2 = _State_2._11;
        const v_server$2 = _State_2._10;
        const v_archive_building_id = _State_2._9;
        const v_smoke_building_id = _State_2._8;
        const v_effective_state_path$3 = _State_2._7;
        const v_state_path$3 = _State_2._6;
        const v_port = _State_2._5;
        const v_post = _State_2._4;
        const v_get = _State_2._3;
        const v_load_state = _State_2._2;
        const bindings$3 = _State_2._1;
        const _p$4 = `http://127.0.0.1:${_M0FP36vectie14moontown_2dweb6bridge4text(v_port)}`;
        const v_base = _p$4;
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _tmp$8 = v_post.val;
          const _p$5 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base)}/miniapp/auth/dev-login`;
          const _p$6 = "user-a";
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$5, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "userId", _1: _p$6 }], 1))]);
          let _tmp$9;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$9 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4039State__11(_cont_param$2, v_load_state, v_get, v_post, v_port, v_effective_state_path$3, v_smoke_building_id, v_archive_building_id, v_base, _cont$3, _err_cont$3));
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
          let _tmp$10;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$10 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS4039State__11(_payload, v_load_state, v_get, v_post, v_port, v_effective_state_path$3, v_smoke_building_id, v_archive_building_id, v_base, _cont$3, _err_cont$3));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__1(_cont_param$2, bindings$3, v_state_path$3, v_effective_state_path$3, v_server$2, _cont$2, _err_cont$2));
            let _tmp$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$8 = _ok._0;
            } else {
              const _err$2 = _bind$7;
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
        let _bind$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _bind$7 = _ok._0;
        } else {
          return _bind$6;
        }
        if (_bind$7 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$7;
          const _payload = _Some;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__1(_payload, bindings$3, v_state_path$3, v_effective_state_path$3, v_server$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS908(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "json", []);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
}
function _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS909(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "json", []);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
}
function _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initialize(bindings) {
  return _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_default_port = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_durable_keys = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_initial_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_building = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_placement = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_parse_args = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_create_server = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_should_persist = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_route_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_dev_login = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_require_session = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_header_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_snapshot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_search_buildings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_create_building = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_place_building = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_share_building = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_publish_building = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_archive_building = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_restore_visibility = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_archived_buildings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_restore_building = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_create_agent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_send_chat = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_update_run = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_visible_buildings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_can_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_can_edit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_audit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_read_json = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_set_cors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_send_json = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ok = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_json = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_load_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_save_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_serialize_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_smoke = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_get = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_post = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$2 = () => {
      const _tmp$2 = { _0: "sessions", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []) };
      const _p$3 = "user-a";
      const _tmp$3 = { _0: "id", _1: _p$3 };
      const _p$4 = "User A";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "displayName", _1: _p$4 }], 2));
      const _p$5 = "user-b";
      const _tmp$5 = { _0: "id", _1: _p$5 };
      const _p$6 = "User B";
      const _tmp$6 = { _0: "users", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "displayName", _1: _p$6 }], 2))]) };
      const _tmp$7 = v_building.val;
      const _p$7 = "policy-hall";
      const _p$8 = "Policy Hall";
      const _p$9 = "published";
      const _p$10 = "system";
      const _p$11 = "book-policy-hall";
      const _p$12 = "policy";
      const _p$13 = "review";
      const _p$14 = "public";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13, _p$14]);
      const _p$15 = "query";
      const _p$16 = "review";
      const _p$17 = "publish";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$7, _p$8, _p$9, _p$10, _p$11, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17])]);
      const _tmp$10 = v_building.val;
      const _p$18 = "private-lab";
      const _p$19 = "Private Agent Lab";
      const _p$20 = "private_draft";
      const _p$21 = "user-a";
      const _p$22 = "book-private-lab";
      const _p$23 = "agent";
      const _p$24 = "private";
      const _p$25 = "draft";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, _p$25]);
      const _p$26 = "query";
      const _p$27 = "create-agent";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$18, _p$19, _p$20, _p$21, _p$22, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27])]);
      const _tmp$13 = v_building.val;
      const _p$28 = "team-studio";
      const _p$29 = "Team Project Studio";
      const _p$30 = "shared_private";
      const _p$31 = "org-a";
      const _p$32 = "book-team-studio";
      const _p$33 = "project";
      const _p$34 = "team";
      const _p$35 = "shared";
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34, _p$35]);
      const _p$36 = "query";
      const _p$37 = "review";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$28, _p$29, _p$30, _p$31, _p$32, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37])]);
      const _tmp$16 = v_building.val;
      const _p$38 = "other-private-lab";
      const _p$39 = "Other Private Lab";
      const _p$40 = "private_draft";
      const _p$41 = "user-b";
      const _p$42 = "book-other-private-lab";
      const _p$43 = "hidden";
      const _p$44 = "private";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, _p$44]);
      const _p$45 = "query";
      const _tmp$18 = { _0: "buildings", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$12, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$38, _p$39, _p$40, _p$41, _p$42, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([_p$45])])]) };
      const _tmp$19 = v_placement.val;
      const _p$46 = "placement-policy-hall";
      const _p$47 = "policy-hall";
      const _p$48 = "layer-personal-user-a";
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$46, _p$47, _p$48, 42, 24]);
      const _tmp$21 = v_placement.val;
      const _p$49 = "placement-private-lab";
      const _p$50 = "private-lab";
      const _p$51 = "layer-personal-user-a";
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$49, _p$50, _p$51, 64, 36]);
      const _tmp$23 = v_placement.val;
      const _p$52 = "placement-team-studio";
      const _p$53 = "team-studio";
      const _p$54 = "layer-personal-user-a";
      const _tmp$24 = { _0: "placements", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$52, _p$53, _p$54, 76, 42])]) };
      const _p$55 = "agent-policy-guide";
      const _tmp$25 = { _0: "id", _1: _p$55 };
      const _p$56 = "Policy Guide";
      const _tmp$26 = { _0: "displayName", _1: _p$56 };
      const _p$57 = "system";
      const _tmp$27 = { _0: "ownerId", _1: _p$57 };
      const _p$58 = "policy-hall";
      const _tmp$28 = { _0: "buildingId", _1: _p$58 };
      const _p$59 = "answer";
      const _p$60 = "review";
      const _p$61 = "route";
      const _tmp$29 = { _0: "agents", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, _tmp$27, _tmp$28, { _0: "capabilities", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, _p$60, _p$61]) }, { _0: "version", _1: 1 }], 6))]) };
      const _p$62 = "thread-policy-hall";
      const _tmp$30 = { _0: "id", _1: _p$62 };
      const _p$63 = "policy-hall";
      const _tmp$31 = { _0: "buildingId", _1: _p$63 };
      const _p$64 = "Policy Hall chat";
      const _tmp$32 = { _0: "threads", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, _tmp$31, { _0: "title", _1: _p$64 }, { _0: "messageCount", _1: 1 }, { _0: "unreadCount", _1: 0 }, { _0: "version", _1: 1 }], 6))]) };
      const _p$65 = "msg-policy-hall-1";
      const _tmp$33 = { _0: "id", _1: _p$65 };
      const _p$66 = "thread-policy-hall";
      const _tmp$34 = { _0: "threadId", _1: _p$66 };
      const _p$67 = "agent-policy-guide";
      const _tmp$35 = { _0: "actorId", _1: _p$67 };
      const _p$68 = "Policy Guide";
      const _tmp$36 = { _0: "actorLabel", _1: _p$68 };
      const _p$69 = "Policy Hall can answer with reviewable book-backed output.";
      const _tmp$37 = { _0: "messages", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, _tmp$34, _tmp$35, _tmp$36, { _0: "body", _1: _p$69 }, { _0: "createdAtMs", _1: 2100 }, { _0: "version", _1: 1 }], 7))]) };
      const _p$70 = "run-policy-hall-1";
      const _tmp$38 = { _0: "id", _1: _p$70 };
      const _p$71 = "user-a";
      const _tmp$39 = { _0: "userId", _1: _p$71 };
      const _p$72 = "policy-hall";
      const _tmp$40 = { _0: "buildingId", _1: _p$72 };
      const _p$73 = "book-policy-hall";
      const _tmp$41 = { _0: "bookId", _1: _p$73 };
      const _p$74 = "agent-policy-guide";
      const _tmp$42 = { _0: "agentId", _1: _p$74 };
      const _p$75 = "thread-policy-hall";
      const _tmp$43 = { _0: "threadId", _1: _p$75 };
      const _p$76 = "waiting_review";
      const _tmp$44 = { _0: "status", _1: _p$76 };
      const _p$77 = "Waiting for human review before accepting memory.";
      const _tmp$45 = { _0: "runs", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$38, _tmp$39, _tmp$40, _tmp$41, _tmp$42, _tmp$43, _tmp$44, { _0: "summary", _1: _p$77 }, { _0: "createdAtMs", _1: 2000 }, { _0: "updatedAtMs", _1: 2500 }, { _0: "version", _1: 1 }], 11))]) };
      const _p$78 = "audit-policy-hall-1";
      const _tmp$46 = { _0: "id", _1: _p$78 };
      const _p$79 = "user-a";
      const _tmp$47 = { _0: "actorUserId", _1: _p$79 };
      const _p$80 = "run";
      const _tmp$48 = { _0: "objectKind", _1: _p$80 };
      const _p$81 = "run-policy-hall-1";
      const _tmp$49 = { _0: "objectId", _1: _p$81 };
      const _p$82 = "query.waiting_review";
      const _tmp$50 = { _0: "action", _1: _p$82 };
      const _p$83 = "Policy Hall answer is waiting for review.";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$6, _tmp$18, _tmp$24, _tmp$29, _tmp$32, _tmp$37, _tmp$45, { _0: "auditEvents", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$46, _tmp$47, _tmp$48, _tmp$49, _tmp$50, { _0: "summary", _1: _p$83 }, { _0: "createdAtMs", _1: 2500 }], 7))]) }], 9));
    };
    v_initial_state.val = _p$2;
    const _p$3 = (v_id, v_title, v_visibility, v_owner_id, v_primary_book_id, v_tags, v_capabilities) => {
      const _tmp$2 = { _0: "id", _1: v_id };
      const _tmp$3 = { _0: "title", _1: v_title };
      const _tmp$4 = { _0: "visibility", _1: v_visibility };
      const _tmp$5 = { _0: "ownerId", _1: v_owner_id };
      const _tmp$6 = { _0: "primaryBookId", _1: v_primary_book_id };
      let _tmp$7;
      const _p$4 = "lab";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_id, "includes", [_p$4]))) {
        const _p$5 = "agent_lab";
        _tmp$7 = _p$5;
      } else {
        const _p$5 = "policy_hall";
        _tmp$7 = _p$5;
      }
      const _tmp$8 = { _0: "kind", _1: _tmp$7 };
      const _p$5 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_title)} local backend fixture.`;
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$8, { _0: "summary", _1: _p$5 }, { _0: "tags", _1: v_tags }, { _0: "capabilities", _1: v_capabilities }, { _0: "version", _1: 1 }, { _0: "updatedAtMs", _1: 2000 }], 11));
    };
    v_building.val = _p$3;
    const _p$4 = (v_id, v_building_id, v_layer_id, v_x, v_y) => {
      const _tmp$2 = { _0: "id", _1: v_id };
      const _tmp$3 = { _0: "buildingId", _1: v_building_id };
      const _tmp$4 = { _0: "layerId", _1: v_layer_id };
      const _tmp$5 = { _0: "x", _1: v_x };
      const _tmp$6 = { _0: "y", _1: v_y };
      const _p$5 = "central-plaza";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "regionId", _1: _p$5 }, { _0: "pinned", _1: true }, { _0: "version", _1: 1 }], 8));
    };
    v_placement.val = _p$4;
    const _p$5 = (v_argv) => {
      const v_result = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "port", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "PORT"), () => v_default_port.val)]) }, { _0: "smoke", _1: false }, { _0: "resetState", _1: false }, { _0: "statePath", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "MOONTOWN_MINIAPP_STATE"), () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
        const _p$6 = ".moontown";
        const _p$7 = "miniapp-local-backend-state.json";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "join", [_p$6, _p$7]);
      }) }, { _0: "statePathExplicit", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "env"), "MOONTOWN_MINIAPP_STATE")]) }], 5));
      const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      let first_3896 = true;
      while (true) {
        if (first_3896) {
          first_3896 = false;
        } else {
          v_i.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
        }
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_argv, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
          break;
        }
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_argv, _M0FP36vectie14moontown_2dweb6bridge4text(v_i.val));
        const _p$7 = "--port";
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$7);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$8, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_argv, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1)))))) {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "port", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_argv, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1)))]));
          v_i.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1);
          v_i.val;
        } else {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_argv, _M0FP36vectie14moontown_2dweb6bridge4text(v_i.val));
          const _p$9 = "--state";
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$9);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$10, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_argv, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1)))))) {
            _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "statePath", _M0FP36vectie14moontown_2dweb6bridge3get(v_argv, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1))));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "statePathExplicit", true);
            v_i.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1);
            v_i.val;
          } else {
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_argv, _M0FP36vectie14moontown_2dweb6bridge4text(v_i.val));
            const _p$11 = "--reset-state";
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$11);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
              _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "resetState", true);
            } else {
              const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_argv, _M0FP36vectie14moontown_2dweb6bridge4text(v_i.val));
              const _p$13 = "--smoke";
              const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$13);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
                _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "smoke", true);
              }
            }
          }
        }
        continue;
      }
      return v_result;
    };
    v_parse_args.val = _p$5;
    const _p$6 = (arg_0, arg_1) => {
      const v_state = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_initial_state.val, []));
      const v_persist_state = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "http");
      const _p$7 = (v_req, v_res) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
        const v_url = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "URL");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_req, "url"), () => {
          const _p$8 = "/";
          return _p$8;
        });
        const _p$8 = "http://127.0.0.1";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_tmp$4, _p$8]);
        let _tmp$5;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$5 = _ok._0;
        } else {
          return _bind$3;
        }
        v_url.val = _tmp$5;
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_set_cors.val, [v_res]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_req, "method");
        const _p$9 = "OPTIONS";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$9);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_send_json.val, [v_res, 204, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
          let _tmp$7;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$7 = _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$3, _err_cont$3) => {
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_read_json.val, [v_req]);
          let _tmp$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$7 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$7, (_cont_param) => {
            let _err;
            _L: {
              const _bind$8 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS904(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3508State__0(_cont_param, v_should_persist, v_route_request, v_send_json, v_state, v_persist_state, v_req, v_res, v_url));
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
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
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
            return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS904(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3508State__0(_payload, v_should_persist, v_route_request, v_send_json, v_state, v_persist_state, v_req, v_res, v_url));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3468State__0(_cont_param, v_send_json, v_res));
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
          return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3468State__0(_payload, v_send_json, v_res));
        }
      });
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createServer", [_p$7]);
    };
    v_create_server.val = _p$6;
    const _p$7 = (v_method, v_path_name, v_response) => {
      const _p$8 = "POST";
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$8);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"), 200, "<");
        return _p$10;
      }), () => {
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"), 300, ">=");
        return _p$10;
      }))) {
        return false;
      }
      const _p$10 = "/miniapp/buildings/profile/preview";
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path_name, _p$10);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        return false;
      }
      const _p$12 = "/miniapp/buildings/profile/apply";
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path_name, _p$12);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$13, () => {
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "body"), "changed"), false);
        return _p$14;
      }))) {
        return false;
      }
      const _p$14 = "/miniapp/auth/dev-login";
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_path_name, _p$14);
      return _p$15;
    };
    v_should_persist.val = _p$7;
    const _p$8 = (v_state, v_method, v_url, v_body, v_headers) => {
      const v_path = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname");
      const _p$9 = "GET";
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$9);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$10, () => {
        const _p$11 = "/healthz";
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$11);
        return _p$12;
      }))) {
        const _tmp$2 = v_ok.val;
        const _p$11 = "health";
        const _tmp$3 = { _0: "kind", _1: _p$11 };
        const _tmp$4 = { _0: "ok", _1: true };
        const _p$12 = "moontown-miniapp-local-backend";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "service", _1: _p$12 }], 3))]);
      }
      const _p$11 = "POST";
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$11);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
        const _p$13 = "/miniapp/auth/dev-login";
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$13);
        return _p$14;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dev_login.val, [v_state, v_body]);
      }
      const v_session = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_require_session.val, [v_state, v_url, v_body, v_headers]);
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_session, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
        return v_session;
      }
      const _p$14 = "GET";
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$14);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => {
        const _p$16 = "/miniapp/town/snapshot";
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$16);
        return _p$17;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_snapshot.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId")]);
      }
      const _p$16 = "GET";
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$16);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => {
        const _p$18 = "/miniapp/runs/inbox";
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$18);
        return _p$19;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "runInbox"), [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams")]);
      }
      const _p$18 = "GET";
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$18);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
        const _p$20 = "/miniapp/runs/inspect";
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$20);
        return _p$21;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "inspectRun"), [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams")]);
      }
      const _p$20 = "GET";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$20);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => {
        const _p$22 = "/miniapp/conversations/search";
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$22);
        return _p$23;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "conversationSearch"), [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams")]);
      }
      const _p$22 = "GET";
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$22);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$23, () => {
        const _p$24 = "/miniapp/buildings/search";
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$24);
        return _p$25;
      }))) {
        const _tmp$2 = v_search_buildings.val;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams");
        const _p$24 = "query";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_state, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "get", [_p$24]), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "query")), () => {
          const _p$25 = "";
          return _p$25;
        })]);
      }
      const _p$24 = "GET";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$24);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$25, () => {
        const _p$26 = "/miniapp/buildings/review-packet";
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$26);
        return _p$27;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildingReviewPacket"), [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams")]);
      }
      const _p$26 = "GET";
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$26);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$27, () => {
        const _p$28 = "/miniapp/buildings/archived";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$28);
        return _p$29;
      }))) {
        const _tmp$2 = v_archived_buildings.val;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams");
        const _p$28 = "query";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_state, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "get", [_p$28]), () => {
          const _p$29 = "";
          return _p$29;
        })]);
      }
      const _p$28 = "POST";
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$28);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$29, () => {
        const _p$30 = "/miniapp/buildings/profile/preview";
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$30);
        return _p$31;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildingProfile"), [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body]);
      }
      const _p$30 = "POST";
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$30);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$31, () => {
        const _p$32 = "/miniapp/buildings/profile/apply";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$32);
        return _p$33;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildingProfile"), [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body, true]);
      }
      const _p$32 = "POST";
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$32);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$33, () => {
        const _p$34 = "/miniapp/buildings/restore";
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$34);
        return _p$35;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_building.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body]);
      }
      const _p$34 = "POST";
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$34);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$35, () => {
        const _p$36 = "/miniapp/buildings";
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$36);
        return _p$37;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_create_building.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body]);
      }
      const _p$36 = "POST";
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$36);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$37, () => {
        const _p$38 = "/miniapp/buildings/place";
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$38);
        return _p$39;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place_building.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body]);
      }
      const _p$38 = "POST";
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$38);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$39, () => {
        const _p$40 = "/miniapp/buildings/share";
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$40);
        return _p$41;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_share_building.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body]);
      }
      const _p$40 = "POST";
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$40);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$41, () => {
        const _p$42 = "/miniapp/buildings/publish";
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$42);
        return _p$43;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_publish_building.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body]);
      }
      const _p$42 = "POST";
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$42);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
        const _p$44 = "/miniapp/buildings/archive";
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$44);
        return _p$45;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_archive_building.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body]);
      }
      const _p$44 = "POST";
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$44);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$45, () => {
        const _p$46 = "/miniapp/agents";
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$46);
        return _p$47;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_create_agent.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body]);
      }
      const _p$46 = "POST";
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$46);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$47, () => {
        const _p$48 = "/miniapp/buildings/query";
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$48);
        return _p$49;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_send_chat.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId"), v_body]);
      }
      const _p$48 = "POST";
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$48);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$49, () => {
        const _p$50 = "/miniapp/runs/cancel";
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$50);
        return _p$51;
      }))) {
        const _tmp$2 = v_update_run.val;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId");
        const _p$50 = "cancelled";
        const _p$51 = "run.cancelled";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_state, _tmp$3, v_body, _p$50, _p$51]);
      }
      const _p$50 = "POST";
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$50);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$51, () => {
        const _p$52 = "/miniapp/runs/retry";
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$52);
        return _p$53;
      }))) {
        const _tmp$2 = v_update_run.val;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId");
        const _p$52 = "pending";
        const _p$53 = "run.retry";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_state, _tmp$3, v_body, _p$52, _p$53]);
      }
      const _p$52 = "POST";
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_method, _p$52);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$53, () => {
        const _p$54 = "/miniapp/reviews/accept";
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_path, _p$54);
        return _p$55;
      }))) {
        const _tmp$2 = v_update_run.val;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "userId");
        const _p$54 = "done";
        const _p$55 = "review.accepted";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_state, _tmp$3, v_body, _p$54, _p$55]);
      }
      const _tmp$2 = v_json.val;
      const _tmp$3 = { _0: "ok", _1: false };
      const _p$54 = "not-found";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [404, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "kind", _1: _p$54 }, { _0: "path", _1: v_path }, { _0: "method", _1: v_method }], 4))]);
    };
    v_route_request.val = _p$8;
    const _p$9 = (v_state, v_body) => {
      const v_user_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "pruneMiniappSessions"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "sessions"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []), _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "MAX_MINIAPP_SESSIONS")]);
      v_user_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "userId"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "loginId")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "login_id")), () => {
        const _p$10 = "user-a";
        return _p$10;
      });
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "users");
      const _p$10 = (v_item) => {
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_user_id.val);
        return _p$11;
      };
      const v_user = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$10]);
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_user);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _p$12 = "dev-login";
        const _tmp$5 = { _0: "kind", _1: _p$12 };
        const _p$13 = "user-not-found";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [404, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$13 }, { _0: "userId", _1: v_user_id.val }], 4))]);
      }
      const _p$12 = `dev-session-${_M0FP36vectie14moontown_2dweb6bridge4text(v_user_id.val)}-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []))}`;
      const v_session_id = _p$12;
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "sessions"), "set", [v_session_id, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_session_id }, { _0: "userId", _1: v_user_id.val }, { _0: "expiresAtMs", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []), 3600000) }], 3))]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "pruneMiniappSessions"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "sessions"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []), _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "MAX_MINIAPP_SESSIONS")]);
      const _tmp$3 = v_ok.val;
      const _tmp$4 = { _0: "ok", _1: true };
      const _p$13 = "dev-login";
      const _tmp$5 = { _0: "kind", _1: _p$13 };
      const _tmp$6 = { _0: "user", _1: v_user };
      const _tmp$7 = { _0: "id", _1: v_session_id };
      const _tmp$8 = { _0: "userId", _1: v_user_id.val };
      const _p$14 = `dev:${_M0FP36vectie14moontown_2dweb6bridge4text(v_user_id.val)}`;
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "session", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "tokenLabel", _1: _p$14 }], 3)) }], 4))]);
    };
    v_dev_login.val = _p$9;
    const _p$10 = (v_state, v_url, v_body, v_headers) => {
      const v_session_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_user_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_session_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "sessionId"), () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams");
        const _p$11 = "sessionId";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "get", [_p$11]);
      }), () => {
        const _tmp$2 = v_header_value.val;
        const _p$11 = "x-miniapp-session";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_headers, _p$11]);
      });
      v_user_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "userId"), () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams");
        const _p$11 = "userId";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "get", [_p$11]);
      }), () => {
        const _p$11 = "user-a";
        return _p$11;
      });
      const v_authorization = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "authorizeMiniappRequest"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sessions", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "sessions") }, { _0: "users", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "users") }, { _0: "sessionId", _1: v_session_id.val }, { _0: "userId", _1: v_user_id.val }, { _0: "nowMs", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []) }], 5))]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_authorization, "ok"))) {
        return v_authorization;
      }
      const _tmp$2 = v_json.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_authorization, "status");
      const _tmp$4 = { _0: "ok", _1: false };
      const _p$11 = "auth";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "kind", _1: _p$11 }, { _0: "reason", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_authorization, "reason") }], 3))]);
    };
    v_require_session.val = _p$10;
    const _p$11 = (v_headers, v_name) => {
      const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(v_headers, _M0FP36vectie14moontown_2dweb6bridge4text(v_name));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_value]))) {
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, _M0FP36vectie14moontown_2dweb6bridge4text(0)), () => {
          const _p$12 = "";
          return _p$12;
        });
      }
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(v_value, () => {
        const _p$12 = "";
        return _p$12;
      });
    };
    v_header_value.val = _p$11;
    const _p$12 = (v_state, v_user_id) => {
      const v_threads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_runs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_buildings = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_visible_buildings.val, [v_state, v_user_id]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _p$13 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id");
      const v_building_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(v_buildings, "map", [_p$13])]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "threads");
      const _p$14 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_building_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "buildingId")]);
      v_threads.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$14]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$5 = v_threads.val;
      const _p$15 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id");
      const v_thread_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$15])]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "runs");
      const _p$16 = (v_item) => {
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "userId"), v_user_id);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$17, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_building_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "buildingId")]));
      };
      v_runs.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "filter", [_p$16]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$8 = v_runs.val;
      const _p$17 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id");
      const v_run_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$17])]);
      const _tmp$9 = v_ok.val;
      const _tmp$10 = { _0: "ok", _1: true };
      const _p$18 = "snapshot";
      const _tmp$11 = { _0: "kind", _1: _p$18 };
      const _p$19 = "/miniapp/runs/inbox";
      const _tmp$12 = { _0: "path", _1: _p$19 };
      const _p$20 = "status";
      const _p$21 = "owner";
      const _p$22 = "buildingId";
      const _p$23 = "asOfMs";
      const _p$24 = "minAgeMs";
      const _tmp$13 = { _0: "filters", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21, _p$22, _p$23, _p$24]) };
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "runInbox");
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams");
      const _p$25 = "5";
      const _tmp$16 = { _0: "runInbox", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, { _0: "preview", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_state, v_user_id, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$15, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "limit", _1: _p$25 }], 1))])]), "body") }], 3)) };
      const _p$26 = "/miniapp/conversations/search";
      const _tmp$17 = { _0: "path", _1: _p$26 };
      const _tmp$18 = { _0: "queryRequired", _1: true };
      const _p$27 = "buildingId";
      const _p$28 = "actorId";
      const _p$29 = "case";
      const _tmp$19 = { _0: "conversationSearch", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, { _0: "filters", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, _p$29]) }], 3)) };
      const _tmp$20 = { _0: "userId", _1: v_user_id };
      const _tmp$21 = { _0: "buildings", _1: v_buildings };
      const _p$30 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "reviewPacketAction"), [v_item, v_user_id]);
      const _tmp$22 = { _0: "reviewPackets", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_buildings, "map", [_p$30]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]) };
      const _p$31 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "profileEditAction"), [v_item, v_user_id]);
      const _tmp$23 = { _0: "profileEdits", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_buildings, "map", [_p$31]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]) };
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "placements");
      const _p$32 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_building_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "buildingId")]);
      const _tmp$25 = { _0: "placements", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "filter", [_p$32]) };
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "agents");
      const _p$33 = (v_item) => {
        const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "buildingId"));
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$34, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_building_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "buildingId")]));
      };
      const _tmp$27 = { _0: "agents", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "filter", [_p$33]) };
      const _tmp$28 = { _0: "threads", _1: v_threads.val };
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "messages");
      const _p$34 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_thread_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "threadId")]);
      const _tmp$30 = { _0: "messages", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "filter", [_p$34]) };
      const _tmp$31 = { _0: "runs", _1: v_runs.val };
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "auditEvents");
      const _p$35 = (v_item) => {
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "actorUserId"), v_user_id);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$36, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_run_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "objectId")]));
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$16, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$25, _tmp$27, _tmp$28, _tmp$30, _tmp$31, { _0: "auditEvents", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "filter", [_p$35]) }], 14))]);
    };
    v_snapshot.val = _p$12;
    const _p$13 = (v_state, v_user_id, v_query) => {
      const v_normalized = _M0FP36vectie14moontown_2dweb6bridge4call(v_query, "toLowerCase", []);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_visible_buildings.val, [v_state, v_user_id]);
      const _p$14 = (v_item) => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "visibility");
        const _p$15 = "published";
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$15);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$16, () => {
          const _p$17 = "";
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_normalized, _p$17);
          return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "title"), "toLowerCase", []), "includes", [v_normalized])), () => {
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "tags");
            const _p$19 = (v_tag) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_tag, "toLowerCase", []), "includes", [v_normalized]);
            return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "some", [_p$19]);
          });
        });
      };
      const v_results = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$14]);
      const _tmp$3 = v_ok.val;
      const _tmp$4 = { _0: "ok", _1: true };
      const _p$15 = "search-buildings";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "kind", _1: _p$15 }, { _0: "query", _1: v_query }, { _0: "results", _1: v_results }], 4))]);
    };
    v_search_buildings.val = _p$13;
    const _p$14 = (v_state, v_user_id, v_body) => {
      const v_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "id"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId")), () => {
        const _p$15 = `building-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings"), "length"), 1))}`;
        return _p$15;
      });
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$15 = (v_item) => {
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_id.val);
        return _p$16;
      };
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "some", [_p$15]))) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _p$16 = "create-building";
        const _tmp$5 = { _0: "kind", _1: _p$16 };
        const _p$17 = "building-exists";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [409, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$17 }, { _0: "id", _1: v_id.val }], 4))]);
      }
      const _tmp$3 = v_building.val;
      const _tmp$4 = v_id.val;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "title"), () => {
        const _p$16 = "New Agent Lab";
        return _p$16;
      });
      const _p$16 = "private_draft";
      const v_next = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _tmp$5, _p$16, v_user_id, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "primaryBookId"), () => {
        const _p$17 = `book-${_M0FP36vectie14moontown_2dweb6bridge4text(v_id.val)}`;
        return _p$17;
      }), _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "tags"), () => {
        const _p$17 = "agent";
        const _p$18 = "private";
        return _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18]);
      }), _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "capabilities"), () => {
        const _p$17 = "query";
        const _p$18 = "create-agent";
        return _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18]);
      })]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings"), "push", [v_next]);
      const _tmp$6 = v_audit.val;
      const _p$17 = "building";
      const _tmp$7 = v_id.val;
      const _p$18 = "building.created";
      const _p$19 = "Private building created locally.";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_state, v_user_id, _p$17, _tmp$7, _p$18, _p$19]);
      const _tmp$8 = v_ok.val;
      const _tmp$9 = { _0: "ok", _1: true };
      const _p$20 = "create-building";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "kind", _1: _p$20 }, { _0: "building", _1: v_next }], 3))]);
    };
    v_create_building.val = _p$14;
    const _p$15 = (v_state, v_user_id, v_body) => {
      const v_building_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_building_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId"), () => {
        const _p$16 = "policy-hall";
        return _p$16;
      });
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$16 = (v_item) => {
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_building_id.val);
        return _p$17;
      };
      const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$16]);
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_target);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$17, () => {
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_view.val, [v_target, v_user_id]));
        return _p$18;
      }))) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _p$18 = "place-building";
        const _tmp$5 = { _0: "kind", _1: _p$18 };
        const _p$19 = "building-not-visible";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [404, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$19 }, { _0: "buildingId", _1: v_building_id.val }], 4))]);
      }
      const v_next = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_placement.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "id"), () => {
        const _p$18 = `placement-${_M0FP36vectie14moontown_2dweb6bridge4text(v_user_id)}-${_M0FP36vectie14moontown_2dweb6bridge4text(v_building_id.val)}`;
        return _p$18;
      }), v_building_id.val, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "layerId"), () => {
        const _p$18 = `layer-personal-${_M0FP36vectie14moontown_2dweb6bridge4text(v_user_id)}`;
        return _p$18;
      }), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "x"), () => 12)]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "y"), () => 18)])]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "placements");
      const _p$18 = (v_item) => {
        const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "id"));
        return _p$19;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state, "placements", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$18]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "placements"), "push", [v_next]);
      const _tmp$4 = v_audit.val;
      const _p$19 = "building";
      const _tmp$5 = v_building_id.val;
      const _p$20 = "building.placed";
      const _p$21 = "Building placed locally.";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_state, v_user_id, _p$19, _tmp$5, _p$20, _p$21]);
      const _tmp$6 = v_ok.val;
      const _tmp$7 = { _0: "ok", _1: true };
      const _p$22 = "place-building";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "kind", _1: _p$22 }, { _0: "placement", _1: v_next }], 3))]);
    };
    v_place_building.val = _p$15;
    const _p$16 = (v_state, v_user_id, v_body) => {
      const v_building_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_target_user_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_building_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "id"));
      v_target_user_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "targetUserId"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "userId")), () => {
        const _p$17 = "user-b";
        return _p$17;
      });
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$17 = (v_item) => {
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_building_id.val);
        return _p$18;
      };
      const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$17]);
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_target);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
        const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_edit.val, [v_target, v_user_id]));
        return _p$19;
      }))) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _p$19 = "share-building";
        const _tmp$5 = { _0: "kind", _1: _p$19 };
        const _p$20 = "building-not-editable";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [403, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$20 }, { _0: "buildingId", _1: v_building_id.val }], 4))]);
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "users");
      const _p$19 = (v_item) => {
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_target_user_id.val);
        return _p$20;
      };
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "some", [_p$19]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _tmp$4 = v_json.val;
        const _tmp$5 = { _0: "ok", _1: false };
        const _p$21 = "share-building";
        const _tmp$6 = { _0: "kind", _1: _p$21 };
        const _p$22 = "target-user-not-found";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [404, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "reason", _1: _p$22 }, { _0: "targetUserId", _1: v_target_user_id.val }], 4))]);
      }
      const _p$21 = "shared_private";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "visibility", _p$21);
      const _p$22 = "org-a";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "ownerId", _p$22);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "updatedAtMs", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "version", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "version"), 1));
      const _tmp$4 = v_audit.val;
      const _p$23 = "building";
      const _tmp$5 = v_building_id.val;
      const _p$24 = "building.shared";
      const _p$25 = `Building shared locally with ${_M0FP36vectie14moontown_2dweb6bridge4text(v_target_user_id.val)}.`;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_state, v_user_id, _p$23, _tmp$5, _p$24, _p$25]);
      const _tmp$6 = v_ok.val;
      const _tmp$7 = { _0: "ok", _1: true };
      const _p$26 = "share-building";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "kind", _1: _p$26 }, { _0: "building", _1: v_target }, { _0: "targetUserId", _1: v_target_user_id.val }], 4))]);
    };
    v_share_building.val = _p$16;
    const _p$17 = (v_state, v_user_id, v_body) => {
      const v_building_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_building_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "id"));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$18 = (v_item) => {
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_building_id.val);
        return _p$19;
      };
      const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$18]);
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_target);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$19, () => {
        const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_edit.val, [v_target, v_user_id]));
        return _p$20;
      }))) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _p$20 = "publish-building";
        const _tmp$5 = { _0: "kind", _1: _p$20 };
        const _p$21 = "building-not-editable";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [403, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$21 }, { _0: "buildingId", _1: v_building_id.val }], 4))]);
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "visibility");
      const _p$20 = "private_draft";
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$20);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "visibility");
        const _p$22 = "shared_private";
        const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$22);
        return _p$23;
      }))) {
        const _tmp$4 = v_json.val;
        const _tmp$5 = { _0: "ok", _1: false };
        const _p$22 = "publish-building";
        const _tmp$6 = { _0: "kind", _1: _p$22 };
        const _p$23 = "building-not-publishable";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [409, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "reason", _1: _p$23 }, { _0: "buildingId", _1: v_building_id.val }, { _0: "visibility", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "visibility") }], 5))]);
      }
      const _p$22 = "published";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "visibility", _p$22);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "ownerId", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "ownerId"), () => v_user_id));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "updatedAtMs", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "version", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "version"), 1));
      const _tmp$4 = v_audit.val;
      const _p$23 = "building";
      const _tmp$5 = v_building_id.val;
      const _p$24 = "building.published";
      const _p$25 = "Building published to local town.";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_state, v_user_id, _p$23, _tmp$5, _p$24, _p$25]);
      const _tmp$6 = v_ok.val;
      const _tmp$7 = { _0: "ok", _1: true };
      const _p$26 = "publish-building";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "kind", _1: _p$26 }, { _0: "building", _1: v_target }], 3))]);
    };
    v_publish_building.val = _p$17;
    const _p$18 = (v_state, v_user_id, v_body) => {
      const v_building_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_building_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "id"));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$19 = (v_item) => {
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_building_id.val);
        return _p$20;
      };
      const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$19]);
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_target);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$20, () => {
        const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_edit.val, [v_target, v_user_id]));
        return _p$21;
      }))) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _p$21 = "archive-building";
        const _tmp$5 = { _0: "kind", _1: _p$21 };
        const _p$22 = "building-not-editable";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [403, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$22 }, { _0: "buildingId", _1: v_building_id.val }], 4))]);
      }
      const _p$21 = "archived";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "visibility", _p$21);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "updatedAtMs", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "version", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "version"), 1));
      const _tmp$3 = v_audit.val;
      const _p$22 = "building";
      const _tmp$4 = v_building_id.val;
      const _p$23 = "building.archived";
      const _p$24 = "Building archived locally.";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_state, v_user_id, _p$22, _tmp$4, _p$23, _p$24]);
      const _tmp$5 = v_ok.val;
      const _tmp$6 = { _0: "ok", _1: true };
      const _p$25 = "archive-building";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "kind", _1: _p$25 }, { _0: "building", _1: v_target }], 3))]);
    };
    v_archive_building.val = _p$18;
    const _p$19 = (v_target) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "ownerId");
      const _p$20 = "org-a";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$20);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        const _p$22 = "shared_private";
        return _p$22;
      } else {
        const _p$22 = "private_draft";
        return _p$22;
      }
    };
    v_restore_visibility.val = _p$19;
    const _p$20 = (v_state, v_user_id, v_query) => {
      const v_normalized = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_query, "trim", []), "toLowerCase", []);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$21 = (v_item) => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "visibility");
        const _p$22 = "archived";
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$22);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$23, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_edit.val, [v_item, v_user_id]));
      };
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$21]);
      const _p$22 = (v_item) => {
        const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_normalized);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$23, () => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id")]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "title")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "tags")])]));
          const _p$24 = (v_value) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_value, "toLowerCase", []), "includes", [v_normalized]);
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "some", [_p$24]);
        });
      };
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$22]);
      const _p$23 = (v_left, v_right) => {
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_right, "updatedAtMs")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_left, "updatedAtMs"));
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$24, () => {
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_left, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_right, "id"), "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
            const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            return _p$26;
          } else {
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_left, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_right, "id"), ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
              return 1;
            } else {
              return 0;
            }
          }
        });
      };
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "sort", [_p$23]);
      const _p$24 = (v_item) => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "threads");
        const _p$25 = (v_thread) => {
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_thread, "buildingId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"));
          return _p$26;
        };
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "filter", [_p$25]);
        const _p$26 = (v_thread) => _M0FP36vectie14moontown_2dweb6bridge3get(v_thread, "id");
        const v_thread_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$26])]);
        const _tmp$9 = { _0: "building", _1: v_item };
        const _tmp$10 = { _0: "restoreVisibility", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_visibility.val, [v_item]) };
        const _tmp$11 = { _0: "reviewPacket", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "reviewPacketAction"), [v_item, v_user_id]) };
        const _tmp$12 = { _0: "profileEdit", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "profileEditAction"), [v_item, v_user_id]) };
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "placements");
        const _p$27 = (v_entry) => {
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "buildingId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"));
          return _p$28;
        };
        const _tmp$14 = { _0: "placements", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "filter", [_p$27]), "length") };
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "agents");
        const _p$28 = (v_entry) => {
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "buildingId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"));
          return _p$29;
        };
        const _tmp$16 = { _0: "agents", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "filter", [_p$28]), "length") };
        const _tmp$17 = { _0: "threads", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_thread_ids, "size") };
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "messages");
        const _p$29 = (v_entry) => _M0FP36vectie14moontown_2dweb6bridge4call(v_thread_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "threadId")]);
        const _tmp$19 = { _0: "messages", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "filter", [_p$29]), "length") };
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "runs");
        const _p$30 = (v_entry) => {
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "buildingId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"));
          return _p$31;
        };
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, _tmp$12, { _0: "retained", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$16, _tmp$17, _tmp$19, { _0: "runs", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "filter", [_p$30]), "length") }], 5)) }], 5));
      };
      const v_results = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$24]);
      const _tmp$6 = v_ok.val;
      const _tmp$7 = { _0: "ok", _1: true };
      const _p$25 = "archived-buildings";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "kind", _1: _p$25 }, { _0: "userId", _1: v_user_id }, { _0: "query", _1: v_query }, { _0: "results", _1: v_results }], 5))]);
    };
    v_archived_buildings.val = _p$20;
    const _p$21 = (v_state, v_user_id, v_body) => {
      const v_building_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_expected_version = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_building_id.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId");
      v_expected_version.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "expectedVersion");
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_building_id.val);
      const _p$23 = "string";
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$22, _p$23);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$24, () => {
        const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_building_id.val, "trim", []));
        return _p$25;
      }), () => {
        const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [v_expected_version.val]));
        return _p$25;
      }), () => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_expected_version.val, 1, "<");
        return _p$25;
      }))) {
        const _tmp$2 = v_json.val;
        const _tmp$3 = { _0: "ok", _1: false };
        const _p$25 = "restore-building";
        const _tmp$4 = { _0: "kind", _1: _p$25 };
        const _p$26 = "building-id-and-version-required";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [400, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "reason", _1: _p$26 }], 3))]);
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$25 = (v_item) => {
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_building_id.val);
        return _p$26;
      };
      const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$25]);
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_target);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_edit.val, [v_target, v_user_id]));
        return _p$27;
      }))) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _p$27 = "restore-building";
        const _tmp$5 = { _0: "kind", _1: _p$27 };
        const _p$28 = "building-not-editable";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [404, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$28 }], 3))]);
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "visibility");
      const _p$27 = "archived";
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$27);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        const _tmp$4 = v_json.val;
        const _tmp$5 = { _0: "ok", _1: false };
        const _p$29 = "restore-building";
        const _tmp$6 = { _0: "kind", _1: _p$29 };
        const _p$30 = "building-not-archived";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [409, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "reason", _1: _p$30 }, { _0: "buildingId", _1: v_building_id.val }], 4))]);
      }
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "version"), v_expected_version.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
        const _tmp$4 = v_json.val;
        const _tmp$5 = { _0: "ok", _1: false };
        const _p$30 = "restore-building";
        const _tmp$6 = { _0: "kind", _1: _p$30 };
        const _p$31 = "building-version-changed";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [409, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "reason", _1: _p$31 }, { _0: "buildingId", _1: v_building_id.val }, { _0: "currentVersion", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "version") }], 5))]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "visibility", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_visibility.val, [v_target]));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "updatedAtMs", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "version", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "version"), 1));
      const _tmp$4 = v_audit.val;
      const _p$30 = "building";
      const _tmp$5 = v_building_id.val;
      const _p$31 = "building.restored";
      const _p$32 = `Archived building restored locally as ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "visibility"))}; retained history preserved.`;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_state, v_user_id, _p$30, _tmp$5, _p$31, _p$32]);
      const _tmp$6 = v_ok.val;
      const _tmp$7 = { _0: "ok", _1: true };
      const _p$33 = "restore-building";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "kind", _1: _p$33 }, { _0: "building", _1: v_target }], 3))]);
    };
    v_restore_building.val = _p$21;
    const _p$22 = (v_state, v_user_id, v_body) => {
      const v_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_building_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "id"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "agentId")), () => {
        const _p$23 = `agent-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "agents"), "length"), 1))}`;
        return _p$23;
      });
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "agents");
      const _p$23 = (v_item) => {
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_id.val);
        return _p$24;
      };
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "some", [_p$23]))) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _p$24 = "create-agent";
        const _tmp$5 = { _0: "kind", _1: _p$24 };
        const _p$25 = "agent-exists";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [409, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$25 }, { _0: "id", _1: v_id.val }], 4))]);
      }
      v_building_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_building_id.val)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
        const _p$24 = (v_item) => {
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_building_id.val);
          return _p$25;
        };
        const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "find", [_p$24]);
        const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_target);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
          const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_edit.val, [v_target, v_user_id]));
          return _p$26;
        }))) {
          const _tmp$4 = v_json.val;
          const _tmp$5 = { _0: "ok", _1: false };
          const _p$26 = "create-agent";
          const _tmp$6 = { _0: "kind", _1: _p$26 };
          const _p$27 = "building-not-editable";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [403, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "reason", _1: _p$27 }, { _0: "buildingId", _1: v_building_id.val }], 4))]);
        }
      }
      const v_agent = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id.val }, { _0: "displayName", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "displayName"), () => {
        const _p$24 = "Local Agent";
        return _p$24;
      }) }, { _0: "ownerId", _1: v_user_id }, { _0: "buildingId", _1: v_building_id.val }, { _0: "capabilities", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "capabilities"), () => {
        const _p$24 = "answer";
        return _M0FP36vectie14moontown_2dweb6bridge4list([_p$24]);
      }) }, { _0: "version", _1: 1 }], 6));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "agents"), "push", [v_agent]);
      const _tmp$3 = v_audit.val;
      const _p$24 = "agent";
      const _tmp$4 = v_id.val;
      const _p$25 = "agent.created";
      const _p$26 = "Agent created locally.";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_state, v_user_id, _p$24, _tmp$4, _p$25, _p$26]);
      const _tmp$5 = v_ok.val;
      const _tmp$6 = { _0: "ok", _1: true };
      const _p$27 = "create-agent";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "kind", _1: _p$27 }, { _0: "agent", _1: v_agent }], 3))]);
    };
    v_create_agent.val = _p$22;
    const _p$23 = (v_state, v_user_id, v_body) => {
      const v_building_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_thread_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_run_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_message_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_building_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId"), () => {
        const _p$24 = "policy-hall";
        return _p$24;
      });
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$24 = (v_item) => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_building_id.val);
        return _p$25;
      };
      const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$24]);
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_target);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
        const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_view.val, [v_target, v_user_id]));
        return _p$26;
      }))) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _p$26 = "chat-send";
        const _tmp$5 = { _0: "kind", _1: _p$26 };
        const _p$27 = "building-not-visible";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [404, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$27 }, { _0: "buildingId", _1: v_building_id.val }], 4))]);
      }
      v_thread_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "threadId"), () => {
        const _p$26 = `thread-${_M0FP36vectie14moontown_2dweb6bridge4text(v_building_id.val)}`;
        return _p$26;
      });
      v_run_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "runId"), () => {
        const _p$26 = `run-${_M0FP36vectie14moontown_2dweb6bridge4text(v_thread_id.val)}-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "runs"), "length"), 1))}`;
        return _p$26;
      });
      v_message_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "messageId"), () => {
        const _p$26 = `msg-${_M0FP36vectie14moontown_2dweb6bridge4text(v_thread_id.val)}-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "messages"), "length"), 1))}`;
        return _p$26;
      });
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "threads");
      const _p$26 = (v_item) => {
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_thread_id.val);
        return _p$27;
      };
      let v_thread = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "find", [_p$26]);
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_thread);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        const _tmp$4 = { _0: "id", _1: v_thread_id.val };
        const _tmp$5 = { _0: "buildingId", _1: v_building_id.val };
        const _p$28 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "title"))} chat`;
        v_thread = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "title", _1: _p$28 }, { _0: "messageCount", _1: 0 }, { _0: "unreadCount", _1: 0 }, { _0: "version", _1: 1 }], 6));
        v_thread;
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "threads"), "push", [v_thread]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_thread, "messageCount", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_thread, "messageCount"), 1));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_thread, "unreadCount", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_thread, "unreadCount"), 1));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "messages");
      const _tmp$5 = { _0: "id", _1: v_message_id.val };
      const _tmp$6 = { _0: "threadId", _1: v_thread_id.val };
      const _tmp$7 = { _0: "actorId", _1: v_user_id };
      const _p$28 = "user";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, { _0: "actorLabel", _1: _p$28 }, { _0: "body", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "body"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "message")), () => {
        const _p$29 = "Ask local agent.";
        return _p$29;
      }) }, { _0: "createdAtMs", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []) }, { _0: "version", _1: 1 }], 7))]);
      const _tmp$8 = { _0: "id", _1: v_run_id.val };
      const _tmp$9 = { _0: "userId", _1: v_user_id };
      const _tmp$10 = { _0: "buildingId", _1: v_building_id.val };
      const _tmp$11 = { _0: "bookId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "primaryBookId") };
      const _tmp$12 = { _0: "agentId", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "agentId"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value) };
      const _tmp$13 = { _0: "threadId", _1: v_thread_id.val };
      const _p$29 = "waiting_review";
      const v_run = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "status", _1: _p$29 }, { _0: "summary", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "answerSummary"), () => {
        const _p$30 = "Local answer waiting for review.";
        return _p$30;
      }) }, { _0: "createdAtMs", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []) }, { _0: "updatedAtMs", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []) }, { _0: "version", _1: 1 }], 11));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "runs"), "push", [v_run]);
      const _tmp$14 = v_audit.val;
      const _p$30 = "run";
      const _tmp$15 = v_run_id.val;
      const _p$31 = "chat.sent";
      const _p$32 = "Chat message recorded for reviewable agent run.";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_state, v_user_id, _p$30, _tmp$15, _p$31, _p$32]);
      const _tmp$16 = v_ok.val;
      const _tmp$17 = { _0: "ok", _1: true };
      const _p$33 = "chat-send";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, { _0: "kind", _1: _p$33 }, { _0: "thread", _1: v_thread }, { _0: "run", _1: v_run }], 4))]);
    };
    v_send_chat.val = _p$23;
    const _p$24 = (v_state, v_user_id, v_body, v_status, v_action) => {
      const v_run_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_run_id.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "runId"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "id"));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "runs");
      const _p$25 = (v_item) => {
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_run_id.val);
        return _p$26;
      };
      const v_run = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$25]);
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_run);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _tmp$5 = { _0: "kind", _1: v_action };
        const _p$27 = "run-not-found";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [404, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$27 }, { _0: "runId", _1: v_run_id.val }], 4))]);
      }
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "userId"), v_user_id);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        const _tmp$3 = v_json.val;
        const _tmp$4 = { _0: "ok", _1: false };
        const _tmp$5 = { _0: "kind", _1: v_action };
        const _p$28 = "run-not-owned";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [403, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "reason", _1: _p$28 }, { _0: "runId", _1: v_run_id.val }], 4))]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_run, "status", v_status);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_run, "summary", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "summary"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_run, "summary")));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_run, "updatedAtMs", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_run, "version", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "version"), 1));
      const _tmp$3 = v_audit.val;
      const _p$28 = "run";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_state, v_user_id, _p$28, v_run_id.val, v_action, _M0FP36vectie14moontown_2dweb6bridge3get(v_run, "summary")]);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ok.val, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ok", _1: true }, { _0: "kind", _1: v_action }, { _0: "run", _1: v_run }], 3))]);
    };
    v_update_run.val = _p$24;
    const _p$25 = (v_state, v_user_id) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$26 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_view.val, [v_item, v_user_id]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$26]);
    };
    v_visible_buildings.val = _p$25;
    const _p$26 = (v_building$2, v_user_id) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_building$2, "visibility");
      const _p$27 = "archived";
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$27);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        return false;
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_building$2, "visibility");
      const _p$29 = "published";
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$29);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$30, () => {
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_building$2, "ownerId"), v_user_id);
        return _p$31;
      }), () => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_building$2, "ownerId");
        const _p$31 = "org-a";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$31);
        return _p$32;
      }), () => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_building$2, "ownerId");
        const _p$31 = "system";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$31);
        return _p$32;
      });
    };
    v_can_view.val = _p$26;
    const _p$27 = (v_building$2, v_user_id) => {
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_building$2, "ownerId"), v_user_id);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$28, () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_building$2, "ownerId");
        const _p$29 = "org-a";
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$29);
        return _p$30;
      });
    };
    v_can_edit.val = _p$27;
    const _p$28 = (v_state, v_user_id, v_object_kind, v_object_id, v_action, v_summary) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "auditEvents");
      const _p$29 = `audit-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "auditEvents"), "length"), 1))}`;
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$29 }, { _0: "actorUserId", _1: v_user_id }, { _0: "objectKind", _1: v_object_kind }, { _0: "objectId", _1: v_object_id }, { _0: "action", _1: v_action }, { _0: "summary", _1: v_summary }, { _0: "createdAtMs", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []) }], 7))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_audit.val = _p$28;
    const _p$29 = (v_req) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_req, "method");
      const _p$30 = "GET";
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$30);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_req, "method");
        const _p$32 = "HEAD";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$32);
        return _p$33;
      }))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "fromAsync", [v_req]);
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3848State__0(_cont_param));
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
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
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
        return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3848State__0(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_read_json.val = _p$29;
    const _p$30 = (v_res) => {
      const _p$31 = "Access-Control-Allow-Origin";
      const _p$32 = "*";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "setHeader", [_p$31, _p$32]);
      const _p$33 = "Access-Control-Allow-Methods";
      const _p$34 = "GET,POST,OPTIONS";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "setHeader", [_p$33, _p$34]);
      const _p$35 = "Access-Control-Allow-Headers";
      const _p$36 = "content-type,x-miniapp-session";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "setHeader", [_p$35, _p$36]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_set_cors.val = _p$30;
    const _p$31 = (v_res, v_status, v_body) => {
      const _p$32 = "application/json; charset=utf-8";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "writeHead", [v_status, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$32 }], 1))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "end", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_body])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_send_json.val = _p$31;
    const _p$32 = (v_body) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_json.val, [200, v_body]);
    v_ok.val = _p$32;
    const _p$33 = (v_status, v_body) => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: v_status }, { _0: "body", _1: v_body }], 2));
    v_json.val = _p$33;
    const _p$34 = (v_state_path, arg_1) => {
      const v_reset_state = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
      const v_resolved = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path"), "resolve", [v_state_path]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_reset_state, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fs"), "existsSync", [v_resolved])))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fs"), "unlinkSync", [v_resolved]);
      }
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fs"), "existsSync", [v_resolved]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_initial_state.val, []);
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fs");
      const _p$36 = "utf8";
      const v_loaded = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "parse", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "readFileSync", [v_resolved, _p$36])]);
      const v_state = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_initial_state.val, []);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_durable_keys.val);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$4) {
          const item_23652 = _bind$5[_];
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_loaded, _M0FP36vectie14moontown_2dweb6bridge4text(item_23652))]))) {
            _M0FP36vectie14moontown_2dweb6bridge3put(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(item_23652), _M0FP36vectie14moontown_2dweb6bridge3get(v_loaded, _M0FP36vectie14moontown_2dweb6bridge4text(item_23652)));
          }
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_state;
    };
    v_load_state.val = _p$34;
    const _p$35 = (v_state_path, v_state) => {
      const v_resolved = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path"), "resolve", [v_state_path]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fs"), "mkdirSync", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path"), "dirname", [v_resolved]), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
      const _p$36 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_resolved)}.${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "pid"))}.tmp`;
      const v_tmp_path = _p$36;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fs");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_serialize_state.val, [v_state]), _M0FP36vectie14moontown_2dweb6bridge11null__value, 2]);
      const _p$37 = "\n";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "writeFileSync", [v_tmp_path, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$37)]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "fs"), "renameSync", [v_tmp_path, v_resolved]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_save_state.val = _p$35;
    const _p$36 = (v_state) => {
      const v_output = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "version", _1: 1 }, { _0: "savedAtMs", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now.val, []) }], 2));
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_durable_keys.val);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item_24182 = _bind$5[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(v_output, _M0FP36vectie14moontown_2dweb6bridge4text(item_24182), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(item_24182)));
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_output;
    };
    v_serialize_state.val = _p$36;
    const _p$37 = (v_port, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const v_state_path = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
        const _p$38 = "";
        return _p$38;
      });
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(v_state_path, () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "os"), "tmpdir", []);
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$4 = _tmp$3;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "pid"));
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_now.val, []);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _p$38 = `moontown-miniapp-local-backend-smoke-${_tmp$5}-${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$6)}.json`;
        return _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "join", [_tmp$4, _p$38]);
      });
      let v_effective_state_path;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_effective_state_path = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "pid"));
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_now.val, []);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$38 = `smoke-persisted-building-${_tmp$2}-${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$3)}`;
      const v_smoke_building_id = _p$38;
      const _p$39 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_smoke_building_id)}-archive`;
      const v_archive_building_id = _p$39;
      const _tmp$4 = v_create_server.val;
      const _tmp$5 = v_load_state.val;
      const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state_path);
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [v_effective_state_path, _p$40]);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$7 = _tmp$6;
      const _p$41 = (v_state) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_state.val, [v_effective_state_path, v_state]);
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_tmp$7, _p$41]);
      let v_server;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        v_server = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
      const _p$42 = (v_resolve) => {
        const _p$43 = "127.0.0.1";
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_server, "listen", [v_port, _p$43, v_resolve]);
      };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$8, [_p$42]);
      let _tmp$9;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$9 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__2(_cont_param, bindings, v_load_state, v_get, v_post, v_port, v_state_path, v_effective_state_path, v_smoke_building_id, v_archive_building_id, v_server, _cont$2, _err_cont$2));
          let _tmp$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$10 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$11 = _tmp$10;
          if (_tmp$11.$tag === 1) {
            const _Some = _tmp$11;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$10;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$10 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$11 = _tmp$10;
      if (_tmp$11.$tag === 1) {
        const _Some = _tmp$11;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3988State__2(_payload, bindings, v_load_state, v_get, v_post, v_port, v_state_path, v_effective_state_path, v_smoke_building_id, v_archive_building_id, v_server, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_smoke.val = _p$37;
    const _p$38 = (v_url, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const v_headers = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("fetch"), [v_url, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "headers", _1: v_headers }], 1))]);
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS7498State__0(_cont_param));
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
            _cont$2(_payload);
            return;
          } else {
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
        return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS7498State__0(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_get.val = _p$38;
    const _p$39 = (v_url, v_body) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
      const _p$40 = "POST";
      const _tmp$3 = { _0: "method", _1: _p$40 };
      const _p$41 = "application/json";
      const _tmp$4 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$41 }], 1)) };
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_body]);
      let _tmp$5;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$5 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [v_url, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "body", _1: _tmp$5 }], 3))]);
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS7638State__0(_cont_param));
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
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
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
        return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS7638State__0(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_post.val = _p$39;
    v_default_port.val = 18191;
    const _p$40 = "users";
    const _p$41 = "buildings";
    const _p$42 = "placements";
    const _p$43 = "agents";
    const _p$44 = "threads";
    const _p$45 = "messages";
    const _p$46 = "runs";
    const _p$47 = "auditEvents";
    v_durable_keys.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, _p$41, _p$42, _p$43, _p$44, _p$45, _p$46, _p$47]);
    const _p$48 = () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []);
    v_now.val = _p$48;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "argv"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "pathToFileURL");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "argv"), _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4]);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, "href"));
      return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$49);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$2)) {
      const _tmp$3 = v_parse_args.val;
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "argv"), "slice", [2]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4]);
      let v_args;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_args = _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_args, "smoke"))) {
        const _tmp$5 = v_smoke.val;
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_args, "port");
        let _tmp$7;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_args, "statePathExplicit"))) {
          _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_args, "statePath");
        } else {
          const _p$49 = "";
          _tmp$7 = _p$49;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_tmp$6, _tmp$7]);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3428State__1(_cont_param, v_initial_state, v_create_server, v_route_request, v_load_state, v_save_state));
            let _tmp$9;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$8;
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
          return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3428State__1(_payload, v_initial_state, v_create_server, v_route_request, v_load_state, v_save_state));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        const v_state_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path"), "resolve", [_M0FP36vectie14moontown_2dweb6bridge3get(v_args, "statePath")]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        v_state_path.val = _tmp$5;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_load_state.val, [v_state_path.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_args, "resetState")]);
        let v_state;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          v_state = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$6 = v_create_server.val;
        const _p$49 = (v_next_state) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_state.val, [v_state_path.val, v_next_state]);
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [v_state, _p$49]);
        let _tmp$7;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$7 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$8 = _tmp$7;
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_args, "port");
        const _p$50 = "127.0.0.1";
        const _p$51 = () => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
          const _p$52 = `moontown-miniapp-local-backend=http://127.0.0.1:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_args, "port"))}`;
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "log", [_p$52]);
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
          const _p$53 = "wechat-devtools-backendBaseUrl=http://127.0.0.1:";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "log", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$53, _M0FP36vectie14moontown_2dweb6bridge3get(v_args, "port"))]);
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
          const _p$54 = "moontown-miniapp-local-state=";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "log", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$54, v_state_path.val)]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "listen", [_tmp$9, _p$50, _p$51]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3428State__0(undefined, v_initial_state, v_create_server, v_route_request, v_load_state, v_save_state));
      }
    } else {
      return _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb28miniapp__local__backend__mjs70_24vectie_2fmoontown_2dweb_2fminiapp__local__backend__mjs_2einitializeL5StateS3428State__0(undefined, v_initial_state, v_create_server, v_route_request, v_load_state, v_save_state));
    }
  });
}

const townModule = await _M0FP36vectie14moontown_2dweb28miniapp__local__backend__mjs10initialize({meta: import.meta, "fs": townImport0["default"], "http": townImport1["default"], "os": townImport2["default"], "path": townImport3["default"], "URL": townImport4["URL"], "pathToFileURL": townImport4["pathToFileURL"], "MAX_MINIAPP_SESSIONS": townImport5["MAX_MINIAPP_SESSIONS"], "authorizeMiniappRequest": townImport5["authorizeMiniappRequest"], "pruneMiniappSessions": townImport5["pruneMiniappSessions"], "buildingReviewPacket": townImport6["buildingReviewPacket"], "reviewPacketAction": townImport6["reviewPacketAction"], "conversationSearch": townImport7["conversationSearch"], "runInbox": townImport8["runInbox"], "inspectRun": townImport8["inspectRun"], "buildingProfile": townImport9["buildingProfile"], "profileEditAction": townImport9["profileEditAction"]});
export const initialState = townModule["initialState"];
export const createServer = townModule["createServer"];
export const routeRequest = townModule["routeRequest"];
export const loadState = townModule["loadState"];
export const saveState = townModule["saveState"];
