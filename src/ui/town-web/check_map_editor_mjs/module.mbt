///|
/// scripts/check-map-editor.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let v_assert : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:assert/strict"),
  ])
  let v_fs : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:fs/promises"),
  ])
  let v_path : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:path"),
  ])
  let group_285 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_285, "chromium")
  let v_base : @bridge.V = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("process"), "env"), "MOONTOWN_URL"),
    () => @bridge.value("http://127.0.0.1:17881/"),
  )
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
                (
                  "args",
                  @bridge.list([@bridge.value("--enable-unsafe-swiftshader")]),
                ),
              ]),
            ]),
          )
          {
            let outcome = @bridge.attempt_async(() => {
              let v_route : @bridge.V = @bridge.get(
                @bridge.checked_construct(@bridge.global("URL"), [
                  @bridge.value("?view=overview&community=0"),
                  v_base,
                ]),
                "href",
              )
              let v_guest : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", []),
              )
              @bridge.resolve(
                @bridge.checked_call(v_guest, "goto", [
                  v_route,
                  @bridge.object([
                    ("waitUntil", @bridge.value("domcontentloaded")),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_guest, "locator", [
                    @bridge.value("#street-location"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_guest, "locator", [
                    @bridge.value("#street-overview"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_guest, "locator", [
                      @bridge.value("button[aria-controls=map-lab-panel]"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_guest, "close", []))
              |> ignore
              for
                item_982 in @bridge.entries(
                  @bridge.list([
                    @bridge.object([
                      ("width", @bridge.value(1280)),
                      ("height", @bridge.value(800)),
                    ]),
                    @bridge.object([
                      ("width", @bridge.value(390)),
                      ("height", @bridge.value(844)),
                    ]),
                  ]),
                ) {
                let v_viewport : @bridge.V = item_982
                let v_page : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_browser, "newPage", [
                    @bridge.object([
                      ("viewport", v_viewport),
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
                  @bridge.checked_call(v_page, "addInitScript", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_page, "goto", [
                    v_route,
                    @bridge.object([
                      ("waitUntil", @bridge.value("domcontentloaded")),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("#street-location"),
                    ]),
                    "click",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "getByLabel", [
                      @bridge.value("地图设置"),
                      @bridge.object([("exact", @bridge.value(true))]),
                    ]),
                    "click",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([
                        ("name", @bridge.value("打开地图编辑")),
                        ("exact", @bridge.value(true)),
                      ]),
                    ]),
                    "click",
                    [@bridge.object([("timeout", @bridge.value(8000))])],
                  ),
                )
                |> ignore
                let v_panel : @bridge.V = @bridge.checked_call(
                  v_page,
                  "getByRole",
                  [
                    @bridge.value("dialog"),
                    @bridge.object([
                      ("name", @bridge.value("地图编辑")),
                      ("exact", @bridge.value(true)),
                    ]),
                  ],
                )
                @bridge.resolve(@bridge.checked_call(v_panel, "waitFor", []))
                |> ignore
                let v_overlay : @bridge.V = @bridge.checked_call(
                  v_page,
                  "locator",
                  [@bridge.value("#map-lab-canvas")],
                )
                @bridge.resolve(@bridge.checked_call(v_overlay, "waitFor", []))
                |> ignore
                @bridge.checked_call(v_assert, "equal", [
                  @bridge.resolve(
                    @bridge.checked_call(v_overlay, "evaluate", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                    ]),
                  ),
                  @bridge.value("none"),
                ])
                |> ignore
                @bridge.checked_call(v_assert, "ok", [
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.resolve(
                          @bridge.checked_call(v_panel, "boundingBox", []),
                        ),
                        "height",
                      ),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_viewport, "height")) *
                        @bridge.number(
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.get(v_viewport, "width"),
                                  @bridge.value(700),
                                  "<",
                                ),
                              ),
                            ) {
                            @bridge.value(0.48)
                          } else {
                            @bridge.value(0.85)
                          },
                        ),
                      ),
                      "<",
                    ),
                  ),
                ])
                |> ignore
                let v_search : @bridge.V = @bridge.checked_call(
                  v_panel,
                  "getByRole",
                  [
                    @bridge.value("textbox"),
                    @bridge.object([
                      ("name", @bridge.value("查找地图实体")),
                    ]),
                  ],
                )
                @bridge.resolve(@bridge.checked_call(v_search, "focus", []))
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_search, "press", [
                    @bridge.value("Escape"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_panel, "waitFor", [
                    @bridge.object([("state", @bridge.value("detached"))]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("#street-location"),
                    ]),
                    "click",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "getByLabel", [
                      @bridge.value("地图设置"),
                      @bridge.object([("exact", @bridge.value(true))]),
                    ]),
                    "click",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([
                        ("name", @bridge.value("打开地图编辑")),
                        ("exact", @bridge.value(true)),
                      ]),
                    ]),
                    "click",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(@bridge.checked_call(v_panel, "waitFor", []))
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_search, "fill", [
                    @bridge.value("road-segment/"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(
                      @bridge.checked_call(v_panel, "locator", [
                        @bridge.value(".map-lab-entity-row"),
                      ]),
                      "first",
                      [],
                    ),
                    "click",
                    [],
                  ),
                )
                |> ignore
                let v_locate : @bridge.V = @bridge.checked_call(
                  v_panel,
                  "getByRole",
                  [
                    @bridge.value("button"),
                    @bridge.object([
                      ("name", @bridge.value("在地图上定位")),
                      ("exact", @bridge.value(true)),
                    ]),
                  ],
                )
                let v_camera : @bridge.V = @bridge.value(() => {
                  @bridge.call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
                  ])
                })
                let v_before : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_camera, []),
                )
                @bridge.resolve(@bridge.checked_call(v_locate, "click", []))
                |> ignore
                let v_after : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_camera, []),
                )
                @bridge.checked_call(v_assert, "notDeepEqual", [
                  @bridge.checked_call(v_after, "slice", [
                    @bridge.value(0),
                    @bridge.value(2),
                  ]),
                  @bridge.checked_call(v_before, "slice", [
                    @bridge.value(0),
                    @bridge.value(2),
                  ]),
                ])
                |> ignore
                @bridge.checked_call(v_assert, "equal", [
                  @bridge.get(v_after, @bridge.text(@bridge.value(2))),
                  @bridge.get(v_before, @bridge.text(@bridge.value(2))),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([
                        (
                          "name",
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("^铺路"),
                            @bridge.value(""),
                          ]),
                        ),
                      ]),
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
                let v_storage : @bridge.V = @bridge.value(() => {
                  @bridge.call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
                  ])
                })
                let v_saved : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_storage, []),
                )
                let v_point : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
                  ]),
                )
                @bridge.checked_call(v_assert, "ok", [
                  v_point,
                  @bridge.value("The editor must leave the canvas available"),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(@bridge.get(v_page, "mouse"), "click", [
                    @bridge.get(v_point, "x"),
                    @bridge.get(v_point, "y"),
                  ]),
                )
                |> ignore
                let v_draft : @bridge.V = @bridge.checked_call(
                  v_panel,
                  "getByRole",
                  [
                    @bridge.value("region"),
                    @bridge.object([("name", @bridge.value("编辑草稿"))]),
                  ],
                )
                @bridge.resolve(@bridge.checked_call(v_draft, "waitFor", []))
                |> ignore
                @bridge.checked_call(v_assert, "match", [
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_draft, "getByRole", [
                        @bridge.value("alert"),
                      ]),
                      "textContent",
                      [],
                    ),
                  ),
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("不在能源谷范围"),
                    @bridge.value(""),
                  ]),
                ])
                |> ignore
                @bridge.checked_call(v_assert, "equal", [
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_draft, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([("name", @bridge.value("预览 0 项"))]),
                      ]),
                      "isDisabled",
                      [],
                    ),
                  ),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.checked_call(v_assert, "equal", [
                  @bridge.resolve(@bridge.checked_invoke(v_storage, [])),
                  v_saved,
                ])
                |> ignore
                {
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_draft, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([("name", @bridge.value("多选"))]),
                      ]),
                      "click",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.checked_call(v_assert, "ok", [
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(v_draft, "getByRole", [
                          @bridge.value("button"),
                          @bridge.object([
                            ("name", @bridge.value("移动")),
                            ("exact", @bridge.value(true)),
                          ]),
                        ]),
                        "isDisabled",
                        [],
                      ),
                    ),
                  ])
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_draft, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([("name", @bridge.value("多选"))]),
                      ]),
                      "click",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_page, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([
                          (
                            "name",
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value("^铺路"),
                              @bridge.value(""),
                            ]),
                          ),
                        ]),
                      ]),
                      "click",
                      [],
                    ),
                  )
                  |> ignore
                  let v_candidates : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(v_page, "evaluate", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
                    ]),
                  )
                  let v_placed : @bridge.V = @bridge.list([])
                  for item_3876 in @bridge.entries(v_candidates) {
                    let v_cell : @bridge.V = item_3876
                    @bridge.resolve(
                      @bridge.checked_call(v_page, "evaluate", [
                        @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
                        @bridge.object([("cell", v_cell), ("point", v_point)]),
                      ]),
                    )
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.get(v_page, "mouse"),
                        "click",
                        [@bridge.get(v_point, "x"), @bridge.get(v_point, "y")],
                      ),
                    )
                    |> ignore
                    let v_next : @bridge.V = @bridge.checked_call(
                      v_draft,
                      "getByRole",
                      [
                        @bridge.value("button"),
                        @bridge.object([
                          (
                            "name",
                            @bridge.add(
                              @bridge.add(
                                @bridge.value("预览 "),
                                @bridge.add(
                                  @bridge.get(v_placed, "length"),
                                  @bridge.value(1),
                                ),
                              ),
                              @bridge.value(" 项"),
                            ),
                          ),
                        ]),
                      ],
                    )
                    if @bridge.truth(
                        @bridge.resolve(
                          @bridge.checked_call(v_next, "isVisible", []),
                        ),
                      ) {
                      @bridge.checked_call(v_placed, "push", [v_cell]) |> ignore
                    }
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_placed, "length"),
                            @bridge.value(2),
                          ),
                        ),
                      ) {
                      break
                    }
                  }
                  @bridge.checked_call(v_assert, "equal", [
                    @bridge.get(v_placed, "length"),
                    @bridge.value(2),
                    @bridge.value(
                      "Two real map clicks must enter the same draft",
                    ),
                  ])
                  |> ignore
                  @bridge.checked_call(v_assert, "equal", [
                    @bridge.resolve(@bridge.checked_invoke(v_storage, [])),
                    v_saved,
                  ])
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.get(v_page, "keyboard"),
                      "press",
                      [@bridge.value("Control+z")],
                    ),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_draft, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([("name", @bridge.value("预览 1 项"))]),
                      ]),
                      "waitFor",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_draft, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([
                          ("name", @bridge.value("重做")),
                          ("exact", @bridge.value(true)),
                        ]),
                      ]),
                      "click",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_draft, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([("name", @bridge.value("预览 2 项"))]),
                      ]),
                      "click",
                      [],
                    ),
                  )
                  |> ignore
                  let v_review_panel : @bridge.V = @bridge.checked_call(
                    v_page,
                    "getByRole",
                    [
                      @bridge.value("dialog"),
                      @bridge.object([
                        ("name", @bridge.value("批量预览")),
                        ("exact", @bridge.value(true)),
                      ]),
                    ],
                  )
                  let v_review : @bridge.V = @bridge.checked_call(
                    v_review_panel,
                    "getByRole",
                    [
                      @bridge.value("region"),
                      @bridge.object([("name", @bridge.value("批量预览"))]),
                    ],
                  )
                  @bridge.resolve(@bridge.checked_call(v_review, "waitFor", []))
                  |> ignore
                  @bridge.checked_call(v_assert, "equal", [
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(v_review, "getByRole", [
                          @bridge.value("listitem"),
                        ]),
                        "count",
                        [],
                      ),
                    ),
                    @bridge.value(2),
                  ])
                  |> ignore
                  @bridge.checked_call(v_assert, "equal", [
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(v_review_panel, "getByRole", [
                          @bridge.value("textbox"),
                        ]),
                        "count",
                        [],
                      ),
                    ),
                    @bridge.value(0),
                  ])
                  |> ignore
                  let v_before_locate : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_camera, []),
                  )
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(
                        @bridge.checked_call(v_review, "getByRole", [
                          @bridge.value("button"),
                          @bridge.object([
                            ("name", @bridge.value("铺路")),
                            ("exact", @bridge.value(true)),
                          ]),
                        ]),
                        "first",
                        [],
                      ),
                      "click",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.checked_call(v_assert, "notDeepEqual", [
                    @bridge.checked_call(
                      @bridge.resolve(@bridge.checked_invoke(v_camera, [])),
                      "slice",
                      [@bridge.value(0), @bridge.value(2)],
                    ),
                    @bridge.checked_call(v_before_locate, "slice", [
                      @bridge.value(0),
                      @bridge.value(2),
                    ]),
                  ])
                  |> ignore
                  @bridge.checked_call(v_assert, "equal", [
                    @bridge.resolve(@bridge.checked_invoke(v_storage, [])),
                    v_saved,
                  ])
                  |> ignore
                  let v_screenshot_dir : @bridge.V = @bridge.get(
                    @bridge.get(@bridge.global("process"), "env"),
                    "MAP_EDITOR_SCREENSHOT_DIR",
                  )
                  if @bridge.truth(
                      @bridge.and_then(v_screenshot_dir, () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_viewport, "width"),
                            @bridge.value(700),
                            ">=",
                          ),
                        )
                      }),
                    ) {
                    @bridge.resolve(
                      @bridge.checked_call(v_fs, "mkdir", [
                        v_screenshot_dir,
                        @bridge.object([("recursive", @bridge.value(true))]),
                      ]),
                    )
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_call(v_page, "evaluate", [
                        @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
                      ]),
                    )
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(
                          @bridge.checked_call(v_review, "getByRole", [
                            @bridge.value("button"),
                            @bridge.object([
                              ("name", @bridge.value("铺路")),
                              ("exact", @bridge.value(true)),
                            ]),
                          ]),
                          "first",
                          [],
                        ),
                        "click",
                        [],
                      ),
                    )
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_call(v_page, "evaluate", [
                        @bridge.get(@bridge.get(bindings, "probes"), "probe9"),
                      ]),
                    )
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_call(v_page, "screenshot", [
                        @bridge.object([
                          (
                            "path",
                            @bridge.checked_call(v_path, "join", [
                              v_screenshot_dir,
                              @bridge.value("map-editor-review.png"),
                            ]),
                          ),
                        ]),
                      ]),
                    )
                    |> ignore
                  }
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_review, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([
                          ("name", @bridge.value("继续编辑")),
                          ("exact", @bridge.value(true)),
                        ]),
                      ]),
                      "click",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_draft, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([("name", @bridge.value("预览 2 项"))]),
                      ]),
                      "click",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_review, "getByRole", [
                        @bridge.value("button"),
                        @bridge.object([
                          ("name", @bridge.value("保存到本机")),
                          ("exact", @bridge.value(true)),
                        ]),
                      ]),
                      "click",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_draft, "getByText", [
                        @bridge.value("已保存 2 项本机编辑"),
                        @bridge.object([("exact", @bridge.value(true))]),
                      ]),
                      "waitFor",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.checked_call(v_assert, "notEqual", [
                    @bridge.resolve(@bridge.checked_invoke(v_storage, [])),
                    v_saved,
                  ])
                  |> ignore
                  @bridge.checked_call(@bridge.global("console"), "log", [
                    @bridge.value("Batch reviewed and saved:"),
                    v_placed,
                  ])
                  |> ignore
                }
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_panel, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([
                        ("name", @bridge.value("关闭地图编辑")),
                        ("exact", @bridge.value(true)),
                      ]),
                    ]),
                    "click",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_panel, "waitFor", [
                    @bridge.object([("state", @bridge.value("detached"))]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("#street-location"),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.checked_call(v_assert, "equal", [
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_page, "locator", [
                        @bridge.value("#map-lab-canvas"),
                      ]),
                      "count",
                      [],
                    ),
                  ),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.checked_call(v_assert, "equal", [
                  @bridge.checked_call(
                    @bridge.get(
                      @bridge.checked_construct(@bridge.global("URL"), [
                        @bridge.checked_call(v_page, "url", []),
                      ]),
                      "searchParams",
                    ),
                    "get",
                    [@bridge.value("view")],
                  ),
                  @bridge.value("overview"),
                ])
                |> ignore
                @bridge.checked_call(v_assert, "deepEqual", [
                  v_errors,
                  @bridge.list([]),
                ])
                |> ignore
                @bridge.checked_call(@bridge.global("console"), "log", [
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_viewport, "width")) +
                    "×" +
                    @bridge.text(@bridge.get(v_viewport, "height")) +
                    ": editor entry, search, locate, blocked draft, no storage write and Escape passed.",
                  ),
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
