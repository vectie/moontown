///|
/// scripts/check-town-scene-frames.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let v_assert : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:assert/strict"),
  ])
  let group_217 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_217, "chromium")
  @bridge.call(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_browser : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_chromium, "launch", [
              @bridge.object([("channel", @bridge.value("chrome"))]),
            ]),
          )
          let v_base : @bridge.V = @bridge.alternative(
            @bridge.get(
              @bridge.get(@bridge.global("process"), "env"),
              "MOONTOWN_URL",
            ),
            () => @bridge.value("http://127.0.0.1:17881/"),
          )
          {
            let outcome = @bridge.attempt_async(() => {
              for
                item_444 in @bridge.entries(
                  @bridge.list([
                    @bridge.value("landmark-studio/index.html#center"),
                    @bridge.value("landmark-studio/interior.html"),
                    @bridge.value("landmark-studio/datacenter.html#board"),
                    @bridge.value("?layer=indoor&building=policy-hall"),
                  ]),
                ) {
                let v_path : @bridge.V = item_444
                let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
                let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
                let v_page : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_browser, "newPage", [
                    @bridge.object([
                      (
                        "viewport",
                        @bridge.object([
                          ("width", @bridge.value(1152)),
                          ("height", @bridge.value(720)),
                        ]),
                      ),
                    ]),
                  ]),
                )
                @bridge.resolve(
                  @bridge.checked_call(v_page, "addInitScript", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_page, "goto", [
                    @bridge.get(
                      @bridge.checked_construct(@bridge.global("URL"), [
                        v_path, v_base,
                      ]),
                      "href",
                    ),
                  ]),
                )
                |> ignore
                let v_view : @bridge.V = @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("[data-camera]"),
                  ]),
                  "first",
                  [],
                )
                @bridge.resolve(@bridge.checked_call(v_view, "waitFor", []))
                |> ignore
                let v_box : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(
                      @bridge.checked_call(v_page, "locator", [
                        @bridge.value("canvas:visible"),
                      ]),
                      "first",
                      [],
                    ),
                    "boundingBox",
                    [],
                  ),
                )
                v_x.val = @bridge.add(
                  @bridge.get(v_box, "x"),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_box, "width")) *
                    @bridge.number(@bridge.value(0.47)),
                  ),
                )
                v_y.val = @bridge.add(
                  @bridge.get(v_box, "y"),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_box, "height")) *
                    @bridge.number(@bridge.value(0.56)),
                  ),
                )
                @bridge.resolve(
                  @bridge.checked_call(@bridge.get(v_page, "mouse"), "move", [
                    v_x.val,
                    v_y.val,
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(@bridge.get(v_page, "mouse"), "down", []),
                )
                |> ignore
                let v_metering : @bridge.V = @bridge.checked_call(
                  v_view,
                  "evaluate",
                  [@bridge.get(@bridge.get(bindings, "probes"), "probe1")],
                )
                @bridge.resolve(
                  @bridge.checked_call(@bridge.get(v_page, "mouse"), "move", [
                    @bridge.add(v_x.val, @bridge.value(110)),
                    @bridge.add(v_y.val, @bridge.value(20)),
                    @bridge.object([("steps", @bridge.value(25))]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(@bridge.get(v_page, "mouse"), "up", []),
                )
                |> ignore
                let v_result : @bridge.V = @bridge.resolve(v_metering)
                @bridge.checked_call(v_assert, "equal", [
                  @bridge.get(v_result, "maximum"),
                  @bridge.value(1),
                  @bridge.add(
                    @bridge.add(v_path, @bridge.value(" ")),
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      v_result,
                    ]),
                  ),
                ])
                |> ignore
                @bridge.checked_call(v_assert, "ok", [
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_result, "changes"),
                      @bridge.value(2),
                      ">=",
                    ),
                  ),
                  @bridge.add(v_path, @bridge.value(" camera did not move")),
                ])
                |> ignore
                @bridge.checked_call(@bridge.global("console"), "log", [
                  v_path, v_result,
                ])
                |> ignore
                @bridge.resolve(@bridge.checked_call(v_page, "close", []))
                |> ignore
              }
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
      @bridge.value((v_error : @bridge.V) => {
        @bridge.call(@bridge.global("console"), "error", [v_error]) |> ignore
        @bridge.put(@bridge.global("process"), "exitCode", @bridge.value(1))
        |> ignore
        @bridge.missing
      }),
    ],
  )
  |> ignore
  @bridge.object([])
}
