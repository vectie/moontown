///|
// Exercise the actual product FFI with local promises; never contact a server.
extern "js" fn request_bridge_deferred_regression(
  endpoint : String,
  submit : () -> @js.Promise[@js.Value],
) -> @js.Promise[@js.Value] =
  #| async (endpoint, submit) => {
  #|   const names = ["fetch", "__moontownRefreshRuntimeSnapshots"];
  #|   const originals = new Map(names.map(name => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
  #|   const install = (name, value) => Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
  #|   const check = (value, message) => { if (!value) throw new Error(message); };
  #|   let timer;
  #|   try {
  #|     let resolveHttp;
  #|     let requests = 0;
  #|     let refreshes = 0;
  #|     const accepted = JSON.stringify({ ok: true, request_id: "request-deferred", standing_goal_id: "goal-deferred" });
  #|     install("fetch", (url, options) => {
  #|       requests += 1;
  #|       check(url === endpoint, "endpoint changed");
  #|       check(options.method === "POST", "expected one POST");
  #|       const body = JSON.parse(options.body);
  #|       check(body.title === "Original" && body.cadence_ticks === "60", "submitted draft changed");
  #|       return new Promise(resolve => { resolveHttp = resolve; });
  #|     });
  #|     install("__moontownRefreshRuntimeSnapshots", () => {
  #|       refreshes += 1;
  #|       return new Promise(() => {}); // Intentionally unresolved secondary work.
  #|     });
  #|     let settled = false;
  #|     const response = submit();
  #|     response.then(() => { settled = true; });
  #|     await Promise.resolve();
  #|     await Promise.resolve();
  #|     check(!settled, "save settled before HTTP response");
  #|     check(requests === 1, "unexpected duplicate POST");
  #|     resolveHttp({ ok: true, text: async () => accepted });
  #|     const timeout = new Promise((_, reject) => {
  #|       timer = setTimeout(() => reject(new Error("received save response remained blocked on snapshot refresh")), 1000);
  #|     });
  #|     check(await Promise.race([response, timeout]) === accepted, "accepted response lost");
  #|     clearTimeout(timer);
  #|     check(refreshes === 1 && requests === 1, "refresh caused a duplicate save");
  #|     install("fetch", async () => ({ ok: true, text: async () => accepted }));
  #|     install("__moontownRefreshRuntimeSnapshots", async () => { throw new Error("refresh unavailable"); });
  #|     check(await submit() === accepted, "refresh rejection hid acceptance");
  #|     install("fetch", async () => { throw new Error("response lost"); });
  #|     const uncertain = JSON.parse(await submit());
  #|     check(uncertain.ok === false && uncertain.error.includes("response lost"), "transport uncertainty was hidden");
  #|     return "passed";
  #|   } finally {
  #|     clearTimeout(timer);
  #|     for (const [name, descriptor] of originals) {
  #|       if (descriptor) Object.defineProperty(globalThis, name, descriptor);
  #|       else delete globalThis[name];
  #|     }
  #|   }
  #| }

///|
async test "watch bridge waits for HTTP but never waits for secondary snapshot refresh" {
  town_test_async(async fn() {
    let result : String = serial_watch_bridge_fixture(() => {
        request_bridge_deferred_regression("./api/operator-requests", () => {
          submit_operator_request_json("Original", "Prompt", "book", "60", "85")
        })
      })
      .wait()
      .cast()
    assert_eq(result, "passed")
  })
}

///|
async test "book request confirms its real response independently of snapshot refresh" {
  town_test_async(async fn() {
    let result : String = serial_watch_bridge_fixture(() => {
        request_bridge_deferred_regression("./api/book-template-requests", () => {
          submit_book_template_request_json(
            "Original", "book", "Purpose", "https://example.org", "60", "",
          )
        })
      })
      .wait()
      .cast()
    assert_eq(result, "passed")
  })
}
