///|
#external
priv type TownAsyncFixtureTicket

///|
extern "js" fn town_async_fixture_ticket() -> TownAsyncFixtureTicket =
  #| () => {
  #|   const key = "__moontownAsyncFixtureQueue";
  #|   const queue = globalThis[key] || (globalThis[key] = {tail: Promise.resolve(), registered: 0, completed: 0});
  #|   const ready = queue.tail; let release;
  #|   queue.tail = new Promise(resolve => {release = resolve;}); queue.registered++;
  #|   let released = false;
  #|   return {ready, release() {
  #|     if (released) throw new Error("Async fixture released twice"); released = true;
  #|     queue.completed++; release();
  #|     if (queue.completed === queue.registered) {
  #|       console.log("TOWN_ASYNC_TESTS_COMPLETE=" + JSON.stringify({registered: queue.registered, completed: queue.completed}));
  #|       delete globalThis[key];
  #|     }
  #|   }};
  #| }

///|
extern "js" fn TownAsyncFixtureTicket::ready(
  self : TownAsyncFixtureTicket,
) -> @js.Promise[@js.Value] = "ticket => ticket.ready"

///|
extern "js" fn TownAsyncFixtureTicket::release(
  self : TownAsyncFixtureTicket,
) -> Unit = "ticket => ticket.release()"

///|
// Keep a browser realm for the entire test process, as in a browser runner.
// Framework continuations can settle after an individual fixture is restored.
extern "js" fn town_fixture_browser_base(loader : @js.Value) -> Unit =
  #| load => {
  #|   if (globalThis.__moontownBrowserBase) return;
  #|   const {JSDOM}=load('jsdom');
  #|   const dom=new JSDOM('<!doctype html><html><body></body></html>',{url:'http://localhost.test/',pretendToBeVisual:true});
  #|   globalThis.__moontownBrowserBase=dom;
  #|   for(const name of ['window','document','navigator','location','history','Node','Element','HTMLElement','SVGElement','Event','MouseEvent','KeyboardEvent','CustomEvent','Text','DocumentFragment','MutationObserver',...Object.getOwnPropertyNames(dom.window).filter(n=>/^(HTML|SVG).+Element$/.test(n))]) {
  #|     Object.defineProperty(globalThis,name,{configurable:true,writable:true,value:name==='window'?dom.window:dom.window[name]});
  #|   }
  #| }

///|
// These fixtures own process-global browser doubles. Defer them until the
// synchronous driver finishes, then run each unchanged async body in FIFO order.
// The framework's original async assertion/error handler remains in charge.
async fn town_test_async(op : async () -> Unit) -> Unit {
  let ticket = town_async_fixture_ticket()
  ignore(ticket.ready().wait())
  defer ticket.release()
  town_fixture_browser_base(test_dom_loader(test_dom_package_path()))
  op()
}
