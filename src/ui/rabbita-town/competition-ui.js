// Generated from src/ui/town-web/competition_ui_js/module.mbt by scripts/build-web.mbtx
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
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8318State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8318State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8468State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8468State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8608State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8608State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19competition__ui__js75_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitialize_2e_2acontinueL5StateS8748State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js75_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitialize_2e_2acontinueL5StateS8748State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8888State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8888State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9068State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9068State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9028State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9028State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9428State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9428State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9668State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9668State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9628State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9628State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9938State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9938State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS821(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS821(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS821(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS840(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS840(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS840(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS905(_state) {
  const _State_0 = _state;
  const v_input = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _p$2 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "value", _p$2);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS906(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS907(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS908(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS909(_state) {
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS910(_state) {
  const _State_0 = _state;
  const v_file = _State_0._3;
  const v_book_form = _State_0._2;
  const v_show_feedback = _State_0._1;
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
    const _p$2 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_book_form, "elements"), "release"), "files"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), v_file);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
      const _p$3 = "book-publish";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_show_feedback, [_p$3, _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS911(_state) {
  const _State_0 = _state;
  const _arg = _State_0._8;
  const v_file = _State_0._7;
  const v_pending_release = _State_0._6;
  const v_book_publish = _State_0._5;
  const v_book_form = _State_0._4;
  const v_show_feedback = _State_0._3;
  const v_active_book_release = _State_0._2;
  const v_by_id = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg, "decode", [_cont_param]);
  let v_release;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_release = _ok._0;
  } else {
    return _bind$3;
  }
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_book_form, "elements"), "release"), "files"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), v_file);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [v_release]);
  let group_15413;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    group_15413 = _ok._0;
  } else {
    return _bind$4;
  }
  const v_schema = _M0FP36vectie14moontown_2dweb6bridge3get(group_15413, "schema");
  const v_version = _M0FP36vectie14moontown_2dweb6bridge3get(group_15413, "version");
  const v_brief = _M0FP36vectie14moontown_2dweb6bridge3get(group_15413, "brief");
  const v_book_id = _M0FP36vectie14moontown_2dweb6bridge3get(group_15413, "book_id");
  const _p$3 = "moonbook.competition.v1";
  const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_schema, _p$3);
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$4, () => {
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "id"));
    const _p$6 = "string";
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$5, _p$6);
    return _p$7;
  }), () => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$5 = "^[a-z0-9-]{1,64}$";
    const _p$6 = "";
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$5, _p$6]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "id")]);
    let _tmp$3;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$3 = _ok._0;
    } else {
      return _bind$6;
    }
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3);
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$7);
  });
  let _tmp$2;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$2 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_tmp$2, () => {
    const _p$5 = `contest-event-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "id"))}`;
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_book_id, _p$5);
    return _p$6;
  }), () => {
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_version);
    const _p$6 = "string";
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$5, _p$6);
    return _p$7;
  }), () => {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$5 = "^[a-zA-Z0-9.-]{1,48}$";
    const _p$6 = "";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$5, _p$6]), "test", [v_version]);
    let _tmp$4;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$4 = _ok._0;
    } else {
      return _bind$7;
    }
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$4);
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$7);
  });
  let _tmp$3;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$3 = _ok._0;
  } else {
    return _bind$6;
  }
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3)) {
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
    const _p$5 = "Choose a valid competition MoonBook release.";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$4, [_p$5]);
    let _tmp$5;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$5 = _ok._0;
    } else {
      return _bind$7;
    }
    const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$5);
    let _tmp$6;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$6 = _ok._0;
    } else {
      return _bind$8;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
  }
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_active_book_release.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "id")]);
  let v_previous;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    v_previous = _ok._0;
  } else {
    return _bind$7;
  }
  v_pending_release.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "release", _1: v_release }, { _0: "challengeId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "id") }, { _0: "expected", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "sha256"), () => {
    const _p$5 = "";
    return _p$5;
  }) }], 3));
  v_pending_release.val;
  const _tmp$4 = v_by_id.val;
  const _p$5 = "book-release-summary";
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$5]);
  let _tmp$5;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$5 = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$6 = _tmp$5;
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "name"));
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "id"));
  let _tmp$9;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_previous)) {
    const _p$6 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "version"))} → `;
    _tmp$9 = _p$6;
  } else {
    const _p$6 = "";
    _tmp$9 = _p$6;
  }
  const _p$6 = `${_tmp$7} (${_tmp$8}) · ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$9)}${_M0FP36vectie14moontown_2dweb6bridge4text(v_version)}`;
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "textContent", _p$6);
  const _p$7 = "book-publish";
  const _p$8 = "";
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_show_feedback, [_p$7, _p$8]);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(v_book_publish, "disabled", false);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS912(_state) {
  const _State_0 = _state;
  const v_pending = _State_0._6;
  const v_pending_release = _State_0._5;
  const v_book_publish = _State_0._4;
  const v_book_form = _State_0._3;
  const v_select_challenge = _State_0._2;
  const v_by_id = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_book_form, "reset", []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    v_pending_release.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_pending_release.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_book_publish, "disabled", true);
    const _tmp$2 = v_by_id.val;
    const _p$2 = "book-release-summary";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$2]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$4 = _tmp$3;
    const _p$3 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _p$3);
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_select_challenge, [_M0FP36vectie14moontown_2dweb6bridge3get(v_pending, "challengeId")]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS913(_state) {
  const _State_0 = _state;
  const v_show_feedback = _State_0._1;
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
    const _p$2 = "program";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_show_feedback, [_p$2, _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS914(_state) {
  const _State_0 = _state;
  const v_payload = _State_0._2;
  const v_select_challenge = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_select_challenge, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "brief"), "id")]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS915(_state) {
  const _State_0 = _state;
  const v_form = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reset", []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb19competition__ui__js10initialize(_bindings) {
  const v_safe_external_u_r_l = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_filter_f_a_q = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_validate_tracks = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_validate_competition_calendar = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_parse_competition_rubric = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_create_editor_control = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_submission_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_create_competition_u_i = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_value) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      const v_url = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_value]);
      let _tmp$2;
      const _p$3 = "https:";
      const _p$4 = "http:";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$3, _p$4]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "protocol")]))) {
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "href");
      } else {
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      }
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2);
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
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_safe_external_u_r_l.val = _p$2;
  const _p$3 = (v_items, v_query) => {
    const v_needle = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_query, "trim", []), "toLocaleLowerCase", []);
    const _p$4 = (v_item) => {
      const _p$5 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "category"))} ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "question"))} ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "answer"))}`;
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_p$5, "toLocaleLowerCase", []), "includes", [v_needle]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_items, "filter", [_p$4]);
  };
  v_filter_f_a_q.val = _p$3;
  const _p$4 = (v_tracks) => {
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_tracks, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$6 = "Add at least one competition track.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$6]));
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _p$6 = (v_track) => _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "id");
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(v_tracks, "map", [_p$6])]), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_tracks, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$8 = "Every track needs a unique ID.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$8]));
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_tracks);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_700 = _bind$5[_];
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$8 = "^[a-z0-9-]{1,64}$";
        const _p$9 = "";
        const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$8, _p$9]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "id")]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
          const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "name"), "trim", []));
          return _p$11;
        }))) {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$11 = "Each track needs a lowercase ID and name.";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$11]));
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(item_700, "scoring_mode");
        const _p$11 = "metric";
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$11);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
          const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "runner_key"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
            const _p$14 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "name"))}: choose a registered benchmark runner.`;
            return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$14]));
          }
          const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "metrics"), "length"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
            const _p$15 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "name"))}: add at least one metric.`;
            return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$15]));
          }
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(item_700, "metrics");
          const _p$15 = (v_metric) => _M0FP36vectie14moontown_2dweb6bridge3get(v_metric, "id");
          const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$15])]), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "metrics"), "length"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
            const _p$17 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "name"))}: metric IDs must be unique.`;
            return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$17]));
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "metrics"));
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$8 = 0;
          while (true) {
            const _$2 = _tmp$8;
            if (_$2 < _bind$7) {
              const item_1250 = _bind$8[_$2];
              const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_1250, "id"));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$17, () => {
                const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_1250, "label"));
                return _p$18;
              }), () => {
                const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moontown_2dweb6bridge3get(item_1250, "baseline")]));
                return _p$18;
              }), () => {
                const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_1250, "baseline"), 0, "<=");
                return _p$18;
              }), () => {
                const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moontown_2dweb6bridge3get(item_1250, "weight")]));
                return _p$18;
              }), () => {
                const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(item_1250, "weight"), 0, "<=");
                return _p$18;
              }))) {
                const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
                const _p$18 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "name"))}: metrics need a name, positive baseline, and positive weight.`;
                return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [_p$18]));
              }
              _tmp$8 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "gates"));
          const _bind$10 = _bind$9.len;
          const _bind$11 = _bind$9.buf;
          let _tmp$9 = 0;
          while (true) {
            const _$2 = _tmp$9;
            if (_$2 < _bind$10) {
              const item_1556 = _bind$11[_$2];
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(item_700, "metrics");
              const _p$17 = (v_metric) => {
                const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_1556, "metric_id"));
                return _p$18;
              };
              const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "some", [_p$17]));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
                const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moontown_2dweb6bridge3get(item_1556, "threshold")]));
                return _p$19;
              }))) {
                const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
                const _p$19 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_700, "name"))}: each qualification gate must reference a metric and threshold.`;
                return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$11, [_p$19]));
              }
              _tmp$9 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_tracks;
  };
  v_validate_tracks.val = _p$4;
  const _p$5 = (v_program, v_deadline_ms) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Intl"), "DateTimeFormat");
      const _p$6 = "en";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$6, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "timeZone", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_program, "timezone") }], 1))]), "format", []);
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
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$6 = "Choose a valid IANA time zone, such as Asia/Shanghai or UTC.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$6]));
    }
    const v_open = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_program, "registration_open_ms")]);
    const v_close = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_program, "registration_close_ms")]);
    const v_submissions = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_program, "submission_open_ms")]);
    const v_review = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_program, "review_close_ms")]);
    const v_deadline = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_deadline_ms]);
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([v_open, v_close, v_submissions, v_review, v_deadline]), "every", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_open, v_close, ">");
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_open, v_submissions, ">");
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_close, v_deadline, ">");
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_submissions, v_deadline, ">=");
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_review, v_deadline, "<");
      return _p$7;
    }))) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$7 = "Calendar order: registration opens before registration closes and submissions open; both close by the submission deadline; review closes after the deadline.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$7]));
    }
    return v_program;
  };
  v_validate_competition_calendar.val = _p$5;
  const _p$6 = (v_text, v_tracks) => {
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_text, "trim", []));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => {
      const _p$8 = (v_track) => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "scoring_mode");
        const _p$9 = "rubric";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$9);
        return _p$10;
      };
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_tracks, "some", [_p$8]));
      return _p$9;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge4list([]);
    }
    const _p$8 = "\n";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_text, "split", [_p$8]);
    const _p$9 = (v_line) => _M0FP36vectie14moontown_2dweb6bridge4call(v_line, "trim", []);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$9]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
    const _p$10 = (v_line) => {
      const _p$11 = "|";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(v_line, "split", [_p$11]);
      const _p$12 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_item, "trim", []);
      const group_2895 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$12]);
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(group_2895, "0");
      const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(group_2895, "1");
      const v_points = _M0FP36vectie14moontown_2dweb6bridge3get(group_2895, "2");
      const v_extra = _M0FP36vectie14moontown_2dweb6bridge4call(group_2895, "slice", [3]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_extra, "length"), () => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$13 = "^[a-z0-9-]{1,64}$";
        const _p$14 = "";
        const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$13, _p$14]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_id, () => {
          const _p$16 = "";
          return _p$16;
        })]));
        return _p$15;
      }), () => {
        const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_label);
        return _p$13;
      }), () => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$13 = "^[1-9]\\d*$";
        const _p$14 = "";
        const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$13, _p$14]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_points, () => {
          const _p$16 = "";
          return _p$16;
        })]));
        return _p$15;
      }))) {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$13 = "Use id | Label | Max points for each rubric line.";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_p$13]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "label", _1: v_label }, { _0: "max_points", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_points]) }], 3));
    };
    const v_result = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$10]);
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_result, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$11, () => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _p$12 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id");
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge4call(v_result, "map", [_p$12])]), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_result, "length"));
      return _p$13;
    }))) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$12 = "Add unique rubric criteria for human review tracks.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$12]));
    }
    return v_result;
  };
  v_parse_competition_rubric.val = _p$6;
  const _p$7 = (v_document, v_key, arg_2, arg_3) => {
    const v_value = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
      const _p$8 = "";
      return _p$8;
    });
    const v_options = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    let v_tag;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "choices"))) {
      const _p$8 = "select";
      v_tag = _p$8;
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "multiline"))) {
        const _p$8 = "textarea";
        v_tag = _p$8;
      } else {
        const _p$8 = "input";
        v_tag = _p$8;
      }
    }
    const v_control = _M0FP36vectie14moontown_2dweb6bridge4call(v_document, "createElement", [v_tag]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_control, "dataset"), "field", v_key);
    const _p$8 = "input";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_tag, _p$8);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "type", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "type"), () => {
        const _p$10 = "text";
        return _p$10;
      }));
    }
    const _p$10 = "select";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_tag, _p$10);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "choices"));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item_3701 = _bind$5[_];
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_3701, "0");
          const v_title = _M0FP36vectie14moontown_2dweb6bridge3get(item_3701, "1");
          const _p$12 = "option";
          const v_option = _M0FP36vectie14moontown_2dweb6bridge4call(v_document, "createElement", [_p$12]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "value", v_id);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "textContent", v_title);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_control, "add", [v_option]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    const _p$12 = "textarea";
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_tag, _p$12);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "rows", 2);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "required"))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "required", true);
    }
    const _p$14 = "input";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_tag, _p$14);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => {
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "min"), _M0FP36vectie14moontown_2dweb6bridge7missing);
      return _p$16;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "min", _M0FP36vectie14moontown_2dweb6bridge3get(v_options, "min"));
    }
    const _p$16 = "input";
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_tag, _p$16);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_options, "step")))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "step", _M0FP36vectie14moontown_2dweb6bridge3get(v_options, "step"));
    }
    const _p$18 = "select";
    const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_tag, _p$18);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_options, "placeholder")))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "placeholder", _M0FP36vectie14moontown_2dweb6bridge3get(v_options, "placeholder"));
    }
    const _p$20 = "input";
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_tag, _p$20);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_options, "pattern")))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "pattern", _M0FP36vectie14moontown_2dweb6bridge3get(v_options, "pattern"));
    }
    const _p$22 = "select";
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_tag, _p$22);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$23, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_options, "maxLength")))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "maxLength", _M0FP36vectie14moontown_2dweb6bridge3get(v_options, "maxLength"));
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "value", v_value);
    return v_control;
  };
  v_create_editor_control.val = _p$7;
  const _p$8 = (v_submission, arg_1, arg_2, arg_3) => {
    const v_runs = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const v_evaluations = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const v_appeals = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$9 = (v_run) => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_submission, "id"));
      return _p$10;
    };
    const v_relevant = _M0FP36vectie14moontown_2dweb6bridge4call(v_runs, "filter", [_p$9]);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_relevant, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_latest = _M0FP36vectie14moontown_2dweb6bridge3get(v_relevant, _M0FP36vectie14moontown_2dweb6bridge4text(_p$10));
    const _p$11 = (v_item) => {
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_submission, "id"));
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "state");
        const _p$13 = "open";
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$13);
        return _p$14;
      });
    };
    const v_appeal = _M0FP36vectie14moontown_2dweb6bridge4call(v_appeals, "find", [_p$11]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_appeal)) {
      const _p$12 = "Appeal open";
      return _p$12;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_latest, "state");
    const _p$12 = "approved";
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$12);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$13, () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_latest, "reason");
      const _p$14 = "Unranked: qualification gates failed";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "startsWith", [_p$14]);
    }))) {
      const _p$14 = "Approved · unranked";
      return _p$14;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_latest)) {
      const _p$14 = "Queued";
      const _tmp$3 = { _0: "queued", _1: _p$14 };
      const _p$15 = "Running";
      const _tmp$4 = { _0: "running", _1: _p$15 };
      const _p$16 = "Run failed";
      const _tmp$5 = { _0: "failed", _1: _p$16 };
      const _p$17 = "Awaiting approval";
      const _tmp$6 = { _0: "review", _1: _p$17 };
      const _p$18 = "Approved · provisional";
      const _tmp$7 = { _0: "approved", _1: _p$18 };
      const _p$19 = "Rejected";
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "rejected", _1: _p$19 }], 6)), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_latest, "state"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_latest, "state"));
    }
    const _p$14 = (v_item) => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_submission, "id"));
      return _p$15;
    };
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_evaluations, "some", [_p$14]))) {
      const _p$15 = "Reviewed · provisional";
      return _p$15;
    } else {
      const _p$15 = "Awaiting review";
      return _p$15;
    }
  };
  v_submission_status.val = _p$8;
  const _p$9 = (v_context) => {
    const v_get_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_get_challenge = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_get_challenge_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_submit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_set_options = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_material_list = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pretty_time = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_append = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_by_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_list = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_uid = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_current_tab = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_material_team = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_form = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fields = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_program = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_viewer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_actor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_can_review = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_own_teams = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_profile = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_external_link = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_field = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_read_row = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_row_editor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_metric_spec = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_gate_spec = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_editorial_specs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_editor_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_update_rubric_requirement = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_add_track = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_tracks_from_editors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_date_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_local_date = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_collect_program = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_active_book_release = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_save_program = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_update_authoring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_load_builder = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_switch_tab = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_public = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_f_a_q = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_board = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_add_material = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_reset_materials = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_submission_package = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_invites = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_team_management = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_receipts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_review_queue = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$10 = (v_label, v_handler, arg_2) => {
      const v_style = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
        const _p$11 = "button button-light";
        return _p$11;
      });
      const _tmp$2 = v_node.val;
      const _p$11 = "button";
      const v_element = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$11, v_style, v_label]);
      const _p$12 = "button";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "type", _p$12);
      const _p$13 = "click";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_element, "addEventListener", [_p$13, v_handler]);
      return v_element;
    };
    v_button.val = _p$10;
    const _p$11 = (v_label, v_url) => {
      const v_safe = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_safe_external_u_r_l.val, [v_url]);
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_safe);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        const _tmp$2 = v_node.val;
        const _p$13 = "span";
        const _p$14 = "muted-note";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$13, _p$14, v_label]);
      }
      const _tmp$2 = v_node.val;
      const _p$13 = "a";
      const _p$14 = "";
      const v_link = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$13, _p$14, v_label]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", v_safe);
      const _p$15 = "_blank";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "target", _p$15);
      const _p$16 = "noopener noreferrer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "rel", _p$16);
      return v_link;
    };
    v_external_link.val = _p$11;
    const _p$12 = (v_parent, v_key, v_label, arg_3, arg_4) => {
      const v_value = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => {
        const _p$13 = "";
        return _p$13;
      });
      const v_options = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _tmp$2 = v_node.val;
      const _p$13 = "label";
      const _p$14 = "";
      const v_wrapper = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$13, _p$14, v_label]);
      const v_input = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_create_editor_control.val, [_M0FP36vectie14moontown_2dweb6bridge6global("document"), v_key, v_value, v_options]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_wrapper, "append", [v_input]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "append", [v_wrapper]);
      return v_input;
    };
    v_field.val = _p$12;
    const _p$13 = (v_row) => {
      const v_output = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _p$14 = ":scope > label > [data-field], :scope > .editor-grid > label > [data-field]";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_row, "querySelectorAll", [_p$14]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item_7577 = _bind$5[_];
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_7577, "dataset"), "field"));
          let _tmp$4;
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(item_7577, "type");
          const _p$15 = "number";
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$15);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
            _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_7577, "value")]);
          } else {
            _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_7577, "value"), "trim", []);
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_output, _tmp$3, _tmp$4);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_output;
    };
    v_read_row.val = _p$13;
    const _p$14 = (v_container, v_values, v_spec) => {
      const _tmp$2 = v_node.val;
      const _p$15 = "div";
      const _p$16 = "editor-row";
      const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$15, _p$16]);
      const _tmp$3 = v_node.val;
      const _p$17 = "div";
      const _p$18 = "editor-grid";
      const v_grid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$17, _p$18]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_spec);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$4) {
          const item_7956 = _bind$5[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_7956, "0");
          const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_7956, "1");
          const v_options = _M0FP36vectie14moontown_2dweb6bridge3get(item_7956, "2");
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_field.val, [v_grid, v_key, v_label, _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_values, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), () => {
            const _p$19 = "";
            return _p$19;
          }), _M0FP36vectie14moontown_2dweb6bridge11alternative(v_options, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))]);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$5 = v_append.val;
      const _tmp$6 = v_button.val;
      const _p$19 = "Remove";
      const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "remove", []);
      const _p$21 = "text-button remove-row";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_row, v_grid, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$19, _p$20, _p$21])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_container, "append", [v_row]);
      return v_row;
    };
    v_row_editor.val = _p$14;
    const _p$15 = () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "rubric");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$4 = v_by_id.val;
      const _p$16 = "track-editors";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$16]);
      const _p$17 = "[data-field=\"scoring_mode\"]";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "querySelectorAll", [_p$17])])]));
      const _p$18 = (v_input) => {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_input, "value");
        const _p$19 = "rubric";
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$19);
        return _p$20;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "required", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "some", [_p$18]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_update_rubric_requirement.val = _p$15;
    const _p$16 = (arg_0) => {
      const v_value = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _tmp$2 = v_node.val;
      const _p$17 = "fieldset";
      const _p$18 = "track-editor";
      const v_editor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$17, _p$18]);
      const _tmp$3 = v_append.val;
      const _tmp$4 = v_node.val;
      const _p$19 = "legend";
      const _p$20 = "";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_editor, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$19, _p$20, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "name"), () => {
        const _p$21 = "Competition track";
        return _p$21;
      })])]);
      const _tmp$5 = v_node.val;
      const _p$21 = "div";
      const _p$22 = "editor-grid";
      const v_grid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$21, _p$22]);
      const _tmp$6 = v_field.val;
      const _p$23 = "id";
      const _p$24 = "Track ID";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "id"), () => {
        const _p$25 = "";
        return _p$25;
      });
      const _tmp$8 = { _0: "required", _1: true };
      const _p$25 = "voice-speed";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_grid, _p$23, _p$24, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "placeholder", _1: _p$25 }], 2))]);
      const _tmp$9 = v_field.val;
      const _p$26 = "name";
      const _p$27 = "Track name";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_grid, _p$26, _p$27, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "name"), () => {
        const _p$28 = "";
        return _p$28;
      }), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
      const _tmp$10 = v_field.val;
      const _p$28 = "description";
      const _p$29 = "Description & eligibility";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_grid, _p$28, _p$29, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "description"), () => {
        const _p$30 = "";
        return _p$30;
      }), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }, { _0: "multiline", _1: true }], 2))]);
      const _tmp$11 = v_field.val;
      const _p$30 = "scoring_mode";
      const _p$31 = "Evaluation";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "scoring_mode"), () => {
        const _p$32 = "rubric";
        return _p$32;
      });
      const _p$32 = "rubric";
      const _p$33 = "Human rubric review";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _p$33]);
      const _p$34 = "metric";
      const _p$35 = "Measured benchmark + approval";
      const v_mode = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_grid, _p$30, _p$31, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "choices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35])]) }], 1))]);
      const _tmp$14 = v_field.val;
      const _p$36 = "runner_key";
      const _p$37 = "Registered runner key";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "runner_key"), () => {
        const _p$38 = "";
        return _p$38;
      });
      const _p$38 = "Operator-configured runner name";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_grid, _p$36, _p$37, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "placeholder", _1: _p$38 }], 1))]);
      const _tmp$16 = v_field.val;
      const _p$39 = "required_materials";
      const _p$40 = "Required material kinds";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "required_materials"), () => {
        const _p$41 = "source";
        const _p$42 = "report";
        return _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42]);
      });
      const _p$41 = "\n";
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "join", [_p$41]);
      const _tmp$19 = { _0: "multiline", _1: true };
      const _p$42 = "source\nreport\ncontainer";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_grid, _p$39, _p$40, _tmp$18, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, { _0: "placeholder", _1: _p$42 }], 2))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_editor, "append", [v_grid]);
      const _tmp$20 = v_node.val;
      const _p$43 = "div";
      const _p$44 = "metric-editor";
      const v_measured = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$43, _p$44]);
      const _tmp$21 = v_node.val;
      const _p$45 = "div";
      const _p$46 = "metric-rows";
      const v_metrics = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$45, _p$46]);
      const _tmp$22 = v_node.val;
      const _p$47 = "div";
      const _p$48 = "gate-rows";
      const v_gates = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$47, _p$48]);
      const _tmp$23 = v_append.val;
      const _tmp$24 = v_node.val;
      const _p$49 = "h4";
      const _p$50 = "";
      const _p$51 = "Measured metrics";
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$49, _p$50, _p$51]);
      const _tmp$26 = v_button.val;
      const _p$52 = "Add metric";
      const _p$53 = () => {
        const _tmp$27 = v_row_editor.val;
        const _p$54 = "min";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_metrics, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "direction", _1: _p$54 }, { _0: "baseline", _1: 1 }, { _0: "weight", _1: 1 }], 3)), v_metric_spec.val]);
      };
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$52, _p$53]);
      const _tmp$28 = v_node.val;
      const _p$54 = "h4";
      const _p$55 = "";
      const _p$56 = "Qualification gates";
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$54, _p$55, _p$56]);
      const _tmp$30 = v_button.val;
      const _p$57 = "Add qualification gate";
      const _p$58 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_row_editor.val, [v_gates, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), v_gate_spec.val]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_measured, _tmp$25, v_metrics, _tmp$27, _tmp$29, v_gates, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$57, _p$58])]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "metrics"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$31 = 0;
      while (true) {
        const _ = _tmp$31;
        if (_ < _bind$4) {
          const item_11138 = _bind$5[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_row_editor.val, [v_metrics, item_11138, v_metric_spec.val]);
          _tmp$31 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "gates"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$32 = 0;
      while (true) {
        const _ = _tmp$32;
        if (_ < _bind$7) {
          const item_11223 = _bind$8[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_row_editor.val, [v_gates, item_11223, v_gate_spec.val]);
          _tmp$32 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$59 = () => {
        const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mode, "value");
        const _p$60 = "metric";
        const _p$61 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$33, _p$60);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_measured, "hidden", _p$61);
        const _p$62 = "input,select,textarea";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_measured, "querySelectorAll", [_p$62]));
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$34 = 0;
        while (true) {
          const _ = _tmp$34;
          if (_ < _bind$10) {
            const item_11368 = _bind$11[_];
            _M0FP36vectie14moontown_2dweb6bridge3put(item_11368, "disabled", _M0FP36vectie14moontown_2dweb6bridge3get(v_measured, "hidden"));
            _tmp$34 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_rubric_requirement.val, []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const v_update_mode = _p$59;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_mode, []);
      const _p$60 = "change";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_mode, "addEventListener", [_p$60, v_update_mode]);
      const _tmp$33 = v_append.val;
      const _tmp$34 = v_button.val;
      const _p$61 = "Remove track";
      const _p$62 = () => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_editor, "remove", []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_rubric_requirement.val, []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _p$63 = "text-button remove-row";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_editor, v_measured, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$61, _p$62, _p$63])]);
      const _tmp$35 = v_by_id.val;
      const _p$64 = "track-editors";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$64]), "append", [v_editor]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_rubric_requirement.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_add_track.val = _p$16;
    const _p$17 = () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$3 = v_by_id.val;
      const _p$18 = "track-editors";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$18]), "children")])]));
      const _p$19 = (v_editor) => {
        const v_track = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_read_row.val, [v_editor]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_track, "required_materials", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_list.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_track, "required_materials")]));
        let _tmp$5;
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "scoring_mode");
        const _p$20 = "metric";
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$20);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _p$22 = ".metric-rows";
          _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_editor, "querySelector", [_p$22]), "children")])])), "map", [v_read_row.val]);
        } else {
          _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_track, "metrics", _tmp$5);
        let _tmp$7;
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "scoring_mode");
        const _p$22 = "metric";
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$22);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _p$24 = ".gate-rows";
          _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_editor, "querySelector", [_p$24]), "children")])])), "map", [v_read_row.val]);
        } else {
          _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_track, "gates", _tmp$7);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "scoring_mode");
        const _p$24 = "rubric";
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$24);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
          const _p$26 = "";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_track, "runner_key", _p$26);
        }
        return v_track;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$19]);
    };
    v_tracks_from_editors.val = _p$17;
    const _p$18 = (v_value) => {
      const v_millis = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), [v_value]), "getTime", []);
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_millis]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$20 = "Complete every calendar date.";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$20]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_millis]);
    };
    v_date_value.val = _p$18;
    const _p$19 = (v_value) => {
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_value]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _p$21 = "";
        return _p$21;
      }
      const v_date = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_value])]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Date");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_date, "getTime", []));
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_date, "getTimezoneOffset", [])) * _M0FP36vectie14moontown_2dweb6bridge6number(60000);
      const _p$22 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$22]), "toISOString", []), "slice", [0, 16]);
    };
    v_local_date.val = _p$19;
    const _p$20 = () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "challenges");
      const _p$21 = (v_item) => {
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "id"), "value"), "trim", []));
        return _p$22;
      };
      const v_challenge = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "find", [_p$21]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "programs");
      const _p$22 = (v_item) => {
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "id"), "value"), "trim", []));
        return _p$23;
      };
      const v_previous = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "find", [_p$22]);
      const v_tracks = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_tracks.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_tracks_from_editors.val, [])]);
      const v_brief = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "id"), "value"), "trim", []) }, { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "name"), "value"), "trim", []) }, { _0: "topic", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "topic"), "value"), "trim", []) }, { _0: "scope", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "scope"), "value"), "trim", []) }, { _0: "possibility_wiki", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "possibility_wiki"), "value"), "trim", []) }, { _0: "first_person_solution", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "first_person_solution"), "value"), "trim", []) }, { _0: "deadline_ms", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date_value.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "deadline_ms"), "value")]) }, { _0: "benchmark_version", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "benchmark_version"), () => 1) }, { _0: "benchmark_materials", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_list.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "benchmark_materials"), "value")]) }, { _0: "evaluation_materials", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_list.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "evaluation_materials"), "value")]) }, { _0: "rubric", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_parse_competition_rubric.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "rubric"), "value"), v_tracks]) }, { _0: "published", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_challenge, "published"), () => false) }], 12));
      const _tmp$4 = { _0: "challenge_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "id") };
      const _tmp$5 = { _0: "state", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "state"), () => {
        const _p$23 = "draft";
        return _p$23;
      }) };
      const _tmp$6 = { _0: "organizer", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "organizer"), "value"), "trim", []) };
      const _tmp$7 = { _0: "timezone", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "timezone"), "value"), "trim", []) };
      const _tmp$8 = { _0: "registration_open_ms", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date_value.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "registration_open_ms"), "value")]) };
      const _tmp$9 = { _0: "registration_close_ms", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date_value.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "registration_close_ms"), "value")]) };
      const _tmp$10 = { _0: "submission_open_ms", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date_value.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "submission_open_ms"), "value")]) };
      const _tmp$11 = { _0: "review_close_ms", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_date_value.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "review_close_ms"), "value")]) };
      const _tmp$12 = { _0: "max_team_size", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "max_team_size"), "value")]) };
      const _tmp$13 = { _0: "daily_submission_limit", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "daily_submission_limit"), "value")]) };
      const _tmp$14 = { _0: "contact_url", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "contact_url"), "value"), "trim", []) };
      const _tmp$15 = { _0: "tracks", _1: v_tracks };
      const _tmp$16 = { _0: "evaluator_ids", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_list.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "evaluator_ids"), "value")]) };
      const _tmp$17 = { _0: "announcements", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "announcements"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])) };
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$19 = v_by_id.val;
      const _p$23 = "prize-editors";
      const _tmp$20 = { _0: "prizes", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$23]), "children")])])), "map", [v_read_row.val]) };
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$22 = v_by_id.val;
      const _p$24 = "partner-editors";
      const _tmp$23 = { _0: "partners", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$24]), "children")])])), "map", [v_read_row.val]) };
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$25 = v_by_id.val;
      const _p$25 = "faq-editors";
      const v_record = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$20, _tmp$23, { _0: "faq", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$25]), "children")])])), "map", [v_read_row.val]) }], 17));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_competition_calendar.val, [v_record, _M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "deadline_ms")]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "brief", _1: v_brief }, { _0: "program", _1: v_record }], 2));
    };
    v_collect_program.val = _p$20;
    const _p$21 = (v_id) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "book_publications");
      const _p$22 = (v_item) => {
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), v_id);
        return _p$23;
      };
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "findLast", [_p$22]);
    };
    v_active_book_release.val = _p$21;
    const _p$22 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_save_program.val, "disabled", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active_book_release.val, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "id"), "value"), "trim", [])])]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_update_authoring.val = _p$22;
    const _p$23 = (v_record, v_brief) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_form.val, "reset", []);
      const _p$24 = "track-editors";
      const _p$25 = "prize-editors";
      const _p$26 = "partner-editors";
      const _p$27 = "faq-editors";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25, _p$26, _p$27]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item_17041 = _bind$5[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_by_id.val, [item_17041]), "replaceChildren", []);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_record, () => v_brief))) {
        const _p$28 = "id";
        const _p$29 = "name";
        const _p$30 = "topic";
        const _p$31 = "scope";
        const _p$32 = "possibility_wiki";
        const _p$33 = "first_person_solution";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29, _p$30, _p$31, _p$32, _p$33]));
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$7) {
            const item_17202 = _bind$8[_];
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, _M0FP36vectie14moontown_2dweb6bridge4text(item_17202)), "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_brief, _M0FP36vectie14moontown_2dweb6bridge4text(item_17202)));
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$34 = "organizer";
        const _p$35 = "timezone";
        const _p$36 = "max_team_size";
        const _p$37 = "daily_submission_limit";
        const _p$38 = "contact_url";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35, _p$36, _p$37, _p$38]));
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$4 = 0;
        while (true) {
          const _ = _tmp$4;
          if (_ < _bind$10) {
            const item_17336 = _bind$11[_];
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, _M0FP36vectie14moontown_2dweb6bridge4text(item_17336)), "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_record, _M0FP36vectie14moontown_2dweb6bridge4text(item_17336)));
            _tmp$4 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$39 = "registration_open_ms";
        const _p$40 = "registration_close_ms";
        const _p$41 = "submission_open_ms";
        const _p$42 = "review_close_ms";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40, _p$41, _p$42]));
        const _bind$13 = _bind$12.len;
        const _bind$14 = _bind$12.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$13) {
            const item_17477 = _bind$14[_];
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, _M0FP36vectie14moontown_2dweb6bridge4text(item_17477)), "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_local_date.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_record, _M0FP36vectie14moontown_2dweb6bridge4text(item_17477))]));
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "deadline_ms"), "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_local_date.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "deadline_ms")]));
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "benchmark_materials");
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "benchmark_materials"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const _p$43 = "\n";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "value", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "join", [_p$43]));
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "evaluation_materials");
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "evaluation_materials"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const _p$44 = "\n";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "value", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "join", [_p$44]));
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "rubric");
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "rubric"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const _p$45 = (v_item) => {
          const _p$46 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"))} | ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "label"))} | ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "max_points"))}`;
          return _p$46;
        };
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$45]);
        const _p$46 = "\n";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "value", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "join", [_p$46]));
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "evaluator_ids");
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "evaluator_ids"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const _p$47 = "\n";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "value", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "join", [_p$47]));
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks"));
        const _bind$16 = _bind$15.len;
        const _bind$17 = _bind$15.buf;
        let _tmp$15 = 0;
        while (true) {
          const _ = _tmp$15;
          if (_ < _bind$16) {
            const item_18070 = _bind$17[_];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_track.val, [item_18070]);
            _tmp$15 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks"), "length"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_track.val, []);
        }
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "keys", [v_editorial_specs.val]));
        const _bind$19 = _bind$18.len;
        const _bind$20 = _bind$18.buf;
        let _tmp$16 = 0;
        while (true) {
          const _ = _tmp$16;
          if (_ < _bind$19) {
            const item_18171 = _bind$20[_];
            const _p$49 = "prizes";
            const _tmp$17 = { _0: "prize", _1: _p$49 };
            const _p$50 = "partners";
            const _tmp$18 = { _0: "partner", _1: _p$50 };
            const _p$51 = "faq";
            const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, { _0: "faq", _1: _p$51 }], 3)), _M0FP36vectie14moontown_2dweb6bridge4text(item_18171)))), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
            const _bind$22 = _bind$21.len;
            const _bind$23 = _bind$21.buf;
            let _tmp$19 = 0;
            while (true) {
              const _$2 = _tmp$19;
              if (_$2 < _bind$22) {
                const item_18219 = _bind$23[_$2];
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_row_editor.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_by_id.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_editor_id.val, _M0FP36vectie14moontown_2dweb6bridge4text(item_18171))]), item_18219, _M0FP36vectie14moontown_2dweb6bridge3get(v_editorial_specs.val, _M0FP36vectie14moontown_2dweb6bridge4text(item_18171))]);
                _tmp$19 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$16 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_track.val, []);
      }
      const _tmp$3 = v_by_id.val;
      const _p$28 = "program-preview";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$28]), "hidden", true);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_authoring.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_load_builder.val = _p$23;
    const _p$24 = (v_id, arg_1) => {
      let v_id$2 = v_id;
      const v_update_hash = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => true);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$25 = `[data-tab=\"${_M0FP36vectie14moontown_2dweb6bridge4text(v_id$2)}\"]`;
      const v_tab = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$25]);
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_tab);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_tab, "hidden")))) {
        const _p$27 = "challenge";
        v_id$2 = _p$27;
        v_id$2;
      }
      v_current_tab.val = v_id$2;
      v_current_tab.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$27 = "[data-tab]";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "querySelectorAll", [_p$27]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$4) {
          const item_18639 = _bind$5[_];
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_18639, "dataset"), "tab"), v_id$2);
          const v_selected = _p$28;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
            const _p$29 = "aria-current";
            const _p$30 = "page";
            _M0FP36vectie14moontown_2dweb6bridge4call(item_18639, "setAttribute", [_p$29, _p$30]);
          } else {
            const _p$29 = "aria-current";
            _M0FP36vectie14moontown_2dweb6bridge4call(item_18639, "removeAttribute", [_p$29]);
          }
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_by_id.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_18639, "dataset"), "tab")]);
          const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "hidden", _p$29);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_update_hash)) {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
        const _p$28 = "";
        const _p$29 = `#${_M0FP36vectie14moontown_2dweb6bridge4text(v_id$2)}`;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "replaceState", [_M0FP36vectie14moontown_2dweb6bridge11null__value, _p$28, _p$29]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_switch_tab.val = _p$24;
    const _p$25 = (v_record, v_brief) => {
      const v_tracks = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$2 = v_by_id.val;
      const _p$26 = "event-state";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$26]);
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_record)) {
        const _p$27 = "Draft · visible to Mayor";
        const _tmp$5 = { _0: "draft", _1: _p$27 };
        const _p$28 = "Open competition";
        const _tmp$6 = { _0: "open", _1: _p$28 };
        const _p$29 = "Paused";
        const _tmp$7 = { _0: "paused", _1: _p$29 };
        const _p$30 = "Evaluation period";
        const _tmp$8 = { _0: "evaluating", _1: _p$30 };
        const _p$31 = "Final results";
        _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "final", _1: _p$31 }], 5)), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state"));
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_brief)) {
          const _p$27 = "Community challenge";
          _tmp$4 = _p$27;
        } else {
          const _p$27 = "No competition selected";
          _tmp$4 = _p$27;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _tmp$4);
      const _tmp$5 = v_by_id.val;
      const _p$27 = "event-calendar";
      const v_calendar = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$27]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_calendar, "replaceChildren", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_record)) {
        const _p$28 = "Registration opens";
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "registration_open_ms")]);
        const _p$29 = "Registration closes";
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "registration_close_ms")]);
        const _p$30 = "Submissions open";
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "submission_open_ms")]);
        const _p$31 = "Submission deadline";
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "deadline_ms")]);
        const _p$32 = "Review closes";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$7, _tmp$8, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "review_close_ms")])]));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$10 = 0;
        while (true) {
          const _ = _tmp$10;
          if (_ < _bind$4) {
            const item_19390 = _bind$5[_];
            const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_19390, "0");
            const v_millis = _M0FP36vectie14moontown_2dweb6bridge3get(item_19390, "1");
            const _tmp$11 = v_append.val;
            const _tmp$12 = v_node.val;
            const _p$33 = "div";
            const _p$34 = "milestone";
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$33, _p$34]);
            const _tmp$14 = v_node.val;
            const _p$35 = "strong";
            const _p$36 = "";
            const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$35, _p$36, v_label]);
            const _tmp$16 = v_node.val;
            const _p$37 = "span";
            const _p$38 = "";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_calendar, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$13, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$37, _p$38, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [v_millis])])])]);
            _tmp$10 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_record)) {
        const _tmp$6 = v_node.val;
        const _p$28 = "p";
        const _p$29 = "muted-note";
        const _p$30 = `Calendar shown in your device time zone. Organizer time zone: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "timezone"))} (descriptive). Saved UTC timestamps determine competition windows. Daily submission quotas reset at 00:00 UTC.`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_calendar, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$28, _p$29, _p$30])]);
      }
      const _tmp$6 = v_by_id.val;
      const _p$28 = "event-prizes";
      const v_prizes = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$28]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_prizes, "replaceChildren", []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_record)) {
        const _tmp$7 = v_node.val;
        const _p$29 = "h3";
        const _p$30 = "";
        const _p$31 = `Hosted by ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "organizer"))}`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_prizes, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$29, _p$30, _p$31])]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "prizes"), "length"))) {
          const _tmp$8 = v_node.val;
          const _p$32 = "h4";
          const _p$33 = "";
          const _p$34 = "Prizes";
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$32, _p$33, _p$34])]);
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "prizes");
          const _p$35 = (v_item) => {
            const _tmp$12 = v_node.val;
            const _p$36 = "p";
            const _p$37 = "";
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks");
            const _p$38 = (v_track) => {
              const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_track, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "track_id"));
              return _p$39;
            };
            const _p$39 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "find", [_p$38]), "name"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "track_id")))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "place"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "description"))}`;
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$36, _p$37, _p$39]);
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(v_prizes, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$9, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$35])])]));
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "partners"), "length"))) {
          const _tmp$8 = v_node.val;
          const _p$32 = "h4";
          const _p$33 = "";
          const _p$34 = "Partners";
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$32, _p$33, _p$34])]);
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "partners");
          const _p$35 = (v_item) => {
            const _tmp$12 = v_append.val;
            const _tmp$13 = v_node.val;
            const _p$36 = "p";
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$36]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_external_link.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "url")])]);
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(v_prizes, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$9, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$35])])]));
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "contact_url"))) {
          const _tmp$8 = v_external_link.val;
          const _p$32 = "Contact the organizers ↗";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_prizes, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$32, _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "contact_url")])]);
        }
      }
      const _tmp$7 = v_by_id.val;
      const _p$29 = "track-list";
      v_tracks.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$29]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_tracks.val, "replaceChildren", []);
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_record);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
        const _tmp$8 = v_tracks.val;
        const _tmp$9 = v_node.val;
        const _p$31 = "p";
        const _p$32 = "empty-state";
        const _p$33 = "This community challenge uses the shared Mayor’s rubric.";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$31, _p$32, _p$33])]);
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$4) {
          const item_20887 = _bind$5[_];
          const _tmp$9 = v_node.val;
          const _p$31 = "article";
          const _p$32 = "track-summary";
          const v_article = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$31, _p$32]);
          const _tmp$10 = v_append.val;
          const _tmp$11 = v_node.val;
          const _p$33 = "p";
          const _p$34 = "eyebrow";
          let _tmp$12;
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(item_20887, "scoring_mode");
          const _p$35 = "metric";
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$35);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
            const _p$37 = "Measured benchmark · reviewer approval";
            _tmp$12 = _p$37;
          } else {
            const _p$37 = "Human rubric review";
            _tmp$12 = _p$37;
          }
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$33, _p$34, _tmp$12]);
          const _tmp$15 = v_node.val;
          const _p$37 = "h3";
          const _p$38 = "";
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$37, _p$38, _M0FP36vectie14moontown_2dweb6bridge3get(item_20887, "name")]);
          const _tmp$17 = v_node.val;
          const _p$39 = "p";
          const _p$40 = "";
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$39, _p$40, _M0FP36vectie14moontown_2dweb6bridge3get(item_20887, "description")]);
          const _tmp$19 = v_node.val;
          const _p$41 = "h4";
          const _p$42 = "";
          const _p$43 = "Required submission materials";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_article, _tmp$14, _tmp$16, _tmp$18, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$41, _p$42, _p$43]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_material_list.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_20887, "required_materials")])]);
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_20887, "metrics"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$20 = 0;
          while (true) {
            const _$2 = _tmp$20;
            if (_$2 < _bind$7) {
              const item_21287 = _bind$8[_$2];
              const _tmp$21 = v_node.val;
              const _p$44 = "p";
              const _p$45 = "";
              const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21287, "label"));
              const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_21287, "unit"), () => {
                const _p$46 = "value";
                return _p$46;
              }));
              let _tmp$24;
              const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(item_21287, "direction");
              const _p$46 = "min";
              const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$25, _p$46);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
                const _p$48 = "lower";
                _tmp$24 = _p$48;
              } else {
                const _p$48 = "higher";
                _tmp$24 = _p$48;
              }
              const _p$48 = `${_tmp$22} (${_tmp$23}) · ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$24)} is better · baseline ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21287, "baseline"))} · weight ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21287, "weight"))}`;
              _M0FP36vectie14moontown_2dweb6bridge4call(v_article, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$44, _p$45, _p$48])]);
              _tmp$20 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_20887, "gates"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
          const _bind$10 = _bind$9.len;
          const _bind$11 = _bind$9.buf;
          let _tmp$21 = 0;
          while (true) {
            const _$2 = _tmp$21;
            if (_$2 < _bind$10) {
              const item_21531 = _bind$11[_$2];
              const _tmp$22 = v_node.val;
              const _p$44 = "p";
              const _p$45 = "qualification-rule";
              const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21531, "label"));
              const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21531, "metric_id"));
              let _tmp$25;
              const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(item_21531, "comparison");
              const _p$46 = "gte";
              const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$46);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
                const _p$48 = "≥";
                _tmp$25 = _p$48;
              } else {
                const _p$48 = "≤";
                _tmp$25 = _p$48;
              }
              const _p$48 = `${_tmp$23}: ${_tmp$24} ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$25)} ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_21531, "threshold"))}`;
              _M0FP36vectie14moontown_2dweb6bridge4call(v_article, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$44, _p$45, _p$48])]);
              _tmp$21 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_tracks.val, "append", [v_article]);
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$9 = v_by_id.val;
      const _p$31 = "policy-detail";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$31]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      let _tmp$12;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_record)) {
        const _tmp$13 = v_node.val;
        const _p$32 = "h3";
        const _p$33 = "";
        const _p$34 = "Team & submission rules";
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$32, _p$33, _p$34]);
        const _tmp$15 = v_node.val;
        const _p$35 = "p";
        const _p$36 = "";
        const _p$37 = `One team per account in this competition. Up to ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "max_team_size"))} members per team, with invitations approved by each member. Up to ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "daily_submission_limit"))} submissions per team each day; the quota resets at 00:00 UTC. Each receipt records the benchmark version used.`;
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$35, _p$36, _p$37]);
        const _tmp$17 = v_node.val;
        const _p$38 = "p";
        const _p$39 = "";
        const _p$40 = "Measured results appear after a reviewer checks the evidence and approves them. Qualification gates must pass. Results remain provisional until the Mayor finalizes the event.";
        _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$14, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$38, _p$39, _p$40])]);
      } else {
        _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "from", [_tmp$12])]));
      const _tmp$13 = v_by_id.val;
      const _p$32 = "story-list";
      const v_stories = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$32]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_stories, "replaceChildren", []);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "announcements"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]))])]));
      const _p$33 = (v_a, v_b) => {
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "published_ms")])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "published_ms")]));
        return _p$34;
      };
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "sort", [_p$33]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$15 = 0;
      while (true) {
        const _ = _tmp$15;
        if (_ < _bind$7) {
          const item_22416 = _bind$8[_];
          const _tmp$16 = v_append.val;
          const _tmp$17 = v_node.val;
          const _p$34 = "article";
          const _p$35 = "story";
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$34, _p$35]);
          const _tmp$19 = v_node.val;
          const _p$36 = "p";
          const _p$37 = "eyebrow";
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$36, _p$37, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_22416, "published_ms")])]);
          const _tmp$21 = v_node.val;
          const _p$38 = "h3";
          const _p$39 = "";
          const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$38, _p$39, _M0FP36vectie14moontown_2dweb6bridge3get(item_22416, "title")]);
          const _tmp$23 = v_node.val;
          const _p$40 = "p";
          const _p$41 = "preserve-text";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_stories, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_tmp$18, _tmp$20, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$40, _p$41, _M0FP36vectie14moontown_2dweb6bridge3get(item_22416, "body")])])]);
          _tmp$15 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stories, "children"), "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        const _tmp$16 = v_node.val;
        const _p$35 = "p";
        const _p$36 = "empty-state";
        const _p$37 = "The Mayor’s updates and competition stories will appear here.";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_stories, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$35, _p$36, _p$37])]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_f_a_q.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_public.val = _p$25;
    const _p$26 = () => {
      const _tmp$2 = v_by_id.val;
      const _p$27 = "faq-list";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$27]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", []);
      const _tmp$3 = v_filter_f_a_q.val;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "faq"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _tmp$5 = v_by_id.val;
      const _p$28 = "faq-search";
      const v_items = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$28]), "value")]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_items);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$4) {
          const item_23032 = _bind$5[_];
          const _tmp$7 = v_node.val;
          const _p$29 = "details";
          const _p$30 = "faq-item";
          const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$29, _p$30]);
          const _tmp$8 = v_append.val;
          const _tmp$9 = v_node.val;
          const _p$31 = "summary";
          const _p$32 = "";
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$31, _p$32, _M0FP36vectie14moontown_2dweb6bridge3get(item_23032, "question")]);
          const _tmp$11 = v_node.val;
          const _p$33 = "p";
          const _p$34 = "eyebrow";
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$33, _p$34, _M0FP36vectie14moontown_2dweb6bridge3get(item_23032, "category")]);
          const _tmp$13 = v_node.val;
          const _p$35 = "p";
          const _p$36 = "preserve-text";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_details, _tmp$10, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$35, _p$36, _M0FP36vectie14moontown_2dweb6bridge3get(item_23032, "answer")])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_details]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_items, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
        const _tmp$7 = v_node.val;
        const _p$30 = "p";
        const _p$31 = "empty-state";
        let _tmp$8;
        const _tmp$9 = v_by_id.val;
        const _p$32 = "faq-search";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$32]), "value"))) {
          const _p$33 = "No matching questions. Try another word or contact the organizers.";
          _tmp$8 = _p$33;
        } else {
          const _p$33 = "No FAQ published yet. Check Tracks & rules for competition policies.";
          _tmp$8 = _p$33;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$30, _p$31, _tmp$8])]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_f_a_q.val = _p$26;
    const _p$27 = (v_record, v_brief) => {
      const v_track = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$2 = v_by_id.val;
      const _p$28 = "board-track";
      const v_picker = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$28]);
      const _p$29 = "label";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(v_picker, "closest", [_p$29]);
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_record);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$30);
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_record);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => {
        const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_brief);
        return _p$32;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$4 = v_set_options.val;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks");
      const _p$32 = (v_track$2) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_track$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_track$2, "name")]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$32]);
      const _p$33 = "Choose track";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_picker, _tmp$6, _p$33]);
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_picker, "value"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_picker, "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "id"), () => {
          const _p$35 = "";
          return _p$35;
        }));
      }
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks");
      const _p$35 = (v_item) => {
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_picker, "value"));
        return _p$36;
      };
      v_track.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "find", [_p$35]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "competition_boards");
      const _p$36 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "id"))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_picker, "value"))}`;
      const v_entries = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, _M0FP36vectie14moontown_2dweb6bridge4text(_p$36)), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _tmp$9 = v_by_id.val;
      const _p$37 = "leaderboard-content";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$37]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", []);
      const _p$38 = "card leaderboard-card";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "className", _p$38);
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entries, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        const _tmp$10 = v_node.val;
        const _p$40 = "p";
        const _p$41 = "empty-state";
        let _tmp$11;
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
        const _p$42 = "draft";
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$42);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
          const _p$44 = "The board opens after publication and approved reviews.";
          _tmp$11 = _p$44;
        } else {
          const _p$44 = "No approved results for this track yet. Pending and failed runs never rank.";
          _tmp$11 = _p$44;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$40, _p$41, _tmp$11])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$10 = v_node.val;
      const _p$40 = "table";
      const v_table = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$40]);
      const _tmp$11 = v_node.val;
      const _p$41 = "thead";
      const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$41]);
      const _tmp$12 = v_node.val;
      const _p$42 = "tbody";
      const v_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$42]);
      const _tmp$13 = v_node.val;
      const _p$43 = "tr";
      const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$43]);
      const _p$44 = "Rank";
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44]);
      const _p$45 = "Team";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45]);
      const _p$46 = "Score";
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$46]);
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_track.val, "metrics"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$47 = (v_metric) => {
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric, "label"));
        let _tmp$20;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric, "unit"))) {
          const _p$48 = ` (${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric, "unit"))})`;
          _tmp$20 = _p$48;
        } else {
          const _p$48 = "";
          _tmp$20 = _p$48;
        }
        const _p$48 = `${_tmp$19}${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$20)}`;
        return _p$48;
      };
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "map", [_p$47])]);
      const _p$48 = "Status";
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$48]);
      const _p$49 = "Reviewed";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$14, _tmp$15, _tmp$16, _tmp$19, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge4list([_p$49])])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$21 = 0;
      while (true) {
        const _ = _tmp$21;
        if (_ < _bind$4) {
          const item_24462 = _bind$5[_];
          const _tmp$22 = v_node.val;
          const _p$50 = "th";
          const _p$51 = "";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$50, _p$51, item_24462])]);
          _tmp$21 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_head, "append", [v_row]);
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_entries);
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$22 = 0;
      while (true) {
        const _ = _tmp$22;
        if (_ < _bind$7) {
          const item_24691 = _bind$8[_];
          const _tmp$23 = v_node.val;
          const _p$50 = "tr";
          const v_tr = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$50]);
          const _tmp$24 = v_append.val;
          const _tmp$25 = v_node.val;
          const _p$51 = "td";
          const _p$52 = "rank-cell";
          const _p$53 = `#${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_24691, "rank"))}`;
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$51, _p$52, _p$53]);
          const _tmp$27 = v_node.val;
          const _p$54 = "td";
          const _p$55 = "team-cell";
          const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$54, _p$55, _M0FP36vectie14moontown_2dweb6bridge3get(item_24691, "team_name")]);
          const _tmp$29 = v_node.val;
          const _p$56 = "td";
          const _p$57 = "score-cell";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_tr, _tmp$26, _tmp$28, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$56, _p$57, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_24691, "score")]), "toFixed", [3])])]);
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_track.val, "metrics"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
          const _bind$10 = _bind$9.len;
          const _bind$11 = _bind$9.buf;
          let _tmp$30 = 0;
          while (true) {
            const _$2 = _tmp$30;
            if (_$2 < _bind$10) {
              const item_24911 = _bind$11[_$2];
              const _tmp$31 = v_node.val;
              const _p$58 = "td";
              const _p$59 = "";
              const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
              const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(item_24691, "metrics");
              const _p$60 = (v_item) => {
                const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "metric_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_24911, "id"));
                return _p$61;
              };
              _M0FP36vectie14moontown_2dweb6bridge4call(v_tr, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$58, _p$59, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$33, "find", [_p$60]), "value"), () => {
                const _p$61 = "—";
                return _p$61;
              })])])]);
              _tmp$30 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$31 = v_append.val;
          const _tmp$32 = v_node.val;
          const _p$58 = "td";
          const _p$59 = "";
          let _tmp$33;
          const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
          const _p$60 = "final";
          const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$34, _p$60);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
            const _p$62 = "Final";
            _tmp$33 = _p$62;
          } else {
            _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_24691, "status"), () => {
              const _p$62 = "Provisional";
              return _p$62;
            });
          }
          const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$58, _p$59, _tmp$33]);
          const _tmp$36 = v_node.val;
          const _p$62 = "td";
          const _p$63 = "";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_tr, _tmp$35, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_p$62, _p$63, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_24691, "reviewed_ms")])])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_body, "append", [v_tr]);
          _tmp$22 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$23 = v_append.val;
      const _tmp$24 = v_node.val;
      const _p$50 = "caption";
      const _p$51 = "visually-hidden";
      const _p$52 = `Champion Wall for ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_track.val, "name"), () => {
        const _p$53 = "track";
        return _p$53;
      }))}`;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_table, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$50, _p$51, _p$52]), v_head, v_body]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_table]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_board.val = _p$27;
    const _p$28 = (arg_0) => {
      const v_value = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _tmp$2 = v_row_editor.val;
      const _tmp$3 = v_by_id.val;
      const _p$29 = "package-materials";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$29]);
      const _p$30 = "kind";
      const _p$31 = "Material kind";
      const _tmp$5 = { _0: "required", _1: true };
      const _p$32 = "source";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "placeholder", _1: _p$32 }], 2))]);
      const _p$33 = "url";
      const _p$34 = "Material URL";
      const _p$35 = "url";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$35 }, { _0: "required", _1: true }], 2))]);
      const _p$36 = "sha256";
      const _p$37 = "SHA-256 checksum";
      const _tmp$8 = { _0: "required", _1: true };
      const _p$38 = "[a-fA-F0-9]{64}";
      const _tmp$9 = { _0: "pattern", _1: _p$38 };
      const _tmp$10 = { _0: "maxLength", _1: 64 };
      const _p$39 = "64 hexadecimal characters from the exact file";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$4, v_value, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, _tmp$10, { _0: "placeholder", _1: _p$39 }], 4))])])]);
    };
    v_add_material.val = _p$28;
    const _p$29 = () => {
      const _tmp$2 = v_by_id.val;
      const _p$30 = "package-materials";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$30]), "replaceChildren", []);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_own_teams.val, []);
      const _p$31 = (v_item) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id");
        const _tmp$5 = v_by_id.val;
        const _p$32 = "submission-team";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$32]), "value"));
        return _p$33;
      };
      const v_team = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "find", [_p$31]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "tracks");
      const _p$32 = (v_item) => {
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_profile.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_team, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))]), "track_id"));
        return _p$33;
      };
      const v_track = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$4, "find", [_p$32]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_track, "required_materials"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$4) {
          const item_26018 = _bind$5[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_material.val, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "kind", _1: item_26018 }], 1))]);
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_reset_materials.val = _p$29;
    const _p$30 = (v_submission) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_own_teams.val, []);
      const _p$31 = (v_item) => {
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_submission, "team_id"));
        return _p$32;
      };
      const v_team = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$31]);
      const _tmp$3 = { _0: "submission_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_submission, "id") };
      const _tmp$4 = { _0: "track_id", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_profile.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_team, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))]), "track_id"), () => {
        const _p$32 = "";
        return _p$32;
      }) };
      const _tmp$5 = { _0: "benchmark_version", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, []), "benchmark_version"), () => 1) };
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$7 = v_by_id.val;
      const _p$32 = "package-materials";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "materials", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$32]), "children")])])), "map", [v_read_row.val]) }], 4));
    };
    v_submission_package.val = _p$30;
    const _p$31 = () => {
      const _tmp$2 = v_by_id.val;
      const _p$32 = "invitation-list";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$32]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", []);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "invitations"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$4) {
          const item_26540 = _bind$5[_];
          _L: {
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "teams");
            const _p$33 = (v_item) => {
              const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_26540, "team_id"));
              return _p$34;
            };
            const v_team = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "find", [_p$33]);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_team, () => {
              const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge_id.val, []));
              return _p$34;
            }))) {
              break _L;
            }
            const _tmp$5 = v_node.val;
            const _p$34 = "article";
            const _p$35 = "receipt";
            const v_article = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$34, _p$35]);
            const _tmp$6 = v_append.val;
            const _tmp$7 = v_node.val;
            const _p$36 = "strong";
            const _p$37 = "";
            const _p$38 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "name"), () => _M0FP36vectie14moontown_2dweb6bridge3get(item_26540, "team_id")))} · invitation ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_26540, "state"))}`;
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$36, _p$37, _p$38]);
            const _tmp$9 = v_node.val;
            const _p$39 = "p";
            const _p$40 = "";
            const _p$41 = `Invitation for ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_26540, "invitee_id"))}`;
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_article, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$39, _p$40, _p$41])]);
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(item_26540, "state");
            const _p$42 = "pending";
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$42);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$43, () => {
              const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_26540, "invitee_id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "account_id"));
              return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$44, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "local_operator"));
            }))) {
              const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([true, false]));
              const _bind$7 = _bind$6.len;
              const _bind$8 = _bind$6.buf;
              let _tmp$11 = 0;
              while (true) {
                const _$2 = _tmp$11;
                if (_$2 < _bind$7) {
                  const item_27087 = _bind$8[_$2];
                  const _tmp$12 = v_button.val;
                  let _tmp$13;
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(item_27087)) {
                    const _p$44 = "Accept invitation";
                    _tmp$13 = _p$44;
                  } else {
                    const _p$44 = "Decline invitation";
                    _tmp$13 = _p$44;
                  }
                  const _tmp$14 = _tmp$13;
                  const _p$44 = () => {
                    const _tmp$15 = v_submit.val;
                    const _p$45 = "respond-invitation";
                    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "invitation_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_26540, "id") }, { _0: "member_id", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "account_id"), () => _M0FP36vectie14moontown_2dweb6bridge3get(item_26540, "invitee_id")) }, { _0: "accept", _1: item_27087 }], 3));
                    const _p$46 = "team";
                    let _tmp$17;
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(item_27087)) {
                      const _p$47 = "Invitation accepted.";
                      _tmp$17 = _p$47;
                    } else {
                      const _p$47 = "Invitation declined.";
                      _tmp$17 = _p$47;
                    }
                    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$45, _tmp$16, _p$46, _tmp$17]);
                  };
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_article, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$14, _p$44])]);
                  _tmp$11 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_article]);
            break _L;
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_invites.val = _p$31;
    const _p$32 = () => {
      const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = v_by_id.val;
      const _p$34 = "team-list";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$34]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", []);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_own_teams.val, []));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$4) {
          const item_27570 = _bind$5[_];
          const v_meta = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_profile.val, [item_27570]);
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "captain_id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "account_id"));
          const v_captain = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$35, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "local_operator"));
          const _tmp$4 = v_node.val;
          const _p$36 = "article";
          const _p$37 = "team-management";
          const v_article = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$36, _p$37]);
          const _tmp$5 = v_append.val;
          const _tmp$6 = v_node.val;
          const _p$38 = "h3";
          const _p$39 = "";
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$38, _p$39, _M0FP36vectie14moontown_2dweb6bridge3get(item_27570, "name")]);
          const _tmp$8 = v_node.val;
          const _p$40 = "p";
          const _p$41 = "";
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "tracks");
          const _p$42 = (v_track) => {
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_track, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "track_id"));
            return _p$43;
          };
          const _p$43 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "find", [_p$42]), "name"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "track_id")), () => {
            const _p$44 = "";
            return _p$44;
          }))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "affiliation"), () => {
            const _p$44 = "Independent";
            return _p$44;
          }))} · captain ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "captain_id"), () => {
            const _p$44 = "";
            return _p$44;
          }))}`;
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_article, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$40, _p$41, _p$43])]);
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_27570, "members"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$10 = 0;
          while (true) {
            const _$2 = _tmp$10;
            if (_$2 < _bind$7) {
              const item_28020 = _bind$8[_$2];
              const _tmp$11 = v_append.val;
              const _tmp$12 = v_node.val;
              const _p$44 = "p";
              const _p$45 = "member-line";
              const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$44, _p$45]);
              const _tmp$14 = v_node.val;
              const _p$46 = "span";
              const _p$47 = "";
              const v_line = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$13, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$46, _p$47, item_28020])]);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_captain, () => {
                const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5equal(item_28020, _M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "captain_id"));
                return _p$48;
              }))) {
                const _tmp$15 = v_button.val;
                const _p$48 = "Remove member";
                const _p$49 = () => {
                  const _tmp$16 = v_submit.val;
                  const _p$50 = "remove-member";
                  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "team_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_27570, "id") }, { _0: "captain_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "captain_id") }, { _0: "member_id", _1: item_28020 }], 3));
                  const _p$51 = "team";
                  const _p$52 = "Member removed.";
                  return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$50, _tmp$17, _p$51, _p$52]);
                };
                const _p$50 = "text-button";
                _M0FP36vectie14moontown_2dweb6bridge4call(v_line, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$48, _p$49, _p$50])]);
              }
              _M0FP36vectie14moontown_2dweb6bridge4call(v_article, "append", [v_line]);
              _tmp$10 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_captain, () => {
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "state");
            const _p$44 = "final";
            const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$44);
            return _p$45;
          }))) {
            const _tmp$11 = v_node.val;
            const _p$44 = "form";
            const _p$45 = "inline-form";
            const v_invite_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$44, _p$45]);
            const _tmp$12 = v_field.val;
            const _p$46 = "invitee_id";
            const _p$47 = "Invite account";
            const _p$48 = "";
            const _tmp$13 = { _0: "required", _1: true };
            const _p$49 = "Member account ID";
            const v_input = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_invite_form, _p$46, _p$47, _p$48, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "placeholder", _1: _p$49 }], 2))]);
            const _tmp$14 = v_node.val;
            const _p$50 = "button";
            const _p$51 = "button button-light";
            const _p$52 = "Send invitation";
            const v_invite = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$50, _p$51, _p$52]);
            const _p$53 = "submit";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_invite, "type", _p$53);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_invite_form, "append", [v_invite]);
            const _p$54 = "submit";
            const _p$55 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
              const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _ok._0;
              } else {
                return _bind$9;
              }
              const _tmp$15 = v_submit.val;
              const _p$56 = "invite-member";
              const _tmp$16 = v_uid.val;
              const _p$57 = "invitation";
              const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$16, [_p$57]);
              let _tmp$17;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _tmp$17 = _ok._0;
              } else {
                return _bind$10;
              }
              const _tmp$18 = { _0: "id", _1: _tmp$17 };
              const _tmp$19 = { _0: "team_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_27570, "id") };
              const _tmp$20 = { _0: "inviter_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "captain_id") };
              const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_input, "value"), "trim", []);
              let _tmp$21;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _tmp$21 = _ok._0;
              } else {
                return _bind$11;
              }
              const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, _tmp$20, { _0: "invitee_id", _1: _tmp$21 }], 4));
              const _p$58 = "team";
              const _p$59 = "Invitation sent. The member can accept from their workbench.";
              const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_p$56, _tmp$22, _p$58, _p$59]);
              let _tmp$23;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$23 = _ok._0;
              } else {
                return _bind$12;
              }
              const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
                let _err;
                _L: {
                  const _bind$14 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8318State__0(_cont_param, v_input));
                  let _tmp$24;
                  if (_bind$14.$tag === 1) {
                    const _ok = _bind$14;
                    _tmp$24 = _ok._0;
                  } else {
                    const _err$2 = _bind$14;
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
              if (_bind$13.$tag === 1) {
                const _ok = _bind$13;
                _tmp$24 = _ok._0;
              } else {
                return _bind$13;
              }
              const _tmp$25 = _tmp$24;
              if (_tmp$25.$tag === 1) {
                const _Some = _tmp$25;
                const _payload = _Some._0;
                return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8318State__0(_payload, v_input));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            });
            _M0FP36vectie14moontown_2dweb6bridge4call(v_invite_form, "addEventListener", [_p$54, _p$55]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_article, "append", [v_invite_form]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_article]);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_team_management.val = _p$32;
    const _p$33 = () => {
      const v_submissions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$2 = v_by_id.val;
      const _p$34 = "own-submissions";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$34]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", []);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_own_teams.val, []);
      const _p$35 = (v_team) => _M0FP36vectie14moontown_2dweb6bridge3get(v_team, "id");
      const v_team_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$35])]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "submissions"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$36 = (v_item) => {
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge_id.val, []));
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$37, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_team_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "team_id")]));
      };
      v_submissions.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "filter", [_p$36]);
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_submissions.val, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        const _tmp$6 = v_node.val;
        const _p$38 = "p";
        const _p$39 = "muted-note";
        const _p$40 = "Your submission versions and review feedback will appear here.";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$38, _p$39, _p$40])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$6 = v_node.val;
      const _p$38 = "h3";
      const _p$39 = "";
      const _p$40 = "Your submission receipts";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$38, _p$39, _p$40])]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_submissions.val])])), "reverse", []));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$4) {
          const item_29688 = _bind$5[_];
          const v_appeals = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "submission_packages");
          const _p$41 = (v_item) => {
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "id"));
            return _p$42;
          };
          const v_package_record = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$8, "find", [_p$41]);
          const v_runs = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "benchmark_runs"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
          const v_reviews = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "evaluations"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
          v_appeals.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "appeals"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
          const _tmp$9 = v_node.val;
          const _p$42 = "article";
          const _p$43 = "receipt";
          const v_receipt = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$42, _p$43]);
          const _tmp$10 = v_append.val;
          const _tmp$11 = v_node.val;
          const _p$44 = "h4";
          const _p$45 = "";
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "version"));
          let _tmp$13;
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "state");
          const _p$46 = "final";
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$46);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
            const _p$48 = "Final";
            _tmp$13 = _p$48;
          } else {
            _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_submission_status.val, [item_29688, v_runs, v_reviews, v_appeals.val]);
          }
          const _p$48 = `Version ${_tmp$12} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$13)}`;
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$44, _p$45, _p$48]);
          const _tmp$16 = v_node.val;
          const _p$49 = "p";
          const _p$50 = "muted-note";
          const _p$51 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "submitted_ms")]))} · benchmark v${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_package_record, "benchmark_version"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, []), "benchmark_version")))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "id"))}`;
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$49, _p$50, _p$51]);
          const _tmp$18 = v_external_link.val;
          const _p$52 = "Open submitted artifact ↗";
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$52, _M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "artifact_url")]);
          const _tmp$20 = v_node.val;
          const _p$53 = "p";
          const _p$54 = "preserve-text";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_receipt, _tmp$15, _tmp$17, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$53, _p$54, _M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "first_person_solution")])]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_package_record)) {
            const _tmp$21 = v_material_list.val;
            const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(v_package_record, "materials");
            const _p$55 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "url");
            _M0FP36vectie14moontown_2dweb6bridge4call(v_receipt, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "map", [_p$55])])]);
          }
          const _p$55 = (v_item) => {
            const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "id"));
            return _p$56;
          };
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_reviews, "filter", [_p$55]));
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$21 = 0;
          while (true) {
            const _$2 = _tmp$21;
            if (_$2 < _bind$7) {
              const item_30625 = _bind$8[_$2];
              const _tmp$22 = v_node.val;
              const _p$56 = "p";
              const _p$57 = "";
              const _p$58 = `Review: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_30625, "total"))} points · benchmark v${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_30625, "benchmark_version"))}`;
              _M0FP36vectie14moontown_2dweb6bridge4call(v_receipt, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$56, _p$57, _p$58])]);
              const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_30625, "scores"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
              const _bind$10 = _bind$9.len;
              const _bind$11 = _bind$9.buf;
              let _tmp$23 = 0;
              while (true) {
                const _$3 = _tmp$23;
                if (_$3 < _bind$10) {
                  const item_30831 = _bind$11[_$3];
                  const _tmp$24 = v_node.val;
                  const _p$59 = "p";
                  const _p$60 = "";
                  const _p$61 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_30831, "criterion_id"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_30831, "points"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_30831, "evidence"))}`;
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_receipt, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$59, _p$60, _p$61])]);
                  _tmp$23 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$21 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p$56 = (v_item) => {
            const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "id"));
            return _p$57;
          };
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_runs, "filter", [_p$56]));
          const _bind$10 = _bind$9.len;
          const _bind$11 = _bind$9.buf;
          let _tmp$22 = 0;
          while (true) {
            const _$2 = _tmp$22;
            if (_$2 < _bind$10) {
              const item_30978 = _bind$11[_$2];
              const _tmp$23 = v_node.val;
              const _p$57 = "p";
              const _p$58 = "";
              const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_30978, "state"));
              let _tmp$25;
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_30978, "reason"))) {
                const _p$59 = ` · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_30978, "reason"))}`;
                _tmp$25 = _p$59;
              } else {
                const _p$59 = "";
                _tmp$25 = _p$59;
              }
              const _p$59 = `Benchmark ${_tmp$24}${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$25)}`;
              _M0FP36vectie14moontown_2dweb6bridge4call(v_receipt, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$57, _p$58, _p$59])]);
              const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_30978, "metrics"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
              const _bind$13 = _bind$12.len;
              const _bind$14 = _bind$12.buf;
              let _tmp$26 = 0;
              while (true) {
                const _$3 = _tmp$26;
                if (_$3 < _bind$13) {
                  const item_31168 = _bind$14[_$3];
                  const _tmp$27 = v_node.val;
                  const _p$60 = "p";
                  const _p$61 = "";
                  const _p$62 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_31168, "metric_id"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_31168, "value"))}`;
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_receipt, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$60, _p$61, _p$62])]);
                  _tmp$26 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_30978, "evidence"), "length"))) {
                _M0FP36vectie14moontown_2dweb6bridge4call(v_receipt, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_material_list.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_30978, "evidence")])]);
              }
              _tmp$22 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$23 = v_appeals.val;
          const _p$57 = (v_item) => {
            const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "id"));
            return _p$58;
          };
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "filter", [_p$57]));
          const _bind$13 = _bind$12.len;
          const _bind$14 = _bind$12.buf;
          let _tmp$24 = 0;
          while (true) {
            const _$2 = _tmp$24;
            if (_$2 < _bind$13) {
              const item_31369 = _bind$14[_$2];
              const _tmp$25 = v_node.val;
              const _p$58 = "p";
              const _p$59 = "";
              const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_31369, "state"));
              const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_31369, "reason"));
              let _tmp$28;
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_31369, "resolution"))) {
                const _p$60 = ` · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_31369, "resolution"))}`;
                _tmp$28 = _p$60;
              } else {
                const _p$60 = "";
                _tmp$28 = _p$60;
              }
              const _p$60 = `Appeal ${_tmp$26}: ${_tmp$27}${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$28)}`;
              _M0FP36vectie14moontown_2dweb6bridge4call(v_receipt, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$58, _p$59, _p$60])]);
              _tmp$24 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), () => {
            const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "state");
            const _p$58 = "final";
            const _p$59 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$25, _p$58);
            return _p$59;
          }), () => {
            const _tmp$25 = v_appeals.val;
            const _p$58 = (v_item) => {
              const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "id"));
              return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$59, () => {
                const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "state");
                const _p$60 = "open";
                const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$60);
                return _p$61;
              });
            };
            const _p$59 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "some", [_p$58]));
            return _p$59;
          }))) {
            const _tmp$25 = v_node.val;
            const _p$58 = "details";
            const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$58]);
            const _tmp$26 = v_node.val;
            const _p$59 = "summary";
            const _p$60 = "";
            const _p$61 = "Ask for a review of this result";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$59, _p$60, _p$61])]);
            const _tmp$27 = v_node.val;
            const _p$62 = "form";
            const v_appeal_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$62]);
            const _tmp$28 = v_field.val;
            const _p$63 = "reason";
            const _p$64 = "Reason & evidence";
            const _p$65 = "";
            const v_reason = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_appeal_form, _p$63, _p$64, _p$65, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }, { _0: "multiline", _1: true }], 2))]);
            const _tmp$29 = v_node.val;
            const _p$66 = "button";
            const _p$67 = "button button-light";
            const _p$68 = "Open appeal";
            const v_open = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$66, _p$67, _p$68]);
            const _p$69 = "submit";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_open, "type", _p$69);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_appeal_form, "append", [v_open]);
            const _p$70 = "submit";
            const _p$71 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
              const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _ok._0;
              } else {
                return _bind$15;
              }
              const _tmp$30 = v_submit.val;
              const _p$72 = "open-appeal";
              const _tmp$31 = v_uid.val;
              const _p$73 = "appeal";
              const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$31, [_p$73]);
              let _tmp$32;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _tmp$32 = _ok._0;
              } else {
                return _bind$16;
              }
              const _tmp$33 = { _0: "id", _1: _tmp$32 };
              const _tmp$34 = { _0: "submission_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "id") };
              const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_viewer.val, []);
              let _tmp$35;
              if (_bind$17.$tag === 1) {
                const _ok = _bind$17;
                _tmp$35 = _ok._0;
              } else {
                return _bind$17;
              }
              const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$35, "account_id"), () => {
                const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_own_teams.val, []);
                let _tmp$36;
                if (_bind$19.$tag === 1) {
                  const _ok = _bind$19;
                  _tmp$36 = _ok._0;
                } else {
                  return _bind$19;
                }
                const _tmp$37 = _tmp$36;
                const _p$74 = (v_team) => {
                  const _p$75 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_29688, "team_id"));
                  return _p$75;
                };
                const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$37, "find", [_p$74]);
                let _tmp$38;
                if (_bind$20.$tag === 1) {
                  const _ok = _bind$20;
                  _tmp$38 = _ok._0;
                } else {
                  return _bind$20;
                }
                return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$38, "members"), _M0FP36vectie14moontown_2dweb6bridge4text(0)));
              });
              let _tmp$36;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                _tmp$36 = _ok._0;
              } else {
                return _bind$18;
              }
              const _tmp$37 = { _0: "member_id", _1: _tmp$36 };
              const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "value"), "trim", []);
              let _tmp$38;
              if (_bind$19.$tag === 1) {
                const _ok = _bind$19;
                _tmp$38 = _ok._0;
              } else {
                return _bind$19;
              }
              const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, _tmp$34, _tmp$37, { _0: "reason", _1: _tmp$38 }], 4));
              const _p$74 = "submission";
              const _p$75 = "Appeal recorded. The Mayor can respond from the review desk.";
              const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$30, [_p$72, _tmp$39, _p$74, _p$75]);
              let _tmp$40;
              if (_bind$20.$tag === 1) {
                const _ok = _bind$20;
                _tmp$40 = _ok._0;
              } else {
                return _bind$20;
              }
              const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$40, (_cont_param) => {
                let _err;
                _L: {
                  const _bind$22 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8468State__0(_cont_param));
                  let _tmp$41;
                  if (_bind$22.$tag === 1) {
                    const _ok = _bind$22;
                    _tmp$41 = _ok._0;
                  } else {
                    const _err$2 = _bind$22;
                    _err = _err$2._0;
                    break _L;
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
              if (_bind$21.$tag === 1) {
                const _ok = _bind$21;
                _tmp$41 = _ok._0;
              } else {
                return _bind$21;
              }
              const _tmp$42 = _tmp$41;
              if (_tmp$42.$tag === 1) {
                const _Some = _tmp$42;
                const _payload = _Some._0;
                return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8468State__0(_payload));
              } else {
                return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
              }
            });
            _M0FP36vectie14moontown_2dweb6bridge4call(v_appeal_form, "addEventListener", [_p$70, _p$71]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [v_appeal_form]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_receipt, "append", [v_details]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_receipt]);
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_receipts.val = _p$33;
    const _p$34 = () => {
      const v_submissions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$2 = v_by_id.val;
      const _p$35 = "review-queue";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$35]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", []);
      const v_reviewer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_review.val, []);
      const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_reviewer);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
        const _tmp$3 = v_node.val;
        const _p$37 = "p";
        const _p$38 = "empty-state";
        const _p$39 = "Your account is not assigned to review this competition. Add the evaluator account in the Mayor’s competition builder.";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$37, _p$38, _p$39])]);
        const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "can_publish"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "submissions"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$37 = (v_item) => {
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge_id.val, []));
        return _p$38;
      };
      v_submissions.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$37]);
      const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_submissions.val, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
        const _tmp$4 = v_node.val;
        const _p$39 = "p";
        const _p$40 = "empty-state";
        const _p$41 = "No submissions waiting for review.";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$39, _p$40, _p$41])]);
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_submissions.val])])), "reverse", []));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$4) {
          const item_33158 = _bind$5[_];
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "submission_packages");
          const _p$39 = (v_item) => {
            const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_33158, "id"));
            return _p$40;
          };
          const v_package_record = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$5, "find", [_p$39]);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "tracks");
          const _p$40 = (v_item) => {
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_package_record, "track_id"));
            return _p$41;
          };
          const v_track = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$6, "find", [_p$40]);
          const _tmp$7 = v_node.val;
          const _p$41 = "article";
          const _p$42 = "review-item";
          const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$41, _p$42]);
          const _tmp$8 = v_append.val;
          const _tmp$9 = v_node.val;
          const _p$43 = "h3";
          const _p$44 = "";
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "teams");
          const _p$45 = (v_team) => {
            const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_33158, "team_id"));
            return _p$46;
          };
          const _p$46 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "find", [_p$45]), "name"), () => _M0FP36vectie14moontown_2dweb6bridge3get(item_33158, "team_id")))} · version ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_33158, "version"))}`;
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$43, _p$44, _p$46]);
          const _tmp$12 = v_node.val;
          const _p$47 = "p";
          const _p$48 = "eyebrow";
          const _p$49 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_track, "name"), () => {
            const _p$50 = "Shared rubric";
            return _p$50;
          }))} · benchmark v${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_package_record, "benchmark_version"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, []), "benchmark_version")))}`;
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$47, _p$48, _p$49]);
          const _tmp$14 = v_external_link.val;
          const _p$50 = "Inspect artifact ↗";
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$50, _M0FP36vectie14moontown_2dweb6bridge3get(item_33158, "artifact_url")]);
          const _tmp$16 = v_node.val;
          const _p$51 = "p";
          const _p$52 = "preserve-text";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_row, _tmp$11, _tmp$13, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$51, _p$52, _M0FP36vectie14moontown_2dweb6bridge3get(item_33158, "first_person_solution")])]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_package_record)) {
            const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_package_record, "materials"));
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$17 = 0;
            while (true) {
              const _$2 = _tmp$17;
              if (_$2 < _bind$7) {
                const item_33917 = _bind$8[_$2];
                const _tmp$18 = v_append.val;
                const _tmp$19 = v_node.val;
                const _p$53 = "p";
                const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$53]);
                const _tmp$21 = v_external_link.val;
                const _p$54 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_33917, "kind"))} ↗`;
                const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$54, _M0FP36vectie14moontown_2dweb6bridge3get(item_33917, "url")]);
                const _tmp$23 = v_node.val;
                const _p$55 = "small";
                const _p$56 = "muted-note";
                let _tmp$24;
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_33917, "sha256"))) {
                  const _p$57 = ` SHA-256 ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_33917, "sha256"))}`;
                  _tmp$24 = _p$57;
                } else {
                  const _p$57 = "";
                  _tmp$24 = _p$57;
                }
                _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$20, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$55, _p$56, _tmp$24])])]);
                _tmp$17 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_reviewer, () => {
            const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_track);
            return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$53, () => {
              const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "scoring_mode");
              const _p$54 = "rubric";
              const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$54);
              return _p$55;
            });
          }))) {
            const _tmp$17 = v_button.val;
            const _p$53 = "Review with rubric";
            const _p$54 = () => {
              const _tmp$18 = v_by_id.val;
              const _p$55 = "evaluation-submission";
              _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$55]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(item_33158, "id"));
              const _tmp$19 = v_by_id.val;
              const _p$56 = "evaluation-form";
              const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$56]);
              const _p$57 = "start";
              _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$57 }], 1))]);
              return _M0FP36vectie14moontown_2dweb6bridge7missing;
            };
            _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$53, _p$54])]);
          }
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "benchmark_runs"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
          const _p$53 = (v_item) => {
            const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_33158, "id"));
            return _p$54;
          };
          const v_runs = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "filter", [_p$53]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_reviewer, () => {
            const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "scoring_mode");
            const _p$54 = "metric";
            const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$54);
            return _p$55;
          }), () => {
            const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "state");
            const _p$54 = "final";
            const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$54);
            return _p$55;
          }), () => {
            const _p$54 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_runs, "length"));
            return _p$54;
          }))) {
            const _tmp$18 = v_button.val;
            const _p$54 = "Queue benchmark";
            const _p$55 = () => {
              const _tmp$19 = v_submit.val;
              const _p$56 = "queue-benchmark";
              const _tmp$20 = v_uid.val;
              const _p$57 = "run";
              const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$57]) }, { _0: "submission_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_33158, "id") }, { _0: "reviewer_id", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_actor.val, []) }], 3));
              const _p$58 = "review";
              const _p$59 = "Benchmark queued. The registered worker will run it; status updates here automatically.";
              return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$56, _tmp$21, _p$58, _p$59]);
            };
            _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$54, _p$55])]);
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_runs);
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$18 = 0;
          while (true) {
            const _$2 = _tmp$18;
            if (_$2 < _bind$7) {
              const item_34820 = _bind$8[_$2];
              const v_evidence = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
              const _tmp$19 = v_node.val;
              const _p$54 = "div";
              const _p$55 = "run-details";
              const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$54, _p$55]);
              const _tmp$20 = v_append.val;
              const _tmp$21 = v_node.val;
              const _p$56 = "strong";
              const _p$57 = "";
              const _p$58 = `Run ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "state"))}`;
              const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$56, _p$57, _p$58]);
              const _tmp$23 = v_node.val;
              const _p$59 = "p";
              const _p$60 = "";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_details, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$59, _p$60, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "reason"), () => {
                const _p$61 = "";
                return _p$61;
              })])]);
              const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "metrics"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
              const _bind$10 = _bind$9.len;
              const _bind$11 = _bind$9.buf;
              let _tmp$24 = 0;
              while (true) {
                const _$3 = _tmp$24;
                if (_$3 < _bind$10) {
                  const item_35002 = _bind$11[_$3];
                  const _tmp$25 = v_node.val;
                  const _p$61 = "p";
                  const _p$62 = "";
                  const _p$63 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_35002, "metric_id"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_35002, "value"))}`;
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$61, _p$62, _p$63])]);
                  _tmp$24 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "evidence"), "length"))) {
                _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_material_list.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "evidence")])]);
              }
              const _tmp$25 = v_node.val;
              const _p$61 = "details";
              v_evidence.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$61]);
              const _tmp$26 = v_append.val;
              const _tmp$27 = v_evidence.val;
              const _tmp$28 = v_node.val;
              const _p$62 = "summary";
              const _p$63 = "";
              const _p$64 = "Evidence receipt";
              const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$62, _p$63, _p$64]);
              const _tmp$30 = v_node.val;
              const _p$65 = "p";
              const _p$66 = "muted-note preserve-text";
              const _p$67 = `Run: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "id"))}\nWorker: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "worker_run_id"), () => {
                const _p$68 = "pending";
                return _p$68;
              }))}\nInput: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "input_hash"), () => {
                const _p$68 = "pending";
                return _p$68;
              }))}\nOutput: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "output_hash"), () => {
                const _p$68 = "pending";
                return _p$68;
              }))}\nBenchmark v${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "benchmark_version"))}`;
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_tmp$27, _tmp$29, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$65, _p$66, _p$67])]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [v_evidence.val]);
              const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "state");
              const _p$68 = "final";
              const _p$69 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$31, _p$68);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$69)) {
                const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "state");
                const _p$70 = "queued";
                const _p$71 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$32, _p$70);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$71, () => {
                  const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "state");
                  const _p$72 = "running";
                  const _p$73 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$33, _p$72);
                  return _p$73;
                }))) {
                  const _tmp$33 = v_node.val;
                  const _p$72 = "p";
                  const _p$73 = "muted-note";
                  let _tmp$34;
                  const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "state");
                  const _p$74 = "queued";
                  const _p$75 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$35, _p$74);
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$75)) {
                    const _p$76 = "Waiting for the registered benchmark worker. This page updates automatically.";
                    _tmp$34 = _p$76;
                  } else {
                    const _p$76 = "Worker running. The evidence receipt will appear when it finishes.";
                    _tmp$34 = _p$76;
                  }
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$72, _p$73, _tmp$34])]);
                }
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_reviewer, () => {
                  const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "state");
                  const _p$72 = "failed";
                  const _p$73 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$33, _p$72);
                  return _p$73;
                }))) {
                  const _tmp$33 = v_button.val;
                  const _p$72 = "Retry benchmark";
                  const _p$73 = () => {
                    const _tmp$34 = v_submit.val;
                    const _p$74 = "retry-benchmark";
                    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "run_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "id") }], 1));
                    const _p$75 = "review";
                    const _p$76 = "Benchmark queued for retry.";
                    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$74, _tmp$35, _p$75, _p$76]);
                  };
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$72, _p$73])]);
                }
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_reviewer, () => {
                  const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "state");
                  const _p$72 = "review";
                  const _p$73 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$33, _p$72);
                  return _p$73;
                }))) {
                  const _tmp$33 = v_button.val;
                  const _p$72 = "Approve measured result";
                  const _p$73 = () => {
                    const _tmp$34 = v_submit.val;
                    const _p$74 = "approve-benchmark";
                    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "run_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "id") }, { _0: "reviewer_id", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_actor.val, []) }], 2));
                    const _p$75 = "review";
                    const _p$76 = "Measured result approved. The Champion Wall has updated.";
                    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$74, _tmp$35, _p$75, _p$76]);
                  };
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$72, _p$73])]);
                  const _tmp$34 = v_button.val;
                  const _p$74 = "Reject measured result";
                  const _p$75 = () => {
                    const _tmp$35 = v_submit.val;
                    const _p$76 = "reject-benchmark";
                    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "run_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "id") }, { _0: "reviewer_id", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_actor.val, []) }], 2));
                    const _p$77 = "review";
                    const _p$78 = "Measured result rejected. It will not rank on the Champion Wall.";
                    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$76, _tmp$36, _p$77, _p$78]);
                  };
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$74, _p$75])]);
                }
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "can_publish"), () => {
                  const _p$72 = "queued";
                  const _p$73 = "running";
                  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$72, _p$73]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "state")]);
                }))) {
                  const _tmp$33 = v_node.val;
                  const _p$72 = "details";
                  const v_recovery = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$72]);
                  const _tmp$34 = v_node.val;
                  const _p$73 = "summary";
                  const _p$74 = "";
                  const _p$75 = "Recover an interrupted benchmark";
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_recovery, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$73, _p$74, _p$75])]);
                  const _tmp$35 = v_node.val;
                  const _p$76 = "form";
                  const v_recovery_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$76]);
                  const _tmp$36 = v_field.val;
                  const _p$77 = "reason";
                  const _p$78 = "Recovery reason";
                  const _p$79 = "";
                  const v_reason = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_recovery_form, _p$77, _p$78, _p$79, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }, { _0: "multiline", _1: true }], 2))]);
                  const _tmp$37 = v_node.val;
                  const _p$80 = "button";
                  const _p$81 = "button button-light";
                  const _p$82 = "Record interruption";
                  const v_recover = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$80, _p$81, _p$82]);
                  const _p$83 = "submit";
                  _M0FP36vectie14moontown_2dweb6bridge3put(v_recover, "type", _p$83);
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_recovery_form, "append", [v_recover]);
                  const _p$84 = "submit";
                  const _p$85 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
                    const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
                    if (_bind$12.$tag === 1) {
                      const _ok = _bind$12;
                      _ok._0;
                    } else {
                      return _bind$12;
                    }
                    const _tmp$38 = v_submit.val;
                    const _p$86 = "recover-interrupted-benchmark";
                    const _tmp$39 = { _0: "run_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_34820, "id") };
                    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "value"), "trim", []);
                    let _tmp$40;
                    if (_bind$13.$tag === 1) {
                      const _ok = _bind$13;
                      _tmp$40 = _ok._0;
                    } else {
                      return _bind$13;
                    }
                    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$39, { _0: "reason", _1: _tmp$40 }], 2));
                    const _p$87 = "review";
                    const _p$88 = "Interruption recorded. The failed attempt is preserved; a reviewer can retry it.";
                    const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$38, [_p$86, _tmp$41, _p$87, _p$88]);
                    let _tmp$42;
                    if (_bind$14.$tag === 1) {
                      const _ok = _bind$14;
                      _tmp$42 = _ok._0;
                    } else {
                      return _bind$14;
                    }
                    const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$42, (_cont_param) => {
                      let _err;
                      _L: {
                        const _bind$16 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8608State__0(_cont_param));
                        let _tmp$43;
                        if (_bind$16.$tag === 1) {
                          const _ok = _bind$16;
                          _tmp$43 = _ok._0;
                        } else {
                          const _err$2 = _bind$16;
                          _err = _err$2._0;
                          break _L;
                        }
                        const _tmp$44 = _tmp$43;
                        if (_tmp$44.$tag === 1) {
                          const _Some = _tmp$44;
                          const _payload = _Some._0;
                          _cont(_payload);
                          return;
                        } else {
                          return;
                        }
                      }
                      _err_cont(_err);
                    }, _err_cont);
                    let _tmp$43;
                    if (_bind$15.$tag === 1) {
                      const _ok = _bind$15;
                      _tmp$43 = _ok._0;
                    } else {
                      return _bind$15;
                    }
                    const _tmp$44 = _tmp$43;
                    if (_tmp$44.$tag === 1) {
                      const _Some = _tmp$44;
                      const _payload = _Some._0;
                      return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8608State__0(_payload));
                    } else {
                      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
                    }
                  });
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_recovery_form, "addEventListener", [_p$84, _p$85]);
                  const _tmp$38 = v_append.val;
                  const _tmp$39 = v_node.val;
                  const _p$86 = "p";
                  const _p$87 = "muted-note";
                  const _p$88 = "Explain why this queued or running attempt needs recovery. Its receipt stays in the event record.";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_recovery, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$86, _p$87, _p$88]), v_recovery_form]);
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [v_recovery]);
                }
              }
              _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [v_details]);
              _tmp$18 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_row]);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "appeals"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$7) {
          const item_37603 = _bind$8[_];
          _L: {
            const _tmp$6 = v_submissions.val;
            const _p$39 = (v_item) => {
              const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_37603, "submission_id"));
              return _p$40;
            };
            const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "some", [_p$39]));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
              break _L;
            }
            const _tmp$7 = v_append.val;
            const _tmp$8 = v_node.val;
            const _p$41 = "article";
            const _p$42 = "receipt";
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$41, _p$42]);
            const _tmp$10 = v_node.val;
            const _p$43 = "h4";
            const _p$44 = "";
            const _p$45 = `Appeal · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_37603, "state"))}`;
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$43, _p$44, _p$45]);
            const _tmp$12 = v_node.val;
            const _p$46 = "p";
            const _p$47 = "";
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$46, _p$47, _M0FP36vectie14moontown_2dweb6bridge3get(item_37603, "reason")]);
            const _tmp$14 = v_node.val;
            const _p$48 = "p";
            const _p$49 = "";
            const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_tmp$9, _tmp$11, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$48, _p$49, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_37603, "resolution"), () => {
              const _p$50 = "";
              return _p$50;
            })])]);
            const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(item_37603, "state");
            const _p$50 = "open";
            const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$50);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$51, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "can_resolve_appeal")))) {
              const _tmp$16 = v_node.val;
              const _p$52 = "form";
              const v_resolve_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$52]);
              const _tmp$17 = v_field.val;
              const _p$53 = "resolution";
              const _p$54 = "Decision & explanation";
              const _p$55 = "";
              const v_resolution = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_resolve_form, _p$53, _p$54, _p$55, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }, { _0: "multiline", _1: true }], 2))]);
              const _tmp$18 = v_node.val;
              const _p$56 = "button";
              const _p$57 = "button button-light";
              const _p$58 = "Resolve appeal";
              const v_save = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$56, _p$57, _p$58]);
              const _p$59 = "submit";
              _M0FP36vectie14moontown_2dweb6bridge3put(v_save, "type", _p$59);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_resolve_form, "append", [v_save]);
              const _p$60 = "submit";
              const _p$61 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
                const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _ok._0;
                } else {
                  return _bind$9;
                }
                const _tmp$19 = v_submit.val;
                const _p$62 = "resolve-appeal";
                const _tmp$20 = { _0: "appeal_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_37603, "id") };
                const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_resolution, "value"), "trim", []);
                let _tmp$21;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _tmp$21 = _ok._0;
                } else {
                  return _bind$10;
                }
                const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, { _0: "resolution", _1: _tmp$21 }], 2));
                const _p$63 = "review";
                const _p$64 = "Appeal resolved.";
                const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$19, [_p$62, _tmp$22, _p$63, _p$64]);
                let _tmp$23;
                if (_bind$11.$tag === 1) {
                  const _ok = _bind$11;
                  _tmp$23 = _ok._0;
                } else {
                  return _bind$11;
                }
                const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$23, (_cont_param) => {
                  let _err;
                  _L$2: {
                    const _bind$13 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb19competition__ui__js75_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitialize_2e_2acontinueL5StateS8748State__0(_cont_param));
                    let _tmp$24;
                    if (_bind$13.$tag === 1) {
                      const _ok = _bind$13;
                      _tmp$24 = _ok._0;
                    } else {
                      const _err$2 = _bind$13;
                      _err = _err$2._0;
                      break _L$2;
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
                if (_bind$12.$tag === 1) {
                  const _ok = _bind$12;
                  _tmp$24 = _ok._0;
                } else {
                  return _bind$12;
                }
                const _tmp$25 = _tmp$24;
                if (_tmp$25.$tag === 1) {
                  const _Some = _tmp$25;
                  const _payload = _Some._0;
                  return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb19competition__ui__js75_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitialize_2e_2acontinueL5StateS8748State__0(_payload));
                } else {
                  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
                }
              });
              _M0FP36vectie14moontown_2dweb6bridge4call(v_resolve_form, "addEventListener", [_p$60, _p$61]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [v_resolve_form]);
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_row]);
            break _L;
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_review_queue.val = _p$34;
    const _p$35 = () => {
      const _tmp$2 = v_by_id.val;
      const _p$36 = "program-controls";
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$36]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", []);
      const v_record = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []);
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_record);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        const _tmp$3 = v_node.val;
        const _p$38 = "p";
        const _p$39 = "";
        const _p$40 = "Create a new competition draft below. Existing community challenges keep their original team and scoring workflow.";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$38, _p$39, _p$40])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$3 = v_append.val;
      const _tmp$4 = v_node.val;
      const _p$38 = "h3";
      const _p$39 = "";
      const _p$40 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, []), "name"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state"))}`;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$38, _p$39, _p$40]);
      const _tmp$6 = v_node.val;
      const _p$41 = "p";
      const _p$42 = "card-intro";
      const _p$43 = "Review the saved brief in Overview and Tracks & rules. Publication opens the configured registration window. Finalization freezes results.";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_target, _tmp$5, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$41, _p$42, _p$43])]);
      const v_release = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_active_book_release.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "challenge_id")]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_release)) {
        const _tmp$7 = v_node.val;
        const _p$44 = "p";
        const _p$45 = "muted-note";
        const _p$46 = `MoonBook ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_release, "version"))} · ledger revision ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_release, "ledger_revision"))}. Publish a new Book revision to change the rules.`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$44, _p$45, _p$46])]);
      }
      const _tmp$7 = v_node.val;
      const _p$44 = "div";
      const _p$45 = "action-row";
      const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$44, _p$45]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
      const _p$46 = "draft";
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$46);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
        const v_missing = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "program_readiness"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "challenge_id"))), () => _M0FP36vectie14moontown_2dweb6bridge4list([]))])]));
        const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "evaluator_ids"), "length"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
          const _p$49 = "Assign at least one evaluator account.";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_missing, "push", [_p$49]);
        }
        const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks"), "length"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
          const _p$50 = "Add a competition track.";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_missing, "push", [_p$50]);
        }
        const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, []), "benchmark_materials"), "length"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, []), "evaluation_materials"), "length")));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
          const _p$51 = "Add benchmark materials and private evaluation guidance.";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_missing, "push", [_p$51]);
        }
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "registration_close_ms")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), "<=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$51, () => {
          const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, []), "deadline_ms")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), "<=");
          return _p$52;
        }))) {
          const _p$52 = "Set future registration and submission closing dates.";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_missing, "push", [_p$52]);
        }
        const _tmp$9 = v_node.val;
        const _p$52 = "h4";
        const _p$53 = "";
        const _p$54 = "Publication checklist";
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$52, _p$53, _p$54]);
        const _tmp$11 = v_node.val;
        const _p$55 = "p";
        const _p$56 = "";
        let _tmp$12;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_missing, "length"))) {
          const _p$57 = " ";
          _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(v_missing, "join", [_p$57]);
        } else {
          const _p$57 = "Brief, materials, tracks, evaluator roster and calendar are ready for publication.";
          _tmp$12 = _p$57;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_tmp$10, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$55, _p$56, _tmp$12])]);
        const _tmp$13 = v_button.val;
        const _p$57 = "Publish competition";
        const _p$58 = () => {
          const _tmp$14 = v_submit.val;
          const _p$59 = "publish-program";
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "challenge_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "challenge_id") }], 1));
          const _p$60 = "program";
          const _p$61 = "Competition published. Registration follows your calendar.";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$59, _tmp$15, _p$60, _p$61]);
        };
        const _p$59 = "button button-primary";
        const v_publish = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$57, _p$58, _p$59]);
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_missing, "length"), 0, ">");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_publish, "disabled", _p$60);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [v_publish]);
      }
      let _tmp$9;
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
      const _p$48 = "open";
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$48);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
        const _p$50 = "paused";
        const _p$51 = "Pause competition";
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _p$51]);
        const _p$52 = "evaluating";
        const _p$53 = "Enter evaluation period";
        _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53])]);
      } else {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
        const _p$50 = "paused";
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$50);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
          const _p$52 = "open";
          const _p$53 = "Resume competition";
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53]);
          const _p$54 = "evaluating";
          const _p$55 = "Enter evaluation period";
          _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55])]);
        } else {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
          const _p$52 = "evaluating";
          const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$52);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
            const _p$54 = "final";
            const _p$55 = "Finalize results";
            _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55])]);
          } else {
            _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
          }
        }
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$9);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$4) {
          const item_40521 = _bind$5[_];
          const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(item_40521, "0");
          const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_40521, "1");
          const _tmp$12 = v_node.val;
          const _p$50 = "form";
          const _p$51 = "inline-form";
          const v_transition_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$50, _p$51]);
          const _tmp$13 = v_field.val;
          const _p$52 = "reason";
          const _p$53 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_label)}: reason`;
          const _p$54 = "";
          const v_reason = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_transition_form, _p$52, _p$53, _p$54, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
          const _tmp$14 = v_node.val;
          const _p$55 = "button";
          const _p$56 = "button button-light";
          const v_change = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$55, _p$56, v_label]);
          const _p$57 = "submit";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_change, "type", _p$57);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_transition_form, "append", [v_change]);
          const _p$58 = "submit";
          const _p$59 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
            const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _ok._0;
            } else {
              return _bind$6;
            }
            const _tmp$15 = v_submit.val;
            const _p$60 = "transition-program";
            const _tmp$16 = { _0: "challenge_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "challenge_id") };
            const _tmp$17 = { _0: "state", _1: v_next };
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(v_reason, "value"), "trim", []);
            let _tmp$18;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$18 = _ok._0;
            } else {
              return _bind$7;
            }
            const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, { _0: "reason", _1: _tmp$18 }], 3));
            const _p$61 = "program";
            const _p$62 = `Competition is now ${_M0FP36vectie14moontown_2dweb6bridge4text(v_next)}.`;
            const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_p$60, _tmp$19, _p$61, _p$62]);
            let _tmp$20;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$20 = _ok._0;
            } else {
              return _bind$8;
            }
            const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param) => {
              let _err;
              _L: {
                const _bind$10 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8888State__0(_cont_param));
                let _tmp$21;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _tmp$21 = _ok._0;
                } else {
                  const _err$2 = _bind$10;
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
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$21 = _ok._0;
            } else {
              return _bind$9;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS8888State__0(_payload));
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          });
          _M0FP36vectie14moontown_2dweb6bridge4call(v_transition_form, "addEventListener", [_p$58, _p$59]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [v_transition_form]);
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_row]);
      const _tmp$12 = v_button.val;
      const _p$50 = "Sync MoonBook & workspaces";
      const _p$51 = () => {
        const _tmp$13 = v_submit.val;
        const _p$52 = "sync-workspaces";
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "challenge_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "challenge_id") }], 1));
        const _p$53 = "program";
        const _p$54 = "Sync attempt recorded. Inspect the workspace status below.";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$52, _tmp$14, _p$53, _p$54]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$50, _p$51])]);
      const v_sync = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "workspace_sync");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sync)) {
        const _tmp$13 = v_node.val;
        const _p$52 = "p";
        let _tmp$14;
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_sync, "ready"), false);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
          const _p$54 = "form-feedback is-error";
          _tmp$14 = _p$54;
        } else {
          const _p$54 = "muted-note";
          _tmp$14 = _p$54;
        }
        const _tmp$15 = _tmp$14;
        let _tmp$16;
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_sync);
        const _p$55 = "string";
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$54, _p$55);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
          _tmp$16 = v_sync;
        } else {
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_sync, "message"), () => {
            const _p$57 = "Workspace synchronization receipt is available.";
            return _p$57;
          }));
          let _tmp$18;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_sync, "ready"))) {
            const _p$57 = ` · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_sync, "book_count"))} books · revision ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_sync, "synced_revision"))}`;
            _tmp$18 = _p$57;
          } else {
            const _p$57 = "";
            _tmp$18 = _p$57;
          }
          const _p$57 = `${_tmp$17}${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$18)}`;
          _tmp$16 = _p$57;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$52, _tmp$15, _tmp$16])]);
      }
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "program_history"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$52 = (v_item) => {
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "challenge_id"));
        return _p$53;
      };
      const v_history = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "filter", [_p$52]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_history, "length"))) {
        const _tmp$14 = v_node.val;
        const _p$53 = "details";
        const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$53]);
        const _tmp$15 = v_node.val;
        const _p$54 = "summary";
        const _p$55 = "";
        const _p$56 = "Archived program revisions";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$54, _p$55, _p$56])]);
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_history);
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$16 = 0;
        while (true) {
          const _ = _tmp$16;
          if (_ < _bind$7) {
            const item_42194 = _bind$8[_];
            const _tmp$17 = v_node.val;
            const _p$57 = "p";
            const _p$58 = "muted-note";
            const _p$59 = `Archived ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_42194, "state"))} program · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_42194, "tracks"), "length"), () => 0))} tracks · registration closes ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_42194, "registration_close_ms")]))} · review closes ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_42194, "review_close_ms")]))}`;
            _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$57, _p$58, _p$59])]);
            _tmp$16 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_details]);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "announcements"), "length"))) {
        const _tmp$14 = v_node.val;
        const _p$53 = "details";
        const v_timeline = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$53]);
        const _tmp$15 = v_node.val;
        const _p$54 = "summary";
        const _p$55 = "";
        const _p$56 = "Published updates & lifecycle receipts";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_timeline, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$54, _p$55, _p$56])]);
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "announcements")])])), "reverse", []));
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$16 = 0;
        while (true) {
          const _ = _tmp$16;
          if (_ < _bind$7) {
            const item_42649 = _bind$8[_];
            const _tmp$17 = v_node.val;
            const _p$57 = "p";
            const _p$58 = "muted-note";
            const _p$59 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_42649, "published_ms")]))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_42649, "title"))}`;
            const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$57, _p$58, _p$59]);
            const _tmp$19 = v_node.val;
            const _p$60 = "p";
            const _p$61 = "preserve-text";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_timeline, "append", [_tmp$18, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$60, _p$61, _M0FP36vectie14moontown_2dweb6bridge3get(item_42649, "body")])]);
            _tmp$16 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [v_timeline]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render_controls.val = _p$35;
    const _p$36 = () => {
      const v_state = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []);
      const v_record = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []);
      const v_brief = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, []);
      const v_access = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []);
      const _tmp$2 = v_by_id.val;
      const _p$37 = "viewer-status";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$37]);
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "account_id"))) {
        const _p$38 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "role"), () => {
          const _p$39 = "Town member";
          return _p$39;
        }))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "account_id"))}`;
        _tmp$4 = _p$38;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "local_operator"), () => {
          const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "viewer"));
          return _p$38;
        }))) {
          const _p$38 = "Local Mayor workspace";
          _tmp$4 = _p$38;
        } else {
          const _p$38 = "Public visitor";
          _tmp$4 = _p$38;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "textContent", _tmp$4);
      const _p$38 = "teams";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$38, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_register_team"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_submit")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_access, "account_id"))])]);
      const _p$39 = "reviews";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_evaluate")])]);
      const _p$40 = "mayor";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_publish")])])]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$4) {
          const item_43217 = _bind$5[_];
          const v_tab = _M0FP36vectie14moontown_2dweb6bridge3get(item_43217, "0");
          const v_allowed = _M0FP36vectie14moontown_2dweb6bridge3get(item_43217, "1");
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$41 = `[data-tab=\"${_M0FP36vectie14moontown_2dweb6bridge4text(v_tab)}\"]`;
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "querySelector", [_p$41]);
          const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_allowed);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "hidden", _p$42);
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_switch_tab.val, [v_current_tab.val, false]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$41 = ".hero-actions .button-primary";
      const v_hero_link = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "querySelector", [_p$41]);
      let _tmp$9;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_submit"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_register_team")))) {
        const _p$42 = "Open my workbench";
        _tmp$9 = _p$42;
      } else {
        const _p$42 = "Sign in to compete";
        _tmp$9 = _p$42;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_hero_link, "textContent", _tmp$9);
      let _tmp$10;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_submit"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_register_team")))) {
        const _p$42 = "#teams";
        _tmp$10 = _p$42;
      } else {
        const _p$42 = "/contest-express/login";
        _tmp$10 = _p$42;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_hero_link, "href", _tmp$10);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$42 = ".program-field";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "querySelectorAll", [_p$42]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$7) {
          const item_43816 = _bind$8[_];
          const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_record);
          _M0FP36vectie14moontown_2dweb6bridge3put(item_43816, "hidden", _p$43);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$13 = v_by_id.val;
      const _p$43 = "join-form";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$43]), "parentElement"), "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_record]), () => {
        const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_join_team"));
        return _p$44;
      }));
      const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_record);
      const v_can_participate = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$44, () => {
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
        const _p$45 = "open";
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$45);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$46, () => {
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "registration_open_ms")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), "<=");
          return _p$47;
        }), () => {
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "registration_close_ms")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), ">=");
          return _p$47;
        });
      });
      const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_record);
      const v_can_submit = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$45, () => {
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
        const _p$46 = "open";
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$46);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$47, () => {
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "submission_open_ms")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), "<=");
          return _p$48;
        }), () => {
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "deadline_ms")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), ">=");
          return _p$48;
        });
      });
      const _tmp$14 = v_by_id.val;
      const _p$46 = "team-form";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$46]), "parentElement");
      const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "can_register_team"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$47, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_record, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_own_teams.val, []), "length")), () => {
        const _p$48 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "local_operator"));
        return _p$48;
      })])));
      const _tmp$16 = v_by_id.val;
      const _p$48 = "team-form";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$48]);
      const _p$49 = "button[type=\"submit\"]";
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "querySelector", [_p$49]);
      const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_participate);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$50, () => {
        const _p$51 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_brief);
        return _p$51;
      }));
      const _tmp$19 = v_by_id.val;
      const _p$51 = "submission-form";
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$51]);
      const _p$52 = "button[type=\"submit\"]";
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "querySelector", [_p$52]);
      const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_submit);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$53, () => {
        const _p$54 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_own_teams.val, []), "length"));
        return _p$54;
      }));
      const _tmp$22 = v_by_id.val;
      const _p$54 = "participation-status";
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$54]);
      let _tmp$24;
      const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_brief);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
        const _p$56 = "Choose an open competition before creating a team.";
        _tmp$24 = _p$56;
      } else {
        const _p$56 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "account_id"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$56, () => {
          const _p$57 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "local_operator"));
          return _p$57;
        }), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "viewer")))) {
          const _p$57 = "Sign in to register, accept invitations, and submit your work.";
          _tmp$24 = _p$57;
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_record)) {
            let _tmp$25;
            const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
            const _p$57 = "final";
            const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$57);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
              const _p$59 = "Final results are frozen.";
              _tmp$25 = _p$59;
            } else {
              const _p$59 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_participate);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
                const _p$60 = "Team registration is outside its configured window.";
                _tmp$25 = _p$60;
              } else {
                const _p$60 = "Registration is open.";
                _tmp$25 = _p$60;
              }
            }
            const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4text(_tmp$25);
            let _tmp$28;
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_submit)) {
              const _p$59 = "Submissions are open.";
              _tmp$28 = _p$59;
            } else {
              const _p$59 = "Submissions are currently closed.";
              _tmp$28 = _p$59;
            }
            const _p$59 = `${_tmp$27} ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$28)}`;
            _tmp$24 = _p$59;
          } else {
            const _p$57 = "Register a team and submit your first person solution.";
            _tmp$24 = _p$57;
          }
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "textContent", _tmp$24);
      const _tmp$25 = v_set_options.val;
      const _tmp$26 = v_by_id.val;
      const _p$56 = "registration-track";
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$56]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$57 = (v_track) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_track, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "name")]);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "map", [_p$57]);
      const _p$58 = "Choose a track";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_tmp$27, _tmp$29, _p$58]);
      const _tmp$30 = v_by_id.val;
      const _p$59 = "registration-track";
      const _p$60 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$59]), "value"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$60, () => {
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks"), "length"), 1);
        return _p$61;
      }))) {
        const _tmp$31 = v_by_id.val;
        const _p$61 = "registration-track";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$61]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "id"));
      }
      const _tmp$31 = v_by_id.val;
      const _p$61 = "registration-track";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$61]), "required", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_record]));
      const _tmp$32 = v_by_id.val;
      const _p$62 = "submission-team";
      const v_team_select = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$62]);
      const _p$63 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_team_select, "value"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$63, () => {
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_own_teams.val, []), "length"), 1);
        return _p$64;
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_team_select, "value", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_own_teams.val, []), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "id"));
      }
      const _tmp$33 = v_material_team.val;
      const _p$64 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge_id.val, []))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_team_select, "value"))}`;
      const _p$65 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$33, _p$64);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$65)) {
        const _p$66 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge_id.val, []))}:${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_team_select, "value"))}`;
        v_material_team.val = _p$66;
        v_material_team.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset_materials.val, []);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_public.val, [v_record, v_brief]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_board.val, [v_record, v_brief]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_invites.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_team_management.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_receipts.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_review_queue.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_controls.val, []);
      const _tmp$34 = v_by_id.val;
      const _p$66 = "evaluation-form";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$66]), "parentElement"), "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge9and__then(v_record, () => {
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "tracks");
        const _p$67 = (v_track) => {
          const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track, "scoring_mode");
          const _p$68 = "rubric";
          const _p$69 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$36, _p$68);
          return _p$69;
        };
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "every", [_p$67]), () => {
          const _tmp$36 = v_by_id.val;
          const _p$68 = "evaluation-submission";
          const _p$69 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_p$68]), "options"), "length"), 1, "<=");
          return _p$69;
        });
      })]));
      const _tmp$35 = v_by_id.val;
      const _p$67 = "evaluation-form";
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$67]);
      const _p$68 = "button[type=\"submit\"]";
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "querySelector", [_p$68]);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
      const _p$69 = "final";
      const _p$70 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$38, _p$69);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$70, () => {
        const _p$71 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_brief);
        return _p$71;
      }), () => {
        const _p$71 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_review.val, []));
        return _p$71;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "account_id"), () => {
        const _p$71 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "local_operator"));
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$71, () => {
          const _tmp$39 = v_by_id.val;
          const _p$72 = "evaluation-form";
          const _p$73 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$72]), "elements"), "reviewer"), "value"));
          return _p$73;
        });
      }))) {
        const _tmp$39 = v_by_id.val;
        const _p$71 = "evaluation-form";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$71]), "elements"), "reviewer"), "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_access, "account_id"));
      }
      const _tmp$39 = v_by_id.val;
      const _p$71 = "benchmark-form";
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$71]);
      const _p$72 = "button[type=\"submit\"]";
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "querySelector", [_p$72]);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(v_record, "state");
      const _p$73 = "final";
      const _p$74 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$42, _p$73);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$74, () => {
        const _p$75 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_brief);
        return _p$75;
      }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active_book_release.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge_id.val, [])])])));
      const _tmp$43 = v_by_id.val;
      const _p$75 = "load-program";
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$75]);
      const _p$76 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_record);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$76, () => {
        const _p$77 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_brief);
        return _p$77;
      }));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_authoring.val, []);
      const _p$77 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "evaluator_ids"), "value"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$77, () => {
        const _p$78 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "id"), "value"));
        return _p$78;
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "evaluator_ids"), "value", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_access, "account_id"), () => {
          const _p$78 = "local-mayor";
          return _p$78;
        }));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_render.val = _p$36;
    v_get_state.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "getState");
    v_get_challenge.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "getChallenge");
    v_get_challenge_id.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "getChallengeId");
    v_submit.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "submit");
    const v_show_feedback = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "showFeedback");
    v_set_options.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "setOptions");
    v_material_list.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "materialList");
    v_pretty_time.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "prettyTime");
    v_node.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "node");
    v_append.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "append");
    const v_select_challenge = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "selectChallenge");
    const _p$37 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
    v_by_id.val = _p$37;
    const _p$38 = (v_value) => {
      const _p$39 = "\n";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_value, "split", [_p$39]);
      const _p$40 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_item, "trim", []);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$40]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
    };
    v_list.val = _p$38;
    const _p$39 = (v_prefix) => {
      const _p$40 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_prefix)}-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []))}`;
      return _p$40;
    };
    v_uid.val = _p$39;
    v_current_tab.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash"), "slice", [1]), () => {
      const _p$40 = "challenge";
      return _p$40;
    });
    const _p$40 = "";
    v_material_team.val = _p$40;
    const _tmp$2 = v_by_id.val;
    const _p$41 = "program-form";
    v_form.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$41]);
    v_fields.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_form.val, "elements");
    const _p$42 = () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "programs");
      const _p$43 = (v_item) => {
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge_id.val, []));
        return _p$44;
      };
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "find", [_p$43]);
    };
    v_program.val = _p$42;
    const _p$43 = () => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "viewer"), () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "can_publish", _1: true }, { _0: "can_evaluate", _1: true }, { _0: "can_register_team", _1: true }, { _0: "can_submit", _1: true }, { _0: "local_operator", _1: true }], 5)));
    v_viewer.val = _p$43;
    const _p$44 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "local_operator"))) {
        const _tmp$3 = v_by_id.val;
        const _p$45 = "evaluation-form";
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$45]), "elements"), "reviewer"), "value"), "trim", []), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "account_id")), () => {
          const _p$46 = "local-mayor";
          return _p$46;
        });
      } else {
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "account_id"), () => {
          const _tmp$3 = v_by_id.val;
          const _p$45 = "evaluation-form";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$45]), "elements"), "reviewer"), "value"), "trim", []);
        }), () => {
          const _p$45 = "local-mayor";
          return _p$45;
        });
      }
    };
    v_actor.val = _p$44;
    const _p$45 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "can_evaluate"), () => {
      const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$46, () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "evaluator_ids"), "includes", [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "local_operator")) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_actor.val, []) : _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "account_id"), () => {
        const _p$47 = "local-mayor";
        return _p$47;
      })])), () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "review_challenge_ids"), "includes", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge_id.val, [])]));
    })]);
    v_can_review.val = _p$45;
    const _p$46 = () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "teams"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
      const _p$47 = (v_team) => {
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "challenge_id"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge_id.val, []));
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$48, () => {
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "is_member"), true);
          return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$49, () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_team, "members"), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "account_id")])), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewer.val, []), "local_operator")), () => {
            const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "viewer"));
            return _p$50;
          });
        });
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$47]);
    };
    v_own_teams.val = _p$46;
    const _p$47 = (v_team) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_state.val, []), "team_profiles");
      const _p$48 = (v_item) => {
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "team_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_team, "id"));
        return _p$49;
      };
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "find", [_p$48]);
    };
    v_profile.val = _p$47;
    const _p$48 = "id";
    const _p$49 = "Metric ID";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$48, _p$49, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$50 = "label";
    const _p$51 = "Metric label";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _p$51, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$52 = "unit";
    const _p$53 = "Unit";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))]);
    const _p$54 = "direction";
    const _p$55 = "Ranking direction";
    const _p$56 = "min";
    const _p$57 = "Lower is better";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, _p$57]);
    const _p$58 = "max";
    const _p$59 = "Higher is better";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "choices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_p$58, _p$59])]) }], 1))]);
    const _p$60 = "baseline";
    const _p$61 = "Baseline";
    const _p$62 = "number";
    const _tmp$8 = { _0: "type", _1: _p$62 };
    const _p$63 = "0.000001";
    const _tmp$9 = { _0: "min", _1: _p$63 };
    const _p$64 = "any";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$60, _p$61, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "step", _1: _p$64 }, { _0: "required", _1: true }], 4))]);
    const _p$65 = "weight";
    const _p$66 = "Weight";
    const _p$67 = "number";
    const _tmp$11 = { _0: "type", _1: _p$67 };
    const _p$68 = "0.000001";
    const _tmp$12 = { _0: "min", _1: _p$68 };
    const _p$69 = "any";
    v_metric_spec.val = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _tmp$5, _tmp$7, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _p$66, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, { _0: "step", _1: _p$69 }, { _0: "required", _1: true }], 4))])]);
    const _p$70 = "id";
    const _p$71 = "Gate ID";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$70, _p$71, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$72 = "label";
    const _p$73 = "Qualification rule";
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$72, _p$73, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$74 = "metric_id";
    const _p$75 = "Metric ID";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74, _p$75, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$76 = "comparison";
    const _p$77 = "Must be";
    const _p$78 = "gte";
    const _p$79 = "At least";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, _p$79]);
    const _p$80 = "lte";
    const _p$81 = "At most";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$76, _p$77, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "choices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, _p$81])]) }], 1))]);
    const _p$82 = "threshold";
    const _p$83 = "Threshold";
    const _p$84 = "number";
    const _tmp$18 = { _0: "type", _1: _p$84 };
    const _p$85 = "any";
    v_gate_spec.val = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$13, _tmp$14, _tmp$15, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, _p$83, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, { _0: "step", _1: _p$85 }, { _0: "required", _1: true }], 3))])]);
    const _p$86 = "track_id";
    const _p$87 = "Track ID";
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$86, _p$87, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$88 = "place";
    const _p$89 = "Place";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$88, _p$89, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$90 = "description";
    const _p$91 = "Prize";
    const _tmp$21 = { _0: "prize", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$19, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge4list([_p$90, _p$91, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))])]) };
    const _p$92 = "name";
    const _p$93 = "Partner name";
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$92, _p$93, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$94 = "url";
    const _p$95 = "Partner URL";
    const _p$96 = "url";
    const _tmp$23 = { _0: "partner", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$22, _M0FP36vectie14moontown_2dweb6bridge4list([_p$94, _p$95, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$96 }, { _0: "required", _1: true }], 2))])]) };
    const _p$97 = "category";
    const _p$98 = "Category";
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$97, _p$98, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$99 = "question";
    const _p$100 = "Question";
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$99, _p$100, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }], 1))]);
    const _p$101 = "answer";
    const _p$102 = "Answer";
    v_editorial_specs.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, _tmp$23, { _0: "faq", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([_p$101, _p$102, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "required", _1: true }, { _0: "multiline", _1: true }], 2))])]) }], 3));
    const _p$103 = "prize-editors";
    const _tmp$26 = { _0: "prize", _1: _p$103 };
    const _p$104 = "partner-editors";
    const _tmp$27 = { _0: "partner", _1: _p$104 };
    const _p$105 = "faq-editors";
    v_editor_id.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, { _0: "faq", _1: _p$105 }], 3));
    const _tmp$28 = v_by_id.val;
    const _p$106 = "book-publish-form";
    const v_book_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$106]);
    const _p$107 = "button[type=\"submit\"]";
    const v_book_publish = _M0FP36vectie14moontown_2dweb6bridge4call(v_book_form, "querySelector", [_p$107]);
    const v_pending_release = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_book_form, "elements"), "release");
    const _p$108 = "change";
    const _p$109 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_file = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_book_form, "elements"), "release"), "files"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
      v_pending_release.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_pending_release.val;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_book_publish, "disabled", true);
      const _tmp$30 = v_by_id.val;
      const _p$110 = "book-release-summary";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$30, [_p$110]);
      let _tmp$31;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$31 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$32 = _tmp$31;
      const _p$111 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "textContent", _p$111);
      const _p$112 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_file);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$112)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _p$113 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "size"), 96000, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$113)) {
          const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$114 = "Choose a release file under 96 KB.";
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$33, [_p$114]);
          let _tmp$34;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$34 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$34);
          let _tmp$35;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$35 = _ok._0;
          } else {
            return _bind$6;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$35));
        }
        const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("TextDecoder");
        const _p$114 = "utf-8";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$33, [_p$114, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fatal", _1: true }, { _0: "ignoreBOM", _1: true }], 2))]);
        let _arg;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _arg = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_file, "arrayBuffer", []);
        let _tmp$34;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$34 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$34, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9068State__0(_cont_param, v_by_id, v_active_book_release, v_show_feedback, v_book_form, v_book_publish, v_pending_release, v_file, _arg));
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
        let _tmp$35;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$35 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$36 = _tmp$35;
        if (_tmp$36.$tag === 1) {
          const _Some = _tmp$36;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9068State__0(_payload, v_by_id, v_active_book_release, v_show_feedback, v_book_form, v_book_publish, v_pending_release, v_file, _arg));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9028State__0(_cont_param, v_show_feedback, v_book_form, v_file));
          let _tmp$33;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$33 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$34 = _tmp$33;
          if (_tmp$34.$tag === 1) {
            const _Some = _tmp$34;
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
        return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9028State__0(_payload, v_show_feedback, v_book_form, v_file));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "addEventListener", [_p$108, _p$109]);
    const _p$110 = "submit";
    const _p$111 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const v_pending = v_pending_release.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_pending)) {
        const _tmp$30 = v_submit.val;
        const _p$112 = "publish-book-revision";
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "release", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_pending, "release") }, { _0: "expected_sha256", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_pending, "expected") }], 2));
        const _p$113 = "book-publish";
        const _p$114 = "Book revision published.";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$30, [_p$112, _tmp$31, _p$113, _p$114]);
        let _tmp$32;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$32 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$32, (_cont_param) => {
          let _err;
          _L: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9428State__0(_cont_param, v_by_id, v_select_challenge, v_book_form, v_book_publish, v_pending_release, v_pending));
            let _tmp$33;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$33 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$34 = _tmp$33;
            if (_tmp$34.$tag === 1) {
              const _Some = _tmp$34;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$33;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$33 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$34 = _tmp$33;
        if (_tmp$34.$tag === 1) {
          const _Some = _tmp$34;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9428State__0(_payload, v_by_id, v_select_challenge, v_book_form, v_book_publish, v_pending_release, v_pending));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9428State__0(v_pending, v_by_id, v_select_challenge, v_book_form, v_book_publish, v_pending_release, v_pending));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(v_book_form, "addEventListener", [_p$110, _p$111]);
    const _tmp$30 = v_form.val;
    const _p$112 = "button[type=\"submit\"]";
    v_save_program.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "querySelector", [_p$112]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fields.val, "id");
    const _p$113 = "input";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "addEventListener", [_p$113, v_update_authoring.val]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$114 = "[data-tab]";
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "querySelectorAll", [_p$114]);
    const _p$115 = (v_tab) => {
      const _p$116 = "click";
      const _p$117 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_switch_tab.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_tab, "dataset"), "tab")]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_tab, "addEventListener", [_p$116, _p$117]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "forEach", [_p$115]);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$116 = ".hero-actions a[href^=\"#\"]";
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "querySelectorAll", [_p$116]);
    const _p$117 = (v_link) => {
      const _p$118 = "click";
      const _p$119 = (v_event) => {
        const _p$120 = "href";
        const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4call(v_link, "getAttribute", [_p$120]);
        const _p$121 = "#";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "startsWith", [_p$121]))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_switch_tab.val, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_link, "hash"), "slice", [1])]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_link, "addEventListener", [_p$118, _p$119]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "forEach", [_p$117]);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
    const _p$118 = "hashchange";
    const _p$119 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_switch_tab.val, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "hash"), "slice", [1]), false]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "addEventListener", [_p$118, _p$119]);
    const _tmp$37 = v_by_id.val;
    const _p$120 = "faq-search";
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$120]);
    const _p$121 = "input";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "addEventListener", [_p$121, v_render_f_a_q.val]);
    const _tmp$39 = v_by_id.val;
    const _p$122 = "evaluation-form";
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$122]), "elements"), "reviewer");
    const _p$123 = "change";
    const _p$124 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_review_queue.val, []);
      const _tmp$41 = v_by_id.val;
      const _p$125 = "evaluation-form";
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$125]);
      const _p$126 = "button[type=\"submit\"]";
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "querySelector", [_p$126]);
      const _p$127 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_review.val, []));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$127, () => {
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), "state");
        const _p$128 = "final";
        const _p$129 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$44, _p$128);
        return _p$129;
      }));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "addEventListener", [_p$123, _p$124]);
    const _tmp$41 = v_by_id.val;
    const _p$125 = "board-track";
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$125]);
    const _p$126 = "change";
    const _p$127 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render_board.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, [])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "addEventListener", [_p$126, _p$127]);
    const _tmp$43 = v_by_id.val;
    const _p$128 = "submission-team";
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$128]);
    const _p$129 = "change";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "addEventListener", [_p$129, v_reset_materials.val]);
    const _tmp$45 = v_by_id.val;
    const _p$130 = "add-material";
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$130]);
    const _p$131 = "click";
    const _p$132 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_material.val, []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "addEventListener", [_p$131, _p$132]);
    const _tmp$47 = v_by_id.val;
    const _p$133 = "add-track";
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_p$133]);
    const _p$134 = "click";
    const _p$135 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_track.val, []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "addEventListener", [_p$134, _p$135]);
    const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$136 = "[data-add-editor]";
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$49, "querySelectorAll", [_p$136]);
    const _p$137 = (v_button$2) => {
      const _p$138 = "click";
      const _p$139 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_row_editor.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_by_id.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_editor_id.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button$2, "dataset"), "addEditor")))]), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_editorial_specs.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button$2, "dataset"), "addEditor")))]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_button$2, "addEventListener", [_p$138, _p$139]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "forEach", [_p$137]);
    const _tmp$51 = v_by_id.val;
    const _p$138 = "load-program";
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$138]);
    const _p$139 = "click";
    const _p$140 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_load_builder.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_program.val, []), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_get_challenge.val, [])]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "addEventListener", [_p$139, _p$140]);
    const _tmp$53 = v_by_id.val;
    const _p$141 = "new-program";
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$141]);
    const _p$142 = "click";
    const _p$143 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_load_builder.val, []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "addEventListener", [_p$142, _p$143]);
    const _tmp$55 = v_by_id.val;
    const _p$144 = "export-book-release";
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_p$144]);
    const _p$145 = "click";
    const _p$146 = () => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
        const _p$147 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_form.val, "reportValidity", []));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$147)) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing);
        }
        const _tmp$57 = v_by_id.val;
        const _p$148 = "book-release-version";
        const v_version = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$148]), "value"), "trim", []);
        const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$149 = "^[a-zA-Z0-9.-]{1,48}$";
        const _p$150 = "";
        const _p$151 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$58, [_p$149, _p$150]), "test", [v_version]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$151)) {
          const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$152 = "Enter a version using letters, numbers, dots, or hyphens.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$59, [_p$152])));
        }
        const group_48534 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_collect_program.val, []);
        const v_brief = _M0FP36vectie14moontown_2dweb6bridge3get(group_48534, "brief");
        const v_program$2 = _M0FP36vectie14moontown_2dweb6bridge3get(group_48534, "program");
        const _p$152 = "moonbook.competition.v1";
        const _tmp$59 = { _0: "schema", _1: _p$152 };
        const _p$153 = `contest-event-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_brief, "id"))}`;
        const _tmp$60 = { _0: "book_id", _1: _p$153 };
        const _tmp$61 = { _0: "version", _1: v_version };
        const _tmp$62 = { _0: "brief", _1: v_brief };
        const object_48694 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_48694, v_program$2]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_48694, "announcements", _M0FP36vectie14moontown_2dweb6bridge4list([]));
        const v_release = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$59, _tmp$60, _tmp$61, _tmp$62, { _0: "program", _1: object_48694 }], 5));
        const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6global("Blob");
        const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_release, _M0FP36vectie14moontown_2dweb6bridge11null__value, 2]);
        const _p$154 = "\n";
        const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$64, _p$154)]);
        const _p$155 = "application/json";
        const v_blob = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$63, [_tmp$65, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "type", _1: _p$155 }], 1))]);
        const v_url = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "createObjectURL", [v_blob]);
        const _tmp$66 = v_node.val;
        const _p$156 = "a";
        const v_download = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [_p$156]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_download, "href", v_url);
        const _p$157 = "competition.json";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_download, "download", _p$157);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_download, "click", []);
        const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
        const _p$158 = () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), "revokeObjectURL", [v_url]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [_p$158, 1000]);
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
        const _p$147 = "program";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_feedback, [_p$147, _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$56, "addEventListener", [_p$145, _p$146]);
    const _tmp$57 = v_by_id.val;
    const _p$147 = "preview-program";
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$147]);
    const _p$148 = "click";
    const _p$149 = () => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
        const _p$150 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_form.val, "reportValidity", []));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$150)) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing);
        }
        const v_payload = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_collect_program.val, []);
        const _tmp$59 = v_by_id.val;
        const _p$151 = "program-preview";
        const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [_p$151]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "replaceChildren", []);
        const _tmp$60 = v_append.val;
        const _tmp$61 = v_node.val;
        const _p$152 = "p";
        const _p$153 = "eyebrow";
        const _p$154 = "Public preview · unsaved";
        const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_p$152, _p$153, _p$154]);
        const _tmp$63 = v_node.val;
        const _p$155 = "h3";
        const _p$156 = "";
        const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$155, _p$156, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "brief"), "name")]);
        const _tmp$65 = v_node.val;
        const _p$157 = "p";
        const _p$158 = "";
        const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [_p$157, _p$158, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "brief"), "topic")]);
        const _tmp$67 = v_node.val;
        const _p$159 = "p";
        const _p$160 = "preserve-text";
        const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [_p$159, _p$160, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "brief"), "scope")]);
        const _tmp$69 = v_node.val;
        const _p$161 = "p";
        const _p$162 = "";
        const _p$163 = `Hosted by ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "organizer"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "tracks"), "length"))} tracks · up to ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "max_team_size"))} members per team`;
        const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [_p$161, _p$162, _p$163]);
        const _tmp$71 = v_node.val;
        const _p$164 = "p";
        const _p$165 = "";
        const _p$166 = `Deadline ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "brief"), "deadline_ms")]))}`;
        const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [_p$164, _p$165, _p$166]);
        const _tmp$73 = v_node.val;
        const _p$167 = "h4";
        const _p$168 = "";
        const _p$169 = "Possibility wiki";
        const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [_p$167, _p$168, _p$169]);
        const _tmp$75 = v_node.val;
        const _p$170 = "p";
        const _p$171 = "preserve-text";
        const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$75, [_p$170, _p$171, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "brief"), "possibility_wiki")]);
        const _tmp$77 = v_node.val;
        const _p$172 = "h4";
        const _p$173 = "";
        const _p$174 = "First person solution prompt";
        const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [_p$172, _p$173, _p$174]);
        const _tmp$79 = v_node.val;
        const _p$175 = "p";
        const _p$176 = "preserve-text";
        const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [_p$175, _p$176, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "brief"), "first_person_solution")]);
        const _tmp$81 = v_node.val;
        const _p$177 = "h4";
        const _p$178 = "";
        const _p$179 = "Benchmark materials";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [v_target, _tmp$62, _tmp$64, _tmp$66, _tmp$68, _tmp$70, _tmp$72, _tmp$74, _tmp$76, _tmp$78, _tmp$80, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [_p$177, _p$178, _p$179]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_material_list.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "brief"), "benchmark_materials")])]);
        const _tmp$82 = v_node.val;
        const _p$180 = "h4";
        const _p$181 = "";
        const _p$182 = "Calendar & rules";
        const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [_p$180, _p$181, _p$182]);
        const _tmp$84 = v_node.val;
        const _p$183 = "p";
        const _p$184 = "";
        const _p$185 = `Registration ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "registration_open_ms")]))} – ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "registration_close_ms")]))}. Submissions open ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "submission_open_ms")]))}. Review closes ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_pretty_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "review_close_ms")]))}. Up to ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "daily_submission_limit"))} submissions per team daily; quota resets at 00:00 UTC. Calendar shown in your device time zone; organizer time zone ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "timezone"))} is descriptive. Saved UTC timestamps determine competition windows.`;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_tmp$83, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$84, [_p$183, _p$184, _p$185])]);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "tracks"));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$85 = 0;
        while (true) {
          const _ = _tmp$85;
          if (_ < _bind$5) {
            const item_50652 = _bind$6[_];
            const _tmp$86 = v_node.val;
            const _p$186 = "h4";
            const _p$187 = "";
            const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$186, _p$187, _M0FP36vectie14moontown_2dweb6bridge3get(item_50652, "name")]);
            const _tmp$88 = v_node.val;
            const _p$188 = "p";
            const _p$189 = "";
            const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [_p$188, _p$189, _M0FP36vectie14moontown_2dweb6bridge3get(item_50652, "description")]);
            const _tmp$90 = v_node.val;
            const _p$190 = "p";
            const _p$191 = "";
            const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge3get(item_50652, "required_materials");
            const _p$192 = ", ";
            const _p$193 = `Required materials: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$91, "join", [_p$192]), () => {
              const _p$194 = "None";
              return _p$194;
            }))}`;
            _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_tmp$87, _tmp$89, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [_p$190, _p$191, _p$193])]);
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_50652, "metrics"));
            const _bind$8 = _bind$7.len;
            const _bind$9 = _bind$7.buf;
            let _tmp$92 = 0;
            while (true) {
              const _$2 = _tmp$92;
              if (_$2 < _bind$8) {
                const item_50877 = _bind$9[_$2];
                const _tmp$93 = v_node.val;
                const _p$194 = "p";
                const _p$195 = "";
                const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_50877, "label"));
                const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_50877, "unit"));
                let _tmp$96;
                const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge3get(item_50877, "direction");
                const _p$196 = "min";
                const _p$197 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$97, _p$196);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$197)) {
                  const _p$198 = "lower";
                  _tmp$96 = _p$198;
                } else {
                  const _p$198 = "higher";
                  _tmp$96 = _p$198;
                }
                const _p$198 = `${_tmp$94} · ${_tmp$95} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$96)} is better · baseline ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_50877, "baseline"))} · weight ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_50877, "weight"))}`;
                _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$93, [_p$194, _p$195, _p$198])]);
                _tmp$92 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_50652, "gates"));
            const _bind$11 = _bind$10.len;
            const _bind$12 = _bind$10.buf;
            let _tmp$93 = 0;
            while (true) {
              const _$2 = _tmp$93;
              if (_$2 < _bind$11) {
                const item_51105 = _bind$12[_$2];
                const _tmp$94 = v_node.val;
                const _p$194 = "p";
                const _p$195 = "";
                const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_51105, "label"));
                const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_51105, "metric_id"));
                let _tmp$97;
                const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge3get(item_51105, "comparison");
                const _p$196 = "gte";
                const _p$197 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$98, _p$196);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$197)) {
                  const _p$198 = "≥";
                  _tmp$97 = _p$198;
                } else {
                  const _p$198 = "≤";
                  _tmp$97 = _p$198;
                }
                const _p$198 = `${_tmp$95}: ${_tmp$96} ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$97)} ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_51105, "threshold"))}`;
                _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$94, [_p$194, _p$195, _p$198])]);
                _tmp$93 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$85 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "prizes"), "length"))) {
          const _tmp$86 = v_node.val;
          const _p$186 = "h4";
          const _p$187 = "";
          const _p$188 = "Prizes";
          const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$186, _p$187, _p$188])]);
          const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "prizes");
          const _p$189 = (v_item) => {
            const _tmp$90 = v_node.val;
            const _p$190 = "p";
            const _p$191 = "";
            const _p$192 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "track_id"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "place"))}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "description"))}`;
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [_p$190, _p$191, _p$192]);
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$87, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$88, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "map", [_p$189])])]));
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "partners"), "length"))) {
          const _tmp$86 = v_node.val;
          const _p$186 = "h4";
          const _p$187 = "";
          const _p$188 = "Partners";
          const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$186, _p$187, _p$188])]);
          const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "partners");
          const _p$189 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_external_link.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "url")]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$87, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$88, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "map", [_p$189])])]));
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "faq"), "length"))) {
          const _tmp$86 = v_node.val;
          const _p$186 = "h4";
          const _p$187 = "";
          const _p$188 = "FAQ";
          const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$186, _p$187, _p$188])]);
          const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_payload, "program"), "faq");
          const _p$189 = (v_item) => {
            const _tmp$90 = v_node.val;
            const _p$190 = "strong";
            const _p$191 = "";
            const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [_p$190, _p$191, _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "question")]);
            const _tmp$92 = v_node.val;
            const _p$192 = "p";
            const _p$193 = "preserve-text";
            return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$91, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$92, [_p$192, _p$193, _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "answer")])]);
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$87, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$88, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "flatMap", [_p$189])])]));
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "hidden", false);
        const _p$186 = "nearest";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$186 }], 1))]);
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
        const _p$150 = "program";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_feedback, [_p$150, _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), true]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "addEventListener", [_p$148, _p$149]);
    const _tmp$59 = v_form.val;
    const _p$150 = "submit";
    const _p$151 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_collect_program.val, []);
        let v_payload;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          v_payload = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$60 = v_submit.val;
        const _p$152 = "save-program";
        const _p$153 = "program";
        const _p$154 = "Draft / amendment saved. Preview the competition before publishing.";
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$60, [_p$152, v_payload, _p$153, _p$154]);
        let _tmp$61;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$61 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$61, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9668State__0(_cont_param, v_select_challenge, v_payload));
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
        let _tmp$62;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$62 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$63 = _tmp$62;
        if (_tmp$63.$tag === 1) {
          const _Some = _tmp$63;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9668State__0(_payload, v_select_challenge, v_payload));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9628State__0(_cont_param, v_show_feedback));
          let _tmp$60;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$60 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$61 = _tmp$60;
          if (_tmp$61.$tag === 1) {
            const _Some = _tmp$61;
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
        return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9628State__0(_payload, v_show_feedback));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$59, "addEventListener", [_p$150, _p$151]);
    const _tmp$60 = v_by_id.val;
    const _p$152 = "announcement-form";
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [_p$152]);
    const _p$153 = "submit";
    const _p$154 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const v_form$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "currentTarget");
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_program.val, []);
      let _tmp$62;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$62 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$155 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$62);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$155)) {
        const _p$156 = "announcement";
        const _p$157 = "Select a saved competition first.";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_show_feedback, [_p$156, _p$157, true]);
        let _tmp$63;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$63 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$63));
      }
      const _tmp$63 = v_submit.val;
      const _p$156 = "announce";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_get_challenge_id.val, []);
      let _tmp$64;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$64 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$65 = { _0: "challenge_id", _1: _tmp$64 };
      const _tmp$66 = v_uid.val;
      const _p$157 = "story";
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$66, [_p$157]);
      let _tmp$67;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$67 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$68 = { _0: "id", _1: _tmp$67 };
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form$2, "elements"), "title"), "value"), "trim", []);
      let _tmp$69;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$69 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$70 = { _0: "title", _1: _tmp$69 };
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form$2, "elements"), "body"), "value"), "trim", []);
      let _tmp$71;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$71 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$65, _tmp$68, _tmp$70, { _0: "body", _1: _tmp$71 }], 4));
      const _p$158 = "announcement";
      const _p$159 = "Update published to Stories & updates.";
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$63, [_p$156, _tmp$72, _p$158, _p$159]);
      let _tmp$73;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$73 = _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$73, (_cont_param) => {
        let _err;
        _L: {
          const _bind$11 = _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9938State__0(_cont_param, v_form$2));
          let _tmp$74;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$74 = _ok._0;
          } else {
            const _err$2 = _bind$11;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$75 = _tmp$74;
          if (_tmp$75.$tag === 1) {
            const _Some = _tmp$75;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$74;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$74 = _ok._0;
      } else {
        return _bind$10;
      }
      const _tmp$75 = _tmp$74;
      if (_tmp$75.$tag === 1) {
        const _Some = _tmp$75;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb19competition__ui__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb19competition__ui__js61_24vectie_2fmoontown_2dweb_2fcompetition__ui__js_2einitializeL5StateS9938State__0(_payload, v_form$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$61, "addEventListener", [_p$153, _p$154]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_load_builder.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "render", _1: v_render.val }, { _0: "submissionPackage", _1: v_submission_package.val }, { _0: "resetMaterials", _1: v_reset_materials.val }], 3));
  };
  v_create_competition_u_i.val = _p$9;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "safeExternalURL", _1: v_safe_external_u_r_l.val }, { _0: "filterFAQ", _1: v_filter_f_a_q.val }, { _0: "validateTracks", _1: v_validate_tracks.val }, { _0: "validateCompetitionCalendar", _1: v_validate_competition_calendar.val }, { _0: "parseCompetitionRubric", _1: v_parse_competition_rubric.val }, { _0: "createEditorControl", _1: v_create_editor_control.val }, { _0: "submissionStatus", _1: v_submission_status.val }, { _0: "createCompetitionUI", _1: v_create_competition_u_i.val }], 8));
}

const townModule = _M0FP36vectie14moontown_2dweb19competition__ui__js10initialize({});
export const safeExternalURL = townModule["safeExternalURL"];
export const filterFAQ = townModule["filterFAQ"];
export const validateTracks = townModule["validateTracks"];
export const validateCompetitionCalendar = townModule["validateCompetitionCalendar"];
export const parseCompetitionRubric = townModule["parseCompetitionRubric"];
export const createEditorControl = townModule["createEditorControl"];
export const submissionStatus = townModule["submissionStatus"];
export const createCompetitionUI = townModule["createCompetitionUI"];
