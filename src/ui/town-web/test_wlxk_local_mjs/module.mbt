///|
/// src/ui/rabbita-town/scripts/test-wlxk-local.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let group_379 : @bridge.V = @bridge.checked_invoke(
      @bridge.checked_invoke(@bridge.get(bindings, "createRequire"), [
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
      [
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "env"),
            "PLAYWRIGHT_MODULE",
          ),
          () => @bridge.value("playwright"),
        ),
      ],
    )
    let v_chromium : @bridge.V = @bridge.get(group_379, "chromium")
    let v_assets : @bridge.V = @bridge.checked_construct(
      @bridge.global("URL"),
      [
        @bridge.value("../../landmark-studio/web/"),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ],
    )
    let v_html : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_construct(@bridge.global("URL"), [
          @bridge.value("wlxk.html"),
          v_assets,
        ]),
      ]),
    )
    let v_module : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "env"),
            "WLXK_RENDERER",
          ),
          () => {
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("vendor/moonrend-v1.js"),
              v_assets,
            ])
          },
        ),
      ]),
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
      v_html,
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "reviewedTour"), []),
      ),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
      @bridge.checked_call(v_html, "toString", [@bridge.value("utf8")]),
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("three@|three\\/addons|cdn\\.jsdelivr\\.net"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    let v_browser : @bridge.V = @bridge.resolve(
      @bridge.checked_call(v_chromium, "launch", [
        @bridge.object([
          ("channel", @bridge.value("chrome")),
          ("args", @bridge.list([@bridge.value("--enable-unsafe-swiftshader")])),
        ]),
      ]),
    )
    {
      let outcome = @bridge.attempt_async(() => {
        for
          item_919 in @bridge.entries(
            @bridge.list([
              @bridge.value("/wlxk"),
              @bridge.value("/wlxk/"),
              @bridge.value("/town/landmark-studio/wlxk.html"),
            ]),
          ) {
          let v_route : @bridge.V = item_919
          let v_page : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_browser, "newPage", [
              @bridge.object([
                (
                  "viewport",
                  @bridge.object([
                    ("width", @bridge.value(760)),
                    ("height", @bridge.value(500)),
                  ]),
                ),
                ("serviceWorkers", @bridge.value("block")),
              ]),
            ]),
          )
          let v_errors : @bridge.V = @bridge.list([])
          @bridge.checked_call(v_page, "on", [
            @bridge.value("pageerror"),
            @bridge.value((v_e : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_errors, "includes", [
                        @bridge.get(v_e, "stack"),
                      ]),
                    ),
                  ),
                ) {
                @bridge.call(v_errors, "push", [@bridge.get(v_e, "stack")])
                |> ignore
                @bridge.call(@bridge.global("console"), "error", [
                  @bridge.method_if(@bridge.get(v_e, "stack"), "slice", [
                    @bridge.value(0),
                    @bridge.value(500),
                  ]),
                ])
                |> ignore
              }
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.checked_call(v_page, "on", [
            @bridge.value("console"),
            @bridge.value((v_msg : @bridge.V) => {
              if @bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value(
                        "GL_INVALID|WebGL: INVALID|shader:|GL_OUT_OF_MEMORY",
                      ),
                      @bridge.value(""),
                    ]),
                    "test",
                    [@bridge.call(v_msg, "text", [])],
                  ),
                ) {
                @bridge.call(v_errors, "push", [@bridge.call(v_msg, "text", [])])
                |> ignore
              }
              @bridge.missing
            }),
          ])
          |> ignore
          let mut v_renderer_requests : @bridge.V = @bridge.value(0)
          @bridge.resolve(
            @bridge.checked_call(v_page, "route", [
              @bridge.value("**/*"),
              @bridge.value((v_r : @bridge.V) => {
                let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
                v_url.val = @bridge.construct(@bridge.global("URL"), [
                  @bridge.call(@bridge.call(v_r, "request", []), "url", []),
                ])
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_url.val, "origin"),
                        @bridge.value("https://moontown.invalid"),
                      ),
                    ),
                  ) {
                  @bridge.call(v_errors, "push", [
                    @bridge.add(
                      @bridge.value("Unexpected remote asset "),
                      @bridge.get(v_url.val, "origin"),
                    ),
                  ])
                  |> ignore
                  return @bridge.call(v_r, "abort", [])
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_url.val, "pathname"), v_route),
                    ),
                  ) {
                  return @bridge.call(v_r, "fulfill", [
                    @bridge.object([
                      ("contentType", @bridge.value("text/html")),
                      ("body", v_html),
                    ]),
                  ])
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_url.val, "pathname"),
                        @bridge.value(
                          "/town/landmark-studio/vendor/moonrend-v1.js",
                        ),
                      ),
                    ),
                  ) {
                  ({
                    let prior = v_renderer_requests
                    ({
                      v_renderer_requests = @bridge.add(
                        v_renderer_requests,
                        @bridge.value(1),
                      )
                      v_renderer_requests
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  return @bridge.call(v_r, "fulfill", [
                    @bridge.object([
                      ("contentType", @bridge.value("text/javascript")),
                      ("body", v_module),
                    ]),
                  ])
                }
                return @bridge.call(v_r, "fulfill", [
                  @bridge.object([
                    ("status", @bridge.value(503)),
                    ("json", @bridge.object([("ok", @bridge.value(false))])),
                  ]),
                ])
              }),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_page, "goto", [
              @bridge.add(@bridge.value("https://moontown.invalid"), v_route),
              @bridge.object([("waitUntil", @bridge.value("domcontentloaded"))]),
            ]),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            v_errors,
            @bridge.list([]),
          ])
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(v_page, "waitForFunction", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
              @bridge.null_value,
              @bridge.object([("timeout", @bridge.value(15000))]),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#loading"),
              ]),
              "waitFor",
              [@bridge.object([("state", @bridge.value("hidden"))])],
            ),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            v_renderer_requests,
            @bridge.value(1),
          ])
          |> ignore
          let v_scene : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_page, "evaluate", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
            ]),
          )
          @bridge.checked_call(@bridge.global("console"), "log", [
            v_route, v_scene,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_scene, "cars"),
                  @bridge.value(0),
                  ">",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_scene, "pointSets"),
                    @bridge.value(3),
                    ">=",
                  ),
                )
              },
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_scene, "menu"),
            @bridge.value("menu"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_scene, "gl"),
            @bridge.value(0),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_route, @bridge.value("/wlxk"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(v_page, "setViewportSize", [
                @bridge.object([
                  ("width", @bridge.value(900)),
                  ("height", @bridge.value(600)),
                ]),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#nameInput"),
                ]),
                "fill",
                [@bridge.value("本地漫游")],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#btnStart"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "waitForFunction", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#skipBtn"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "waitForFunction", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
                @bridge.null_value,
                @bridge.object([("timeout", @bridge.value(90000))]),
              ]),
            )
            |> ignore
            let v_before : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_page, "evaluate", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
              ]),
            )
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_page, "keyboard"), "down", [
                @bridge.value("w"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "waitForFunction", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
                v_before,
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_page, "keyboard"), "up", [
                @bridge.value("w"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "evaluate", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_page, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
                ]),
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.global("console"), "log", [
              @bridge.value(
                "Resized, skipped arrival, walked and advanced to midday",
              ),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "WLXK_LOCAL_IMAGE",
                ),
              ) {
              @bridge.resolve(
                @bridge.checked_call(v_page, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.get(
                        @bridge.get(@bridge.global("process"), "env"),
                        "WLXK_LOCAL_IMAGE",
                      ),
                    ),
                  ]),
                ]),
              )
              |> ignore
            }
            let v_bloom : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_page, "evaluate", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_bloom, "error"),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_bloom, "resources"),
              @bridge.value(0),
            ])
            |> ignore
            for item_3356 in @bridge.entries(@bridge.get(v_bloom, "values")) {
              let group_3366 : @bridge.V = item_3356
              let v_black : @bridge.V = @bridge.get(group_3366, "0")
              let v_edge : @bridge.V = @bridge.get(group_3366, "1")
              let v_white : @bridge.V = @bridge.get(group_3366, "2")
              @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(@bridge.equal(v_black, @bridge.value(0))),
                      () => {
                        @bridge.value(
                          @bridge.compare(v_edge, @bridge.value(0), ">"),
                        )
                      },
                    ),
                    () => @bridge.value(@bridge.compare(v_edge, v_white, "<")),
                  ),
                  () => {
                    @bridge.value(@bridge.equal(v_white, @bridge.value(255)))
                  },
                ),
              ])
              |> ignore
            }
            @bridge.checked_call(@bridge.global("console"), "log", [
              @bridge.value("Bloom samples before and after resize"),
              @bridge.get(v_bloom, "values"),
            ])
            |> ignore
          }
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            v_errors,
            @bridge.list([]),
          ])
          |> ignore
          @bridge.resolve(@bridge.checked_call(v_page, "close", [])) |> ignore
        }
        None
      })
      @bridge.resolve(@bridge.checked_call(v_browser, "close", [])) |> ignore
      match outcome {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => return @bridge.invalid(failure)
      }
    }
    @bridge.object([])
  })
}
