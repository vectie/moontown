// Generated from src/ui/town-web/account_management_js/module.mbt by scripts/build-web.mbtx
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
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4628State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4628State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4628State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4628State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5228State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5228State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5228State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5648State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5648State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5648State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5648State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6118State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6118State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6118State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6118State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6598State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6598State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6598State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6598State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7018State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7018State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7018State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7018State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__3(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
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
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8158State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8158State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8158State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8158State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4928State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4928State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4888State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4888State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5188State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5188State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5608State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5608State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6078State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6078State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6558State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6558State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6978State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6978State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8928State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8928State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8888State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8888State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS9218State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS9218State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS9178State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS9178State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS820(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS820(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS820(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS839(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS839(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS839(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge12loose__equal(a, b) {
  return !_M0FP36vectie14moontown_2dweb6bridge7present(a) || !_M0FP36vectie14moontown_2dweb6bridge7present(b) ? !_M0FP36vectie14moontown_2dweb6bridge7present(a) && !_M0FP36vectie14moontown_2dweb6bridge7present(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moontown_2dweb6bridge6number(a) === _M0FP36vectie14moontown_2dweb6bridge6number(b) : _M0FP36vectie14moontown_2dweb6bridge5equal(a, b);
}
function _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS871(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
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
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS913(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Error"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "message"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "error")), () => {
          const _p$3 = `Request failed (${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"))})`;
          return _p$3;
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
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      const _p$2 = () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "catch", [_p$2]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4628State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4628State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS914(_state) {
  const _State_0 = _state;
  const v_set_status = _State_0._1;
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
    const _tmp$2 = v_set_status.val;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
    const _p$2 = "error";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS915(_state) {
  const _State_0 = _state;
  const v_set_status = _State_0._1;
  const _cont_param = _State_0._0;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "account")]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "__moontownAccountContextJson", _tmp$3);
  const _tmp$4 = v_set_status.val;
  const _p$2 = "Billing change saved. Reloading the account experience…";
  const _p$3 = "success";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$2, _p$3]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location"), "reload", []);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS916(_state) {
  const _State_0 = _state;
  const v_set_status = _State_0._1;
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
    const _tmp$2 = v_set_status.val;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
    const _p$2 = "error";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS917(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_refresh = _State_1._2;
      const v_set_status = _State_1._1;
      const _tmp$3 = v_set_status.val;
      const _p$2 = "Member access removed.";
      const _p$3 = "success";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$2, _p$3]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_refresh, []);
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5228State__0(_cont_param));
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$7 === undefined) {
            return;
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _cont(_payload);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5228State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS918(_state) {
  const _State_0 = _state;
  const v_set_status = _State_0._1;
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
    const _tmp$2 = v_set_status.val;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
    const _p$2 = "error";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS919(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_invite = _State_0._2;
      const v_set_status = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$2 = "account-management-root";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "getElementById", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$4, "append", [v_invite]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = v_set_status.val;
      const _p$3 = "Membership saved and a one-time session issued.";
      const _p$4 = "success";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$3, _p$4]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_form = _State_1._5;
      const v_refresh = _State_1._4;
      const v_result_panel = _State_1._3;
      const v_set_status = _State_1._2;
      const v_node = _State_1._1;
      const _cont_param = _State_1._0;
      const _tmp$3 = v_result_panel.val;
      const _p$2 = "One-time member session";
      const _p$3 = "Copy this token now and deliver it through an approved secure channel.";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$2, _p$3]);
      let v_invite;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_invite = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = v_node.val;
      const _p$4 = "code";
      const _p$5 = "account-management-token";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$4, _p$5, _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "session_token")]);
      let v_token;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_token = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_invite, "append", [v_token]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reset", []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_refresh, []);
      let _tmp$5;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$5 = _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$9 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5648State__0(_cont_param$2, v_set_status, v_invite));
          let _bind$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _bind$10 = _ok._0;
          } else {
            const _err$2 = _bind$9;
            _err = _err$2._0;
            break _L;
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
      let _tmp$6;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$6 = _ok._0;
      } else {
        return _bind$8;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5648State__0(_payload, v_set_status, v_invite);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS920(_state) {
  const _State_0 = _state;
  const v_set_status = _State_0._1;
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
    const _tmp$2 = v_set_status.val;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
    const _p$2 = "error";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS921(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_invite = _State_0._2;
      const v_set_status = _State_0._1;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$2 = "account-management-root";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "getElementById", [_p$2]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$4, "append", [v_invite]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$5 = v_set_status.val;
      const _p$3 = "Account created and a one-time session issued.";
      const _p$4 = "success";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$3, _p$4]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._8;
      const _cont = _State_1._7;
      const v_validate_tenant = _State_1._6;
      const v_form = _State_1._5;
      const v_refresh = _State_1._4;
      const v_result_panel = _State_1._3;
      const v_set_status = _State_1._2;
      const v_node = _State_1._1;
      const _cont_param = _State_1._0;
      const _tmp$3 = v_result_panel.val;
      const _p$2 = "One-time account session";
      const _p$3 = "Copy this token now. MoonTown stores only its digest.";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$2, _p$3]);
      let v_invite;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_invite = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = v_node.val;
      const _p$4 = "code";
      const _p$5 = "account-management-token";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$4, _p$5, _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "session_token")]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_invite, "append", [_tmp$5]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reset", []);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_validate_tenant, []);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_refresh, []);
      let _tmp$6;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$6 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6118State__0(_cont_param$2, v_set_status, v_invite));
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
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$7;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$7 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6118State__0(_payload, v_set_status, v_invite);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS922(_state) {
  const _State_0 = _state;
  const v_set_status = _State_0._1;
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
    const _tmp$2 = v_set_status.val;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
    const _p$2 = "error";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS923(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_refresh = _State_1._2;
      const v_set_status = _State_1._1;
      const _tmp$3 = v_set_status.val;
      const _p$2 = "Account lifecycle state saved.";
      const _p$3 = "success";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$2, _p$3]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_refresh, []);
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6598State__0(_cont_param));
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$7 === undefined) {
            return;
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _cont(_payload);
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6598State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS924(_state) {
  const _State_0 = _state;
  const v_save = _State_0._2;
  const v_set_status = _State_0._1;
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
    const _tmp$2 = v_set_status.val;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
    const _p$2 = "error";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _p$2]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_save.val, "disabled", false);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS925(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_refresh = _State_1._2;
      const v_set_status = _State_1._1;
      const _cont_param = _State_1._0;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "schema", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "system_settings"), "schema") }, { _0: "revision", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "system_settings"), "revision") }, { _0: "settings", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "system_settings"), "values") }], 3))]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "__moontownSystemSettingsJson", _tmp$4);
      const _tmp$5 = v_set_status.val;
      const _p$2 = "System settings saved. Reload or restart badges identify deferred changes.";
      const _p$3 = "success";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$2, _p$3]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_refresh, []);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7018State__0(_cont_param$2));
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
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$7;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$7 = _ok._0;
      } else {
        return _bind$6;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7018State__0(_payload);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS926(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_set_status = _State_0._1;
        const _tmp$3 = v_set_status.val;
        const _p$2 = "Account data is current.";
        const _p$3 = "success";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$2, _p$3]);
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
        const v_root = _State_1._3;
        const v_render_billing = _State_1._2;
        const v_set_status$2 = _State_1._1;
        const _cont_param = _State_1._0;
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_billing.val, [v_root, _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "billing")]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__0(undefined, v_set_status$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const v_refresh = _State_2._5;
        const v_surface = _State_2._4;
        const v_root$2 = _State_2._3;
        const v_render_enterprise = _State_2._2;
        const v_set_status$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_enterprise.val, [v_root$2, _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$2, "enterprise"), v_surface, v_refresh]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__0(undefined, v_set_status$3);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const v_refresh$2 = _State_3._4;
        const v_root$3 = _State_3._3;
        const v_render_system_settings = _State_3._2;
        const v_set_status$4 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_system_settings.val, [v_root$3, _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$3, "system_settings"), v_refresh$2]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__0(undefined, v_set_status$4);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const v_refresh$3 = _State_4._5;
        const v_surface$2 = _State_4._4;
        const v_root$4 = _State_4._3;
        const v_render_admin = _State_4._2;
        const v_set_status$5 = _State_4._1;
        const _cont_param$4 = _State_4._0;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_admin.val, [v_root$4, _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$4, "admin"), v_surface$2, v_refresh$3]);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__0(undefined, v_set_status$5);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS927(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_root = _State_0._6;
        const v_hydrate_management = _State_0._5;
        const v_result_panel = _State_0._4;
        const v_set_status = _State_0._3;
        const v_button = _State_0._2;
        const v_append = _State_0._1;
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
          const _tmp$3 = v_append.val;
          const _tmp$4 = v_result_panel.val;
          const _p$2 = "Unable to load account management";
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$2, _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message")]);
          let _tmp$5;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$5 = _ok._0;
          } else {
            return _bind$3;
          }
          const _tmp$6 = _tmp$5;
          const _tmp$7 = v_button.val;
          const _p$3 = "Try again";
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$3, v_hydrate_management.val]);
          let _tmp$8;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$8 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$6, _tmp$8]);
          let _tmp$9;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$9 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_root, "append", [_tmp$9]);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$10 = v_set_status.val;
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
          const _p$4 = "error";
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_tmp$11, _p$4]);
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._15;
        const _cont = _State_1._14;
        const v_surface = _State_1._13;
        const v_context = _State_1._12;
        const v_root$2 = _State_1._11;
        const v_hydrate_management$2 = _State_1._10;
        const v_render_admin = _State_1._9;
        const v_render_system_settings = _State_1._8;
        const v_render_enterprise = _State_1._7;
        const v_render_billing = _State_1._6;
        const v_result_panel$2 = _State_1._5;
        const v_set_status$2 = _State_1._4;
        const v_request = _State_1._3;
        const v_button$2 = _State_1._2;
        const v_append$2 = _State_1._1;
        const _p$2 = ":scope > :not(#account-management-status)";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_root$2, "querySelectorAll", [_p$2]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        const _p$3 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_item, "remove", []);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "forEach", [_p$3]);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = v_set_status$2.val;
        const _p$4 = "Loading authoritative account data…";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$5, [_p$4]);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "account_kind");
          const _p$5 = "visitor";
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$5);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "account_kind");
            const _p$7 = "paid-user";
            const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$7);
            return _p$8;
          }))) {
            const _tmp$7 = v_request.val;
            const _p$7 = "/miniapp/account/billing";
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$7]);
            let _tmp$8;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$8 = _ok._0;
            } else {
              return _bind$7;
            }
            const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param$2) => {
              let _err;
              _L$2: {
                const _bind$9 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__1(_cont_param$2, v_set_status$2, v_render_billing, v_root$2));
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
              return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__1(_payload, v_set_status$2, v_render_billing, v_root$2));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          } else {
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "account_kind");
            const _p$7 = "enterprise";
            const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$7);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
              const v_refresh = v_hydrate_management$2.val;
              const _tmp$8 = v_request.val;
              const _p$9 = "/miniapp/account/enterprise";
              const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$9]);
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
                  const _bind$9 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__2(_cont_param$2, v_set_status$2, v_render_enterprise, v_root$2, v_surface, v_refresh));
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
                return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__2(_payload, v_set_status$2, v_render_enterprise, v_root$2, v_surface, v_refresh));
              } else {
                return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
              }
            } else {
              const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "account_kind");
              const _p$9 = "admin";
              const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$9);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
                const v_refresh = v_hydrate_management$2.val;
                const _p$11 = "settings";
                const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_surface, _p$11);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
                  const _tmp$9 = v_request.val;
                  const _p$13 = "/miniapp/system/settings";
                  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$13]);
                  let _tmp$10;
                  if (_bind$7.$tag === 1) {
                    const _ok = _bind$7;
                    _tmp$10 = _ok._0;
                  } else {
                    return _bind$7;
                  }
                  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param$2) => {
                    let _err;
                    _L$2: {
                      const _bind$9 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__3(_cont_param$2, v_set_status$2, v_render_system_settings, v_root$2, v_refresh));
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
                  let _tmp$11;
                  if (_bind$8.$tag === 1) {
                    const _ok = _bind$8;
                    _tmp$11 = _ok._0;
                  } else {
                    return _bind$8;
                  }
                  const _tmp$12 = _tmp$11;
                  if (_tmp$12.$tag === 1) {
                    const _Some = _tmp$12;
                    const _payload = _Some._0;
                    return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__3(_payload, v_set_status$2, v_render_system_settings, v_root$2, v_refresh));
                  } else {
                    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
                  }
                } else {
                  const _tmp$9 = v_request.val;
                  const _p$13 = "/miniapp/account/admin";
                  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$13]);
                  let _tmp$10;
                  if (_bind$7.$tag === 1) {
                    const _ok = _bind$7;
                    _tmp$10 = _ok._0;
                  } else {
                    return _bind$7;
                  }
                  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param$2) => {
                    let _err;
                    _L$2: {
                      const _bind$9 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__4(_cont_param$2, v_set_status$2, v_render_admin, v_root$2, v_surface, v_refresh));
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
                  let _tmp$11;
                  if (_bind$8.$tag === 1) {
                    const _ok = _bind$8;
                    _tmp$11 = _ok._0;
                  } else {
                    return _bind$8;
                  }
                  const _tmp$12 = _tmp$11;
                  if (_tmp$12.$tag === 1) {
                    const _Some = _tmp$12;
                    const _payload = _Some._0;
                    return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7458State__4(_payload, v_set_status$2, v_render_admin, v_root$2, v_surface, v_refresh));
                  } else {
                    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
                  }
                }
              } else {
                const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
                const _p$11 = "The server returned an unsupported account kind.";
                const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$9, [_p$11]);
                let _tmp$10;
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _tmp$10 = _ok._0;
                } else {
                  return _bind$7;
                }
                const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$10);
                let _tmp$11;
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _tmp$11 = _ok._0;
                } else {
                  return _bind$8;
                }
                return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$11));
              }
            }
          }
        }, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__0(_cont_param$2, v_append$2, v_button$2, v_set_status$2, v_result_panel$2, v_hydrate_management$2, v_root$2));
            let _tmp$6;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$6 = _ok._0;
            } else {
              const _err$2 = _bind$7;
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
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__0(_payload, v_append$2, v_button$2, v_set_status$2, v_result_panel$2, v_hydrate_management$2, v_root$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const v_root$3 = _State_2._3;
        const v_result_panel$3 = _State_2._2;
        const v_set_status$3 = _State_2._1;
        const _tmp$6 = v_result_panel$3.val;
        const _p$5 = "Preview only";
        const _p$6 = "Demo projections never enable management actions. Start the account API and sign in with a real session to use this surface.";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$6, [_p$5, _p$6]);
        let _tmp$7;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$7 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_root$3, "append", [_tmp$7]);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$8 = v_set_status$3.val;
        const _p$7 = "Management is disabled in preview mode.";
        const _p$8 = "error";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$7, _p$8]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      default: {
        const _State_3 = _state$2;
        const v_root$4 = _State_3._3;
        const v_result_panel$4 = _State_3._2;
        const v_set_status$4 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        if (_cont_param$2.$tag === 1) {
          const _Ok = _cont_param$2;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param$2;
          const _failure = _Err._0;
          const _tmp$9 = v_result_panel$4.val;
          const _p$9 = "Settings preview unavailable";
          const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$9, _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message")]);
          let _tmp$10;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$10 = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_root$4, "append", [_tmp$10]);
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          const _tmp$11 = v_set_status$4.val;
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message");
          const _p$10 = "error";
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [_tmp$12, _p$10]);
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS928(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_root = _State_0._4;
      const v_hydrate_management = _State_0._3;
      const v_render_system_settings = _State_0._2;
      const v_set_status = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render_system_settings.val, [v_root, _cont_param, v_hydrate_management.val, true]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = v_set_status.val;
      const _p$2 = "Preview mode shows effective defaults but cannot save changes.";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$2]);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_root = _State_1._4;
      const v_hydrate_management = _State_1._3;
      const v_render_system_settings = _State_1._2;
      const v_set_status = _State_1._1;
      const _cont_param = _State_1._0;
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8158State__0(_cont_param$2, v_set_status, v_render_system_settings, v_hydrate_management, v_root));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8158State__0(_payload, v_set_status, v_render_system_settings, v_hydrate_management, v_root);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS929(_state) {
  const _State_0 = _state;
  const v_select = _State_0._1;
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
    _M0FP36vectie14moontown_2dweb6bridge3put(v_select, "disabled", false);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "alert", [_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message")]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS930(_state) {
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location");
  const _p$2 = "./index.html";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "assign", [_p$2]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS931(_state) {
  const _State_0 = _state;
  const v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "localStorage"), "removeItem", [v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y.val]);
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location");
  const _p$2 = "./index.html";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "assign", [_p$2]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  if (_cont_param.$tag === 1) {
  } else {
    const _Err = _cont_param;
    const _cause = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge12throw__error(_cause);
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS932(_state) {
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb23account__management__js10initialize(_bindings) {
  const v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_account_context = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_account_token = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_append = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_field = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_set_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_metric = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_result_panel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_render_billing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_change_billing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_member_row = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_enterprise_member_form = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_render_enterprise = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_account_create_form = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_user_row = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_system_settings_shape = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_validate_system_setting_relationships = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_setting_mode_label = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_render_system_settings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_render_admin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_requested_surface = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_hydrate_management = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_install_tenant_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_install_account_management = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = () => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownAccountContextJson"), () => {
      const _p$3 = "{}";
      return _p$3;
    })])));
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_account_context.val = _p$2;
  const _p$3 = () => {
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownSessionToken"));
    const _p$5 = "string";
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$4, _p$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownSessionToken");
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "localStorage"), "getItem", [v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y.val]), () => {
      const _p$7 = "";
      return _p$7;
    })));
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _p$7 = "";
      return _p$7;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_account_token.val = _p$3;
  const _p$4 = (v_tag, v_class_name, v_text) => {
    const v_element = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createElement", [v_tag]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_class_name)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "className", v_class_name);
    }
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge12loose__equal(v_text, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "textContent", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_text]));
    }
    return v_element;
  };
  v_node.val = _p$4;
  const _p$5 = (all_args) => {
    const v_parent = _M0FP36vectie14moontown_2dweb6bridge3get(all_args, "0");
    const v_children = _M0FP36vectie14moontown_2dweb6bridge4call(all_args, "slice", [1]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "append", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_children, "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")])])]));
    return v_parent;
  };
  v_append.val = _M0FP36vectie14moontown_2dweb6bridge8variadic(_p$5);
  const _p$6 = (v_label, v_action, arg_2) => {
    const v_secondary = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => false);
    const _tmp$2 = v_node.val;
    const _p$7 = "button";
    let _tmp$3;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_secondary)) {
      const _p$8 = "account-management-button is-secondary";
      _tmp$3 = _p$8;
    } else {
      const _p$8 = "account-management-button";
      _tmp$3 = _p$8;
    }
    const v_control = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$7, _tmp$3, v_label]);
    const _p$8 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "type", _p$8);
    const _p$9 = "click";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_control, "addEventListener", [_p$9, v_action]);
    return v_control;
  };
  v_button.val = _p$6;
  const _p$7 = (v_label, v_name, arg_2) => {
    const v_options = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const _tmp$2 = v_node.val;
    const _p$8 = "label";
    const _p$9 = "account-management-field";
    const v_wrapper = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$8, _p$9]);
    const _tmp$3 = v_node.val;
    const _p$10 = "span";
    const _p$11 = "account-management-field-label";
    const v_caption = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$10, _p$11, v_label]);
    let v_control = _M0FP36vectie14moontown_2dweb6bridge7missing;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "choices"))) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$12 = "select";
      v_control = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$12]);
      v_control;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "choices"));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$4) {
          const item_1319 = _bind$5[_];
          const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "0");
          const v_text = _M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "1");
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$13 = "option";
          const v_option = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "createElement", [_p$13]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "value", v_value);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "textContent", v_text);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_control, "append", [v_option]);
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$12 = "input";
      v_control = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$12]);
      v_control;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "type", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "type"), () => {
        const _p$13 = "text";
        return _p$13;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "placeholder", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "placeholder"), () => {
        const _p$13 = "";
        return _p$13;
      }));
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "name", v_name);
    const _tmp$4 = v_control;
    const _p$12 = "account-management-input";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "className", _p$12);
    const _tmp$5 = v_control;
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "required"), false);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "required", _p$13);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_wrapper, "append", [v_caption, v_control]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "wrapper", _1: v_wrapper }, { _0: "control", _1: v_control }], 2));
  };
  v_field.val = _p$7;
  const _p$8 = (v_path, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_options = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_account_token.val, []);
    let v_token;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_token = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_token);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$10 = "A real account session is required for this operation.";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$2, [_p$10]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$3);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
    const object_2057 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _p$10 = "no-store";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_2057, "cache", _p$10);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2057, v_options]);
    const object_2111 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_2111, "x-miniapp-session", v_token);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    let _tmp$4;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "body"))) {
      const _p$11 = "application/json";
      _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$11 }], 1));
    } else {
      _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "assign", [object_2111, _tmp$4]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2111, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "headers"), () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_2057, "headers", object_2111);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [v_path, object_2057]);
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
        const _bind$6 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4628State__1(_cont_param, _cont, _err_cont));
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
      return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS913(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4628State__1(_payload, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_request.val = _p$8;
  const _p$9 = (v_message, arg_1) => {
    const v_state = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
      const _p$10 = "info";
      return _p$10;
    });
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$10 = "account-management-status";
    const v_status = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getElementById", [_p$10]);
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_status);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_status, "textContent", v_message);
    const _p$12 = `account-management-status is-${_M0FP36vectie14moontown_2dweb6bridge4text(v_state)}`;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_status, "className", _p$12);
    const _p$13 = "role";
    let _tmp$3;
    const _p$14 = "error";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_state, _p$14);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
      const _p$16 = "alert";
      _tmp$3 = _p$16;
    } else {
      const _p$16 = "status";
      _tmp$3 = _p$16;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_status, "setAttribute", [_p$13, _tmp$3]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_set_status.val = _p$9;
  const _p$10 = (v_label, v_value) => {
    const _tmp$2 = v_append.val;
    const _tmp$3 = v_node.val;
    const _p$11 = "div";
    const _p$12 = "account-management-metric";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$11, _p$12]);
    const _tmp$5 = v_node.val;
    const _p$13 = "span";
    const _p$14 = "account-management-metric-label";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$13, _p$14, v_label]);
    const _tmp$7 = v_node.val;
    const _p$15 = "strong";
    const _p$16 = "account-management-metric-value";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$4, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$15, _p$16, v_value])]);
  };
  v_metric.val = _p$10;
  const _p$11 = (v_title, v_detail) => {
    const _tmp$2 = v_append.val;
    const _tmp$3 = v_node.val;
    const _p$12 = "section";
    const _p$13 = "account-management-result";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$12, _p$13]);
    const _tmp$5 = v_node.val;
    const _p$14 = "h2";
    const _p$15 = "";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$14, _p$15, v_title]);
    const _tmp$7 = v_node.val;
    const _p$16 = "p";
    const _p$17 = "";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$4, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$16, _p$17, v_detail])]);
  };
  v_result_panel.val = _p$11;
  const _p$12 = (v_root, v_billing) => {
    const _tmp$2 = v_node.val;
    const _p$13 = "section";
    const _p$14 = "account-management-summary";
    const v_summary = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$13, _p$14]);
    const _tmp$3 = v_append.val;
    const _tmp$4 = v_metric.val;
    const _p$15 = "Account kind";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$15, _M0FP36vectie14moontown_2dweb6bridge3get(v_billing, "account_kind")]);
    const _tmp$6 = v_metric.val;
    const _p$16 = "Plan";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$16, _M0FP36vectie14moontown_2dweb6bridge3get(v_billing, "plan")]);
    const _tmp$8 = v_metric.val;
    const _p$17 = "Subscription";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_summary, _tmp$5, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$17, _M0FP36vectie14moontown_2dweb6bridge3get(v_billing, "status")])]);
    const _tmp$9 = v_node.val;
    const _p$18 = "div";
    const _p$19 = "account-management-actions";
    const v_actions = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$18, _p$19]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_billing, "can_upgrade"))) {
      const _tmp$10 = v_button.val;
      const _p$20 = "Activate paid workspace";
      const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_change_billing.val, [true]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$20, _p$21])]);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_billing, "can_cancel"))) {
      const _tmp$10 = v_button.val;
      const _p$20 = "Cancel paid subscription";
      const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_change_billing.val, [false]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$20, _p$21, true])]);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_billing, "managed_by_organization"))) {
      const _tmp$10 = v_node.val;
      const _p$20 = "p";
      const _p$21 = "account-management-note";
      const _p$22 = "This workspace is managed by the active organization.";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$20, _p$21, _p$22])]);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [v_summary, v_actions]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_render_billing.val = _p$12;
  const _p$13 = (v_active) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = v_set_status.val;
    let _tmp$3;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
      const _p$14 = "Activating paid workspace…";
      _tmp$3 = _p$14;
    } else {
      const _p$14 = "Cancelling subscription…";
      _tmp$3 = _p$14;
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
      const _tmp$4 = v_request.val;
      const _p$14 = "/miniapp/account/billing";
      const _p$15 = "POST";
      const _tmp$5 = { _0: "method", _1: _p$15 };
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
      let _tmp$7;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _p$16 = "activate";
        _tmp$7 = _p$16;
      } else {
        const _p$16 = "cancel";
        _tmp$7 = _p$16;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$6, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _tmp$7 }], 1))]);
      let _tmp$8;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$8 = _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$14, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "body", _1: _tmp$8 }], 2))]);
      let _tmp$9;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$9 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$9, (_cont_param) => {
        let _err;
        _L: {
          const _bind$8 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4928State__0(_cont_param, v_set_status));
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
      let _tmp$10;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$10 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$11 = _tmp$10;
      if (_tmp$11.$tag === 1) {
        const _Some = _tmp$11;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS915(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4928State__0(_payload, v_set_status));
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4888State__0(_cont_param, v_set_status));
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
      return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS914(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS4888State__0(_payload, v_set_status));
    }
  });
  v_change_billing.val = _p$13;
  const _p$14 = (v_member, v_can_manage, v_refresh) => {
    const _tmp$2 = v_node.val;
    const _p$15 = "div";
    const _p$16 = "account-management-row";
    const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$15, _p$16]);
    const _tmp$3 = v_append.val;
    const _tmp$4 = v_node.val;
    const _p$17 = "div";
    const _p$18 = "account-management-row-main";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$17, _p$18]);
    const _tmp$6 = v_node.val;
    const _p$19 = "strong";
    const _p$20 = "";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$19, _p$20, _M0FP36vectie14moontown_2dweb6bridge3get(v_member, "display_name")]);
    const _tmp$8 = v_node.val;
    const _p$21 = "span";
    const _p$22 = "";
    const v_identity = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$5, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$21, _p$22, _M0FP36vectie14moontown_2dweb6bridge3get(v_member, "user_id")])]);
    const _tmp$9 = v_node.val;
    const _p$23 = "span";
    const _p$24 = "account-management-badge";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_member, "roles");
    const _p$25 = ", ";
    const v_role = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$23, _p$24, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "join", [_p$25])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [v_identity, v_role]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_can_manage, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_member, "active")))) {
      const _tmp$11 = v_button.val;
      const _p$26 = "Remove";
      const _p$27 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        const _tmp$12 = v_set_status.val;
        const _p$28 = `Removing ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_member, "display_name"))}…`;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_p$28]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$13 = v_request.val;
          const _p$29 = "/miniapp/account/enterprise";
          const _p$30 = "POST";
          const _tmp$14 = { _0: "method", _1: _p$30 };
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
          const _p$31 = "remove-member";
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$15, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: _p$31 }, { _0: "user_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_member, "user_id") }], 2))]);
          let _tmp$16;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$16 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$29, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "body", _1: _tmp$16 }], 2))]);
          let _tmp$17;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$17 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$17, (_cont_param) => {
            let _err;
            _L: {
              const _bind$8 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5228State__1(_cont_param, v_set_status, v_refresh, _cont$2, _err_cont$2));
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
          let _tmp$18;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$18 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$19 = _tmp$18;
          if (_tmp$19.$tag === 1) {
            const _Some = _tmp$19;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS917(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5228State__1(_payload, v_set_status, v_refresh, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$5 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5188State__0(_cont_param, v_set_status));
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
          return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS916(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5188State__0(_payload, v_set_status));
        }
      });
      _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$26, _p$27, true])]);
    }
    return v_row;
  };
  v_member_row.val = _p$14;
  const _p$15 = (v_refresh) => {
    const _tmp$2 = v_node.val;
    const _p$16 = "form";
    const _p$17 = "account-management-form";
    const v_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$16, _p$17]);
    const _tmp$3 = v_field.val;
    const _p$18 = "User ID";
    const _p$19 = "user_id";
    const _p$20 = "ada-lovelace";
    const v_user_id = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$18, _p$19, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "placeholder", _1: _p$20 }], 1))]);
    const _tmp$4 = v_field.val;
    const _p$21 = "Display name";
    const _p$22 = "display_name";
    const _p$23 = "Ada Lovelace";
    const v_display_name = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$21, _p$22, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "placeholder", _1: _p$23 }], 1))]);
    const _tmp$5 = v_field.val;
    const _p$24 = "Organization role";
    const _p$25 = "organization_role";
    const _p$26 = "member";
    const _p$27 = "Member";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27]);
    const _p$28 = "admin";
    const _p$29 = "Organization administrator";
    const v_role = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$24, _p$25, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "choices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29])]) }], 1))]);
    const _tmp$7 = v_node.val;
    const _p$30 = "button";
    const _p$31 = "account-management-button";
    const _p$32 = "Invite or update member";
    const v_submit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$30, _p$31, _p$32]);
    const _p$33 = "submit";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "type", _p$33);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "append", [_M0FP36vectie14moontown_2dweb6bridge3get(v_user_id, "wrapper"), _M0FP36vectie14moontown_2dweb6bridge3get(v_display_name, "wrapper"), _M0FP36vectie14moontown_2dweb6bridge3get(v_role, "wrapper"), v_submit]);
    const _p$34 = "submit";
    const _p$35 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reportValidity", []);
      let _tmp$8;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$8 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$8);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$9 = v_set_status.val;
      const _p$37 = "Saving organization membership…";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$37]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$10 = v_request.val;
        const _p$38 = "/miniapp/account/enterprise";
        const _p$39 = "POST";
        const _tmp$11 = { _0: "method", _1: _p$39 };
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _p$40 = "upsert-member";
        const _tmp$13 = { _0: "action", _1: _p$40 };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_user_id, "control"), "value"), "trim", []);
        let _tmp$14;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$14 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$15 = { _0: "user_id", _1: _tmp$14 };
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_display_name, "control"), "value"), "trim", []);
        let _tmp$16;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$16 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$17 = { _0: "display_name", _1: _tmp$16 };
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_role, "control"), "value");
        const _p$41 = "admin";
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$41);
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$12, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$15, _tmp$17, { _0: "organization_admin", _1: _p$42 }], 4))]);
        let _tmp$19;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$19 = _ok._0;
        } else {
          return _bind$9;
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$10, [_p$38, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, { _0: "body", _1: _tmp$19 }], 2))]);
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
            const _bind$12 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5648State__1(_cont_param, v_node, v_set_status, v_result_panel, v_refresh, v_form, _cont$2, _err_cont$2));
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
          return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5648State__1(_payload, v_node, v_set_status, v_result_panel, v_refresh, v_form, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5608State__0(_cont_param, v_set_status));
          let _tmp$10;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$10 = _ok._0;
          } else {
            const _err$2 = _bind$7;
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
        return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS918(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS5608State__0(_payload, v_set_status));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "addEventListener", [_p$34, _p$35]);
    return v_form;
  };
  v_enterprise_member_form.val = _p$15;
  const _p$16 = (v_root, v_enterprise, v_surface, v_refresh) => {
    const _tmp$2 = v_append.val;
    const _tmp$3 = v_node.val;
    const _p$17 = "section";
    const _p$18 = "account-management-summary";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$17, _p$18]);
    const _tmp$5 = v_metric.val;
    const _p$19 = "Organization";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$19, _M0FP36vectie14moontown_2dweb6bridge3get(v_enterprise, "tenant_name")]);
    const _tmp$7 = v_metric.val;
    const _p$20 = "Active members";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$20, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_enterprise, "usage"), "active_members")]);
    const _tmp$9 = v_metric.val;
    const _p$21 = "Active sessions";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$4, _tmp$6, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$21, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_enterprise, "usage"), "active_sessions")])])]);
    const _p$22 = "compliance";
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_surface, _p$22);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      const _tmp$10 = v_node.val;
      const _p$24 = "section";
      const _p$25 = "account-management-list";
      const v_controls = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$24, _p$25]);
      const _p$26 = "Session tokens stored only as digests";
      const _tmp$11 = { _0: "session_tokens_stored_as_digests", _1: _p$26 };
      const _p$27 = "Account audit log enabled";
      const _tmp$12 = { _0: "audit_log_enabled", _1: _p$27 };
      const _p$28 = "Administrator impersonation disabled";
      const v_labels = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, { _0: "impersonation_disabled", _1: _p$28 }], 3));
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_labels]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$13 = 0;
      while (true) {
        const _ = _tmp$13;
        if (_ < _bind$4) {
          const item_7870 = _bind$5[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_7870, "0");
          const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(item_7870, "1");
          const _tmp$14 = v_append.val;
          const _tmp$15 = v_node.val;
          const _p$29 = "div";
          const _p$30 = "account-management-row";
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$29, _p$30]);
          const _tmp$17 = v_node.val;
          const _p$31 = "strong";
          const _p$32 = "";
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$31, _p$32, v_label]);
          const _tmp$19 = v_node.val;
          const _p$33 = "span";
          let _tmp$20;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_enterprise, "compliance"), _M0FP36vectie14moontown_2dweb6bridge4text(v_key)))) {
            const _p$34 = "is-good";
            _tmp$20 = _p$34;
          } else {
            const _p$34 = "is-bad";
            _tmp$20 = _p$34;
          }
          const _p$34 = `account-management-badge ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$20)}`;
          let _tmp$21;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_enterprise, "compliance"), _M0FP36vectie14moontown_2dweb6bridge4text(v_key)))) {
            const _p$35 = "Verified";
            _tmp$21 = _p$35;
          } else {
            const _p$35 = "Not verified";
            _tmp$21 = _p$35;
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$16, _tmp$18, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$33, _p$34, _tmp$21])])]);
          _tmp$13 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [v_controls]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$24 = "members";
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_surface, _p$24);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_enterprise, "can_manage_members"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_enterprise_member_form.val, [v_refresh])]);
      }
      const _tmp$10 = v_node.val;
      const _p$26 = "section";
      const _p$27 = "account-management-list";
      const v_list = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$26, _p$27]);
      const _tmp$11 = v_node.val;
      const _p$28 = "h2";
      const _p$29 = "";
      const _p$30 = "Current members";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$28, _p$29, _p$30])]);
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_enterprise, "members"), "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
        const _tmp$12 = v_node.val;
        const _p$32 = "p";
        const _p$33 = "account-management-empty";
        const _p$34 = "No active members.";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$32, _p$33, _p$34])]);
      }
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_enterprise, "members"));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$4) {
          const item_8677 = _bind$5[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_member_row.val, [item_8677, _M0FP36vectie14moontown_2dweb6bridge3get(v_enterprise, "can_manage_members"), v_refresh])]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [v_list]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_render_enterprise.val = _p$16;
  const _p$17 = (v_refresh) => {
    const _tmp$2 = v_node.val;
    const _p$18 = "form";
    const _p$19 = "account-management-form";
    const v_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$18, _p$19]);
    const _tmp$3 = v_field.val;
    const _p$20 = "User ID";
    const _p$21 = "user_id";
    const _p$22 = "new-user";
    const v_user_id = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$20, _p$21, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "placeholder", _1: _p$22 }], 1))]);
    const _tmp$4 = v_field.val;
    const _p$23 = "Display name";
    const _p$24 = "display_name";
    const _p$25 = "New user";
    const v_display_name = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$23, _p$24, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "placeholder", _1: _p$25 }], 1))]);
    const _tmp$5 = v_field.val;
    const _p$26 = "Account kind";
    const _p$27 = "account_kind";
    const _p$28 = "visitor";
    const _p$29 = "Visitor";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29]);
    const _p$30 = "paid-user";
    const _p$31 = "Paid user";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31]);
    const _p$32 = "enterprise";
    const _p$33 = "Enterprise";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _p$33]);
    const _p$34 = "admin";
    const _p$35 = "Administrator";
    const v_kind = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$26, _p$27, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "choices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$7, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35])]) }], 1))]);
    const _tmp$9 = v_field.val;
    const _p$36 = "Tenant ID (enterprise only)";
    const _p$37 = "tenant_id";
    const _p$38 = "energy-labs";
    const v_tenant_id = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$36, _p$37, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "placeholder", _1: _p$38 }, { _0: "required", _1: false }], 2))]);
    const _tmp$10 = v_field.val;
    const _p$39 = "Tenant name (enterprise only)";
    const _p$40 = "tenant_name";
    const _p$41 = "Energy Labs";
    const v_tenant_name = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$39, _p$40, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "placeholder", _1: _p$41 }, { _0: "required", _1: false }], 2))]);
    const _tmp$11 = v_node.val;
    const _p$42 = "button";
    const _p$43 = "account-management-button";
    const _p$44 = "Create account";
    const v_submit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$42, _p$43, _p$44]);
    const _p$45 = "submit";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_submit, "type", _p$45);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "append", [_M0FP36vectie14moontown_2dweb6bridge3get(v_user_id, "wrapper"), _M0FP36vectie14moontown_2dweb6bridge3get(v_display_name, "wrapper"), _M0FP36vectie14moontown_2dweb6bridge3get(v_kind, "wrapper"), _M0FP36vectie14moontown_2dweb6bridge3get(v_tenant_id, "wrapper"), _M0FP36vectie14moontown_2dweb6bridge3get(v_tenant_name, "wrapper"), v_submit]);
    const _p$46 = () => {
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_kind, "control"), "value");
      const _p$47 = "enterprise";
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$47);
      const v_required = _p$48;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_tenant_id, "control"), "required", v_required);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_tenant_name, "control"), "required", v_required);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_validate_tenant = _p$46;
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_kind, "control");
    const _p$47 = "change";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "addEventListener", [_p$47, v_validate_tenant]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_tenant, []);
    const _p$48 = "submit";
    const _p$49 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reportValidity", []);
      let _tmp$13;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$13 = _ok._0;
      } else {
        return _bind$4;
      }
      const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$13);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _tmp$14 = v_set_status.val;
      const _p$51 = "Creating account…";
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$14, [_p$51]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$15 = v_request.val;
        const _p$52 = "/miniapp/account/admin";
        const _p$53 = "POST";
        const _tmp$16 = { _0: "method", _1: _p$53 };
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _p$54 = "create-account";
        const _tmp$18 = { _0: "action", _1: _p$54 };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_user_id, "control"), "value"), "trim", []);
        let _tmp$19;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$19 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$20 = { _0: "user_id", _1: _tmp$19 };
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_display_name, "control"), "value"), "trim", []);
        let _tmp$21;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$21 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$22 = { _0: "display_name", _1: _tmp$21 };
        const _tmp$23 = { _0: "account_kind", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_kind, "control"), "value") };
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_tenant_id, "control"), "value"), "trim", []);
        let _tmp$24;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$24 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$25 = { _0: "tenant_id", _1: _tmp$24 };
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_tenant_name, "control"), "value"), "trim", []);
        let _tmp$26;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$26 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$20, _tmp$22, _tmp$23, _tmp$25, { _0: "tenant_name", _1: _tmp$26 }], 6))]);
        let _tmp$27;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$27 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_p$52, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, { _0: "body", _1: _tmp$27 }], 2))]);
        let _tmp$28;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$28 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$28, (_cont_param) => {
          let _err;
          _L: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6118State__1(_cont_param, v_node, v_set_status, v_result_panel, v_refresh, v_form, v_validate_tenant, _cont$2, _err_cont$2));
            let _bind$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _bind$15 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$15 === undefined) {
              return;
            } else {
              const _Some = _bind$15;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$29;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$29 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6118State__1(_payload, v_node, v_set_status, v_result_panel, v_refresh, v_form, v_validate_tenant, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$7 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6078State__0(_cont_param, v_set_status));
          let _tmp$15;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$15 = _ok._0;
          } else {
            const _err$2 = _bind$7;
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
        return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6078State__0(_payload, v_set_status));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "addEventListener", [_p$48, _p$49]);
    return v_form;
  };
  v_account_create_form.val = _p$17;
  const _p$18 = (v_user, v_refresh) => {
    const _tmp$2 = v_node.val;
    const _p$19 = "div";
    const _p$20 = "account-management-row";
    const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$19, _p$20]);
    const _tmp$3 = v_append.val;
    const _tmp$4 = v_node.val;
    const _p$21 = "div";
    const _p$22 = "account-management-row-main";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$21, _p$22]);
    const _tmp$6 = v_node.val;
    const _p$23 = "strong";
    const _p$24 = "";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$23, _p$24, _M0FP36vectie14moontown_2dweb6bridge3get(v_user, "display_name")]);
    const _tmp$8 = v_node.val;
    const _p$25 = "span";
    const _p$26 = "";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$5, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$25, _p$26, _M0FP36vectie14moontown_2dweb6bridge3get(v_user, "user_id")])]);
    const _tmp$10 = v_node.val;
    const _p$27 = "span";
    const _p$28 = "account-management-badge";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$27, _p$28, _M0FP36vectie14moontown_2dweb6bridge3get(v_user, "account_kind")]);
    const _tmp$12 = v_node.val;
    const _p$29 = "span";
    let _tmp$13;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_user, "active"))) {
      const _p$30 = "is-good";
      _tmp$13 = _p$30;
    } else {
      const _p$30 = "is-bad";
      _tmp$13 = _p$30;
    }
    const _p$30 = `account-management-badge ${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$13)}`;
    let _tmp$14;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_user, "active"))) {
      const _p$31 = "Active";
      _tmp$14 = _p$31;
    } else {
      const _p$31 = "Inactive";
      _tmp$14 = _p$31;
    }
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$29, _p$30, _tmp$14]);
    const _tmp$16 = v_button.val;
    let _tmp$17;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_user, "active"))) {
      const _p$31 = "Deactivate";
      _tmp$17 = _p$31;
    } else {
      const _p$31 = "Activate";
      _tmp$17 = _p$31;
    }
    const _tmp$18 = _tmp$17;
    const _p$31 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _tmp$19 = v_set_status.val;
      let _tmp$20;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_user, "active"))) {
        const _p$32 = "Deactivating";
        _tmp$20 = _p$32;
      } else {
        const _p$32 = "Activating";
        _tmp$20 = _p$32;
      }
      const _p$32 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$20)} ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_user, "display_name"))}…`;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$19, [_p$32]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$21 = v_request.val;
        const _p$33 = "/miniapp/account/admin";
        const _p$34 = "POST";
        const _tmp$22 = { _0: "method", _1: _p$34 };
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _p$35 = "set-active";
        const _tmp$24 = { _0: "action", _1: _p$35 };
        const _tmp$25 = { _0: "user_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_user, "user_id") };
        const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_user, "active"));
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, { _0: "active", _1: _p$36 }], 3))]);
        let _tmp$26;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$26 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$21, [_p$33, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, { _0: "body", _1: _tmp$26 }], 2))]);
        let _tmp$27;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$27 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
          let _err;
          _L: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6598State__1(_cont_param, v_set_status, v_refresh, _cont$2, _err_cont$2));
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
        let _tmp$28;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$28 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6598State__1(_payload, v_set_status, v_refresh, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6558State__0(_cont_param, v_set_status));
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
        return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6558State__0(_payload, v_set_status));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "append", [_tmp$9, _tmp$11, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_tmp$18, _p$31, true])]);
    return v_row;
  };
  v_user_row.val = _p$18;
  const _p$19 = (v_snapshot) => {
    const _tmp$2 = { _0: "revision", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "revision"), () => 1)]) };
    const object_12436 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_12436, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "values"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "settings")), () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)))]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "values", _1: object_12436 }, { _0: "descriptors", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "settings")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "settings") : _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "catalog")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "catalog") : _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "auditEvents", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "audit_events")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "audit_events") : _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 4));
  };
  v_system_settings_shape.val = _p$19;
  const _p$20 = (v_values) => {
    const v_errors = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_values, "max_live_external_executions"), _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "max_concurrent_tasks"), ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
      const _p$22 = "max_live_external_executions";
      const _p$23 = "Live external executions cannot exceed concurrent town tasks.";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_errors, "set", [_p$22, _p$23]);
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "daemon_stale_after_ms");
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_values, "daemon_poll_interval_ms")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$2, _p$22, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      const _p$24 = "daemon_stale_after_ms";
      const _p$25 = "The daemon stale threshold must be at least twice the poll interval.";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_errors, "set", [_p$24, _p$25]);
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, "frontend_runtime_stale_after_ms");
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_values, "frontend_snapshot_refresh_interval_ms")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$3, _p$24, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
      const _p$26 = "frontend_runtime_stale_after_ms";
      const _p$27 = "The runtime stale threshold must be at least twice the refresh interval.";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_errors, "set", [_p$26, _p$27]);
    }
    return v_errors;
  };
  v_validate_system_setting_relationships.val = _p$20;
  const _p$21 = (v_mode) => {
    const _p$22 = "Immediate";
    const _tmp$2 = { _0: "immediate", _1: _p$22 };
    const _p$23 = "Next tick";
    const _tmp$3 = { _0: "next-tick", _1: _p$23 };
    const _p$24 = "Reload";
    const _tmp$4 = { _0: "reload-required", _1: _p$24 };
    const _p$25 = "Restart";
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "restart-required", _1: _p$25 }], 4)), _M0FP36vectie14moontown_2dweb6bridge4text(v_mode)), () => v_mode);
  };
  v_setting_mode_label.val = _p$21;
  const _p$22 = (v_root, v_snapshot, v_refresh, arg_3) => {
    const v_read_only = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => false);
    const v_save = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_model = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_system_settings_shape.val, [v_snapshot]);
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "descriptors"), "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      const _tmp$2 = v_result_panel.val;
      const _p$24 = "Settings catalog unavailable";
      const _p$25 = "The service returned no configurable operational settings.";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$24, _p$25])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$2 = v_node.val;
    const _p$24 = "form";
    const _p$25 = "system-settings-form";
    const v_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$24, _p$25]);
    const v_controls = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const object_14121 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_14121, _M0FP36vectie14moontown_2dweb6bridge3get(v_model, "values")]);
    const v_groups = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "descriptors"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_14170 = _bind$5[_];
        const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_14170, "group")]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_14170, "group"), _M0FP36vectie14moontown_2dweb6bridge4list([])]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_14170, "group")]), "push", [item_14170]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$26 = () => {
      const v_values = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const object_14396 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_14396, _M0FP36vectie14moontown_2dweb6bridge3get(v_model, "values")]);
      v_values.val = object_14396;
      const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_controls);
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$7) {
          const item_14420 = _bind$8[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_14420, "0");
          const v_control = _M0FP36vectie14moontown_2dweb6bridge3get(item_14420, "1");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_values.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_key), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_control, "value")]));
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_relationship_errors = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_system_setting_relationships.val, [v_values.val]);
      const v_valid = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(true);
      const v_changed = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_controls);
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$10) {
          const item_14614 = _bind$11[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_14614, "0");
          const v_control = _M0FP36vectie14moontown_2dweb6bridge3get(item_14614, "1");
          const v_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model, "descriptors");
          const _p$27 = (v_item) => {
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "key"), v_key);
            return _p$28;
          };
          const v_descriptor = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "find", [_p$27]);
          v_value.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_control, "value")]);
          const v_message = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_relationship_errors, "get", [v_key]), () => {
            const _p$28 = "";
            return _p$28;
          }));
          const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [v_value.val]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            const _p$29 = "Enter a whole number.";
            v_message.val = _p$29;
            v_message.val;
          } else {
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_value.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_descriptor, "minimum"), "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$29, () => {
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_value.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_descriptor, "maximum"), ">");
              return _p$30;
            }))) {
              const _p$30 = `Use a value from ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_descriptor, "minimum"))} to ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_descriptor, "maximum"))}.`;
              v_message.val = _p$30;
              v_message.val;
            }
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_control, "setCustomValidity", [v_message.val]);
          const _p$29 = ".system-setting-row";
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_control, "closest", [_p$29]), "classList");
          const _p$30 = "has-error";
          _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$7, "toggle", [_p$30, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_message.val])]);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$31 = `setting-error-${_M0FP36vectie14moontown_2dweb6bridge4text(v_key)}`;
          const v_error = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "getElementById", [_p$31]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_error)) {
            _M0FP36vectie14moontown_2dweb6bridge3put(v_error, "textContent", v_message.val);
          }
          v_valid.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_valid.val, () => {
            const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_message.val);
            return _p$32;
          });
          v_valid.val;
          const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_value.val, _M0FP36vectie14moontown_2dweb6bridge3get(object_14121, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
            v_changed.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_changed.val, 1);
            v_changed.val;
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$27 = "[data-settings-save]";
      const v_save$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "querySelector", [_p$27]);
      const _p$28 = "[data-settings-dirty]";
      const v_dirty = _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "querySelector", [_p$28]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_save$2)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_save$2, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_read_only, () => {
          const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_valid.val);
          return _p$29;
        }), () => {
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_changed.val, 0);
          return _p$29;
        }));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_dirty)) {
        let _tmp$6;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_changed.val)) {
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4text(v_changed.val);
          let _tmp$8;
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_changed.val, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
            const _p$30 = "";
            _tmp$8 = _p$30;
          } else {
            const _p$30 = "s";
            _tmp$8 = _p$30;
          }
          const _p$30 = `${_tmp$7} unsaved change${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$8)}`;
          _tmp$6 = _p$30;
        } else {
          const _p$29 = "No unsaved changes";
          _tmp$6 = _p$29;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dirty, "textContent", _tmp$6);
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "valid", _1: v_valid.val }, { _0: "changed", _1: v_changed.val }, { _0: "values", _1: v_values.val }], 3));
    };
    const v_update_form_state = _p$26;
    let v_group_index = 0;
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_groups);
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$7) {
        const item_15777 = _bind$8[_];
        const v_group_name = _M0FP36vectie14moontown_2dweb6bridge3get(item_15777, "0");
        const v_descriptors = _M0FP36vectie14moontown_2dweb6bridge3get(item_15777, "1");
        const _tmp$5 = v_node.val;
        const _p$27 = "details";
        const _p$28 = "system-settings-group";
        const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$27, _p$28]);
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_group_index, 2, "<");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_details, "open", _p$29);
        const _tmp$6 = v_append.val;
        const _tmp$7 = v_node.val;
        const _p$30 = "summary";
        const _p$31 = "system-settings-group-summary";
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$30, _p$31]);
        const _tmp$9 = v_append.val;
        const _tmp$10 = v_node.val;
        const _p$32 = "span";
        const _p$33 = "system-settings-group-title";
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$32, _p$33]);
        const _tmp$12 = v_node.val;
        const _p$34 = "strong";
        const _p$35 = "";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$34, _p$35, v_group_name]);
        const _tmp$14 = v_node.val;
        const _p$36 = "span";
        const _p$37 = "";
        const _p$38 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_descriptors, "length"))} settings`;
        const v_summary = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$8, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$11, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$36, _p$37, _p$38])])]);
        const _tmp$15 = v_node.val;
        const _p$39 = "div";
        const _p$40 = "system-settings-list";
        const v_list = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$39, _p$40]);
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_descriptors);
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$16 = 0;
        while (true) {
          const _$2 = _tmp$16;
          if (_$2 < _bind$10) {
            const item_16243 = _bind$11[_$2];
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
            const _p$41 = "input";
            const v_input = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "createElement", [_p$41]);
            const _p$42 = "number";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "type", _p$42);
            const _p$43 = `setting-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "key"))}`;
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "id", _p$43);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "name", _M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "key"));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "values"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "key"))), () => _M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "value"))]));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "min", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "minimum")]));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "max", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "maximum")]));
            const _p$44 = "1";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "step", _p$44);
            const _p$45 = "numeric";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "inputMode", _p$45);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "disabled", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_read_only, () => {
              const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "editable"), false);
              return _p$46;
            }));
            const _p$46 = "system-setting-input";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_input, "className", _p$46);
            const _p$47 = "aria-describedby";
            const _p$48 = `setting-help-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "key"))} setting-error-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "key"))}`;
            _M0FP36vectie14moontown_2dweb6bridge4call(v_input, "setAttribute", [_p$47, _p$48]);
            const _p$49 = "input";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_input, "addEventListener", [_p$49, v_update_form_state]);
            const _p$50 = "blur";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_input, "addEventListener", [_p$50, v_update_form_state]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_controls, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "key"), v_input]);
            const _tmp$18 = v_append.val;
            const _tmp$19 = v_node.val;
            const _p$51 = "div";
            const _p$52 = "system-setting-row";
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$51, _p$52]);
            const _tmp$21 = v_append.val;
            const _tmp$22 = v_node.val;
            const _p$53 = "div";
            const _p$54 = "system-setting-copy";
            const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$53, _p$54]);
            const _tmp$24 = v_node.val;
            const _p$55 = "label";
            const _p$56 = "system-setting-label";
            const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$55, _p$56, _M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "label")]);
            const _tmp$26 = v_append.val;
            const _tmp$27 = v_node.val;
            const _p$57 = "details";
            const _p$58 = "system-setting-help";
            const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$57, _p$58]);
            const _tmp$29 = v_node.val;
            const _p$59 = "summary";
            const _p$60 = "";
            const _p$61 = "Details";
            const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$59, _p$60, _p$61]);
            const _tmp$31 = v_node.val;
            const _p$62 = "p";
            const _p$63 = "system-setting-description";
            const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$62, _p$63, _M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "description")]);
            const _tmp$33 = v_node.val;
            const _p$64 = "code";
            const _p$65 = "";
            const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_tmp$28, _tmp$30, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$64, _p$65, _M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "key")])]);
            const _tmp$35 = v_node.val;
            const _p$66 = "span";
            const _p$67 = "account-management-badge";
            const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$66, _p$67, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_setting_mode_label.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "apply_mode")])]);
            const _tmp$37 = v_node.val;
            const _p$68 = "span";
            const _p$69 = "system-setting-error";
            const _p$70 = "";
            const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$23, _tmp$25, _tmp$34, _tmp$36, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$68, _p$69, _p$70])]);
            const _tmp$39 = v_append.val;
            const _tmp$40 = v_node.val;
            const _p$71 = "div";
            const _p$72 = "system-setting-control";
            const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$71, _p$72]);
            const _tmp$42 = v_node.val;
            const _p$73 = "span";
            const _p$74 = "system-setting-unit";
            const v_row = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$20, _tmp$38, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_tmp$41, v_input, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$73, _p$74, _M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "unit")])])]);
            const _p$75 = ".system-setting-description";
            const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "querySelector", [_p$75]);
            const _p$76 = `setting-help-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "key"))}`;
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "id", _p$76);
            const _p$77 = ".system-setting-label";
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(v_row, "querySelector", [_p$77]), "htmlFor", _M0FP36vectie14moontown_2dweb6bridge3get(v_input, "id"));
            const _p$78 = ".system-setting-error";
            const v_error = _M0FP36vectie14moontown_2dweb6bridge4call(v_row, "querySelector", [_p$78]);
            const _p$79 = `setting-error-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_16243, "key"))}`;
            _M0FP36vectie14moontown_2dweb6bridge3put(v_error, "id", _p$79);
            const _p$80 = "aria-live";
            const _p$81 = "polite";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_error, "setAttribute", [_p$80, _p$81]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [v_row]);
            _tmp$16 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [v_summary, v_list]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "append", [v_details]);
        v_group_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_group_index, 1);
        v_group_index;
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = v_append.val;
    const _tmp$6 = v_node.val;
    const _p$27 = "div";
    const _p$28 = "system-settings-savebar";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$27, _p$28]);
    const _tmp$8 = v_append.val;
    const _tmp$9 = v_node.val;
    const _p$29 = "div";
    const _p$30 = "system-settings-save-state";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$29, _p$30]);
    const _tmp$11 = v_node.val;
    const _p$31 = "strong";
    const _p$32 = "";
    let _tmp$12;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_read_only)) {
      const _p$33 = "Preview mode";
      _tmp$12 = _p$33;
    } else {
      const _p$33 = "Ready to configure";
      _tmp$12 = _p$33;
    }
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$31, _p$32, _tmp$12]);
    const _tmp$14 = v_node.val;
    const _p$33 = "span";
    const _p$34 = "";
    let _tmp$15;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_read_only)) {
      const _p$35 = "Sign in as a platform administrator to save.";
      _tmp$15 = _p$35;
    } else {
      const _p$35 = "No unsaved changes";
      _tmp$15 = _p$35;
    }
    const v_save_bar = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_tmp$7, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$10, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$33, _p$34, _tmp$15])])]);
    const _p$35 = ".system-settings-save-state span";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_save_bar, "querySelector", [_p$35]), "dataset");
    const _p$36 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "settingsDirty", _p$36);
    const _tmp$17 = v_button.val;
    const _p$37 = "Discard changes";
    const _p$38 = () => {
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_controls);
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$18 = 0;
      while (true) {
        const _ = _tmp$18;
        if (_ < _bind$10) {
          const item_18713 = _bind$11[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_18713, "0");
          const v_control = _M0FP36vectie14moontown_2dweb6bridge3get(item_18713, "1");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "value", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(object_14121, _M0FP36vectie14moontown_2dweb6bridge4text(v_key))]));
          _tmp$18 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_form_state, []);
      const _tmp$19 = v_set_status.val;
      const _p$39 = "Unsaved settings were discarded.";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$39]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_discard = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$37, _p$38, true]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_discard, "disabled", v_read_only);
    const _tmp$18 = v_node.val;
    const _p$39 = "button";
    const _p$40 = "account-management-button";
    const _p$41 = "Save settings";
    v_save.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$39, _p$40, _p$41]);
    const _tmp$19 = v_save.val;
    const _p$42 = "submit";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "type", _p$42);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_save.val, "dataset");
    const _p$43 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "settingsSave", _p$43);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_save.val, "disabled", true);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_save_bar, "append", [v_discard, v_save.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "append", [v_save_bar]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "auditEvents"), "length"))) {
      const _tmp$21 = v_node.val;
      const _p$44 = "details";
      const _p$45 = "system-settings-audit";
      const v_audit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$44, _p$45]);
      const _tmp$22 = v_node.val;
      const _p$46 = "summary";
      const _p$47 = "";
      const _p$48 = `Recent settings changes (${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "auditEvents"), "length"))})`;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_audit, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$46, _p$47, _p$48])]);
      const _tmp$23 = v_node.val;
      const _p$49 = "div";
      const _p$50 = "account-management-list";
      const v_events = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$49, _p$50]);
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "auditEvents"), "slice", [0, 12]));
      const _bind$10 = _bind$9.len;
      const _bind$11 = _bind$9.buf;
      let _tmp$24 = 0;
      while (true) {
        const _ = _tmp$24;
        if (_ < _bind$10) {
          const item_19370 = _bind$11[_];
          const _tmp$25 = v_append.val;
          const _tmp$26 = v_node.val;
          const _p$51 = "div";
          const _p$52 = "account-management-row";
          const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$51, _p$52]);
          const _tmp$28 = v_append.val;
          const _tmp$29 = v_node.val;
          const _p$53 = "div";
          const _p$54 = "account-management-row-main";
          const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$53, _p$54]);
          const _tmp$31 = v_node.val;
          const _p$55 = "strong";
          const _p$56 = "";
          const _p$57 = `Revision ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_19370, "revision"))}`;
          const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$55, _p$56, _p$57]);
          const _tmp$33 = v_node.val;
          const _p$58 = "span";
          const _p$59 = "";
          const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_tmp$30, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$58, _p$59, _M0FP36vectie14moontown_2dweb6bridge3get(item_19370, "actor_id")])]);
          const _tmp$35 = v_node.val;
          const _p$60 = "span";
          const _p$61 = "account-management-badge";
          const _p$62 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_19370, "changed_keys"), "length"))} changes`;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_events, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_tmp$27, _tmp$34, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$60, _p$61, _p$62])])]);
          _tmp$24 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_audit, "append", [v_events]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "append", [v_audit]);
    }
    const _p$44 = "submit";
    const _p$45 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_event, "preventDefault", []);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_update_form_state, []);
      let v_state;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        v_state = _ok._0;
      } else {
        return _bind$10;
      }
      const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "valid"));
      const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$46, () => {
        const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "changed"));
        return _p$47;
      }), () => {
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_form, "reportValidity", []);
        let _tmp$21;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$21 = _ok._0;
        } else {
          return _bind$12;
        }
        const _p$47 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$21);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$47);
      });
      let _tmp$21;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$21 = _ok._0;
      } else {
        return _bind$11;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$21)) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_save.val, "disabled", true);
      const _tmp$22 = v_set_status.val;
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "changed"));
      let _tmp$24;
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "changed"), 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
        const _p$48 = "";
        _tmp$24 = _p$48;
      } else {
        const _p$48 = "s";
        _tmp$24 = _p$48;
      }
      const _p$48 = `Saving ${_tmp$23} system setting${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$24)}…`;
      const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$22, [_p$48]);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$25 = v_request.val;
        const _p$49 = "/miniapp/system/settings";
        const _p$50 = "POST";
        const _tmp$26 = { _0: "method", _1: _p$50 };
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expected_revision", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_model, "revision") }, { _0: "values", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "values") }], 2))]);
        let _tmp$27;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$27 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$25, [_p$49, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, { _0: "body", _1: _tmp$27 }], 2))]);
        let _tmp$28;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$28 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$28, (_cont_param) => {
          let _err;
          _L: {
            const _bind$17 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7018State__1(_cont_param, v_set_status, v_refresh, _cont$2, _err_cont$2));
            let _bind$18;
            if (_bind$17.$tag === 1) {
              const _ok = _bind$17;
              _bind$18 = _ok._0;
            } else {
              const _err$2 = _bind$17;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$18 === undefined) {
              return;
            } else {
              const _Some = _bind$18;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$29;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$29 = _ok._0;
        } else {
          return _bind$16;
        }
        const _tmp$30 = _tmp$29;
        if (_tmp$30.$tag === 1) {
          const _Some = _tmp$30;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7018State__1(_payload, v_set_status, v_refresh, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err;
        _L: {
          const _bind$14 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6978State__0(_cont_param, v_set_status, v_save));
          let _tmp$25;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$25 = _ok._0;
          } else {
            const _err$2 = _bind$14;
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
      let _bind$14;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _bind$14 = _ok._0;
      } else {
        return _bind$13;
      }
      if (_bind$14 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$14;
        const _payload = _Some;
        return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS6978State__0(_payload, v_set_status, v_save));
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form, "addEventListener", [_p$44, _p$45]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [v_form]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_form_state, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_render_system_settings.val = _p$22;
  const _p$23 = (v_root, v_admin, v_surface, v_refresh) => {
    const _tmp$2 = v_append.val;
    const _tmp$3 = v_node.val;
    const _p$24 = "section";
    const _p$25 = "account-management-summary";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$24, _p$25]);
    const _tmp$5 = v_metric.val;
    const _p$26 = "Accounts";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$26, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_admin, "users"), "length")]);
    const _tmp$7 = v_metric.val;
    const _p$27 = "Organizations";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$27, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_admin, "tenant_ids"), "length")]);
    const _tmp$9 = v_metric.val;
    const _p$28 = "Active sessions";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$4, _tmp$6, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$28, _M0FP36vectie14moontown_2dweb6bridge3get(v_admin, "active_sessions")])])]);
    const _p$29 = "users";
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_surface, _p$29);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$30, () => {
      const _p$31 = "overview";
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_surface, _p$31);
      return _p$32;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_account_create_form.val, [v_refresh])]);
      const _tmp$10 = v_node.val;
      const _p$31 = "section";
      const _p$32 = "account-management-list";
      const v_list = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$31, _p$32]);
      const _tmp$11 = v_node.val;
      const _p$33 = "h2";
      const _p$34 = "";
      const _p$35 = "Platform accounts";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$33, _p$34, _p$35])]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_admin, "users"));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$4) {
          const item_21388 = _bind$5[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_user_row.val, [item_21388, v_refresh])]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [v_list]);
    } else {
      const _p$31 = "tenants";
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_surface, _p$31);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        const _tmp$10 = v_node.val;
        const _p$33 = "section";
        const _p$34 = "account-management-list";
        const v_list = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$33, _p$34]);
        const _tmp$11 = v_node.val;
        const _p$35 = "h2";
        const _p$36 = "";
        const _p$37 = "Organizations";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$35, _p$36, _p$37])]);
        const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_admin, "tenant_ids"), "length"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
          const _tmp$12 = v_node.val;
          const _p$39 = "p";
          const _p$40 = "account-management-empty";
          const _p$41 = "No enterprise tenants.";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$39, _p$40, _p$41])]);
        }
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_admin, "tenant_ids"));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$12 = 0;
        while (true) {
          const _ = _tmp$12;
          if (_ < _bind$4) {
            const item_21754 = _bind$5[_];
            const _tmp$13 = v_append.val;
            const _tmp$14 = v_node.val;
            const _p$39 = "div";
            const _p$40 = "account-management-row";
            const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$39, _p$40]);
            const _tmp$16 = v_node.val;
            const _p$41 = "strong";
            const _p$42 = "";
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$41, _p$42, item_21754]);
            const _tmp$18 = v_node.val;
            const _p$43 = "span";
            const _p$44 = "account-management-badge";
            const _p$45 = "Enterprise";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$15, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$43, _p$44, _p$45])])]);
            _tmp$12 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [v_list]);
      } else {
        const _p$33 = "audit";
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_surface, _p$33);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
          const _tmp$10 = v_node.val;
          const _p$35 = "section";
          const _p$36 = "account-management-list";
          const v_list = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$35, _p$36]);
          const _tmp$11 = v_node.val;
          const _p$37 = "h2";
          const _p$38 = "";
          const _p$39 = "Recent account events";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$37, _p$38, _p$39])]);
          const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_admin, "audit_events"), "length"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
            const _tmp$12 = v_node.val;
            const _p$41 = "p";
            const _p$42 = "account-management-empty";
            const _p$43 = "No account events yet.";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$41, _p$42, _p$43])]);
          }
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_admin, "audit_events"));
          const _bind$4 = _bind$3.len;
          const _bind$5 = _bind$3.buf;
          let _tmp$12 = 0;
          while (true) {
            const _ = _tmp$12;
            if (_ < _bind$4) {
              const item_22318 = _bind$5[_];
              const _tmp$13 = v_append.val;
              const _tmp$14 = v_node.val;
              const _p$41 = "div";
              const _p$42 = "account-management-row";
              const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$41, _p$42]);
              const _tmp$16 = v_append.val;
              const _tmp$17 = v_node.val;
              const _p$43 = "div";
              const _p$44 = "account-management-row-main";
              const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$43, _p$44]);
              const _tmp$19 = v_node.val;
              const _p$45 = "strong";
              const _p$46 = "";
              const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$45, _p$46, _M0FP36vectie14moontown_2dweb6bridge3get(item_22318, "action")]);
              const _tmp$21 = v_node.val;
              const _p$47 = "span";
              const _p$48 = "";
              const _p$49 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_22318, "actor_id"))} → ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_22318, "target_id"))}`;
              const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_tmp$18, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$47, _p$48, _p$49])]);
              const _tmp$23 = v_node.val;
              const _p$50 = "span";
              const _p$51 = "account-management-badge";
              _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$15, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$50, _p$51, _M0FP36vectie14moontown_2dweb6bridge3get(item_22318, "detail")])])]);
              _tmp$12 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [v_list]);
        } else {
          const _p$35 = "analytics";
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_surface, _p$35);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
            const _tmp$10 = v_result_panel.val;
            const _p$37 = "Authoritative platform totals";
            const _p$38 = "These counts come from durable account records. Product engagement analytics remain separate from account administration.";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$37, _p$38])]);
          }
        }
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_render_admin.val = _p$23;
  const _p$24 = (v_context) => {
    const v_params = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location"), "search"), () => {
      const _p$25 = "";
      return _p$25;
    })]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "account_kind");
    const _p$25 = "admin";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$25);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      const _p$27 = "admin";
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$27]), () => {
        const _p$28 = "overview";
        return _p$28;
      });
    }
    const _p$27 = "panel";
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$27]), () => {
      const _p$28 = "";
      return _p$28;
    });
  };
  v_requested_surface.val = _p$24;
  const _p$25 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$26 = "account-management-root";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "getElementById", [_p$26]);
    let v_root;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_root = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_root);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_account_context.val, []);
    let v_context;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_context = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_requested_surface.val, [v_context]);
    let v_surface;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_surface = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location"), "search"), () => {
      const _p$28 = "";
      return _p$28;
    })]);
    let _tmp$3;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$3 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$4 = _tmp$3;
    const _p$28 = "demo";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "get", [_p$28]);
    let _tmp$5;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$5 = _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$6 = _tmp$5;
    const _p$29 = "1";
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$29);
    const v_demo = _p$30;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_demo)) {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "account_kind");
      const _p$31 = "admin";
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$31);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$32, () => {
        const _p$33 = "settings";
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_surface, _p$33);
        return _p$34;
      }))) {
        const _tmp$8 = v_set_status.val;
        const _p$33 = "Loading the read-only settings catalog…";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [_p$33]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
          const _p$34 = "./system-settings.json";
          const _p$35 = "no-store";
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p$34, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cache", _1: _p$35 }], 1))]);
          let _tmp$10;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$10 = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
            let _err;
            _L: {
              const _bind$12 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8158State__1(_cont_param, v_set_status, v_render_system_settings, v_hydrate_management, v_root, _cont$2, _err_cont$2));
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
          let _tmp$11;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$11 = _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$12 = _tmp$11;
          if (_tmp$12.$tag === 1) {
            const _Some = _tmp$12;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8158State__1(_payload, v_set_status, v_render_system_settings, v_hydrate_management, v_root, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$10 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__3(_cont_param, v_set_status, v_result_panel, v_root));
            let _tmp$9;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$10;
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
        let _bind$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _bind$10 = _ok._0;
        } else {
          return _bind$9;
        }
        if (_bind$10 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$10;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__3(_payload, v_set_status, v_result_panel, v_root));
        }
      } else {
        return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__2(undefined, v_set_status, v_result_panel, v_root));
      }
    } else {
      return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS7408State__1(undefined, v_append, v_button, v_request, v_set_status, v_result_panel, v_render_billing, v_render_enterprise, v_render_system_settings, v_render_admin, v_hydrate_management, v_root, v_context, v_surface, _cont, _err_cont));
    }
  });
  v_hydrate_management.val = _p$25;
  const _p$26 = () => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$27 = "account-tenant-switcher";
    const v_host = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getElementById", [_p$27]);
    const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_host);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_context = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_account_context.val, []);
    const v_choices = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_context, "tenant_choices"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_choices, "length"))) {
      const _tmp$3 = v_node.val;
      const _p$29 = "label";
      const _p$30 = "account-tenant-label";
      const v_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$29, _p$30]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$31 = "select";
      const v_select = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$31]);
      const _p$32 = "account-tenant-select";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_select, "className", _p$32);
      const _p$33 = "aria-label";
      const _p$34 = "Active account workspace";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "setAttribute", [_p$33, _p$34]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$35 = "option";
      const v_personal = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "createElement", [_p$35]);
      const _p$36 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_personal, "value", _p$36);
      const _p$37 = "Personal workspace";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_personal, "textContent", _p$37);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "append", [v_personal]);
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_choices);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$4) {
          const item_26427 = _bind$5[_];
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$38 = "option";
          const v_option = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "createElement", [_p$38]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moontown_2dweb6bridge3get(item_26427, "tenant_id"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(item_26427, "tenant_name"));
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_26427, "tenant_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_context, "active_tenant_id"));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "selected", _p$39);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "append", [v_option]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$38 = "change";
      const _p$39 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_select, "disabled", true);
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$7 = v_request.val;
          const _p$40 = "/miniapp/account/tenant";
          const _p$41 = "POST";
          const _tmp$8 = { _0: "method", _1: _p$41 };
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "tenant_id", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_select, "value"), () => _M0FP36vectie14moontown_2dweb6bridge11null__value) }], 1))]);
          let _tmp$9;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$9 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [_p$40, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "body", _1: _tmp$9 }], 2))]);
          let _tmp$10;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$10 = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
            let _err;
            _L: {
              const _bind$10 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8928State__0(_cont_param));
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
            return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8928State__0(_payload));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8888State__0(_cont_param, v_select));
            let _tmp$7;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$7;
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
          return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS8888State__0(_payload, v_select));
        }
      });
      _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "addEventListener", [_p$38, _p$39]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_label, "append", [v_select]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_host, "append", [v_label]);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_account_token.val, []))) {
      const v_logout = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$3 = v_button.val;
      const _p$29 = "Sign out";
      const _p$30 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_logout.val, "disabled", true);
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$4 = v_request.val;
          const _p$31 = "/miniapp/auth/logout";
          const _p$32 = "POST";
          const _tmp$5 = { _0: "method", _1: _p$32 };
          const _p$33 = "{}";
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$4, [_p$31, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "body", _1: _p$33 }], 2))]);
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
              const _bind$6 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS9218State__0(_cont_param));
              let _bind$7;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _bind$7 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L;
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
            return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS9218State__0(_payload));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$4 = _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS9178State__0(_cont_param, v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y));
            let _tmp$4;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$4;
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
          return _M0FP36vectie14moontown_2dweb23account__management__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moontown_2dweb23account__management__js65_24vectie_2fmoontown_2dweb_2faccount__management__js_2einitializeL5StateS9178State__0(_payload, v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y));
        }
      });
      v_logout.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$29, _p$30, true]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_logout.val, "classList");
      const _p$31 = "account-logout-button";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "add", [_p$31]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_host, "append", [v_logout.val]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_install_tenant_controls.val = _p$26;
  const _p$27 = () => {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_install_tenant_controls.val, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hydrate_management.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_install_account_management.val = _p$27;
  const _p$28 = "moontown.account-session.v1";
  v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y.val = _p$28;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "systemSettingsShape", _1: v_system_settings_shape.val }, { _0: "validateSystemSettingRelationships", _1: v_validate_system_setting_relationships.val }, { _0: "installAccountManagement", _1: v_install_account_management.val }], 3));
}

const townModule = _M0FP36vectie14moontown_2dweb23account__management__js10initialize({});
export const systemSettingsShape = townModule["systemSettingsShape"];
export const validateSystemSettingRelationships = townModule["validateSystemSettingRelationships"];
export const installAccountManagement = townModule["installAccountManagement"];
