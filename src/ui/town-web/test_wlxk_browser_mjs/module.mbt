///|
/// scripts/test-wlxk-browser.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let group_165 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => {
        @bridge.value(
          "/Users/kq/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright",
        )
      },
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_165, "chromium")
  let v_fs : @bridge.V = @bridge.invoke(v_require, [@bridge.value("node:fs")])
  let v_assert : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:assert/strict"),
  ])
  let v_crypto : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:crypto"),
  ])
  let v_base : @bridge.V = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("process"), "env"), "WLXK_TEST_URL"),
    () => @bridge.value("https://suanli.kechuangfuwu.com:8443"),
  )
  let v_html : @bridge.V = @bridge.call(v_fs, "readFileSync", [
    @bridge.value("src/ui/landmark-studio/web/wlxk.html"),
  ])
  let v_expected : @bridge.V = @bridge.call(
    @bridge.call(
      @bridge.call(v_crypto, "createHash", [@bridge.value("sha256")]),
      "update",
      [v_html],
    ),
    "digest",
    [@bridge.value("hex")],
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
          let v_errors : @bridge.V = @bridge.list([])
          let v_failures : @bridge.V = @bridge.list([])
          let v_town_warnings : @bridge.V = @bridge.list([])
          let v_results : @bridge.V = @bridge.list([])
          {
            let outcome = @bridge.attempt_async(() => {
              let v_ready : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
              v_ready.val = @bridge.value((v_frame : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.resolve(
                    @bridge.checked_call(v_frame, "waitForFunction", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                    ]),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_frame, "locator", [
                        @bridge.value("#loading"),
                      ]),
                      "waitFor",
                      [@bridge.object([("state", @bridge.value("hidden"))])],
                    ),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_frame, "locator", [
                        @bridge.value("#nameInput"),
                      ]),
                      "waitFor",
                      [@bridge.object([("state", @bridge.value("visible"))])],
                    ),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(v_frame, "waitForFunction", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                    ]),
                  )
                  |> ignore
                  @bridge.missing
                })
              })
              let v_context : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newContext", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(1100)),
                        ("height", @bridge.value(760)),
                      ]),
                    ),
                  ]),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(@bridge.global("process"), "env"),
                        "WLXK_CANDIDATE",
                      ),
                      @bridge.value("1"),
                    ),
                  ),
                ) {
                @bridge.resolve(
                  @bridge.checked_call(v_context, "route", [
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value(
                        "\\/wlxk\\/?$|\\/landmark-studio\\/wlxk\\.html$",
                      ),
                      @bridge.value(""),
                    ]),
                    @bridge.value((v_r : @bridge.V) => {
                      @bridge.call(v_r, "fulfill", [
                        @bridge.object([
                          ("contentType", @bridge.value("text/html")),
                          ("body", v_html),
                        ]),
                      ])
                    }),
                  ]),
                )
                |> ignore
              }
              let v_page : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_context, "newPage", []),
              )
              @bridge.checked_call(v_page, "setDefaultTimeout", [
                @bridge.value(90000),
              ])
              |> ignore
              @bridge.checked_call(v_page, "on", [
                @bridge.value("pageerror"),
                @bridge.value((v_e : @bridge.V) => {
                  @bridge.call(v_errors, "push", [@bridge.get(v_e, "message")])
                  |> ignore
                  @bridge.call(@bridge.global("console"), "error", [
                    @bridge.value("Page error:"),
                    @bridge.get(v_e, "message"),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ])
              |> ignore
              @bridge.checked_call(v_page, "on", [
                @bridge.value("response"),
                @bridge.value((v_r : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(v_r, "status", []),
                            @bridge.value(400),
                            ">=",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.call(v_r, "url", []),
                                "includes",
                                [@bridge.value("favicon.ico")],
                              ),
                            ),
                          )
                        },
                      ),
                    ) {
                    let v_target : @bridge.V = @bridge.construct(
                      @bridge.global("URL"),
                      [@bridge.call(v_r, "url", [])],
                    )
                    @bridge.call(
                      if @bridge.truth(
                          @bridge.alternative(
                            @bridge.call(
                              @bridge.get(v_target, "pathname"),
                              "includes",
                              [@bridge.value("/wlxk")],
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_target, "hostname"),
                                  @bridge.value("cdn.jsdelivr.net"),
                                ),
                              )
                            },
                          ),
                        ) {
                        v_failures
                      } else {
                        v_town_warnings
                      },
                      "push",
                      [
                        @bridge.list([
                          @bridge.call(v_r, "status", []),
                          @bridge.call(v_r, "url", []),
                        ]),
                      ],
                    )
                    |> ignore
                  }
                  @bridge.missing
                }),
              ])
              |> ignore
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.add(v_base, @bridge.value("/wlxk")),
                  @bridge.object([
                    ("waitUntil", @bridge.value("domcontentloaded")),
                  ]),
                ]),
              )
              @bridge.checked_call(v_assert, "equal", [
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_crypto, "createHash", [
                      @bridge.value("sha256"),
                    ]),
                    "update",
                    [
                      @bridge.resolve(
                        @bridge.checked_call(v_response, "body", []),
                      ),
                    ],
                  ),
                  "digest",
                  [@bridge.value("hex")],
                ),
                v_expected,
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_ready.val, [v_page]))
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value("3D ready"),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("input[type=password]"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#nameInput"),
                  ]),
                  "fill",
                  [@bridge.value("漫游验收")],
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
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "waitForFunction", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
                    @bridge.null_value,
                    @bridge.object([("timeout", @bridge.value(90000))]),
                  ]),
                  "catch",
                  [
                    @bridge.value((v_e : @bridge.V) => {
                      @bridge.promise(() => {
                        @bridge.checked_call(
                          @bridge.global("console"),
                          "error",
                          [
                            @bridge.value("Walk state"),
                            @bridge.resolve(
                              @bridge.checked_call(v_page, "evaluate", [
                                @bridge.get(
                                  @bridge.get(bindings, "probes"),
                                  "probe4",
                                ),
                              ]),
                            ),
                          ],
                        )
                        |> ignore
                        return @bridge.invalid(v_e)
                      })
                    }),
                  ],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "waitForFunction", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
                    @bridge.null_value,
                    @bridge.object([("timeout", @bridge.value(20000))]),
                  ]),
                  "catch",
                  [
                    @bridge.value((v_e : @bridge.V) => {
                      @bridge.promise(() => {
                        @bridge.checked_call(
                          @bridge.global("console"),
                          "error",
                          [
                            @bridge.value("Network state"),
                            @bridge.resolve(
                              @bridge.checked_call(v_page, "evaluate", [
                                @bridge.get(
                                  @bridge.get(bindings, "probes"),
                                  "probe6",
                                ),
                              ]),
                            ),
                            v_failures,
                            v_errors,
                          ],
                        )
                        |> ignore
                        return @bridge.invalid(v_e)
                      })
                    }),
                  ],
                ),
              )
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value("Online walk ready"),
              ])
              |> ignore
              let v_before : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_page, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
                ]),
              )
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_page, "keyboard"), "down", [
                  @bridge.value("w"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "waitForTimeout", [
                  @bridge.value(1000),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_page, "keyboard"), "up", [
                  @bridge.value("w"),
                ]),
              )
              |> ignore
              let v_after : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_page, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
                ]),
              )
              @bridge.checked_call(v_assert, "ok", [
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "hypot", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_before, "x")) -
                        @bridge.number(@bridge.get(v_after, "x")),
                      ),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_before, "z")) -
                        @bridge.number(@bridge.get(v_after, "z")),
                      ),
                    ]),
                    @bridge.value(0.1),
                    ">",
                  ),
                ),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "waitForTimeout", [
                  @bridge.value(5500),
                ]),
              )
              |> ignore
              let v_saved : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_page, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
                ]),
              )
              @bridge.checked_call(v_assert, "ok", [
                @bridge.and_then(
                  @bridge.get(@bridge.get(v_saved, "player"), "pos"),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_saved, "player"), "kind"),
                        @bridge.value("visitor"),
                      ),
                    )
                  },
                ),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.value(
                        "output/wlxk-repair-20261120/standalone.png",
                      ),
                    ),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "reload", [
                  @bridge.object([
                    ("waitUntil", @bridge.value("domcontentloaded")),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_ready.val, [v_page]))
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value("Reloaded"),
                @bridge.resolve(
                  @bridge.checked_call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe9"),
                  ]),
                ),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#netUser"),
                  ]),
                  "waitFor",
                  [@bridge.object([("state", @bridge.value("visible"))])],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("#nameInput"),
                    ]),
                    "inputValue",
                    [],
                  ),
                ),
                @bridge.value("漫游验收"),
              ])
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
                  @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
                ]),
              )
              |> ignore
              let v_restored : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_page, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
                ]),
              )
              @bridge.checked_call(v_assert, "ok", [
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "hypot", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_restored, "x")) -
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(@bridge.get(v_saved, "player"), "pos"),
                            "x",
                          ),
                        ),
                      ),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_restored, "z")) -
                        @bridge.number(
                          @bridge.get(
                            @bridge.get(@bridge.get(v_saved, "player"), "pos"),
                            "z",
                          ),
                        ),
                      ),
                    ]),
                    @bridge.value(8),
                    "<",
                  ),
                ),
              ])
              |> ignore
              @bridge.checked_call(v_results, "push", [
                @bridge.object([
                  ("entry", @bridge.value("standalone")),
                  ("objects", @bridge.get(v_after, "kids")),
                  (
                    "cars",
                    @bridge.resolve(
                      @bridge.checked_call(v_page, "evaluate", [
                        @bridge.get(@bridge.get(bindings, "probes"), "probe10"),
                      ]),
                    ),
                  ),
                  ("saveRecovered", @bridge.value(true)),
                  ("walked", @bridge.value(true)),
                ]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.add(v_base, @bridge.value("/town/?district=xingke")),
                  @bridge.object([
                    ("waitUntil", @bridge.value("domcontentloaded")),
                  ]),
                ]),
              )
              |> ignore
              let v_launch : @bridge.V = @bridge.checked_call(
                v_page,
                "locator",
                [@bridge.value(".landmark-actions [data-action=\"wlxk\"]")],
              )
              @bridge.resolve(@bridge.checked_call(v_launch, "waitFor", []))
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(
                  @bridge.checked_call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe11"),
                  ]),
                ),
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_launch, "click", []))
              |> ignore
              let v_dialog : @bridge.V = @bridge.checked_call(
                v_page,
                "locator",
                [@bridge.value(".town-studio-dialog[open]")],
              )
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_dialog, "locator", [
                    @bridge.value("iframe"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              v_frame.val = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_dialog, "locator", [
                        @bridge.value("iframe"),
                      ]),
                      "elementHandle",
                      [],
                    ),
                  ),
                  "contentFrame",
                  [],
                ),
              )
              @bridge.resolve(
                @bridge.checked_invoke(v_ready.val, [v_frame.val]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_frame.val, "locator", [
                    @bridge.value("#netUser"),
                  ]),
                  "waitFor",
                  [@bridge.object([("state", @bridge.value("visible"))])],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_frame.val, "locator", [
                      @bridge.value("#nameInput"),
                    ]),
                    "inputValue",
                    [],
                  ),
                ),
                @bridge.value("漫游验收"),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_frame.val, "locator", [
                    @bridge.value("#btnStart"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_frame.val, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_frame.val, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.value(
                        "output/wlxk-repair-20261120/town-embedded.png",
                      ),
                    ),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "getByRole", [
                    @bridge.value("button"),
                    @bridge.object([
                      ("name", @bridge.value("返回小镇")),
                      ("exact", @bridge.value(true)),
                    ]),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_dialog, "waitFor", [
                  @bridge.object([("state", @bridge.value("detached"))]),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_results, "push", [
                @bridge.object([
                  ("entry", @bridge.value("town")),
                  ("sameVisitorSave", @bridge.value(true)),
                  ("returnToTown", @bridge.value(true)),
                  ("onDemand", @bridge.value(true)),
                ]),
              ])
              |> ignore
              let v_mobile : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newContext", [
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
                    ("deviceScaleFactor", @bridge.value(1)),
                  ]),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(@bridge.global("process"), "env"),
                        "WLXK_CANDIDATE",
                      ),
                      @bridge.value("1"),
                    ),
                  ),
                ) {
                @bridge.resolve(
                  @bridge.checked_call(v_mobile, "route", [
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("\\/wlxk\\/?$"),
                      @bridge.value(""),
                    ]),
                    @bridge.value((v_r : @bridge.V) => {
                      @bridge.call(v_r, "fulfill", [
                        @bridge.object([
                          ("contentType", @bridge.value("text/html")),
                          ("body", v_html),
                        ]),
                      ])
                    }),
                  ]),
                )
                |> ignore
              }
              let v_phone : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_mobile, "newPage", []),
              )
              @bridge.checked_call(v_phone, "setDefaultTimeout", [
                @bridge.value(90000),
              ])
              |> ignore
              @bridge.checked_call(v_phone, "on", [
                @bridge.value("pageerror"),
                @bridge.value((v_e : @bridge.V) => {
                  @bridge.call(v_errors, "push", [@bridge.get(v_e, "message")])
                }),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_phone, "goto", [
                  @bridge.add(v_base, @bridge.value("/wlxk/")),
                  @bridge.object([
                    ("waitUntil", @bridge.value("domcontentloaded")),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_ready.val, [v_phone]))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_phone, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.value("output/wlxk-repair-20261120/mobile.png"),
                    ),
                  ]),
                ]),
              )
              |> ignore
              let v_overflow : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_phone, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe12"),
                ]),
              )
              let v_panel_clipped : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_phone, "locator", [
                    @bridge.value("#menu .panel"),
                  ]),
                  "evaluate",
                  [@bridge.get(@bridge.get(bindings, "probes"), "probe13")],
                ),
              )
              @bridge.checked_call(v_assert, "equal", [
                v_overflow,
                @bridge.value(false),
              ])
              |> ignore
              @bridge.checked_call(v_results, "push", [
                @bridge.object([
                  ("entry", @bridge.value("mobileViewport")),
                  ("rendered", @bridge.value(true)),
                  ("documentOverflow", @bridge.value(false)),
                  ("panelClipped", v_panel_clipped),
                  ("fullMobileInteractionTested", @bridge.value(false)),
                ]),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                v_errors,
                @bridge.list([]),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                v_failures,
                @bridge.list([]),
              ])
              |> ignore
              @bridge.checked_call(v_fs, "writeFileSync", [
                @bridge.value(
                  "output/wlxk-repair-20261120/browser-results.json",
                ),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("expected", v_expected),
                    ("results", v_results),
                    ("errors", v_errors),
                    ("failures", v_failures),
                    ("townWarnings", v_town_warnings),
                  ]),
                  @bridge.null_value,
                  @bridge.value(2),
                ]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("expected", v_expected),
                    ("results", v_results),
                    ("errors", v_errors),
                    ("failures", v_failures),
                    ("townWarnings", @bridge.get(v_town_warnings, "length")),
                  ]),
                  @bridge.null_value,
                  @bridge.value(2),
                ]),
              ])
              |> ignore
              None
            })
            @bridge.resolve(@bridge.checked_call(v_browser, "close", []))
            |> ignore
            match outcome {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => return @bridge.invalid(failure)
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
