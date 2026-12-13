// Generated from src/ui/town-web/services_js/module.mbt by scripts/build-web.mbtx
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
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi = (self) => self.cause;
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
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1498State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1498State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1498State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1498State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1758State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1758State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS17519_2adefer__try_2f120(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS17519_2adefer__try_2f120.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1758State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1758State__2.prototype.$tag = 2;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1808State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1808State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2218State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2218State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2418State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2418State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2558State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2558State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2738State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2738State__0.prototype.$tag = 0;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2898State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2898State__0.prototype.$tag = 0;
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
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430 = 1;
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
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb6bridge7attempt(action) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
        const _p = action();
        return _p;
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
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS810(_state) {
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
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS810(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS810(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS829(_state) {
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
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS829(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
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
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS829(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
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
function _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS859(_state) {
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS859(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS859(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_cont_param));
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
      return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS859(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS2658State__0(_payload));
    }
  }
  return _M0FP36vectie14moontown_2dweb6bridge14attempt__asyncN16_2aasync__driverS859(new _M0DTP36vectie14moontown_2dweb6bridge52_24vectie_2fmoontown_2dweb_2fbridge_2eattempt__asyncL5StateS26512_2atry_2f222(_err));
}
function _M0FP36vectie14moontown_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moontown_2dweb6bridge4wait(() => item, _cont, _err_cont);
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
function _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS897(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._1;
      const _cont_param = _State_0._0;
      const _p = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p)) {
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_M0FP36vectie14moontown_2dweb6bridge6global("Error"), [_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "error")]);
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
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS897(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1498State__0(_cont_param$2, _cont_param));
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
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1498State__0(_payload, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS898(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$120 = _state$2;
        const _defer = _$42$defer_try$47$120._1;
        const _err = _$42$defer_try$47$120._0;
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
        const v_show_error = _State_2._2;
        const v_message = _State_2._1;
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
          let _err$2;
          _L$2: {
            _L$3: {
              const _tmp$3 = v_message.val;
              const _p = "";
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p]);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS17519_2adefer__try_2f120(_err$2, _defer$2);
            continue _L;
          }
          let _err$3;
          _L$3: {
            _L$4: {
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_show_error.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message")]);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                const _err$4 = _bind$4;
                _err$3 = _err$4._0;
                break _L$4;
              }
              break _L$3;
            }
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS17519_2adefer__try_2f120(_err$3, _defer$2);
            continue _L;
          }
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1758State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS899(_state) {
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS900(_state) {
  const _State_0 = _state;
  const v_done = _State_0._6;
  const v_render = _State_0._5;
  const v_message = _State_0._4;
  const v_ready = _State_0._3;
  const v_sites = _State_0._2;
  const v_labels = _State_0._1;
  const _cont_param = _State_0._0;
  v_sites.val = _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "sites");
  v_sites.val;
  v_ready.val = true;
  v_ready.val;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_render.val, []);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_message.val, [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_sites.val, "length")) ? v_done : _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "empty")]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS901(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p = "form";
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "createElement", [_p]);
  let v_handoff;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_handoff = _ok._0;
  } else {
    return _bind$3;
  }
  const _p$2 = "POST";
  _M0FP36vectie14moontown_2dweb6bridge3put(v_handoff, "method", _p$2);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_handoff, "action", _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "action"));
  _M0FP36vectie14moontown_2dweb6bridge3put(v_handoff, "hidden", true);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$3 = "input";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "createElement", [_p$3]);
  let v_ticket;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_ticket = _ok._0;
  } else {
    return _bind$4;
  }
  const _p$4 = "ticket";
  _M0FP36vectie14moontown_2dweb6bridge3put(v_ticket, "name", _p$4);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_ticket, "value", _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "ticket"));
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_handoff, "append", [v_ticket]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "append", [v_handoff]);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_handoff, "submit", []);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS902(_state) {
  const _State_0 = _state;
  const v_rollback = _State_0._4;
  const v_upsert = _State_0._3;
  const v_message = _State_0._2;
  const v_labels = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_upsert.val, [_cont_param]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_message.val, [_M0FP36vectie14moontown_2dweb6bridge5truth(v_rollback) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "restored") : _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "live")]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p = "site-";
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "getElementById", [_M0FP36vectie14moontown_2dweb6bridge3add(_p, _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "id"))]);
  let _tmp$3;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$3 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$3, "focus", []);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS903(_state) {
  const _State_0 = _state;
  const v_message = _State_0._2;
  const v_labels = _State_0._1;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_message.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "copied")]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS904(_state) {
  const _State_0 = _state;
  const v_upsert = _State_0._4;
  const v_message = _State_0._3;
  const v_form = _State_0._2;
  const v_labels = _State_0._1;
  const _cont_param = _State_0._0;
  _M0FP36vectie14moontown_2dweb6bridge3put(v_form.val, "hidden", true);
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_upsert.val, [_cont_param]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_message.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "saved")]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p = "site-";
  const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "getElementById", [_M0FP36vectie14moontown_2dweb6bridge3add(_p, _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "id"))]);
  let _tmp$3;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$3 = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge19checked__method__if(_tmp$3, "focus", []);
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
}
function _M0FP36vectie14moontown_2dweb12services__js10initialize(_bindings) {
  const v_choose = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_labels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_errors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_select = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_error = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_recovery = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sites_panel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_form = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_new_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sites = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_updating = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_busy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ready = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_message = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_clear_error = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_show_error = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_api = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_set_busy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_work = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_refresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_open_upload = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_preview = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_confirm_publish = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_upsert = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_release = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_listing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_text) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_status.val, "textContent", v_text);
    const _tmp$2 = v_status.val;
    const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_text);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "hidden", _p$2);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_message.val = _p;
  const _p$2 = () => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_error.val, "hidden", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_recovery.val, "hidden", true);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_recovery.val, "replaceChildren", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_clear_error.val = _p$2;
  const _p$3 = (v_code) => {
    const _p$4 = "sign_in";
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_code, _p$4);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
      v_ready.val = false;
      v_ready.val;
      v_sites.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      v_sites.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_form.val, "hidden", true);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_message.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "signIn")]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$6 = "a";
      const v_link = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$6]);
      const _p$7 = "/user/";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _p$7);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "openSignIn"));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_recovery.val, "replaceChildren", [v_link]);
    } else {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_error.val, "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_errors.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_code)), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_errors.val, "unavailable")));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_error.val, "hidden", false);
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_ready.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
        const _p$7 = "version_changed";
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_code, _p$7);
        return _p$8;
      }), () => {
        const _p$7 = "not_found";
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_code, _p$7);
        return _p$8;
      }))) {
        const _tmp$2 = v_recovery.val;
        const _tmp$3 = v_button.val;
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "retry");
        const _p$7 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "refreshed")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$7])]);
      }
    }
    const _tmp$2 = v_recovery.val;
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_recovery.val, "hasChildNodes", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "hidden", _p$6);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_show_error.val = _p$3;
  const _p$4 = (v_path, v_options) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("fetch");
    const _p$5 = "./api/sites";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$5, v_path);
    const object_4325 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _p$6 = "no-store";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4325, "cache", _p$6);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_4325, v_options]);
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, object_4325]);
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
        const _bind$5 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS897(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1498State__1(_cont_param, _cont, _err_cont));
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
      return _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS897(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1498State__1(_payload, _cont, _err_cont));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_api.val = _p$4;
  const _p$5 = (v_value) => {
    v_busy.val = v_value;
    v_busy.val;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$6 = "main button, main input";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelectorAll", [_p$6]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_4510 = _bind$5[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(item_4510, "disabled", v_value);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_set_busy.val = _p$5;
  const _p$6 = (v_action) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_busy.val)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
    }
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_clear_error.val, []);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_set_busy.val, [true]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _defer = () => {
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_set_busy.val, [false]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    };
    let _err;
    _L: {
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_action, []);
        let _tmp$2;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$2 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1808State__0(_cont_param));
            let _bind$9;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _bind$9 = _ok._0;
            } else {
              const _err$3 = _bind$8;
              _err$2 = _err$3._0;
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
          _err_cont$2(_err$2);
        }, _err_cont$2);
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          return _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS899(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1808State__0(_payload));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1758State__2(_cont_param, v_message, v_show_error, _defer));
          let _tmp$2;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$6;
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS17519_2adefer__try_2f120(_cont_param, _defer));
          let _tmp$2;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$6;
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
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$6;
        const _payload = _Some;
        return _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS1758State__2(_payload, v_message, v_show_error, _defer));
      }
    }
    return _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS898(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS17519_2adefer__try_2f120(_err, _defer));
  });
  v_work.val = _p$6;
  const _p$7 = (arg_0) => {
    const v_done = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => {
      const _p$8 = "";
      return _p$8;
    });
    const _tmp$2 = v_work.val;
    const _p$8 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_message.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "loading")]);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = v_api.val;
      const _p$9 = "";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_p$9]);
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
          const _bind$6 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2218State__0(_cont_param, v_labels, v_sites, v_ready, v_message, v_render, v_done));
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
        return _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS900(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2218State__0(_payload, v_labels, v_sites, v_ready, v_message, v_render, v_done));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$8]);
  };
  v_refresh.val = _p$7;
  const _p$8 = (v_text, v_callback, arg_2) => {
    const v_primary = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => false);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$9 = "button";
    const v_element = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$9]);
    const _p$10 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "type", _p$10);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "textContent", v_text);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_primary)) {
      const _p$11 = "primary";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "className", _p$11);
    }
    const _p$11 = "click";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_element, "addEventListener", [_p$11, v_callback]);
    return v_element;
  };
  v_button.val = _p$8;
  const _p$9 = (v_id) => {
    v_updating.val = v_id;
    v_updating.val;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_form.val, "reset", []);
    const v_named = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form.val, "elements"), "siteName");
    _M0FP36vectie14moontown_2dweb6bridge3put(v_named, "disabled", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_id]));
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_id);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_named, "required", _p$10);
    const _tmp$2 = v_select.val;
    const _p$11 = "name-field";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$11]), "hidden", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_id]));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_form.val, "hidden", false);
    const _tmp$3 = v_form.val;
    const _p$12 = "nearest";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$12 }], 1))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge5truth(v_id) ? _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form.val, "elements"), "siteZip") : v_named, "focus", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_open_upload.val = _p$9;
  const _p$10 = (v_site, v_revision) => {
    const _tmp$2 = v_work.val;
    const _p$11 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _tmp$3 = v_api.val;
      const _p$12 = "/";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$12, _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "id"));
      const _p$13 = "/preview";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$13);
      const _p$14 = "POST";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "method", _1: _p$14 }, { _0: "body", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_revision, "id") }], 2))]);
      let _tmp$6;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$6 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2418State__0(_cont_param));
          let _tmp$7;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$7 = _ok._0;
          } else {
            const _err$2 = _bind$5;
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
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$7 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$8 = _tmp$7;
      if (_tmp$8.$tag === 1) {
        const _Some = _tmp$8;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS901(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2418State__0(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$11]);
  };
  v_preview.val = _p$10;
  const _p$11 = (v_site, v_revision, v_rollback) => {
    const v_action = _M0FP36vectie14moontown_2dweb6bridge5truth(v_rollback) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "rollback") : _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "publish");
    const _tmp$2 = v_select.val;
    const _p$12 = "confirm-title";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$12]), "textContent", v_action);
    const _tmp$3 = v_select.val;
    const _p$13 = "confirm-button";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$13]), "textContent", v_action);
    const _tmp$4 = v_select.val;
    const _p$14 = "confirm-message";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$14]);
    let _tmp$6;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_rollback)) {
      const _tmp$7 = v_choose.val;
      const _p$15 = "公网链接将切回这个版本。";
      const _p$16 = "The public URL will serve this earlier version.";
      _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$15, _p$16]);
    } else {
      const _tmp$7 = v_choose.val;
      const _p$15 = "发布后，知道网址的人都能打开这个版本。";
      const _p$16 = "Anyone with the public URL can open this version.";
      _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$15, _p$16]);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "textContent", _tmp$6);
    const _tmp$7 = v_dialog.val;
    const _p$15 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "returnValue", _p$15);
    const _tmp$8 = v_dialog.val;
    const _p$16 = "close";
    const _p$17 = () => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "returnValue");
      const _p$18 = "confirm";
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$18);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$10 = v_work.val;
      const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
        const _tmp$11 = v_api.val;
        const _p$21 = "/";
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$21, _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "id"));
        const _p$22 = "/publish";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$12, _p$22);
        const _p$23 = "POST";
        const _tmp$14 = { _0: "method", _1: _p$23 };
        const _p$24 = "application/json";
        const _tmp$15 = { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$24 }], 1)) };
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "revision", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_revision, "id") }, { _0: "expected", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "published") }], 2))]);
        let _tmp$16;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$16 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [_tmp$13, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, { _0: "body", _1: _tmp$16 }], 3))]);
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
            const _bind$6 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2558State__0(_cont_param, v_labels, v_message, v_upsert, v_rollback));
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
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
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
          return _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS902(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2558State__0(_payload, v_labels, v_message, v_upsert, v_rollback));
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      });
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$20]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "addEventListener", [_p$16, _p$17, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "once", _1: true }], 1))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "showModal", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_confirm_publish.val = _p$11;
  const _p$12 = (v_site) => {
    const _tmp$2 = v_sites.val;
    const _p$13 = (v_record) => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_record, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "id"));
      return _p$14;
    };
    const v_index = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "findIndex", [_p$13]);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 0, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sites.val, "unshift", [v_site]);
    } else {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sites.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index), v_site);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_render.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_upsert.val = _p$12;
  const _p$13 = (v_site, v_revision, v_number, v_latest) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$14 = "li";
    const v_item = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$14]);
    const _p$15 = "release";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_item, "className", _p$15);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "span";
    const v_metadata = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$16]);
    const _p$17 = "release-label";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_metadata, "className", _p$17);
    const _p$18 = "v";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_metadata, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_p$18, v_number));
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "published"), _M0FP36vectie14moontown_2dweb6bridge3get(v_revision, "id"));
    const v_is_live = _p$19;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_is_live)) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$20 = "small";
      const v_badge = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$20]);
      const _p$21 = "current";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_badge, "className", _p$21);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_badge, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "published"));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_metadata, "append", [v_badge]);
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$20 = "div";
    const v_actions = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$20]);
    const _p$21 = "actions";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_actions, "className", _p$21);
    const _tmp$5 = v_button.val;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "preview");
    const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_preview.val, [v_site, v_revision]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_tmp$6, _p$22])]);
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_is_live);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "revisions");
      const _p$24 = (v_item$2) => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "published"));
        return _p$25;
      };
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "findIndex", [_p$24]), v_number, ">=");
      const v_rollback = _p$25;
      const _tmp$8 = v_button.val;
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge5truth(v_rollback) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "rollback") : _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "publish");
      const _p$26 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_confirm_publish.val, [v_site, v_revision, v_rollback]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_actions, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _p$26, v_latest])]);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_item, "append", [v_metadata, v_actions]);
    return v_item;
  };
  v_release.val = _p$13;
  const _p$14 = (v_site) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$15 = "article";
    const v_article = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$15]);
    const _p$16 = "site";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_article, "className", _p$16);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$17 = "div";
    const v_head = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$17]);
    const _p$18 = "site-head";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_head, "className", _p$18);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$19 = "div";
    const v_identity = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$19]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$20 = "h2";
    const v_name = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "createElement", [_p$20]);
    const _p$21 = "site-";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_name, "id", _M0FP36vectie14moontown_2dweb6bridge3add(_p$21, _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "id")));
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_name, "tabIndex", _p$22);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_name, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "name"));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_identity, "append", [v_name]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "url"))) {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$23 = "div";
      const v_live = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "createElement", [_p$23]);
      const _p$24 = "site-public";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_live, "className", _p$24);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$25 = "span";
      const v_version = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "createElement", [_p$25]);
      const _p$26 = "current";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_version, "className", _p$26);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "published");
      const _p$27 = " v";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$27);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "revisions");
      const _p$28 = (v_item) => {
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "published"));
        return _p$29;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(v_version, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "findIndex", [_p$28]), 1)));
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$29 = "a";
      const v_link = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "createElement", [_p$29]);
      const _p$30 = "site-link";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "className", _p$30);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "href", _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "url"));
      const _p$31 = "_blank";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "target", _p$31);
      const _p$32 = "noopener noreferrer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "rel", _p$32);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_link, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "openSite"));
      const _tmp$12 = v_button.val;
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "copyLink");
      const _p$33 = () => {
        const _tmp$14 = v_work.val;
        const _p$34 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
          const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("navigator"), "clipboard"), "writeText", [_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "url")]);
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
              const _bind$5 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2738State__0(_cont_param, v_labels, v_message));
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
            return _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS903(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2738State__0(_payload, v_labels, v_message));
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        });
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$34]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const v_copy = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _p$33]);
      const _p$34 = "copy-link";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_copy, "className", _p$34);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_copy, "title", _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "copyLink"));
      const _p$35 = "aria-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_copy, "setAttribute", [_p$35, _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "copyLink")]);
      const _p$36 = "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2\"/></svg>";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_copy, "innerHTML", _p$36);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_live, "append", [v_version, v_link, v_copy]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_identity, "append", [v_live]);
    }
    const _tmp$6 = v_button.val;
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "update");
    const _p$23 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_upload.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "id")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_head, "append", [v_identity, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$7, _p$23])]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "ol";
    const v_latest = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "createElement", [_p$24]);
    const _p$25 = "releases";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_latest, "className", _p$25);
    const v_count = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "revisions"), "length");
    const _tmp$9 = v_release.val;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_site, "revisions");
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_count) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_latest, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_site, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$10, _M0FP36vectie14moontown_2dweb6bridge4text(_p$26)), v_count, true])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_article, "append", [v_head, v_latest]);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_count, 1, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$28 = "details";
      const v_details = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "createElement", [_p$28]);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$29 = "summary";
      const v_label = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "createElement", [_p$29]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_label, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "versions"));
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$30 = "ol";
      const v_history = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "createElement", [_p$30]);
      const _p$31 = "releases";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_history, "className", _p$31);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_count) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
      let v_index = _p$32;
      let first_10436 = true;
      while (true) {
        if (first_10436) {
          first_10436 = false;
        } else {
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          v_index = _p$33;
          v_index;
        }
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 0, ">=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
          break;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_history, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_release.val, [v_site, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_site, "revisions"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1), false])]);
        continue;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_details, "append", [v_label, v_history]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_article, "append", [v_details]);
    }
    return v_article;
  };
  v_listing.val = _p$14;
  const _p$15 = () => {
    const _tmp$2 = v_new_button.val;
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_ready.val);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "hidden", _p$16);
    const _tmp$3 = v_sites_panel.val;
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_sites.val, "length"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$17);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_sites_panel.val, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sites.val, "map", [v_listing.val])])]));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_render.val = _p$15;
  const _p$16 = "zh-CN";
  const v_locale = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$16);
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("localStorage");
    const _p$17 = "lunanexa.locale";
    v_locale.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getItem", [_p$17]), () => v_locale.val);
    v_locale.val;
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
  }
  const _tmp$2 = v_locale.val;
  const _p$17 = "en";
  const v_english = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "startsWith", [_p$17]);
  const _p$18 = (v_zh, v_en) => _M0FP36vectie14moontown_2dweb6bridge5truth(v_english) ? v_en : v_zh;
  v_choose.val = _p$18;
  const _tmp$3 = v_choose.val;
  const _p$19 = "算力门户";
  const _p$20 = "Compute portal";
  const _tmp$4 = { _0: "portal", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$19, _p$20]) };
  const _tmp$5 = v_choose.val;
  const _p$21 = "我的服务";
  const _p$22 = "My services";
  const _tmp$6 = { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$21, _p$22]) };
  const _tmp$7 = v_choose.val;
  const _p$23 = "新建网站";
  const _p$24 = "New website";
  const _tmp$8 = { _0: "new", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$23, _p$24]) };
  const _tmp$9 = v_choose.val;
  const _p$25 = "网站名称";
  const _p$26 = "Website name";
  const _tmp$10 = { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$25, _p$26]) };
  const _tmp$11 = v_choose.val;
  const _p$27 = "网站 ZIP";
  const _p$28 = "Website ZIP";
  const _tmp$12 = { _0: "zip", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$27, _p$28]) };
  const _tmp$13 = v_choose.val;
  const _p$29 = "上限 12 MB，ZIP 根目录需包含 index.html。";
  const _p$30 = "Up to 12 MB. Include an index.html at the root.";
  const _tmp$14 = { _0: "zipHelp", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$29, _p$30]) };
  const _tmp$15 = v_choose.val;
  const _p$31 = "取消";
  const _p$32 = "Cancel";
  const _tmp$16 = { _0: "cancel", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$31, _p$32]) };
  const _tmp$17 = v_choose.val;
  const _p$33 = "上传";
  const _p$34 = "Upload";
  const _tmp$18 = { _0: "upload", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$33, _p$34]) };
  const _tmp$19 = v_choose.val;
  const _p$35 = "上传新版";
  const _p$36 = "Upload new version";
  const _tmp$20 = { _0: "update", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$35, _p$36]) };
  const _tmp$21 = v_choose.val;
  const _p$37 = "预览";
  const _p$38 = "Preview";
  const _tmp$22 = { _0: "preview", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$37, _p$38]) };
  const _tmp$23 = v_choose.val;
  const _p$39 = "线上版本";
  const _p$40 = "Live";
  const _tmp$24 = { _0: "published", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$39, _p$40]) };
  const _tmp$25 = v_choose.val;
  const _p$41 = "打开公网网站";
  const _p$42 = "Open public site";
  const _tmp$26 = { _0: "openSite", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$41, _p$42]) };
  const _tmp$27 = v_choose.val;
  const _p$43 = "复制公网链接";
  const _p$44 = "Copy public link";
  const _tmp$28 = { _0: "copyLink", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$43, _p$44]) };
  const _tmp$29 = v_choose.val;
  const _p$45 = "已复制公网链接。";
  const _p$46 = "Public link copied.";
  const _tmp$30 = { _0: "copied", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$45, _p$46]) };
  const _tmp$31 = v_choose.val;
  const _p$47 = "发布";
  const _p$48 = "Publish";
  const _tmp$32 = { _0: "publish", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$47, _p$48]) };
  const _tmp$33 = v_choose.val;
  const _p$49 = "回滚";
  const _p$50 = "Roll back";
  const _tmp$34 = { _0: "rollback", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$49, _p$50]) };
  const _tmp$35 = v_choose.val;
  const _p$51 = "历史版本";
  const _p$52 = "Version history";
  const _tmp$36 = { _0: "versions", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$51, _p$52]) };
  const _tmp$37 = v_choose.val;
  const _p$53 = "正在加载…";
  const _p$54 = "Loading…";
  const _tmp$38 = { _0: "loading", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$53, _p$54]) };
  const _tmp$39 = v_choose.val;
  const _p$55 = "正在上传并检查 ZIP…";
  const _p$56 = "Uploading and checking ZIP…";
  const _tmp$40 = { _0: "uploading", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$55, _p$56]) };
  const _tmp$41 = v_choose.val;
  const _p$57 = "还没有网站。";
  const _p$58 = "No websites yet.";
  const _tmp$42 = { _0: "empty", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$57, _p$58]) };
  const _tmp$43 = v_choose.val;
  const _p$59 = "登录后管理你的网站。";
  const _p$60 = "Sign in to manage your websites.";
  const _tmp$44 = { _0: "signIn", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$59, _p$60]) };
  const _tmp$45 = v_choose.val;
  const _p$61 = "登录";
  const _p$62 = "Sign in";
  const _tmp$46 = { _0: "openSignIn", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$61, _p$62]) };
  const _tmp$47 = v_choose.val;
  const _p$63 = "重试";
  const _p$64 = "Retry";
  const _tmp$48 = { _0: "retry", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_p$63, _p$64]) };
  const _tmp$49 = v_choose.val;
  const _p$65 = "已更新网站列表。";
  const _p$66 = "Website list updated.";
  const _tmp$50 = { _0: "refreshed", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$65, _p$66]) };
  const _tmp$51 = v_choose.val;
  const _p$67 = "版本已上传，可以预览。";
  const _p$68 = "Version uploaded and ready to preview.";
  const _tmp$52 = { _0: "saved", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$67, _p$68]) };
  const _tmp$53 = v_choose.val;
  const _p$69 = "网站已发布。";
  const _p$70 = "Website published.";
  const _tmp$54 = { _0: "live", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$69, _p$70]) };
  const _tmp$55 = v_choose.val;
  const _p$71 = "已回滚。";
  const _p$72 = "Version restored.";
  const _tmp$56 = { _0: "restored", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_p$71, _p$72]) };
  const _tmp$57 = v_choose.val;
  const _p$73 = "网站";
  const _p$74 = "Websites";
  v_labels.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$6, _tmp$8, _tmp$10, _tmp$12, _tmp$14, _tmp$16, _tmp$18, _tmp$20, _tmp$22, _tmp$24, _tmp$26, _tmp$28, _tmp$30, _tmp$32, _tmp$34, _tmp$36, _tmp$38, _tmp$40, _tmp$42, _tmp$44, _tmp$46, _tmp$48, _tmp$50, _tmp$52, _tmp$54, _tmp$56, { _0: "sites", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$73, _p$74]) }], 28));
  const _tmp$58 = v_choose.val;
  const _p$75 = "无法读取这个 ZIP。请重新压缩网站文件。";
  const _p$76 = "This ZIP could not be read. Recreate the archive.";
  const _tmp$59 = { _0: "invalid_zip", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [_p$75, _p$76]) };
  const _tmp$60 = v_choose.val;
  const _p$77 = "ZIP 内有重复或不支持的文件路径。";
  const _p$78 = "The ZIP has duplicate or unsupported file paths.";
  const _tmp$61 = { _0: "invalid_zip_path", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [_p$77, _p$78]) };
  const _tmp$62 = v_choose.val;
  const _p$79 = "ZIP 根目录缺少 index.html。请压缩网站文件本身。";
  const _p$80 = "Add index.html at the ZIP root and try again.";
  const _tmp$63 = { _0: "missing_index", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [_p$79, _p$80]) };
  const _tmp$64 = v_choose.val;
  const _p$81 = "请选择不超过 12 MB 的 ZIP。";
  const _p$82 = "Choose a ZIP up to 12 MB.";
  const _tmp$65 = { _0: "invalid_body_size", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [_p$81, _p$82]) };
  const _tmp$66 = v_choose.val;
  const _p$83 = "请输入 1–64 字的网站名称。";
  const _p$84 = "Enter a website name of 1–64 characters.";
  const _tmp$67 = { _0: "invalid_name", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [_p$83, _p$84]) };
  const _tmp$68 = v_choose.val;
  const _p$85 = "线上版本已变更。请刷新后再发布。";
  const _p$86 = "The live version changed. Refresh before publishing.";
  const _tmp$69 = { _0: "version_changed", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$68, [_p$85, _p$86]) };
  const _tmp$70 = v_choose.val;
  const _p$87 = "已有同名网站。请在该网站上传新版。";
  const _p$88 = "A website already uses this name. Upload a new version there.";
  const _tmp$71 = { _0: "site_name_exists", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [_p$87, _p$88]) };
  const _tmp$72 = v_choose.val;
  const _p$89 = "找不到这个版本。请刷新网站列表。";
  const _p$90 = "This version is unavailable. Refresh the website list.";
  const _tmp$73 = { _0: "not_found", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$72, [_p$89, _p$90]) };
  const _tmp$74 = v_choose.val;
  const _p$91 = "网站数已达上限（8 个）。";
  const _p$92 = "You have reached the 8-website limit.";
  const _tmp$75 = { _0: "site_limit", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$74, [_p$91, _p$92]) };
  const _tmp$76 = v_choose.val;
  const _p$93 = "此网站已达到 10 个版本的上限。";
  const _p$94 = "This website has reached its 10-version limit.";
  const _tmp$77 = { _0: "version_limit", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [_p$93, _p$94]) };
  const _tmp$78 = v_choose.val;
  const _p$95 = "公共网站存储已满。";
  const _p$96 = "Website storage is full.";
  const _tmp$79 = { _0: "storage_limit", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [_p$95, _p$96]) };
  const _tmp$80 = v_choose.val;
  const _p$97 = "发布服务正忙，请稍后重试。";
  const _p$98 = "The publisher is busy. Try again shortly.";
  const _tmp$81 = { _0: "busy", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [_p$97, _p$98]) };
  const _tmp$82 = v_choose.val;
  const _p$99 = "发布服务暂时不可用，请重试。";
  const _p$100 = "The publisher is temporarily unavailable. Try again.";
  v_errors.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$59, _tmp$61, _tmp$63, _tmp$65, _tmp$67, _tmp$69, _tmp$71, _tmp$73, _tmp$75, _tmp$77, _tmp$79, _tmp$81, { _0: "unavailable", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [_p$99, _p$100]) }], 13));
  const _p$101 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
  v_select.val = _p$101;
  const _tmp$83 = v_select.val;
  const _p$102 = "status";
  v_status.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$102]);
  const _tmp$84 = v_select.val;
  const _p$103 = "error";
  v_error.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$84, [_p$103]);
  const _tmp$85 = v_select.val;
  const _p$104 = "recovery";
  v_recovery.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [_p$104]);
  const _tmp$86 = v_select.val;
  const _p$105 = "sites";
  v_sites_panel.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_p$105]);
  const _tmp$87 = v_select.val;
  const _p$106 = "upload";
  v_form.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$87, [_p$106]);
  const _tmp$88 = v_select.val;
  const _p$107 = "new";
  v_new_button.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [_p$107]);
  const _tmp$89 = v_select.val;
  const _p$108 = "confirmation";
  v_dialog.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$89, [_p$108]);
  v_sites.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  const _p$109 = "";
  v_updating.val = _p$109;
  v_busy.val = false;
  v_ready.val = false;
  const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement");
  let _tmp$91;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_english)) {
    const _p$110 = "en";
    _tmp$91 = _p$110;
  } else {
    const _p$110 = "zh-CN";
    _tmp$91 = _p$110;
  }
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$90, "lang", _tmp$91);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "title", _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "title"));
  const _tmp$92 = v_sites_panel.val;
  const _p$110 = "aria-label";
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$92, "setAttribute", [_p$110, _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "sites")]);
  const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$111 = "[data-label]";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$93, "querySelectorAll", [_p$111]));
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$94 = 0;
  while (true) {
    const _ = _tmp$94;
    if (_ < _bind$5) {
      const item_3301 = _bind$6[_];
      _M0FP36vectie14moontown_2dweb6bridge3put(item_3301, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3301, "dataset"), "label"))));
      _tmp$94 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$95 = v_new_button.val;
  const _p$112 = "click";
  const _p$113 = () => {
    const _tmp$96 = v_open_upload.val;
    const _p$114 = "";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$96, [_p$114]);
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$95, "addEventListener", [_p$112, _p$113]);
  const _tmp$96 = v_select.val;
  const _p$114 = "cancel";
  const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$96, [_p$114]);
  const _p$115 = "click";
  const _p$116 = () => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_form.val, "hidden", true);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_new_button.val, "focus", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$97, "addEventListener", [_p$115, _p$116]);
  const _tmp$98 = v_form.val;
  const _p$117 = "submit";
  const _p$118 = (v_event) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
    const v_file = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form.val, "elements"), "siteZip"), "files"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$119 = "application/zip";
    const v_headers = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "Content-Type", _1: _p$119 }], 1));
    const _p$120 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_updating.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$120)) {
      const _p$121 = "X-Site-Name";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_headers, _M0FP36vectie14moontown_2dweb6bridge4text(_p$121), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_form.val, "elements"), "siteName"), "value"), "trim", [])]));
    }
    let v_target;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_updating.val)) {
      const _p$121 = "/";
      const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$121, v_updating.val);
      const _p$122 = "/upload";
      v_target = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$99, _p$122);
    } else {
      const _p$121 = "";
      v_target = _p$121;
    }
    const _tmp$99 = v_work.val;
    const _p$121 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$122 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_file, "size"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$122, () => {
        const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge3get(v_file, "size");
        const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(12) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$124 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$123) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$125 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$100, _p$124, ">");
        return _p$125;
      }))) {
        const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$123 = "invalid_body_size";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$100, [_p$123]);
        let _tmp$101;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$101 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$101);
        let _tmp$102;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$102 = _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$102));
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_message.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_labels.val, "uploading")]);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$100 = v_api.val;
      const _p$123 = "POST";
      const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$100, [v_target, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "method", _1: _p$123 }, { _0: "headers", _1: v_headers }, { _0: "body", _1: v_file }], 3))]);
      let _tmp$101;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$101 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$101, (_cont_param) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS904(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2898State__0(_cont_param, v_labels, v_form, v_message, v_upsert));
          let _tmp$102;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$102 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$103 = _tmp$102;
          if (_tmp$103.$tag === 1) {
            const _Some = _tmp$103;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$102;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$102 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$103 = _tmp$102;
      if (_tmp$103.$tag === 1) {
        const _Some = _tmp$103;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb12services__js10initializeN16_2aasync__driverS904(new _M0DTP36vectie14moontown_2dweb12services__js54_24vectie_2fmoontown_2dweb_2fservices__js_2einitializeL5StateS2898State__0(_payload, v_labels, v_form, v_message, v_upsert));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$99, [_p$121]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$98, "addEventListener", [_p$117, _p$118]);
  const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
  const _p$119 = "pageshow";
  const _p$120 = (v_event) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "persisted"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$99, "addEventListener", [_p$119, _p$120]);
  _M0FP36vectie14moontown_2dweb6bridge6invoke(v_refresh.val, []);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb12services__js10initialize({});
