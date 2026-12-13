///|
/// scripts/check-town-traffic-cache.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let v_assert : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:assert/strict"),
  ])
  let group_216 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_216, "chromium")
  @bridge.call(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_browser : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_chromium, "launch", [
              @bridge.object([
                (
                  "channel",
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.get(@bridge.global("process"), "env"),
                      "BROWSER_CHANNEL",
                    ),
                    () => @bridge.value("chrome"),
                  ),
                ),
              ]),
            ]),
          )
          {
            let outcome = @bridge.attempt_async(() => {
              let v_p : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", []),
              )
              let v_base : @bridge.V = @bridge.alternative(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "MOONTOWN_URL",
                ),
                () => @bridge.value("http://127.0.0.1:17881/"),
              )
              @bridge.resolve(
                @bridge.checked_call(v_p, "route", [
                  @bridge.value("**/town-motor-streets.json"),
                  @bridge.value((v_r : @bridge.V) => {
                    @bridge.call(v_r, "fulfill", [
                      @bridge.object([
                        (
                          "json",
                          @bridge.list([
                            @bridge.list([
                              @bridge.value(247),
                              @bridge.value(1),
                              @bridge.list([
                                @bridge.list([
                                  @bridge.value(99),
                                  @bridge.value(100),
                                ]),
                                @bridge.list([
                                  @bridge.value(105),
                                  @bridge.value(100),
                                ]),
                              ]),
                            ]),
                            @bridge.list([
                              @bridge.value(11),
                              @bridge.value(1),
                              @bridge.list([
                                @bridge.list([
                                  @bridge.value(100),
                                  @bridge.value(99),
                                ]),
                                @bridge.list([
                                  @bridge.value(100),
                                  @bridge.value(105),
                                ]),
                              ]),
                            ]),
                          ]),
                        ),
                      ]),
                    ])
                  }),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "goto", [
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("public-world.js"),
                      v_base,
                    ]),
                    "href",
                  ),
                ]),
              )
              |> ignore
              let v_result : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_p, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                  v_base,
                ]),
              )
              @bridge.checked_call(v_assert, "equal", [
                @bridge.get(v_result, "replay"),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.get(v_result, "stale"),
                @bridge.value(false),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.get(v_result, "independent"),
                @bridge.value(1),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                @bridge.get(v_result, "covered"),
                @bridge.list([
                  @bridge.value(52),
                  @bridge.value(108),
                  @bridge.value(66),
                  @bridge.value(255),
                ]),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_result, "edgePixels"),
                        @bridge.value(16),
                        "<=",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_result, "error"),
                          @bridge.value(24),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_result, "moving"),
                        @bridge.value(2),
                        ">",
                      ),
                    )
                  },
                ),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_result,
                ]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [v_result])
              |> ignore
              let v_sparse : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_p, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                  v_base,
                ]),
              )
              @bridge.checked_call(v_assert, "ok", [
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_sparse, "error"),
                      @bridge.value(2),
                      "<=",
                    ),
                  ),
                  () => @bridge.get(v_sparse, "rejected"),
                ),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_sparse,
                ]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value(
                  "overlapping street traffic and translucent occluders",
                ),
                v_sparse,
              ])
              |> ignore
              None
            })
            @bridge.resolve(@bridge.checked_call(v_browser, "close", []))
            |> ignore
            match outcome {
              Ok(_) => ()
              Err(cause) => @bridge.throw_error(cause) |> ignore
            }
          }
          @bridge.missing
        })
      }),
      [],
    ),
    "catch",
    [
      @bridge.value((v_e : @bridge.V) => {
        @bridge.call(@bridge.global("console"), "error", [v_e]) |> ignore
        @bridge.put(@bridge.global("process"), "exitCode", @bridge.value(1))
        |> ignore
        @bridge.missing
      }),
    ],
  )
  |> ignore
  @bridge.object([])
}
