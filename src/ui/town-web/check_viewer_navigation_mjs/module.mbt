///|
/// scripts/check-viewer-navigation.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_assert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_check : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_check_study : Ref[@bridge.V] = Ref(@bridge.missing)
  v_check.val = @bridge.value((
    v_page : @bridge.V,
    v_level : @bridge.V,
    v_context : @bridge.V,
    v_hash : @bridge.V,
  ) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(
              "#viewport[data-view=\"" + @bridge.text(v_level) + "\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [@bridge.value("#location")]),
            "textContent",
            [],
          ),
        ),
        v_context,
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value(
                "#levels [data-view=\"" + @bridge.text(v_level) + "\"]",
              ),
            ]),
            "getAttribute",
            [@bridge.value("aria-pressed")],
          ),
        ),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.checked_call(v_page, "url", []),
          ]),
          "hash",
        ),
        v_hash,
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_check_study.val = @bridge.value((v_view : @bridge.V, v_id : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value(
              "#viewport[data-study=\"" +
              @bridge.text(v_id) +
              "\"][data-camera]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value("button[data-study=\"" + @bridge.text(v_id) + "\"]"),
            ]),
            "getAttribute",
            [@bridge.value("aria-pressed")],
          ),
        ),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [@bridge.value("#viewport")]),
            "getAttribute",
            [@bridge.value("aria-pressed")],
          ),
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.missing
    })
  })
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  v_assert.val = @bridge.invoke(v_require, [@bridge.value("node:assert/strict")])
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
  let v_base : @bridge.V = @bridge.alternative(
    @bridge.get(
      @bridge.get(@bridge.global("process"), "env"),
      "VIEWER_STUDIO_URL",
    ),
    () => @bridge.value("http://127.0.0.1:17880/landmark-studio/"),
  )
  v_url.val = @bridge.get(
    @bridge.construct(@bridge.global("URL"), [
      @bridge.value("datacenter.html"),
      v_base,
    ]),
    "href",
  )
  let v_studio : @bridge.V = @bridge.get(
    @bridge.construct(@bridge.global("URL"), [
      @bridge.value("index.html"),
      v_base,
    ]),
    "href",
  )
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
              let v_page : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(1280)),
                        ("height", @bridge.value(800)),
                      ]),
                    ),
                    ("reducedMotion", @bridge.value("reduce")),
                  ]),
                ]),
              )
              let v_errors : @bridge.V = @bridge.list([])
              @bridge.checked_call(v_page, "on", [
                @bridge.value("pageerror"),
                @bridge.value((v_error : @bridge.V) => {
                  @bridge.call(v_errors, "push", [
                    @bridge.get(v_error, "message"),
                  ])
                }),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.add(v_url.val, @bridge.value("#hall")),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("hall"),
                  @bridge.value("01 号机房"),
                  @bridge.value("#hall"),
                ]),
              )
              |> ignore
              let v_devices : @bridge.V = @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("details.viewer-picker"),
                ]),
                "filter",
                [
                  @bridge.object([
                    (
                      "has",
                      @bridge.checked_call(v_page, "locator", [
                        @bridge.value("#entities"),
                      ]),
                    ),
                  ]),
                ],
              )
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_devices, "locator", [
                    @bridge.value("summary"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_devices, "locator", [
                    @bridge.value("[data-entity=B4]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#enter"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("rack"),
                  @bridge.value("01 号机房 / B4"),
                  @bridge.value("#rack/B4"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_devices, "locator", [
                    @bridge.value("[data-entity=U5]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#enter"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("server"),
                  @bridge.value("01 号机房 / B4 / U5–6"),
                  @bridge.value("#server/B4/U5"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#levels [data-view=board]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("board"),
                  @bridge.value("01 号机房 / B4 / U5–6 / PCB"),
                  @bridge.value("#board/B4/U5"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_page, "goBack", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("server"),
                  @bridge.value("01 号机房 / B4 / U5–6"),
                  @bridge.value("#server/B4/U5"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_page, "goBack", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("rack"),
                  @bridge.value("01 号机房 / B4"),
                  @bridge.value("#rack/B4"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_page, "goForward", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("server"),
                  @bridge.value("01 号机房 / B4 / U5–6"),
                  @bridge.value("#server/B4/U5"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_page, "goForward", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("board"),
                  @bridge.value("01 号机房 / B4 / U5–6 / PCB"),
                  @bridge.value("#board/B4/U5"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_page, "reload", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("board"),
                  @bridge.value("01 号机房 / B4 / U5–6 / PCB"),
                  @bridge.value("#board/B4/U5"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#open-stats"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#stats details.viewer-picker summary"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("#rack-table"),
                    ]),
                    "getByRole",
                    [
                      @bridge.value("button"),
                      @bridge.object([
                        ("name", @bridge.value("A2")),
                        ("exact", @bridge.value(true)),
                      ]),
                    ],
                  ),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("rack"),
                  @bridge.value("01 号机房 / A2"),
                  @bridge.value("#rack/A2"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("#stats"),
                    ]),
                    "isVisible",
                    [],
                  ),
                ),
                @bridge.value(false),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.add(v_url.val, @bridge.value("#board")),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("board"),
                  @bridge.value("01 号机房 / A1 / U3–4 / PCB"),
                  @bridge.value("#board"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.add(
                    v_url.val,
                    @bridge.value("#board/invalid/invalid"),
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_page,
                  @bridge.value("board"),
                  @bridge.value("01 号机房 / A1 / U3–4 / PCB"),
                  @bridge.value("#board/invalid/invalid"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "deepEqual", [
                v_errors,
                @bridge.list([]),
              ])
              |> ignore
              let v_mobile : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(390)),
                        ("height", @bridge.value(844)),
                      ]),
                    ),
                    ("isMobile", @bridge.value(true)),
                    ("hasTouch", @bridge.value(true)),
                    ("deviceScaleFactor", @bridge.value(2)),
                    ("reducedMotion", @bridge.value("reduce")),
                  ]),
                ]),
              )
              @bridge.resolve(
                @bridge.checked_call(v_mobile, "goto", [
                  @bridge.add(v_url.val, @bridge.value("#server/B4/U5")),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_mobile,
                  @bridge.value("server"),
                  @bridge.value("01 号机房 / B4 / U5–6"),
                  @bridge.value("#server/B4/U5"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(v_mobile, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                  ]),
                ),
                @bridge.value(390),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_mobile, "locator", [
                    @bridge.value("#levels [data-view=board]"),
                  ]),
                  "tap",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check.val, [
                  v_mobile,
                  @bridge.value("board"),
                  @bridge.value("01 号机房 / B4 / U5–6 / PCB"),
                  @bridge.value("#board/B4/U5"),
                ]),
              )
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value(
                  "Data center rack and slot links, report entry, Back/Forward, reload, and mobile navigation passed.",
                ),
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_mobile, "close", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.add(v_studio, @bridge.value("#center")),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check_study.val, [
                  v_page,
                  @bridge.value("center"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("button[data-study=vision]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check_study.val, [
                  v_page,
                  @bridge.value("vision"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.get(
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.checked_call(v_page, "url", []),
                  ]),
                  "hash",
                ),
                @bridge.value("#vision"),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("button[data-study=arch-bridge]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check_study.val, [
                  v_page,
                  @bridge.value("arch-bridge"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_page, "goBack", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check_study.val, [
                  v_page,
                  @bridge.value("vision"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_page, "goForward", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check_study.val, [
                  v_page,
                  @bridge.value("arch-bridge"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("button[data-view=top]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("button[data-view=top]"),
                    ]),
                    "getAttribute",
                    [@bridge.value("aria-pressed")],
                  ),
                ),
                @bridge.value("true"),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#scene"),
                  ]),
                  "press",
                  [@bridge.value("ArrowRight")],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("button[data-view=top]"),
                    ]),
                    "getAttribute",
                    [@bridge.value("aria-pressed")],
                  ),
                ),
                @bridge.value("false"),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "route", [
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^https:\\/\\/"),
                    @bridge.value(""),
                  ]),
                  @bridge.value((v_route : @bridge.V) => {
                    @bridge.call(v_route, "abort", [])
                  }),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#references"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              let v_source : @bridge.V = @bridge.checked_call(
                @bridge.checked_call(v_page, "getByRole", [
                  @bridge.value("link"),
                  @bridge.object([("name", @bridge.value("原始来源 ↗"))]),
                ]),
                "first",
                [],
              )
              @bridge.resolve(@bridge.checked_call(v_source, "waitFor", []))
              |> ignore
              @bridge.checked_call(v_assert.val, "match", [
                @bridge.resolve(
                  @bridge.checked_call(v_source, "getAttribute", [
                    @bridge.value("href"),
                  ]),
                ),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^https:\\/\\/"),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#close-references"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "deepEqual", [
                v_errors,
                @bridge.list([]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("navigation.json"),
                      v_base,
                    ]),
                    "href",
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "setContent", [
                  @bridge.value(
                    "<iframe src=\"" +
                    @bridge.text(v_studio) +
                    "#center\" width=\"1100\" height=\"690\"></iframe>",
                  ),
                ]),
              )
              |> ignore
              let v_frame : @bridge.V = @bridge.checked_call(
                v_page,
                "frameLocator",
                [@bridge.value("iframe")],
              )
              @bridge.resolve(
                @bridge.checked_invoke(v_check_study.val, [
                  v_frame,
                  @bridge.value("center"),
                ]),
              )
              |> ignore
              let v_entries : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_page, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                ]),
              )
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_frame, "locator", [
                    @bridge.value("button[data-study=vision]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check_study.val, [
                  v_frame,
                  @bridge.value("vision"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_frame, "locator", [
                    @bridge.value("#studio-home"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check_study.val, [
                  v_frame,
                  @bridge.value("center"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                  ]),
                ),
                v_entries,
              ])
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value(
                  "Architecture study Back/Forward, preset state, sources, and iframe history passed.",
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
