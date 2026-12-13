// Generated from src/ui/town-web/coffee_entry_js/module.mbt by scripts/build-web.mbtx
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
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3148State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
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
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3148State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS31419_2adefer__try_2f269(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS31419_2adefer__try_2f269.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3148State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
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
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3148State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4208State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4208State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4208State__1(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4208State__1.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3198State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3198State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3718State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3718State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3858State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3858State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4018State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4018State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4508State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4508State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4658State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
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
_M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4658State__0.prototype.$tag = 0;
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
function _M0FP36vectie14moontown_2dweb6bridge10invoke__if(target, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(target, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS905(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_data = _State_0._8;
        const v_controller = _State_0._7;
        const v_sync = _State_0._6;
        const v_stopped = _State_0._5;
        const v_request = _State_0._4;
        const v_timer = _State_0._3;
        const v_paint = _State_0._2;
        const v_page = _State_0._1;
        const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_controller, v_request.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => v_stopped.val), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "hidden")))) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
        }
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_paint, [v_data.val, v_sync.val]);
        let v_delay;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v_delay = _ok._0;
        } else {
          return _bind$3;
        }
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_stopped.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
          const _tmp$4 = v_sync.val;
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [60000, _M0FP36vectie14moontown_2dweb6bridge11alternative(v_delay, () => 60000)]);
          let _tmp$6;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$6 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "max", [1000, _tmp$6]);
          let _tmp$7;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$7 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _tmp$7]);
          let _tmp$8;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$8 = _ok._0;
          } else {
            return _bind$6;
          }
          v_timer.val = _tmp$8;
          v_timer.val;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$269 = _state$2;
        const _defer = _$42$defer_try$47$269._1;
        const _err = _$42$defer_try$47$269._0;
        const _bind$4 = _defer();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._9;
        const v_data$2 = _State_2._8;
        const v_controller$2 = _State_2._7;
        const v_sync$2 = _State_2._6;
        const v_stopped$2 = _State_2._5;
        const v_request$2 = _State_2._4;
        const v_timer$2 = _State_2._3;
        const v_paint$2 = _State_2._2;
        const v_page$2 = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$5 = _defer$2();
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        }
        const _bind$5 = _defer$2();
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          return _bind$5;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3148State__0(_defer_result, v_page$2, v_paint$2, v_timer$2, v_request$2, v_stopped$2, v_sync$2, v_controller$2, v_data$2);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS906(_state) {
  const _State_0 = _state;
  const v_data = _State_0._1;
  const _cont_param = _State_0._0;
  v_data.val = _cont_param;
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS907(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ok"))) {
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
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS908(_state) {
  const _State_0 = _state;
  const v_signal = _State_0._2;
  const v_public_data = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_public_data.val, [_cont_param, v_signal]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
}
function _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS909(_state) {
  const _State_0 = _state;
  const _arg = _State_0._3;
  const _arg$2 = _State_0._2;
  const v_root = _State_0._1;
  const _cont_param = _State_0._0;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_arg, _cont_param);
  const _p$2 = "/public";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_arg$2, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$2), v_root]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
}
function _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS910(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._2;
      const v_scope = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_arg, [_cont_param, v_scope.val]);
      let v_round;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_round = _ok._0;
      } else {
        return _bind$3;
      }
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_round);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$3 = "暂无公开活动";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_p$3]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$4);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge3get(v_round, "id")));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const v_scope = _State_1._2;
      const v_shop_round = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$3 = "活动暂未连接";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_p$3]);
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
      const _arg = v_shop_round.val;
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
          const _bind$5 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4208State__0(_cont_param$2, v_scope, _arg));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4208State__0(_payload, v_scope, _arg);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS911(_state) {
  const _State_0 = _state;
  const v_href = _State_0._1;
  const _cont_param = _State_0._0;
  const v_matrix = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "matrix");
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_matrix, [v_href]);
  let group_11064;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    group_11064 = _ok._0;
  } else {
    return _bind$3;
  }
  const v_size = _M0FP36vectie14moontown_2dweb6bridge3get(group_11064, "0");
  const v_pixels = _M0FP36vectie14moontown_2dweb6bridge4call(group_11064, "slice", [1]);
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_size);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pixels, "length");
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_size) * _M0FP36vectie14moontown_2dweb6bridge6number(v_size);
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$3);
    return _p$4;
  }))) {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
    const _p$3 = "无法生成二维码";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$2, [_p$3]);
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
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$3 = "canvas";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "createElement", [_p$3]);
  let v_canvas;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_canvas = _ok._0;
  } else {
    return _bind$4;
  }
  const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_size, 8)) * _M0FP36vectie14moontown_2dweb6bridge6number(8);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "width", _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "height", _p$4));
  const _p$5 = "2d";
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_canvas, "getContext", [_p$5]);
  let v_ctx;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    v_ctx = _ok._0;
  } else {
    return _bind$5;
  }
  const _p$6 = "white";
  _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$6);
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_ctx, "fillRect", [0, 0, _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "width"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "height")]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _p$7 = "#111";
  _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$7);
  const _p$8 = (v_bit, v_i) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_bit)) {
      const _p$9 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(v_size));
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(4, _p$9)) * _M0FP36vectie14moontown_2dweb6bridge6number(8);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(v_size);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(4, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "floor", [_p$11]))) * _M0FP36vectie14moontown_2dweb6bridge6number(8);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [_p$10, _p$12, 8, 8]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_pixels, "forEach", [_p$8]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_canvas));
}
function _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS912(_state) {
  const _State_0 = _state;
  const v_select = _State_0._14;
  const v_update_pin = _State_0._13;
  const v_caption = _State_0._12;
  const v_photo = _State_0._11;
  const v_title = _State_0._10;
  const v_dialog = _State_0._9;
  const v_name = _State_0._8;
  const v_thumb = _State_0._7;
  const v_launch = _State_0._6;
  const v_current = _State_0._5;
  const v_works = _State_0._4;
  const v_work_caption = _State_0._3;
  const v_frame = _State_0._2;
  const v_archive_choice = _State_0._1;
  const _cont_param = _State_0._0;
  const v_award_groups = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "awardGroups");
  v_work_caption.val = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "workCaption");
  const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "isConnected"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _p$3 = (v_group) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "works");
    const _p$4 = (v_work) => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "group", _1: v_group }, { _0: "work", _1: v_work }], 2));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$4]);
  };
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_award_groups, "flatMap", [_p$3]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  v_works.val = _tmp$2;
  const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_works.val, "length"));
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
  }
  const _p$5 = "town-public-window";
  const v_key = _p$5;
  const _p$6 = "";
  const v_saved = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$6);
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
    v_saved.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("localStorage"), "getItem", [v_key]), () => {
      const _p$7 = "";
      return _p$7;
    });
    v_saved.val;
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  if (_bind$4.$tag === 1) {
    const _Ok = _bind$4;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  }
  const _tmp$3 = v_archive_choice.val;
  const _tmp$4 = v_works.val;
  const _tmp$5 = v_saved.val;
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []);
  let _tmp$6;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$6 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$4, _tmp$5, _tmp$6]);
  let _tmp$7;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$7 = _ok._0;
  } else {
    return _bind$6;
  }
  v_current.val = _tmp$7;
  const _p$7 = (v_tag, v_cls, arg_2) => {
    const v_label = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
      const _p$8 = "";
      return _p$8;
    });
    const v_el = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createElement", [v_tag]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "className", v_cls);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "textContent", v_label);
    const _p$8 = "button";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_tag, _p$8);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _p$10 = "button";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_el, "type", _p$10);
    }
    return v_el;
  };
  const v_create = _p$7;
  const _p$8 = "button";
  const _p$9 = "street-art-preview";
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$8, _p$9]);
  let _tmp$8;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$8 = _ok._0;
  } else {
    return _bind$7;
  }
  v_launch.val = _tmp$8;
  const _p$10 = "img";
  const _p$11 = "";
  const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$10, _p$11]);
  let _tmp$9;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$9 = _ok._0;
  } else {
    return _bind$8;
  }
  v_thumb.val = _tmp$9;
  const _tmp$10 = v_thumb.val;
  const _p$12 = "";
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "alt", _p$12);
  const _tmp$11 = v_thumb.val;
  const _p$13 = "async";
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "decoding", _p$13);
  const _p$14 = "span";
  const _p$15 = "";
  const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$14, _p$15]);
  let _tmp$12;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$12 = _ok._0;
  } else {
    return _bind$9;
  }
  v_name.val = _tmp$12;
  const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_launch.val, "append", [v_thumb.val, v_name.val]);
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _ok._0;
  } else {
    return _bind$10;
  }
  const _p$16 = "dialog";
  const _p$17 = "street-shop street-gallery";
  const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$16, _p$17]);
  let _tmp$13;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$13 = _ok._0;
  } else {
    return _bind$11;
  }
  v_dialog.val = _tmp$13;
  const _p$18 = "header";
  const _p$19 = "nh-header";
  const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$18, _p$19]);
  let v_head;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    v_head = _ok._0;
  } else {
    return _bind$12;
  }
  const _p$20 = "h2";
  const _p$21 = "";
  const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$20, _p$21]);
  let _tmp$14;
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _tmp$14 = _ok._0;
  } else {
    return _bind$13;
  }
  v_title.val = _tmp$14;
  const _p$22 = "button";
  const _p$23 = "town-ui-icon-button";
  const _p$24 = "×";
  const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$22, _p$23, _p$24]);
  let v_close;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    v_close = _ok._0;
  } else {
    return _bind$14;
  }
  const _p$25 = "aria-label";
  const _p$26 = "回到街区";
  const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_close, "setAttribute", [_p$25, _p$26]);
  if (_bind$15.$tag === 1) {
    const _ok = _bind$15;
    _ok._0;
  } else {
    return _bind$15;
  }
  const _p$27 = "回到街区";
  _M0FP36vectie14moontown_2dweb6bridge3put(v_close, "title", _p$27);
  const _p$28 = "img";
  const _p$29 = "street-gallery-image";
  const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$28, _p$29]);
  let _tmp$15;
  if (_bind$16.$tag === 1) {
    const _ok = _bind$16;
    _tmp$15 = _ok._0;
  } else {
    return _bind$16;
  }
  v_photo.val = _tmp$15;
  const _p$30 = "p";
  const _p$31 = "";
  const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$30, _p$31]);
  let _tmp$16;
  if (_bind$17.$tag === 1) {
    const _ok = _bind$17;
    _tmp$16 = _ok._0;
  } else {
    return _bind$17;
  }
  v_caption.val = _tmp$16;
  const _p$32 = "div";
  const _p$33 = "nh-actions";
  const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$32, _p$33]);
  let v_actions;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    v_actions = _ok._0;
  } else {
    return _bind$18;
  }
  const _p$34 = "button";
  const _p$35 = "nh-button";
  const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$34, _p$35]);
  let v_keep;
  if (_bind$19.$tag === 1) {
    const _ok = _bind$19;
    v_keep = _ok._0;
  } else {
    return _bind$19;
  }
  const _p$36 = "button";
  const _p$37 = "nh-button nh-button-primary";
  const _p$38 = "下一幅";
  const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_create, [_p$36, _p$37, _p$38]);
  let v_next;
  if (_bind$20.$tag === 1) {
    const _ok = _bind$20;
    v_next = _ok._0;
  } else {
    return _bind$20;
  }
  const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_head, "append", [v_title.val, v_close]);
  if (_bind$21.$tag === 1) {
    const _ok = _bind$21;
    _ok._0;
  } else {
    return _bind$21;
  }
  const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_actions, "append", [v_keep, v_next]);
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _ok._0;
  } else {
    return _bind$22;
  }
  const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_works.val, "length"), 2, "<");
  _M0FP36vectie14moontown_2dweb6bridge3put(v_next, "hidden", _p$39);
  const _bind$23 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_dialog.val, "append", [v_head, v_photo.val, v_caption.val, v_actions]);
  if (_bind$23.$tag === 1) {
    const _ok = _bind$23;
    _ok._0;
  } else {
    return _bind$23;
  }
  const _p$40 = () => {
    let _tmp$17;
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_saved.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "work"), "thumb"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
      const _p$42 = "取消保留";
      _tmp$17 = _p$42;
    } else {
      const _p$42 = "留在橱窗";
      _tmp$17 = _p$42;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_keep, "textContent", _tmp$17);
    const _p$42 = "aria-pressed";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_saved.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "work"), "thumb"));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_keep, "setAttribute", [_p$42, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$43])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_update_pin.val = _p$40;
  _M0FP36vectie14moontown_2dweb6bridge3put(v_launch.val, "hidden", true);
  const _tmp$17 = v_thumb.val;
  const _p$41 = () => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_launch.val, "hidden", false);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "onload", _p$41);
  const _tmp$18 = v_thumb.val;
  const _p$42 = () => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_launch.val, "hidden", true);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "onerror", _p$42);
  const _tmp$19 = v_photo.val;
  const _p$43 = () => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_photo.val, "hidden", true);
    const _tmp$20 = v_caption.val;
    const _p$44 = "作品暂时无法查看";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "textContent", _p$44);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "onerror", _p$43);
  const _tmp$20 = v_photo.val;
  const _p$44 = () => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_photo.val, "hidden", false);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "onload", _p$44);
  const _tmp$21 = v_launch.val;
  const _p$45 = () => {
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "showModal", []);
    const _tmp$22 = v_photo.val;
    const _p$46 = "/disp/";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "src", _M0FP36vectie14moontown_2dweb6bridge3add(_p$46, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "work"), "full")));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "onclick", _p$45);
  const _p$46 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "close", []);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_close, "onclick", _p$46);
  const _tmp$22 = v_dialog.val;
  const _p$47 = () => {
    const _tmp$23 = v_photo.val;
    const _p$48 = "src";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "removeAttribute", [_p$48]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_archive_choice.val, [v_works.val, v_saved.val, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", [])])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_launch.val, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "onclose", _p$47);
  const _p$48 = () => {
    let v_target;
    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_saved.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "work"), "thumb"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
      const _p$50 = "";
      v_target = _p$50;
    } else {
      v_target = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "work"), "thumb");
    }
    const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_target)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("localStorage"), "setItem", [v_key, v_target]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("localStorage"), "removeItem", [v_key]);
      }
      v_saved.val = v_target;
      v_saved.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_pin.val, []);
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    if (_bind$24.$tag === 1) {
      const _Ok = _bind$24;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _p$50 = "本机无法保留";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_keep, "textContent", _p$50);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_keep, "disabled", true);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(v_keep, "onclick", _p$48);
  const _p$49 = () => {
    const _tmp$23 = v_select.val;
    const _tmp$24 = v_works.val;
    const _p$50 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(v_works.val, "indexOf", [v_current.val]), 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_works.val, "length")));
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$24, _M0FP36vectie14moontown_2dweb6bridge4text(_p$50))]);
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(v_next, "onclick", _p$49);
  const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_frame, "replaceChildren", [v_launch.val, v_dialog.val]);
  if (_bind$24.$tag === 1) {
    const _ok = _bind$24;
    _ok._0;
  } else {
    return _bind$24;
  }
  const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_select.val, [v_current.val]);
  if (_bind$25.$tag === 1) {
    const _ok = _bind$25;
    _ok._0;
  } else {
    return _bind$25;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb17coffee__entry__js10initialize(bindings) {
  const v_creation_phase = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_coffee_entry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_observe_public = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_public_data = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_watch_coffee = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_visit_links = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_watch_venue = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_show_visit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shop_artwork = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_connect_shop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_current_round = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shop_scope = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_public_endpoint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shop_round = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_resolve_round = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shop_code = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_exhibited_works = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_show_exhibit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_channel_name = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_previous_activity = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_verified_recap = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_recap_suggestion = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_launch_availability = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_renewal_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_recap_lines = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_archive_choice = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_venue_preview = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_street_window = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_event, v_now) => {
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "opens_ms")]), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
      const _p$4 = "waiting";
      return _p$4;
    } else {
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "deadline_ms")]), "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        const _p$5 = "open";
        return _p$5;
      } else {
        const _p$5 = "closed";
        return _p$5;
      }
    }
  };
  v_creation_phase.val = _p$2;
  const _p$3 = (v_snapshot, arg_1) => {
    const v_now = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "server_ms")]));
    const v_event = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_gallery = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v_event.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "event");
    const _p$4 = "offline";
    const _tmp$2 = { _0: "phase", _1: _p$4 };
    const _p$5 = "看选展";
    const _tmp$3 = { _0: "label", _1: _p$5 };
    const _p$6 = "活动暂未连接";
    const _tmp$4 = { _0: "status", _1: _p$6 };
    const _p$7 = "exhibit";
    const _tmp$5 = { _0: "target", _1: _p$7 };
    const _p$8 = "";
    const v_fallback = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "id", _1: _p$8 }], 5));
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "id"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_now]));
      return _p$10;
    }))) {
      return v_fallback;
    }
    const v_times = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "opens_ms"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "deadline_ms"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "voting_opens_ms"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "voting_closes_ms")]), "map", [_M0FP36vectie14moontown_2dweb6bridge6global("Number")]);
    const _p$10 = (v_t, v_i) => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0, ">");
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$11, () => {
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$12, () => {
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, _M0FP36vectie14moontown_2dweb6bridge3get(v_times, _M0FP36vectie14moontown_2dweb6bridge4text(_p$13)), ">=");
          return _p$14;
        });
      });
    };
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_times, "every", [_p$10]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      return v_fallback;
    }
    v_gallery.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "gallery"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$12 = "paused";
    const _p$13 = "revoked";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "activity"), "status")]))) {
      const _p$14 = "paused";
      const _tmp$6 = { _0: "phase", _1: _p$14 };
      let _tmp$7;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_gallery.val, "length"))) {
        const _p$15 = "看作品";
        _tmp$7 = _p$15;
      } else {
        const _p$15 = "查看活动";
        _tmp$7 = _p$15;
      }
      const _tmp$8 = { _0: "label", _1: _tmp$7 };
      let _tmp$9;
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "activity"), "status");
      const _p$15 = "revoked";
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$15);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        const _p$17 = "本期已停止";
        _tmp$9 = _p$17;
      } else {
        const _p$17 = "活动暂停";
        _tmp$9 = _p$17;
      }
      const _tmp$11 = { _0: "status", _1: _tmp$9 };
      let _tmp$12;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_gallery.val, "length"))) {
        const _p$17 = "gallery";
        _tmp$12 = _p$17;
      } else {
        const _p$17 = "topic";
        _tmp$12 = _p$17;
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$8, _tmp$11, { _0: "target", _1: _tmp$12 }, { _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "id") }], 5));
    }
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_gallery.val, "length"), 0, ">");
    const v_available = _p$14;
    const _p$15 = (v_phase, v_label, v_status, v_target) => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "phase", _1: v_phase }, { _0: "label", _1: v_label }, { _0: "status", _1: v_status }, { _0: "target", _1: v_target }, { _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "id") }], 5));
    const v_action = _p$15;
    const _p$16 = (v_phase, v_status) => {
      let _tmp$6;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_available)) {
        const _p$17 = "看作品";
        _tmp$6 = _p$17;
      } else {
        const _p$17 = "看选展";
        _tmp$6 = _p$17;
      }
      const _tmp$7 = _tmp$6;
      let _tmp$8;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_available)) {
        const _p$17 = "gallery";
        _tmp$8 = _p$17;
      } else {
        const _p$17 = "exhibit";
        _tmp$8 = _p$17;
      }
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_action, [v_phase, _tmp$7, v_status, _tmp$8]);
    };
    const v_browse = _p$16;
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "activity"), "generation_allowed"), false);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge3get(v_times, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "<");
      return _p$18;
    }))) {
      const _p$18 = "paused";
      const _p$19 = "征集暂停";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_browse, [_p$18, _p$19]);
    }
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge3get(v_times, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      const _p$19 = "waiting";
      const _p$20 = "查看赛题";
      const _p$21 = "即将开始";
      const _p$22 = "topic";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_action, [_p$19, _p$20, _p$21, _p$22]);
    }
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge3get(v_times, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "provider_ready"), () => {
        const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "event_remaining"), 0);
        return _p$20;
      }))) {
        const _p$20 = "open";
        const _p$21 = "做一张";
        const _p$22 = "正在征集灵感";
        const _p$23 = "create";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_action, [_p$20, _p$21, _p$22, _p$23]);
      }
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "upload_max_bytes")]), 0, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _p$21 = "upload";
        const _p$22 = "上传作品";
        const _p$23 = "开放上传";
        const _p$24 = "upload";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_action, [_p$21, _p$22, _p$23, _p$24]);
      }
      const _p$21 = "paused";
      const _p$22 = "生成暂不可用";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_browse, [_p$21, _p$22]);
    }
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge3get(v_times, _M0FP36vectie14moontown_2dweb6bridge4text(2)), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      const _p$21 = "review";
      const _p$22 = "投稿结束 · 正在审核";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_browse, [_p$21, _p$22]);
    }
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge3get(v_times, _M0FP36vectie14moontown_2dweb6bridge4text(3)), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
      const v_voting = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_eligible = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_voting.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "voting");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$7 = v_gallery.val;
      const _p$22 = (v_work) => _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "id");
      const v_approved = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$22])]);
      let _tmp$8;
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "mode");
      const _p$23 = "builtin";
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$23);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "phase");
        const _p$25 = "open";
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$25);
        _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$26, () => {
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_voting.val, "counts");
          const _p$27 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "eligible"), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_approved, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "entry_id")]));
          return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$11, "some", [_p$27]);
        });
      } else {
        _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "voting_url")]);
      }
      v_eligible.val = _tmp$8;
      let _tmp$10;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_available, () => v_eligible.val), () => {
        const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "voting_preview"));
        return _p$25;
      }))) {
        const _p$25 = "vote";
        const _p$26 = "去投票";
        const _p$27 = "一起为灵感投票";
        const _p$28 = "gallery";
        _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_action, [_p$25, _p$26, _p$27, _p$28]);
      } else {
        const _p$25 = "review";
        const _p$26 = "投稿已截止";
        _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_browse, [_p$25, _p$26]);
      }
      return _tmp$10;
    }
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_snapshot, "awards");
    const _p$22 = (v_a) => {
      const _tmp$7 = v_gallery.val;
      const _p$23 = (v_e) => {
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "entry_id"));
        return _p$24;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "some", [_p$23]);
    };
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$6, "some", [_p$22]))) {
      const _p$23 = "results";
      const _p$24 = "看结果";
      const _p$25 = "本期结果已公布";
      const _p$26 = "awards";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_action, [_p$23, _p$24, _p$25, _p$26]);
    } else {
      const _p$23 = "closed";
      const _p$24 = "本期已结束";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_browse, [_p$23, _p$24]);
    }
  };
  v_coffee_entry.val = _p$3;
  const _p$4 = (v_page, v_read, v_paint) => {
    const v_timer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_stopped = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clear = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sync = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$5 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_clear.val, []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_page, "hidden"), () => v_stopped.val))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("AbortController"), []);
      let _tmp$2;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$2 = _ok._0;
      } else {
        return _bind$4;
      }
      v_request.val = _tmp$2;
      const v_controller = v_request.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
      const _p$6 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_controller, "abort", []);
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$6, 8000]);
      let v_timeout;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_timeout = _ok._0;
      } else {
        return _bind$5;
      }
      const v_data = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _defer = () => {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timeout]);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_read, [_M0FP36vectie14moontown_2dweb6bridge3get(v_controller, "signal")]);
          let _tmp$4;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$4 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3198State__0(_cont_param, v_data));
              let _bind$10;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _bind$10 = _ok._0;
              } else {
                const _err$3 = _bind$9;
                _err$2 = _err$3._0;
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
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _tmp$5;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$5 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS906(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3198State__0(_payload, v_data));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3148State__2(_cont_param, v_page, v_paint, v_timer, v_request, v_stopped, v_sync, v_controller, v_data, _defer));
            let _tmp$4;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$4 = _ok._0;
            } else {
              const _err$3 = _bind$7;
              _err$2 = _err$3._0;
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
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS31419_2adefer__try_2f269(_cont_param, _defer));
            let _tmp$4;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$4 = _ok._0;
            } else {
              const _err$3 = _bind$7;
              _err$2 = _err$3._0;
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
          _err_cont(_err$2);
        });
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
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$7;
          const _payload = _Some;
          return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3148State__2(_payload, v_page, v_paint, v_timer, v_request, v_stopped, v_sync, v_controller, v_data, _defer));
        }
      }
      return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS905(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS31419_2adefer__try_2f269(_err, _defer));
    });
    v_sync.val = _p$5;
    v_timer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_request.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_stopped.val = false;
    const _p$6 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timer.val]);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_request.val, "abort", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_clear.val = _p$6;
    const _p$7 = "visibilitychange";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_page, "addEventListener", [_p$7, v_sync.val]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "defaultView");
    const _p$8 = "online";
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "addEventListener", [_p$8, v_sync.val]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync.val, []);
    const _p$9 = () => {
      v_stopped.val = true;
      v_stopped.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clear.val, []);
      const _p$10 = "visibilitychange";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_page, "removeEventListener", [_p$10, v_sync.val]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "defaultView");
      const _p$11 = "online";
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "removeEventListener", [_p$11, v_sync.val]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$9;
  };
  v_observe_public.val = _p$4;
  const _p$5 = (v_address, v_signal) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
    const _p$6 = "no-store";
    const _tmp$3 = { _0: "cache", _1: _p$6 };
    const _p$7 = "omit";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [v_address, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "credentials", _1: _p$7 }, { _0: "signal", _1: v_signal }], 3))]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3718State__0(_cont_param));
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          const _err$2 = _bind$5;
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
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$5 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$6 = _tmp$5;
    if (_tmp$6.$tag === 1) {
      const _Some = _tmp$6;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS907(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3718State__0(_payload));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_public_data.val = _p$5;
  const _p$6 = (v_endpoint, v_on_update, arg_2) => {
    const v_page = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moontown_2dweb6bridge6global("document"));
    const _tmp$2 = v_observe_public.val;
    const _p$7 = (v_signal) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_endpoint);
      const _p$9 = "function";
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$8, _p$9);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_endpoint, [v_signal]);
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
            const _bind$5 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3858State__0(_cont_param, v_public_data, v_signal));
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
          return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3858State__0(_payload, v_public_data, v_signal));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      } else {
        return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS908(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS3858State__0(v_endpoint, v_public_data, v_signal));
      }
    });
    const _p$8 = (v_data, v_retry) => {
      const v_event = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_coffee_entry.val, [v_data]);
      v_event.val = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "id")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_data, "event") : _M0FP36vectie14moontown_2dweb6bridge11null__value;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on_update, [v_entry, v_event.val, v_retry, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_event.val, () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "phase");
        const _p$9 = "paused";
        const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$9);
        return _p$10;
      })) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_exhibited_works.val, [v_data]) : _M0FP36vectie14moontown_2dweb6bridge4list([])]);
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_event.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "opens_ms"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "deadline_ms"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "voting_opens_ms"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "voting_closes_ms"), _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "awards_ms")]);
      const _p$10 = (v_t) => {
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_t])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "server_ms")]));
        let _tmp$4;
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_t, _M0FP36vectie14moontown_2dweb6bridge3get(v_event.val, "awards_ms"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
          _tmp$4 = 1;
        } else {
          _tmp$4 = 0;
        }
        return _M0FP36vectie14moontown_2dweb6bridge3add(_p$11, _tmp$4);
      };
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$10]);
      const _p$11 = (v_delay) => {
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_delay, 0, ">");
        return _p$12;
      };
      const v_changes = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "filter", [_p$11]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_changes])]));
    };
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_page, _p$7, _p$8]);
  };
  v_watch_coffee.val = _p$6;
  const _p$7 = (v_scope, v_root, v_exhibit) => {
    const v_work = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_link = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v_work.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_exhibit, "work");
    const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(v_exhibit, "activity_id");
    v_link.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_exhibit, "link");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "key");
    const _p$8 = "venue";
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$8);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value"));
      return _p$10;
    }), () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_work.val, "retain"), true);
      return _p$10;
    }), () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_work.val, "showcase"), true);
      return _p$10;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_work.val, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_work.val, "generation_id"), v_id]);
      const _p$10 = (v_v) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$11 = "^[a-f0-9]{64}$";
        const _p$12 = "";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$11, _p$12]), "test", [v_v]);
      };
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "every", [_p$10]));
      return _p$11;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$10 = "coffee-contest.html";
    const v_original = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$10, v_root]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams");
    const _tmp$5 = { _0: "venue", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value") };
    const _tmp$6 = { _0: "activity", _1: v_id };
    const _tmp$7 = { _0: "entry", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_work.val, "id") };
    const _p$11 = "street-cafe";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_original, "search", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, { _0: "source", _1: _p$11 }], 4))]));
    let v_next = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _p$12 = "events";
    const _p$13 = "stories";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_link.val, "section")]), () => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$14 = "^[a-zA-Z0-9_-]{1,80}$";
      const _p$15 = "";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$14, _p$15]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_link.val, "id")]);
    }))) {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$14 = "./";
      const v_url = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$14, v_root]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams");
      const _p$15 = "living-room";
      const _tmp$10 = { _0: "view", _1: _p$15 };
      const _p$16 = "cafe";
      const _tmp$11 = { _0: "place", _1: _p$16 };
      const _tmp$12 = { _0: "venue", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value") };
      const _p$17 = "1";
      const _tmp$13 = { _0: "community", _1: _p$17 };
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_link.val, "section");
      const _p$18 = "/";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_url, "search", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "street-content", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$14, _p$18), _M0FP36vectie14moontown_2dweb6bridge3get(v_link.val, "id")) }], 5))]));
      const _tmp$15 = { _0: "href", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "href") };
      let _tmp$16;
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_link.val, "section");
      const _p$19 = "stories";
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$19);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _p$21 = "看讲解";
        _tmp$16 = _p$21;
      } else {
        const _p$21 = "去听讲解";
        _tmp$16 = _p$21;
      }
      v_next = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "label", _1: _tmp$16 }, { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_link.val, "title") }], 3));
      v_next;
    }
    const _tmp$8 = { _0: "work", _1: v_work.val };
    const _tmp$9 = { _0: "original", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_original, "href") };
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$14 = "api/activities/";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$14, v_id);
    const _p$15 = "/";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "images", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$15), v_root]) }, { _0: "next", _1: v_next }], 4));
  };
  v_visit_links.val = _p$7;
  const _p$8 = (v_scope, v_root, v_update, arg_3) => {
    const v_page = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => _M0FP36vectie14moontown_2dweb6bridge6global("document"));
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "key");
    const _p$9 = "venue";
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$9);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value"));
      return _p$11;
    }))) {
      const _p$11 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
      return _p$11;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$11 = "api/program/window/";
    const v_url = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$11, _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value")), v_root]);
    const _tmp$4 = v_observe_public.val;
    const _p$12 = (v_signal) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_public_data.val, [v_url, v_signal]);
    const _p$13 = (v_data) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_visit_links.val, [v_scope, v_root, _M0FP36vectie14moontown_2dweb6bridge3get(v_data, "exhibit")])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_page, _p$12, _p$13]);
  };
  v_watch_venue.val = _p$8;
  const _p$9 = (v_container, v_visit) => {
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_exhibit.val, [v_container, _M0FP36vectie14moontown_2dweb6bridge11null__value]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_exhibit.val, [v_container, _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "work"), _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "images"), _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "original")]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_container, "id");
    const _p$11 = "street-shop-art";
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$11);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
      const _p$13 = ".visit-credit";
      const v_label = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_container, "querySelector", [_p$13]), () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$14 = "div";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$14]);
      });
      const _p$14 = "visit-credit";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "className", _p$14);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "work"), "title"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "work"), "display_name")]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
      const _p$15 = " · ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "textContent", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "join", [_p$15]));
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_label, "isConnected"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_container, "append", [v_label]);
      }
    }
    const _p$13 = ".visit-next";
    const v_old = _M0FP36vectie14moontown_2dweb6bridge4call(v_container, "querySelector", [_p$13]);
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "next"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_old, "remove", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_link = _M0FP36vectie14moontown_2dweb6bridge11alternative(v_old, () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$15 = "a";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$15]);
    });
    const _p$15 = "visit-next";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "className", _p$15);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "next"), "href"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "next"), "label"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "title", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "next"), "title"));
    const _p$16 = "aria-label";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "next"), "label");
    const _p$17 = " · ";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_link, "setAttribute", [_p$16, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$17), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "next"), "title"))]);
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_old);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_container, "append", [v_link]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_show_visit.val = _p$9;
  const _p$10 = (v_container, v_scope, v_root, v_on_visit) => {
    const v_kept = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
    const v_current = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
    const v_images = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
    const _p$11 = () => _M0FP36vectie14moontown_2dweb6bridge5truth(v_kept.val) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_visit.val, [v_container, v_kept.val]) : _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_exhibit.val, [v_container, v_current.val, v_images.val]);
    const v_paint = _p$11;
    const _tmp$2 = v_watch_venue.val;
    const _p$12 = (v_visit) => {
      v_kept.val = v_visit;
      v_kept.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint, []);
      _M0FP36vectie14moontown_2dweb6bridge10invoke__if(v_on_visit, [v_visit]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_stop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_scope, v_root, _p$12]);
    const _p$13 = (v_event, v_work) => {
      v_current.val = v_work;
      v_current.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_scope, () => v_event))) {
        const _p$14 = "api/activities/";
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$14, _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "id"));
        const _p$15 = "/";
        _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$15);
      } else {
        const _p$14 = "api/creative/";
        _tmp$4 = _p$14;
      }
      v_images.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_tmp$4, v_root]);
      v_images.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$3 = { _0: "update", _1: _p$13 };
    const _p$14 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_stop, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_exhibit.val, [v_container, _M0FP36vectie14moontown_2dweb6bridge11null__value]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "close", _1: _p$14 }], 2));
  };
  v_shop_artwork.val = _p$10;
  const _p$11 = (v_sheet) => {
    const v_stop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$12 = "#street-shop-topic";
    const v_topic = _M0FP36vectie14moontown_2dweb6bridge4call(v_sheet, "querySelector", [_p$12]);
    const _p$13 = "#street-shop-entry";
    const v_link = _M0FP36vectie14moontown_2dweb6bridge4call(v_sheet, "querySelector", [_p$13]);
    const _p$14 = "#street-shop-art";
    const v_art = _M0FP36vectie14moontown_2dweb6bridge4call(v_sheet, "querySelector", [_p$14]);
    const _p$15 = "a[href*=\"wall=mine\"]";
    const v_mine = _M0FP36vectie14moontown_2dweb6bridge4call(v_sheet, "querySelector", [_p$15]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$16 = "./";
    const v_root = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$16, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "baseURI")]);
    const v_scope = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_shop_scope.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    const v_endpoint = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_public_endpoint.val, [v_scope, v_root]);
    const v_artwork = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_shop_artwork.val, [v_art, v_scope, v_root]);
    const _tmp$3 = v_watch_coffee.val;
    const _p$17 = (v_entry, v_event, v_retry, v_exhibit) => {
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_sheet, "isConnected"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_stop.val, []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_artwork, "close", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$19 = "coffee-contest.html?source=street-cafe";
      const v_page = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$19, v_root]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_scope)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_page, "searchParams"), "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "key"), _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value")]);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_scope, () => v_event))) {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "searchParams");
        const _p$20 = "activity";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "set", [_p$20, _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "id")]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_mine, "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge9and__then(v_scope, () => {
        const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_event);
        return _p$20;
      })]));
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "href");
      const _p$20 = "&wall=mine#gallery";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_mine, "href", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$20));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_artwork, "update", [v_event, _M0FP36vectie14moontown_2dweb6bridge3get(v_exhibit, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
      let _tmp$6;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_event)) {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "topic");
        const _p$21 = " · ";
        _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$21), _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "status"));
      } else {
        _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "status");
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_topic, "textContent", _tmp$6);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "target");
      const _p$21 = "exhibit";
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$21);
      const v_archived = _p$22;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "hidden", false);
      let _tmp$8;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_event)) {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_archived, () => v_scope))) {
          const _p$23 = "查看活动";
          _tmp$8 = _p$23;
        } else {
          _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "label");
        }
      } else {
        const _p$23 = "重试";
        _tmp$8 = _p$23;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "textContent", _tmp$8);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "href");
      const _p$23 = "#gallery";
      const _tmp$10 = { _0: "gallery", _1: _p$23 };
      const _p$24 = "#awards";
      const _tmp$11 = { _0: "awards", _1: _p$24 };
      const _p$25 = "#choose-upload";
      const _tmp$12 = { _0: "upload", _1: _p$25 };
      let _tmp$13;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_scope)) {
        const _p$26 = "";
        _tmp$13 = _p$26;
      } else {
        const _p$26 = "#exhibition";
        _tmp$13 = _p$26;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, { _0: "exhibit", _1: _tmp$13 }], 4)), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "target"))), () => {
        const _p$26 = "";
        return _p$26;
      })));
      let _tmp$14;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_event)) {
        _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      } else {
        const _p$26 = (v_e) => {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
          const _p$27 = "正在查看活动…";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_topic, "textContent", _p$27);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_retry, []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _tmp$14 = _p$26;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "onclick", _tmp$14);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_stop.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_endpoint, _p$17]);
    const _p$18 = "close";
    const _p$19 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_stop.val, []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_artwork, "close", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "onclick", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      const _p$20 = "href";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_link, "removeAttribute", [_p$20]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_mine, "hidden", true);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_sheet, "addEventListener", [_p$18, _p$19, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "once", _1: true }], 1))]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_connect_shop.val = _p$11;
  const _p$12 = (v_program, v_series) => {
    const v_now = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_program, "server_ms")]);
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_now]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$13, () => {
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_series);
      return _p$14;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_program, "activities"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$14 = (v_a) => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "application_id"), v_series);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => {
        const _p$16 = "published";
        const _p$17 = "paused";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "status")]);
      }), () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$16 = "^[a-zA-Z0-9_-]{1,128}$";
        const _p$17 = "";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$16, _p$17]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "id")]);
      });
    };
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$14]);
    const _p$15 = (v_a, v_b) => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "opens_ms")])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "opens_ms")]));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "id"), "localeCompare", [_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "id")]));
    };
    const v_rounds = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "sort", [_p$15]);
    const _p$16 = (v_a) => {
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "opens_ms"), v_now, "<=");
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => {
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "awards_ms"), "<=");
        return _p$18;
      });
    };
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_rounds, "find", [_p$16]), () => {
      const _p$17 = (v_a) => {
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "opens_ms"), v_now, ">");
        return _p$18;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_rounds, "findLast", [_p$17]);
    }), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_rounds, _M0FP36vectie14moontown_2dweb6bridge4text(0))), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
  };
  v_current_round.val = _p$12;
  const _p$13 = (v_href) => {
    const v_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_params = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_href]), "searchParams");
    const _p$14 = "venue";
    const _p$15 = "series";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15]);
    const _p$16 = (v_key$2) => _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "has", [v_key$2]);
    const v_keys = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$16]);
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_keys, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    v_key.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_keys, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const v_values = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "getAll", [v_key.val]);
    let v_value;
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_keys, "length"), 1);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$18, () => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_values, "length"), 1);
      return _p$19;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$19 = "^[a-z0-9_-]{1,128}$";
      const _p$20 = "i";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$19, _p$20]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_values, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    }))) {
      v_value = _M0FP36vectie14moontown_2dweb6bridge3get(v_values, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    } else {
      const _p$19 = "";
      v_value = _p$19;
    }
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: v_key.val }, { _0: "value", _1: v_value }], 2));
  };
  v_shop_scope.val = _p$13;
  const _p$14 = (v_scope, v_root) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_scope)) {
      const _p$15 = (v_signal) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        const _arg = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
        const _p$16 = "api/activities/";
        const _arg$2 = _p$16;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_resolve_round.val, [v_scope, v_root, v_signal]);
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
            const _bind$5 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4018State__0(_cont_param, v_root, _arg, _arg$2));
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
          return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS909(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4018State__0(_payload, v_root, _arg, _arg$2));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      return _p$15;
    } else {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$15 = "api/creative/public";
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$15, v_root]);
    }
  };
  v_public_endpoint.val = _p$14;
  const _p$15 = (v_program, v_scope) => {
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    let v_series;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "key");
    const _p$17 = "venue";
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$17);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_program, "venues");
      const _p$19 = (v_venue) => {
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_venue, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value"));
        return _p$20;
      };
      v_series = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "find", [_p$19]), "application_id");
    } else {
      v_series = _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value");
    }
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_round.val, [v_program, v_series]);
  };
  v_shop_round.val = _p$15;
  const _p$16 = (v_scope, v_root, v_signal) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_scope$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_scope);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_scope$2.val);
    const _p$18 = "string";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$17, _p$18);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
      const _p$20 = "series";
      v_scope$2.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _p$20 }, { _0: "value", _1: v_scope$2.val }], 2));
      v_scope$2.val;
    }
    const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_scope$2.val, "value"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$21 = "活动链接无效";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$2, [_p$21]);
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
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$21 = "api/program/public";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_p$21, v_root]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$5 = _tmp$4;
    const _tmp$6 = { _0: "signal", _1: v_signal };
    const _p$22 = "omit";
    const _tmp$7 = { _0: "credentials", _1: _p$22 };
    const _p$23 = "no-store";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "cache", _1: _p$23 }], 3))]);
    let _tmp$8;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$8 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4208State__1(_cont_param, v_shop_round, v_scope$2, _cont, _err_cont));
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          const _err$2 = _bind$6;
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
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$9 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$10 = _tmp$9;
    if (_tmp$10.$tag === 1) {
      const _Some = _tmp$10;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS910(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4208State__1(_payload, v_shop_round, v_scope$2, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_resolve_round.val = _p$16;
  const _p$17 = (v_href) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./coffee-qr.js"), []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4508State__0(_cont_param, v_href));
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
      return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS911(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4508State__0(_payload, v_href));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_shop_code.val = _p$17;
  const _p$18 = (v_data) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "gallery"), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$19 = (v_work) => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_work, "showcase"), true);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$21 = "^[a-f0-9]{64}$";
        const _p$22 = "";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$21, _p$22]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_work, "generation_id")]);
      });
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$19]);
  };
  v_exhibited_works.val = _p$18;
  const _p$19 = (v_container, v_work, v_root, v_original) => {
    const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_container);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_work);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_container, "replaceChildren", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_container, "hidden", true);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$22 = "images/";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$22, _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "generation_id"));
    const _p$23 = "/thumb";
    const v_url = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$23), v_root]), "href");
    const _p$24 = "img";
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_container, "querySelector", [_p$24]), "src"), v_url);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$25, () => {
      const _p$26 = ".visit-original";
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_container, "querySelector", [_p$26]), "href"), v_original);
      return _p$27;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$26 = "img";
    const v_img = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$26]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "alt", _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title"));
    const _p$27 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_img, "isConnected"))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_container, "hidden", false);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "onload", _p$27);
    const _p$28 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_img, "isConnected"))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_exhibit.val, [v_container, _M0FP36vectie14moontown_2dweb6bridge11null__value]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "onerror", _p$28);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_container, "hidden", true);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_original)) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$29 = "a";
      const v_link = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "createElement", [_p$29]);
      const _p$30 = "visit-original";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "className", _p$30);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", v_original);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "title", _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title"));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_link, "append", [v_img]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_container, "replaceChildren", [v_link]);
    } else {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_container, "replaceChildren", [v_img]);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "src", v_url);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_show_exhibit.val = _p$19;
  const _p$20 = (v_storage, v_scope, v_actor, v_activity, v_has_works) => {
    const v_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value"));
      return _p$22;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$22 = "^[a-z0-9_-]{1,128}$";
      const _p$23 = "i";
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$22, _p$23]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_activity, () => {
        const _p$25 = "";
        return _p$25;
      })]));
      return _p$24;
    }))) {
      const _p$22 = "";
      return _p$22;
    }
    const _p$22 = "town-work-history:";
    v_key.val = _M0FP36vectie14moontown_2dweb6bridge3add(_p$22, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge4list([v_actor, _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "key"), _M0FP36vectie14moontown_2dweb6bridge3get(v_scope, "value")])]));
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_storage, "getItem", [v_key.val]), () => {
        const _p$23 = "";
        return _p$23;
      });
      const _p$23 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "split", [_p$23]);
      const _p$24 = (v_s) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$25 = "^[a-z0-9_-]{1,128}$";
        const _p$26 = "i";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$25, _p$26]), "test", [v_s]);
      };
      const v_known = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$24]);
      const _p$25 = (v_id) => {
        const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_id, v_activity);
        return _p$26;
      };
      const v_previous = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_known, "find", [_p$25]), () => {
        const _p$26 = "";
        return _p$26;
      });
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_has_works, () => {
        const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_known, "includes", [v_activity]));
        return _p$26;
      }))) {
        const _tmp$4 = v_key.val;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([v_activity, v_previous]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
        const _p$26 = ",";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_storage, "setItem", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "join", [_p$26])]);
      }
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_previous);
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
      const _p$23 = "";
      return _p$23;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_previous_activity.val = _p$20;
  const _p$21 = (v_data) => {
    const v_stats = _M0FP36vectie14moontown_2dweb6bridge3get(v_data, "recap");
    return _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "viewer"), "operator"), () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "activity"), "management_allowed"), false);
      return _p$22;
    }), () => v_stats), () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "event"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "event_id"));
      return _p$22;
    }), () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "revision"), _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "revision"));
      return _p$22;
    })) ? v_stats : _M0FP36vectie14moontown_2dweb6bridge11null__value;
  };
  v_verified_recap.val = _p$21;
  const _p$22 = (v_data) => {
    const v_stats = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_verified_recap.val, [v_data]);
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_stats);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      const _p$24 = "";
      return _p$24;
    }
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "pending"), 0, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
      const _p$25 = "先审核剩余 ";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "pending"));
      const _p$26 = " 件投稿，再判断展出结果。";
      return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$26);
    }
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "failed"), 0, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
      const _p$26 = "有 ";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$26, _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "failed"));
      const _p$27 = " 次创作失败。下一期先试跑一次创作。";
      return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$27);
    }
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "works"), 0, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$26, () => {
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "submitted"), 0);
      return _p$27;
    }))) {
      const _p$27 = "完成 ";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "works"));
      const _p$28 = " 件，尚无人投稿。先问问大家是想私藏，还是没找到投稿入口。";
      return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$28);
    }
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "approved"), 0, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$27, () => {
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "exhibits"), 0);
      return _p$28;
    }))) {
      const _p$28 = "已展出 ";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$28, _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "approved"));
      const _p$29 = " 件，尚无橱窗授权。下一期在投稿时说明橱窗用途。";
      return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$29);
    }
    const _p$28 = "";
    return _p$28;
  };
  v_recap_suggestion.val = _p$22;
  const _p$23 = (v_app, v_now) => {
    const v_grant = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v_grant.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant");
    const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_grant.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$24, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "status");
      const _p$25 = "active";
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$25);
      return _p$26;
    }))) {
      const _tmp$2 = { _0: "allowed", _1: false };
      const _p$25 = "活动授权不可用";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "reason", _1: _p$25 }], 2));
    }
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_now]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "starts_ms")]), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
      const _tmp$2 = { _0: "allowed", _1: false };
      const _p$26 = "授权尚未开始";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "reason", _1: _p$26 }], 2));
    }
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_now]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "ends_ms")]), ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      const _tmp$2 = { _0: "allowed", _1: false };
      const _p$27 = "活动授权已到期";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "reason", _1: _p$27 }], 2));
    }
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "remaining_instances")]), 0, "<=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => {
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_grant.val, "remaining_generation_quota")]), 0, "<=");
      return _p$28;
    }))) {
      const _tmp$2 = { _0: "allowed", _1: false };
      const _p$28 = "授权额度已用完";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "reason", _1: _p$28 }], 2));
    }
    const _tmp$2 = { _0: "allowed", _1: true };
    const _p$28 = "";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "reason", _1: _p$28 }], 2));
  };
  v_launch_availability.val = _p$23;
  const _p$24 = (v_program, v_round) => {
    const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_round, "may_manage"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_round, "status");
      const _p$26 = "published";
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$26);
      return _p$27;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_program, "applications");
    const _p$26 = (v_row) => {
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_round, "application_id"));
      return _p$27;
    };
    const v_app = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$26]);
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_launch_availability.val, [v_app, _M0FP36vectie14moontown_2dweb6bridge3get(v_program, "server_ms")]), "allowed"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_program, "activities");
    const _p$28 = (v_other) => {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_other, "application_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_round, "application_id"));
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$29, () => {
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_other, "opens_ms")]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_round, "opens_ms")]), ">");
        return _p$30;
      }), () => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_other, "status");
        const _p$30 = "revoked";
        const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$30);
        return _p$31;
      });
    };
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "some", [_p$28]))) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    const v_earliest = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_program, "server_ms")]), 300000), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_round, "awards_ms"), () => 0)]), 60000)]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant"), "ends_ms")]));
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_earliest) / _M0FP36vectie14moontown_2dweb6bridge6number(60000);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "ceil", [_p$29])) * _M0FP36vectie14moontown_2dweb6bridge6number(60000);
    const _p$31 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$31, 1800000, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
      return v_app;
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
  };
  v_renewal_source.val = _p$24;
  const _p$25 = (v_data) => {
    const v_stats = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_verified_recap.val, [v_data]);
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_stats);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      return _M0FP36vectie14moontown_2dweb6bridge4list([]);
    }
    const v_rows = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_recap_suggestion.val, [v_data])]), "filter", [_M0FP36vectie14moontown_2dweb6bridge6global("Boolean")]);
    const _p$27 = "完成 ";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "works"));
    const _p$28 = " 件 · 投稿 ";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$28), _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "submitted"));
    const _p$29 = " 件 · 展出 ";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$29), _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "approved"));
    const _p$30 = " 件";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$30);
    const _p$31 = "创作身份 ";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$31, _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "creators"));
    const _p$32 = " 个（含访客） · 待审 ";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$32), _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "pending"));
    const _p$33 = " 件 · 失败 ";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$33), _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "failed"));
    const _p$34 = " 次";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$34);
    const _p$35 = "授权橱窗 ";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "exhibits"));
    const _p$36 = " 件";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "push", [_tmp$5, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$36)]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "works"))) {
      const _p$37 = "投稿比例 ";
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "submitted"));
      const _p$38 = " / ";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$38), _M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "works"));
      const _p$39 = "（按作品去重，含后续撤回）";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "push", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$12, _p$39)]);
    } else {
      const _p$37 = "尚无完成作品，无法计算投稿比例。";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "push", [_p$37]);
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_stats, "channels"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$4) {
        const item_15645 = _bind$5[_];
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_channel_name.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_15645, "source"))), () => {
          const _p$37 = "来源未知";
          return _p$37;
        });
        const _p$37 = " · 完成 ";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$12, _p$37), _M0FP36vectie14moontown_2dweb6bridge3get(item_15645, "works"));
        const _p$38 = " · 投稿 ";
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$38), _M0FP36vectie14moontown_2dweb6bridge3get(item_15645, "submitted"));
        const _p$39 = " · 展出 ";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "push", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$14, _p$39), _M0FP36vectie14moontown_2dweb6bridge3get(item_15645, "approved"))]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$37 = "依据创作时的入口。到访人数、复访率和到店转化尚无数据。";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "push", [_p$37]);
    return v_rows;
  };
  v_recap_lines.val = _p$25;
  const _p$26 = (v_works, v_pinned, v_now) => {
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_works, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$28 = (v_row) => {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "work"), "thumb"), v_pinned);
      return _p$29;
    };
    const v_saved = _M0FP36vectie14moontown_2dweb6bridge4call(v_works, "find", [_p$28]);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(v_saved, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(8) * _M0FP36vectie14moontown_2dweb6bridge6number(3600000);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_now, _p$29)) / _M0FP36vectie14moontown_2dweb6bridge6number(86400000);
      const _p$31 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "floor", [_p$30])), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_works, "length")));
      return _M0FP36vectie14moontown_2dweb6bridge3get(v_works, _M0FP36vectie14moontown_2dweb6bridge4text(_p$31));
    });
  };
  v_archive_choice.val = _p$26;
  const _p$27 = (v_frame, v_scope) => {
    const v_stop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$28 = "button";
    const v_launch = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$28]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$29 = "img";
    const v_image = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$29]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$30 = "span";
    const v_title = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$30]);
    const _p$31 = "street-art-preview";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "className", _p$31);
    const _p$32 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "type", _p$32);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "hidden", true);
    const _p$33 = () => {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$34 = "street-cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "getElementById", [_p$34]), "click", []);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "onclick", _p$33);
    const _p$34 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_image, "alt", _p$34);
    const _p$35 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "hidden", false);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(v_image, "onload", _p$35);
    const _p$36 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "hidden", true);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(v_image, "onerror", _p$36);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_launch, "append", [v_image, v_title]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "replaceChildren", [v_launch]);
    const _tmp$5 = v_watch_venue.val;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$37 = "./";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$37, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "baseURI")]);
    const _p$38 = (v_visit) => {
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "isConnected"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_stop.val, []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "hidden", true);
        const _p$41 = "src";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_image, "removeAttribute", [_p$41]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_title, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "work"), "title"));
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$41 = "images/";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$41, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "work"), "generation_id"));
      const _p$42 = "/thumb";
      const v_thumb = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$42), _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "images")]);
      const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_image, "src"), _M0FP36vectie14moontown_2dweb6bridge3get(v_thumb, "href"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_launch, "hidden", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_image, "src", _M0FP36vectie14moontown_2dweb6bridge3get(v_thumb, "href"));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_stop.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_scope, _tmp$7, _p$38]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_venue_preview.val = _p$27;
  const _p$28 = (v_frame, v_catalog) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_work_caption = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_works = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_current = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_launch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_thumb = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_name = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_title = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_photo = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_caption = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_update_pin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_select = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$29 = (v_row) => {
      v_current.val = v_row;
      v_current.val;
      const v_work = _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "work");
      const v_group = _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "group");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_name.val, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title"));
      const _tmp$2 = v_launch.val;
      const _p$30 = "aria-label";
      const _p$31 = "往期选展 · ";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "setAttribute", [_p$30, _M0FP36vectie14moontown_2dweb6bridge3add(_p$31, _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title"))]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_launch.val, "title", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_work_caption.val, [v_group, v_work]));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_title.val, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_caption.val, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_launch.val, "title"));
      const _tmp$3 = v_dialog.val;
      const _p$32 = "aria-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$32, _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title")]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_photo.val, "alt", _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_pin.val, []);
      const _tmp$4 = v_thumb.val;
      const _p$33 = "/disp/";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "src", _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "thumb")));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"))) {
        const _tmp$5 = v_photo.val;
        const _p$34 = "/disp/";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "src", _M0FP36vectie14moontown_2dweb6bridge3add(_p$34, _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "full")));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_select.val = _p$29;
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "location"), () => _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_shop_scope.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]));
    let v_scope;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_scope = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_scope)) {
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_venue_preview.val, [v_frame, v_scope]);
      let _tmp$2;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$2 = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_catalog)) {
      return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4658State__0(v_catalog, v_archive_choice, v_frame, v_work_caption, v_works, v_current, v_launch, v_thumb, v_name, v_dialog, v_title, v_photo, v_caption, v_update_pin, v_select));
    } else {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
      const _p$30 = "coffee-archive.js";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$3, [_p$30, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, "href")]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4658State__0(_cont_param, v_archive_choice, v_frame, v_work_caption, v_works, v_current, v_launch, v_thumb, v_name, v_dialog, v_title, v_photo, v_caption, v_update_pin, v_select));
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
        return _M0FP36vectie14moontown_2dweb17coffee__entry__js10initializeN16_2aasync__driverS912(new _M0DTP36vectie14moontown_2dweb17coffee__entry__js59_24vectie_2fmoontown_2dweb_2fcoffee__entry__js_2einitializeL5StateS4658State__0(_payload, v_archive_choice, v_frame, v_work_caption, v_works, v_current, v_launch, v_thumb, v_name, v_dialog, v_title, v_photo, v_caption, v_update_pin, v_select));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  });
  v_street_window.val = _p$28;
  const _p$29 = "咖啡亭";
  const _tmp$2 = { _0: "street-cafe", _1: _p$29 };
  const _p$30 = "大屏扫码";
  const _tmp$3 = { _0: "display-qr", _1: _p$30 };
  const _p$31 = "大屏直达";
  const _tmp$4 = { _0: "display-direct", _1: _p$31 };
  const _p$32 = "直接访问";
  const _tmp$5 = { _0: "activity-direct", _1: _p$32 };
  const _p$33 = "作品分享";
  const _tmp$6 = { _0: "work-share", _1: _p$33 };
  const _p$34 = "店方链接";
  v_channel_name.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "merchant", _1: _p$34 }], 6));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "creationPhase", _1: v_creation_phase.val }, { _0: "coffeeEntry", _1: v_coffee_entry.val }, { _0: "watchCoffee", _1: v_watch_coffee.val }, { _0: "visitLinks", _1: v_visit_links.val }, { _0: "watchVenue", _1: v_watch_venue.val }, { _0: "showVisit", _1: v_show_visit.val }, { _0: "shopArtwork", _1: v_shop_artwork.val }, { _0: "connectShop", _1: v_connect_shop.val }, { _0: "currentRound", _1: v_current_round.val }, { _0: "shopScope", _1: v_shop_scope.val }, { _0: "publicEndpoint", _1: v_public_endpoint.val }, { _0: "shopRound", _1: v_shop_round.val }, { _0: "resolveRound", _1: v_resolve_round.val }, { _0: "shopCode", _1: v_shop_code.val }, { _0: "exhibitedWorks", _1: v_exhibited_works.val }, { _0: "showExhibit", _1: v_show_exhibit.val }, { _0: "previousActivity", _1: v_previous_activity.val }, { _0: "recapSuggestion", _1: v_recap_suggestion.val }, { _0: "launchAvailability", _1: v_launch_availability.val }, { _0: "renewalSource", _1: v_renewal_source.val }, { _0: "recapLines", _1: v_recap_lines.val }, { _0: "archiveChoice", _1: v_archive_choice.val }, { _0: "streetWindow", _1: v_street_window.val }], 23));
}

