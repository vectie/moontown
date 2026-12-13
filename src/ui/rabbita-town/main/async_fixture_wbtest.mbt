///|
#external
priv type TownAsyncFixtureTicket

///|
fn town_async_fixture_ticket() -> TownAsyncFixtureTicket {
  @bridge.invoke(
    @bridge.value(() => {
      let v_key : @bridge.V = @bridge.value("__moontownAsyncFixtureQueue")
      let v_queue : @bridge.V = @bridge.alternative(
        @bridge.get(@bridge.global("globalThis"), @bridge.text(v_key)),
        () => {
          @bridge.put(
            @bridge.global("globalThis"),
            @bridge.text(v_key),
            @bridge.object([
              ("tail", @bridge.call(@bridge.global("Promise"), "resolve", [])),
              ("registered", @bridge.value(0)),
              ("completed", @bridge.value(0)),
            ]),
          )
        },
      )
      let v_ready : @bridge.V = @bridge.get(v_queue, "tail")
      let mut v_release : @bridge.V = @bridge.missing
      @bridge.put(
        v_queue,
        "tail",
        @bridge.construct(@bridge.global("Promise"), [
          @bridge.value((v_resolve : @bridge.V) => {
            ({
              v_release = v_resolve
              v_release
            })
            |> ignore
            @bridge.missing
          }),
        ]),
      )
      |> ignore
      ({
        let prior = @bridge.get(v_queue, "registered")
        @bridge.put(
          v_queue,
          "registered",
          @bridge.add(@bridge.get(v_queue, "registered"), @bridge.value(1)),
        )
        |> ignore
        prior
      })
      |> ignore
      let mut v_released : @bridge.V = @bridge.value(false)
      return @bridge.object([
        ("ready", v_ready),
        (
          "release",
          @bridge.value(() => {
            if @bridge.truth(v_released) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value("Async fixture released twice"),
                ]),
              )
            }
            ({
              v_released = @bridge.value(true)
              v_released
            })
            |> ignore
            ({
              let prior = @bridge.get(v_queue, "completed")
              @bridge.put(
                v_queue,
                "completed",
                @bridge.add(@bridge.get(v_queue, "completed"), @bridge.value(1)),
              )
              |> ignore
              prior
            })
            |> ignore
            @bridge.invoke(v_release, []) |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_queue, "completed"),
                    @bridge.get(v_queue, "registered"),
                  ),
                ),
              ) {
              @bridge.call(@bridge.global("console"), "log", [
                @bridge.add(
                  @bridge.value("TOWN_ASYNC_TESTS_COMPLETE="),
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.object([
                      ("registered", @bridge.get(v_queue, "registered")),
                      ("completed", @bridge.get(v_queue, "completed")),
                    ]),
                  ]),
                ),
              ])
              |> ignore
              @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_key))
              |> ignore
            }
            @bridge.missing
          }),
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn TownAsyncFixtureTicket::ready(
  self : TownAsyncFixtureTicket,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_ticket : @bridge.V) => @bridge.get(v_ticket, "ready")),
    [@bridge.value(self)],
  ).cast()
}

///|
fn TownAsyncFixtureTicket::release(self : TownAsyncFixtureTicket) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_ticket : @bridge.V) => {
        @bridge.call(v_ticket, "release", [])
      }),
      [@bridge.value(self)],
    ),
  )
}

///|
// Keep a browser realm for the entire test process, as in a browser runner.
// Framework continuations can settle after an individual fixture is restored.
fn town_fixture_browser_base(loader : @js.Value) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_load : @bridge.V) => {
        if @bridge.truth(
            @bridge.get(@bridge.global("globalThis"), "__moontownBrowserBase"),
          ) {
          return @bridge.missing
        }
        let group_66 : @bridge.V = @bridge.invoke(v_load, [
          @bridge.value("jsdom"),
        ])
        let v__j_s_d_o_m : @bridge.V = @bridge.get(group_66, "JSDOM")
        let v_dom : @bridge.V = @bridge.construct(v__j_s_d_o_m, [
          @bridge.value("<!doctype html><html><body></body></html>"),
          @bridge.object([
            ("url", @bridge.value("http://localhost.test/")),
            ("pretendToBeVisual", @bridge.value(true)),
          ]),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownBrowserBase",
          v_dom,
        )
        |> ignore
        for
          item_253 in @bridge.entries(
            @bridge.list(
              @bridge.spread([
                @bridge.list([@bridge.value("window")]),
                @bridge.list([@bridge.value("document")]),
                @bridge.list([@bridge.value("navigator")]),
                @bridge.list([@bridge.value("location")]),
                @bridge.list([@bridge.value("history")]),
                @bridge.list([@bridge.value("Node")]),
                @bridge.list([@bridge.value("Element")]),
                @bridge.list([@bridge.value("HTMLElement")]),
                @bridge.list([@bridge.value("SVGElement")]),
                @bridge.list([@bridge.value("Event")]),
                @bridge.list([@bridge.value("MouseEvent")]),
                @bridge.list([@bridge.value("KeyboardEvent")]),
                @bridge.list([@bridge.value("CustomEvent")]),
                @bridge.list([@bridge.value("Text")]),
                @bridge.list([@bridge.value("DocumentFragment")]),
                @bridge.list([@bridge.value("MutationObserver")]),
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(
                    @bridge.call(
                      @bridge.global("Object"),
                      "getOwnPropertyNames",
                      [@bridge.get(v_dom, "window")],
                    ),
                    "filter",
                    [
                      @bridge.value((v_n : @bridge.V) => {
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("^(HTML|SVG).+Element$"),
                            @bridge.value(""),
                          ]),
                          "test",
                          [v_n],
                        )
                      }),
                    ],
                  ),
                ]),
              ]),
            ),
          ) {
          let v_name : @bridge.V = item_253
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            v_name,
            @bridge.object([
              ("configurable", @bridge.value(true)),
              ("writable", @bridge.value(true)),
              (
                "value",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_name, @bridge.value("window")),
                    ),
                  ) {
                  @bridge.get(v_dom, "window")
                } else {
                  @bridge.get(
                    @bridge.get(v_dom, "window"),
                    @bridge.text(v_name),
                  )
                },
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(loader)],
    ),
  )
}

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
