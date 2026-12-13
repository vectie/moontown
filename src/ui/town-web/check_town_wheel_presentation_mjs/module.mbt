///|
/// scripts/check-town-wheel-presentation.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let v_assert : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:assert/strict"),
  ])
  let group_214 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_214, "chromium")
  @bridge.call(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_browser : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_chromium, "launch", [
              @bridge.object([("channel", @bridge.value("chrome"))]),
            ]),
          )
          {
            let outcome = @bridge.attempt_async(() => {
              let v_p : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(3840)),
                        ("height", @bridge.value(2160)),
                      ]),
                    ),
                  ]),
                ]),
              )
              let v_errors : @bridge.V = @bridge.list([])
              @bridge.checked_call(v_p, "on", [
                @bridge.value("pageerror"),
                @bridge.value((v_e : @bridge.V) => {
                  @bridge.call(v_errors, "push", [@bridge.get(v_e, "message")])
                }),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "addInitScript", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                ]),
              )
              |> ignore
              let v_base : @bridge.V = @bridge.alternative(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "MOONTOWN_URL",
                ),
                () => @bridge.value("http://127.0.0.1:17881/"),
              )
              @bridge.resolve(
                @bridge.checked_call(v_p, "goto", [
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("?landmarks=review&district=guoxian"),
                      v_base,
                    ]),
                    "href",
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                ]),
              )
              |> ignore
              let v_point : @bridge.V = @bridge.object([
                ("x", @bridge.value(998)),
                ("y", @bridge.value(1144)),
              ])
              let v_before : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_p, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
                ]),
              )
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "move", [
                  @bridge.get(v_point, "x"),
                  @bridge.get(v_point, "y"),
                ]),
              )
              |> ignore
              let v_samples : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_p, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
                  v_point,
                ]),
              )
              @bridge.checked_call(v_assert, "ok", [
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_samples, "length"),
                      @bridge.value(5),
                      ">=",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.checked_construct(@bridge.global("Set"), [
                            @bridge.checked_call(v_samples, "map", [
                              @bridge.value((v_x : @bridge.V) => {
                                @bridge.get(v_x, "z")
                              }),
                            ]),
                          ]),
                          "size",
                        ),
                        @bridge.value(4),
                        ">=",
                      ),
                    )
                  },
                ),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.checked_call(v_samples, "every", [
                  @bridge.value((v_x : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(@bridge.get(v_x, "visible"), () => {
                            @bridge.get(v_x, "hit")
                          }),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(v_x, "err"),
                                @bridge.value(0.000001),
                                "<",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_x, "left"),
                              @bridge.value(0.05),
                              "<",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_x, "width"),
                            @bridge.value(0.05),
                            "<",
                          ),
                        )
                      },
                    )
                  }),
                ]),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_samples,
                ]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "wheel", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(140))),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
                ]),
              )
              |> ignore
              let v_after : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_p, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
                ]),
              )
              @bridge.checked_call(v_assert, "ok", [
                @bridge.checked_call(v_before, "every", [
                  @bridge.value((v_n : @bridge.V, v_i : @bridge.V) => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(v_n) -
                            @bridge.number(
                              @bridge.get(v_after, @bridge.text(v_i)),
                            ),
                          ),
                        ]),
                        @bridge.value(0.000001),
                        "<",
                      ),
                    )
                  }),
                ]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "emulateMedia", [
                  @bridge.object([("reducedMotion", @bridge.value("reduce"))]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "wheel", [
                  @bridge.value(0),
                  @bridge.value(140),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForTimeout", [@bridge.value(650)]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(
                  @bridge.checked_call(v_p, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
                  ]),
                ),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "goto", [
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("?view=living-room&frontier=1"),
                      v_base,
                    ]),
                    "href",
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "emulateMedia", [
                  @bridge.object([
                    ("reducedMotion", @bridge.value("no-preference")),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "wheel", [
                  @bridge.value(0),
                  @bridge.value(100),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(
                  @bridge.checked_call(v_p, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
                  ]),
                ),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(
                  @bridge.checked_call(v_p, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
                  ]),
                ),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "goto", [
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("?view=living-room&frontier=1&seed=29"),
                      v_base,
                    ]),
                    "href",
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe9"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "wheel", [
                  @bridge.value(0),
                  @bridge.value(80),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(
                  @bridge.checked_call(v_p, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe10"),
                  ]),
                ),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                v_errors,
                @bridge.list([]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value(
                  "4K wheel: cursor anchor, hit testing, reverse, reduced motion, registered frontier artwork and custom-world fallback passed.",
                ),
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