const townModule = _M0FP36vectie14moontown_2dweb17coffee__entry__js10initialize({meta: import.meta, "load:./coffee-qr.js": () => import("./coffee-qr.js"), load: specifier => import(specifier)});
export const creationPhase = townModule["creationPhase"];
export const coffeeEntry = townModule["coffeeEntry"];
export const watchCoffee = townModule["watchCoffee"];
export const visitLinks = townModule["visitLinks"];
export const watchVenue = townModule["watchVenue"];
export const showVisit = townModule["showVisit"];
export const shopArtwork = townModule["shopArtwork"];
export const connectShop = townModule["connectShop"];
export const currentRound = townModule["currentRound"];
export const shopScope = townModule["shopScope"];
export const publicEndpoint = townModule["publicEndpoint"];
export const shopRound = townModule["shopRound"];
export const resolveRound = townModule["resolveRound"];
export const shopCode = townModule["shopCode"];
export const exhibitedWorks = townModule["exhibitedWorks"];
export const showExhibit = townModule["showExhibit"];
export const previousActivity = townModule["previousActivity"];
export const recapSuggestion = townModule["recapSuggestion"];
export const launchAvailability = townModule["launchAvailability"];
export const renewalSource = townModule["renewalSource"];
export const recapLines = townModule["recapLines"];
export const archiveChoice = townModule["archiveChoice"];
export const streetWindow = townModule["streetWindow"];
