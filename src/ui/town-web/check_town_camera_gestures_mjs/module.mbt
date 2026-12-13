///|
/// scripts/check-town-camera-gestures.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let v_assert : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:assert/strict"),
  ])
  let group_218 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_218, "chromium")
  @bridge.call(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_b : @bridge.V = @bridge.resolve(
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
              let v_p : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_b, "newPage", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(1060)),
                        ("height", @bridge.value(680)),
                      ]),
                    ),
                    ("hasTouch", @bridge.value(true)),
                  ]),
                ]),
              )
              let v_base : @bridge.V = @bridge.alternative(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "MOONTOWN_URL",
                ),
                () => @bridge.value("http://127.0.0.1:17881/"),
              )
              let v_open : @bridge.V = @bridge.value((v_url : @bridge.V) => {
                @bridge.call(v_p, "goto", [
                  v_url,
                  @bridge.object([
                    ("waitUntil", @bridge.value("commit")),
                    ("timeout", @bridge.value(60000)),
                  ]),
                ])
              })
              let v_errors : @bridge.V = @bridge.list([])
              @bridge.checked_call(v_p, "on", [
                @bridge.value("pageerror"),
                @bridge.value((v_e : @bridge.V) => {
                  @bridge.call(v_errors, "push", [@bridge.get(v_e, "message")])
                }),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_open, [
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
                  @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_p, "locator", [
                      @bridge.value(".avatar-wizard"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              let v_rect : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value("#energy-valley-canvas"),
                  ]),
                  "boundingBox",
                  [],
                ),
              )
              let v_cam : @bridge.V = @bridge.value(() => {
                @bridge.call(v_p, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
                ])
              })
              let v_native_angle : @bridge.V = @bridge.value(() => {
                @bridge.call(v_p, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
                ])
              })
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(@bridge.checked_invoke(v_native_angle, [])),
                @bridge.value(
                  "Street view must use the registered isometric projection",
                ),
              ])
              |> ignore
              let v_world : @bridge.V = @bridge.value((
                v_v : @bridge.V,
                v_x : @bridge.V,
                v_y : @bridge.V,
              ) => {
                @bridge.list([
                  @bridge.add(
                    @bridge.get(v_v, @bridge.text(@bridge.value(0))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_x) -
                              @bridge.number(@bridge.get(v_rect, "x")),
                            ),
                          ) -
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_rect, "width")) /
                              @bridge.number(@bridge.value(2)),
                            ),
                          ),
                        ),
                      ) /
                      @bridge.number(
                        @bridge.get(v_v, @bridge.text(@bridge.value(2))),
                      ),
                    ),
                  ),
                  @bridge.add(
                    @bridge.get(v_v, @bridge.text(@bridge.value(1))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_y) -
                              @bridge.number(@bridge.get(v_rect, "y")),
                            ),
                          ) -
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_rect, "height")) /
                              @bridge.number(@bridge.value(2)),
                            ),
                          ),
                        ),
                      ) /
                      @bridge.number(
                        @bridge.get(v_v, @bridge.text(@bridge.value(2))),
                      ),
                    ),
                  ),
                ])
              })
              let v_client : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "context", []),
                  "newCDPSession",
                  [v_p],
                ),
              )
              let v_touch : @bridge.V = @bridge.value((
                v_type : @bridge.V,
                v_coords : @bridge.V,
              ) => {
                @bridge.call(v_client, "send", [
                  @bridge.value("Input.dispatchTouchEvent"),
                  @bridge.object([
                    ("type", v_type),
                    (
                      "touchPoints",
                      @bridge.call(v_coords, "map", [
                        @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
                          let group_1391 : @bridge.V = arg_0
                          let v_x : @bridge.V = @bridge.get(group_1391, "0")
                          let v_y : @bridge.V = @bridge.get(group_1391, "1")
                          @bridge.object([
                            ("id", @bridge.add(v_i, @bridge.value(1))),
                            ("x", v_x),
                            ("y", v_y),
                          ])
                        }),
                      ]),
                    ),
                  ]),
                ])
              })
              let v_before : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_cam, []),
              )
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "move", [
                  @bridge.value(505),
                  @bridge.value(401),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "down", []),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "move", [
                  @bridge.value(529),
                  @bridge.value(427),
                  @bridge.object([("steps", @bridge.value(30))]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "up", []),
              )
              |> ignore
              let v_drag : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_cam, []),
              )
              @bridge.checked_call(v_assert, "ok", [
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    v_before,
                                    @bridge.text(@bridge.value(0)),
                                  ),
                                ) -
                                @bridge.number(
                                  @bridge.get(
                                    v_drag,
                                    @bridge.text(@bridge.value(0)),
                                  ),
                                ),
                              ),
                            ) *
                            @bridge.number(
                              @bridge.get(
                                v_drag,
                                @bridge.text(@bridge.value(2)),
                              ),
                            ),
                          ),
                        ) -
                        @bridge.number(@bridge.value(24)),
                      ),
                    ]),
                    @bridge.value(0.01),
                    "<",
                  ),
                ),
              ])
              |> ignore
              let v_anchor : @bridge.V = @bridge.checked_invoke(v_world, [
                v_drag,
                @bridge.value(480),
                @bridge.value(380),
              ])
              @bridge.resolve(
                @bridge.checked_invoke(v_touch, [
                  @bridge.value("touchStart"),
                  @bridge.list([
                    @bridge.list([@bridge.value(420), @bridge.value(380)]),
                    @bridge.list([@bridge.value(540), @bridge.value(380)]),
                  ]),
                ]),
              )
              |> ignore
              {
                let mut v_i : @bridge.V = @bridge.value(1)
                let mut first_1726 = true
                while true {
                  if first_1726 {
                    first_1726 = false
                  } else {
                    ({
                      let prior = v_i
                      ({
                        v_i = @bridge.add(v_i, @bridge.value(1))
                        v_i
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_i, @bridge.value(5), "<="),
                      ),
                    ) {
                    break
                  }
                  @bridge.resolve(
                    @bridge.checked_invoke(v_touch, [
                      @bridge.value("touchMove"),
                      @bridge.list([
                        @bridge.list([
                          @bridge.value(
                            @bridge.number(@bridge.value(420)) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_i) *
                                @bridge.number(@bridge.value(4)),
                              ),
                            ),
                          ),
                          @bridge.add(@bridge.value(380), v_i),
                        ]),
                        @bridge.list([
                          @bridge.add(
                            @bridge.value(540),
                            @bridge.value(
                              @bridge.number(v_i) *
                              @bridge.number(@bridge.value(4)),
                            ),
                          ),
                          @bridge.add(@bridge.value(380), v_i),
                        ]),
                      ]),
                    ]),
                  )
                  |> ignore
                }
              }
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
                  @bridge.get(v_drag, @bridge.text(@bridge.value(2))),
                ]),
              )
              |> ignore
              let v_point : @bridge.V = @bridge.checked_invoke(v_world, [
                @bridge.resolve(@bridge.checked_invoke(v_cam, [])),
                @bridge.value(480),
                @bridge.value(385),
              ])
              @bridge.checked_call(v_assert, "ok", [
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_call(@bridge.global("Math"), "hypot", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                        ) -
                        @bridge.number(
                          @bridge.get(v_anchor, @bridge.text(@bridge.value(0))),
                        ),
                      ),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                        ) -
                        @bridge.number(
                          @bridge.get(v_anchor, @bridge.text(@bridge.value(1))),
                        ),
                      ),
                    ]),
                    @bridge.value(0.01),
                    "<",
                  ),
                ),
              ])
              |> ignore
              {
                let mut v_i : @bridge.V = @bridge.value(1)
                let mut first_1966 = true
                while true {
                  if first_1966 {
                    first_1966 = false
                  } else {
                    ({
                      let prior = v_i
                      ({
                        v_i = @bridge.add(v_i, @bridge.value(1))
                        v_i
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_i, @bridge.value(6), "<="),
                      ),
                    ) {
                    break
                  }
                  @bridge.resolve(
                    @bridge.checked_invoke(v_touch, [
                      @bridge.value("touchMove"),
                      @bridge.list([
                        @bridge.list([
                          @bridge.add(
                            @bridge.value(400),
                            @bridge.value(
                              @bridge.number(v_i) *
                              @bridge.number(@bridge.value(7)),
                            ),
                          ),
                          @bridge.value(385),
                        ]),
                        @bridge.list([
                          @bridge.value(
                            @bridge.number(@bridge.value(560)) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_i) *
                                @bridge.number(@bridge.value(7)),
                              ),
                            ),
                          ),
                          @bridge.value(385),
                        ]),
                      ]),
                    ]),
                  )
                  |> ignore
                }
              }
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
                  @bridge.get(v_drag, @bridge.text(@bridge.value(2))),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_touch, [
                  @bridge.value("touchEnd"),
                  @bridge.list([]),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_p, "locator", [
                      @bridge.value("dialog[open]"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                v_errors,
                @bridge.list([]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_open, [
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value(
                        "viewport.html?view=region&district=robotics",
                      ),
                      v_base,
                    ]),
                    "href",
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
                ]),
              )
              |> ignore
              let v_surface : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value("#energy-valley-canvas"),
                  ]),
                  "elementHandle",
                  [],
                ),
              )
              @bridge.checked_call(v_assert, "equal", [
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.checked_call(v_p, "url", []),
                    ]),
                    "searchParams",
                  ),
                  "get",
                  [@bridge.value("view")],
                ),
                @bridge.value("overview"),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(@bridge.checked_invoke(v_native_angle, [])),
                @bridge.value("Overview must use the same isometric projection"),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_p, "locator", [
                      @bridge.value(".region-map"),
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
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value("#street-location"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value("#street-project-distribution"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "getByLabel", [
                    @bridge.value("定位项目"),
                  ]),
                  "selectOption",
                  [@bridge.value("vision")],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
                ]),
              )
              |> ignore
              let v_focused : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_cam, []),
              )
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "move", [
                  @bridge.value(300),
                  @bridge.value(330),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "wheel", [
                  @bridge.value(0),
                  @bridge.value(180),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
                  @bridge.get(v_focused, @bridge.text(@bridge.value(2))),
                ]),
              )
              |> ignore
              let v_zoomed : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_cam, []),
              )
              @bridge.resolve(@bridge.checked_call(v_p, "goBack", [])) |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe9"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_p, "goForward", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe10"),
                  v_zoomed,
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(
                  @bridge.checked_call(v_surface, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe11"),
                  ]),
                ),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value("[data-action=\"study\"]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".town-studio-dialog[open]"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_p, "goBack", [])) |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".town-studio-dialog"),
                  ]),
                  "waitFor",
                  [@bridge.object([("state", @bridge.value("detached"))])],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                @bridge.resolve(@bridge.checked_invoke(v_cam, [])),
                v_zoomed,
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_p, "goForward", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".town-studio-dialog[open]"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "getByRole", [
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
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".town-studio-dialog"),
                  ]),
                  "waitFor",
                  [@bridge.object([("state", @bridge.value("detached"))])],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value("#street-location"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value("#street-overview"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForTimeout", [@bridge.value(400)]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "move", [
                  @bridge.value(300),
                  @bridge.value(330),
                ]),
              )
              |> ignore
              {
                let mut v_i : @bridge.V = @bridge.value(0)
                let mut first_3761 = true
                while true {
                  if first_3761 {
                    first_3761 = false
                  } else {
                    ({
                      let prior = v_i
                      ({
                        v_i = @bridge.add(v_i, @bridge.value(1))
                        v_i
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.value(@bridge.compare(v_i, @bridge.value(8), "<")),
                    ) {
                    break
                  }
                  @bridge.resolve(
                    @bridge.checked_call(@bridge.get(v_p, "mouse"), "wheel", [
                      @bridge.value(0),
                      @bridge.value(210),
                    ]),
                  )
                  |> ignore
                }
              }
              let v_out : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_cam, []),
              )
              @bridge.checked_call(v_assert, "ok", [
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_out, @bridge.text(@bridge.value(2))),
                    @bridge.value(1),
                    "<",
                  ),
                ),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "wheel", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(240))),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe12"),
                  @bridge.get(v_out, @bridge.text(@bridge.value(2))),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                v_errors,
                @bridge.list([]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_open, [
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("?district=center"),
                      v_base,
                    ]),
                    "href",
                  ),
                ]),
              )
              |> ignore
              let v_buildings : @bridge.V = @bridge.checked_call(
                v_p,
                "getByLabel",
                [@bridge.value("未来中心楼栋")],
              )
              @bridge.resolve(@bridge.checked_call(v_buildings, "waitFor", []))
              |> ignore
              let v_unit : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_buildings, "locator", [
                      @bridge.value("option"),
                    ]),
                    "nth",
                    [@bridge.value(1)],
                  ),
                  "getAttribute",
                  [@bridge.value("value")],
                ),
              )
              @bridge.resolve(
                @bridge.checked_call(v_buildings, "selectOption", [v_unit]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe13"),
                  v_unit,
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "equal", [
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.checked_call(v_p, "url", []),
                    ]),
                    "searchParams",
                  ),
                  "get",
                  [@bridge.value("view")],
                ),
                @bridge.value("living-room"),
              ])
              |> ignore
              let v_unit_camera : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_cam, []),
              )
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value("[data-action=\"fit\"]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe14"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe15"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_p, "goBack", [])) |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe16"),
                  v_unit,
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe17"),
                  v_unit_camera,
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                @bridge.resolve(@bridge.checked_invoke(v_cam, [])),
                v_unit_camera,
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_p, "goForward", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe14"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                v_errors,
                @bridge.list([]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_open, [
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("URL"), [
                      @bridge.value("?district=center"),
                      v_base,
                    ]),
                    "href",
                  ),
                ]),
              )
              |> ignore
              let v_indoor : @bridge.V = @bridge.checked_call(v_p, "locator", [
                @bridge.value("[data-action=\"indoor\"]"),
              ])
              @bridge.resolve(@bridge.checked_call(v_indoor, "waitFor", []))
              |> ignore
              let v_outdoor_zoom : @bridge.V = @bridge.get(
                @bridge.resolve(@bridge.checked_invoke(v_cam, [])),
                @bridge.text(@bridge.value(2)),
              )
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "move", [
                  @bridge.value(300),
                  @bridge.value(330),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "wheel", [
                  @bridge.value(0),
                  @bridge.value(120),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe18"),
                  v_outdoor_zoom,
                ]),
              )
              |> ignore
              let v_outdoor_camera : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_cam, []),
              )
              @bridge.resolve(
                @bridge.checked_call(v_p, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe19"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_indoor, "click", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".building-interior-layer"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "getByRole", [
                    @bridge.value("button"),
                    @bridge.object([
                      (
                        "name",
                        @bridge.value("乘安全电梯前往地下算力室"),
                      ),
                    ]),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".secret-compute-room"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_p, "goBack", [])) |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".building-interior-layer"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(
                  @bridge.checked_call(v_p, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe20"),
                  ]),
                ),
                @bridge.value(
                  "Returning to the interior must stay in the same document",
                ),
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_p, "goBack", [])) |> ignore
              @bridge.resolve(@bridge.checked_call(v_indoor, "waitFor", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe17"),
                  v_outdoor_camera,
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                @bridge.resolve(@bridge.checked_invoke(v_cam, [])),
                v_outdoor_camera,
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_p, "goForward", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".building-interior-layer"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_p, "goForward", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".secret-compute-room"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "getByRole", [
                    @bridge.value("button"),
                    @bridge.object([
                      ("name", @bridge.value("↑ 返回未来中心")),
                    ]),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_p, "locator", [
                    @bridge.value(".building-interior-layer"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert, "ok", [
                @bridge.resolve(
                  @bridge.checked_call(v_p, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe20"),
                  ]),
                ),
              ])
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                v_errors,
                @bridge.list([]),
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_open, [v_base]))
              |> ignore
              let v_marker : @bridge.V = @bridge.checked_call(v_p, "locator", [
                @bridge.value("#street-cafe"),
              ])
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe21"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "move", [
                  @bridge.value(520),
                  @bridge.value(340),
                ]),
              )
              |> ignore
              {
                let mut v_i : @bridge.V = @bridge.value(0)
                let mut first_6085 = true
                while true {
                  if first_6085 {
                    first_6085 = false
                  } else {
                    ({
                      let prior = v_i
                      ({
                        v_i = @bridge.add(v_i, @bridge.value(1))
                        v_i
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.value(@bridge.compare(v_i, @bridge.value(5), "<")),
                    ) {
                    break
                  }
                  @bridge.resolve(
                    @bridge.checked_call(@bridge.get(v_p, "mouse"), "wheel", [
                      @bridge.value(0),
                      @bridge.value(120),
                    ]),
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_call(v_p, "waitForTimeout", [
                      @bridge.value(100),
                    ]),
                  )
                  |> ignore
                }
              }
              @bridge.resolve(@bridge.checked_call(v_marker, "waitFor", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe22"),
                ]),
              )
              |> ignore
              let v_box : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_marker, "boundingBox", []),
              )
              let v_start : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_cam, []),
              )
              @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_p, "mouse"), "move", [
                  @bridge.add(
                    @bridge.get(v_box, "x"),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_box, "width")) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                  @bridge.add(
                    @bridge.get(v_box, "y"),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_box, "height")) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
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
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
                  @bridge.get(v_start, @bridge.text(@bridge.value(2))),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_marker, "click", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_p, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe23"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert, "deepEqual", [
                v_errors,
                @bridge.list([]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value(
                  "Camera pan/pinch/wheel, legacy entry, native districts, exact back/forward, three-layer history, building fit and 3D return passed.",
                ),
              ])
              |> ignore
              None
            })
            @bridge.resolve(@bridge.checked_call(v_b, "close", [])) |> ignore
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
