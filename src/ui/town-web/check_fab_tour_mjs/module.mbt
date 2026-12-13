///|
/// scripts/check-fab-tour.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_assert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mkdir : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_out : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_screenshot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exercise : Ref[@bridge.V] = Ref(@bridge.missing)
  v_screenshot.val = @bridge.value((v_page : @bridge.V, v_name : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_out.val))) {
        return @bridge.missing
      }
      @bridge.resolve(
        @bridge.checked_invoke(v_mkdir.val, [
          v_out.val,
          @bridge.object([("recursive", @bridge.value(true))]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "screenshot", [
          @bridge.object([
            (
              "path",
              @bridge.add(
                @bridge.add(@bridge.add(v_out.val, @bridge.value("/")), v_name),
                @bridge.value(".png"),
              ),
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_exercise.val = @bridge.value((v_page : @bridge.V, v_view : @bridge.V) => {
    @bridge.promise(() => {
      let v_stage : @bridge.V = @bridge.checked_call(v_view, "locator", [
        @bridge.value("#fab-stage[data-ready=true]"),
      ])
      @bridge.resolve(@bridge.checked_call(v_stage, "waitFor", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-stage[data-camera]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [@bridge.value("#fab-pause")]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-overview"),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      let v_pin : @bridge.V = @bridge.checked_call(v_view, "locator", [
        @bridge.value("#fab-lot-pin"),
      ])
      @bridge.resolve(@bridge.checked_call(v_pin, "waitFor", [])) |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_pin, "textContent", [])),
        @bridge.value("WY-0241"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [@bridge.value("#fab-lot")]),
          "selectOption",
          [@bridge.value("2")],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_pin, "textContent", [])),
        @bridge.value("WY-0243"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "match", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value("#fab-stations [data-lot-destination]"),
            ]),
            "textContent",
            [],
          ),
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("电性测试"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_pin, "click", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value(
              "#fab-stage[data-machine=\"TE-06\"][data-process-step=\"2\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_pin, "waitFor", [
          @bridge.object([("state", @bridge.value("hidden"))]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-close-tool"),
          ]),
          "press",
          [@bridge.value("Escape")],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.resolve(
          @bridge.checked_call(v_pin, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
          ]),
        ),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [@bridge.value("#fab-lot")]),
          "selectOption",
          [@bridge.value("0")],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("overview-batch"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [@bridge.value("#fab-walk")]),
          "click",
          [],
        ),
      )
      |> ignore
      let v_itinerary : @bridge.V = @bridge.checked_call(v_view, "locator", [
        @bridge.value("#fab-itinerary"),
      ])
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_itinerary, "isVisible", [])),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByText", [
            @bridge.value("工艺路线"),
            @bridge.object([("exact", @bridge.value(true))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_itinerary, "locator", [@bridge.value("h3")]),
            "count",
            [],
          ),
        ),
        @bridge.value(5),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [@bridge.value("#fab-lot")]),
          "selectOption",
          [@bridge.value("2")],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_itinerary, "locator", [
              @bridge.value("[aria-current=step]"),
            ]),
            "textContent",
            [],
          ),
        ),
        @bridge.value("晶圆探针测试"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [@bridge.value("#fab-lot")]),
          "selectOption",
          [@bridge.value("0")],
        ),
      )
      |> ignore
      let v_before_route_inspection : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-camera"),
        ]),
      )
      let v_before_lots : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-pods"),
        ]),
      )
      let v_coat : @bridge.V = @bridge.checked_call(v_itinerary, "getByRole", [
        @bridge.value("button"),
        @bridge.object([("name", @bridge.value("注入掩模涂胶与预烘"))]),
      ])
      let v_develop : @bridge.V = @bridge.checked_call(
        v_itinerary,
        "getByRole",
        [
          @bridge.value("button"),
          @bridge.object([
            ("name", @bridge.value("注入掩模烘烤与显影")),
          ]),
        ],
      )
      let v_previous : @bridge.V = @bridge.checked_call(v_view, "getByRole", [
        @bridge.value("button"),
        @bridge.object([("name", @bridge.value("上一工序"))]),
      ])
      let v_next : @bridge.V = @bridge.checked_call(v_view, "getByRole", [
        @bridge.value("button"),
        @bridge.object([("name", @bridge.value("下一工序"))]),
      ])
      let v_position : @bridge.V = @bridge.checked_call(v_view, "locator", [
        @bridge.value("#fab-route-position"),
      ])
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_itinerary, "getByRole", [
            @bridge.value("button"),
            @bridge.object([
              ("name", @bridge.value("晶圆入库")),
              ("exact", @bridge.value(true)),
            ]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_previous, "isDisabled", [])),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_position, "textContent", [])),
        @bridge.value("1 / 20"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-close-tool"),
          ]),
          "press",
          [@bridge.value("Escape")],
        ),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_coat, "click", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value(
              "#fab-stage[data-machine=\"CT-08\"][data-process-step=\"0\"][data-cover-lift=\"1.000\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "match", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value("#fab-tool-name"),
            ]),
            "textContent",
            [],
          ),
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("注入掩模涂胶"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_position, "textContent", [])),
        @bridge.value("10 / 20"),
      ])
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_next, "click", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value(
              "#fab-stage[data-machine=\"LI-03\"][data-process-step=\"2\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_next, "click", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value(
              "#fab-stage[data-machine=\"CT-08\"][data-process-step=\"2\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_position, "textContent", [])),
        @bridge.value("12 / 20"),
      ])
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_previous, "click", [])) |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-machine"),
          ]),
        ),
        @bridge.value("LI-03"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_position, "textContent", [])),
        @bridge.value("11 / 20"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([
              ("name", @bridge.value("返回洁净室")),
              ("exact", @bridge.value(true)),
            ]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.resolve(
          @bridge.checked_call(v_coat, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
          ]),
        ),
      ])
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_develop, "click", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value(
              "#fab-stage[data-machine=\"CT-08\"][data-process-step=\"2\"][data-cover-lift=\"1.000\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "match", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value("#fab-tool-name"),
            ]),
            "textContent",
            [],
          ),
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("注入掩模烘烤与显影"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-close-tool"),
          ]),
          "press",
          [@bridge.value("Escape")],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.resolve(
          @bridge.checked_call(v_develop, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
          ]),
        ),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value(
              "#fab-stage[data-camera=\"" +
              @bridge.text(v_before_route_inspection) +
              "\"]",
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-pods"),
          ]),
        ),
        v_before_lots,
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_itinerary, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("划片贴装与封装"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_next, "click", [])) |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_position, "textContent", [])),
        @bridge.value("20 / 20"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(@bridge.checked_call(v_next, "isDisabled", [])),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.resolve(
          @bridge.checked_call(v_previous, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
          ]),
        ),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-close-tool"),
          ]),
          "press",
          [@bridge.value("Escape")],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByText", [
            @bridge.value("工艺路线"),
            @bridge.object([("exact", @bridge.value(true))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [@bridge.value("#fab-pause")]),
          "click",
          [],
        ),
      )
      |> ignore
      let v_initial : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-camera"),
        ]),
      )
      let v_carrier : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-pods"),
        ]),
      )
      let v_agents : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-agent-positions"),
        ]),
      )
      let v_canvas : @bridge.V = @bridge.checked_call(v_view, "locator", [
        @bridge.value("#fab-canvas"),
      ])
      @bridge.resolve(@bridge.checked_call(v_canvas, "focus", [])) |> ignore
      @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_page, "keyboard"), "down", [
          @bridge.value("w"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "waitForTimeout", [@bridge.value(650)]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_page, "keyboard"), "up", [
          @bridge.value("w"),
        ]),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "notEqual", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-camera"),
          ]),
        ),
        v_initial,
        @bridge.value("W must walk"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.value(
          @bridge.compare(
            @bridge.value(
              @bridge.number(
                @bridge.checked_invoke(@bridge.global("Number"), [
                  @bridge.get(
                    @bridge.checked_call(v_initial, "split", [
                      @bridge.value(","),
                    ]),
                    @bridge.text(@bridge.value(2)),
                  ),
                ]),
              ) -
              @bridge.number(
                @bridge.checked_invoke(@bridge.global("Number"), [
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.resolve(
                        @bridge.checked_call(v_stage, "getAttribute", [
                          @bridge.value("data-camera"),
                        ]),
                      ),
                      "split",
                      [@bridge.value(",")],
                    ),
                    @bridge.text(@bridge.value(2)),
                  ),
                ]),
              ),
            ),
            @bridge.value(0.4),
            ">",
          ),
        ),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "notEqual", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-pods"),
          ]),
        ),
        v_carrier,
        @bridge.value("carrier should move"),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "notEqual", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-agent-positions"),
          ]),
        ),
        v_agents,
        @bridge.value("agent should walk"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("cleanroom"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-stage[data-working-wafers=\"2\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([
              (
                "name",
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("光刻"),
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
      @bridge.checked_call(v_assert.val, "match", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value("#fab-tool-name"),
            ]),
            "innerText",
            [],
          ),
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("光刻"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_stage, "evaluate", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("lithography"),
        ]),
      )
      |> ignore
      let v_tools : @bridge.V = @bridge.list([
        @bridge.list([
          @bridge.value("晶圆入库"),
          @bridge.value("ST-01"),
          @bridge.value("提升"),
        ]),
        @bridge.list([
          @bridge.value("薄膜沉积"),
          @bridge.value("DP-02"),
          @bridge.value("沉积"),
        ]),
        @bridge.list([
          @bridge.value("光刻"),
          @bridge.value("LI-03"),
          @bridge.value("反射光路"),
        ]),
        @bridge.list([
          @bridge.value("刻蚀"),
          @bridge.value("ET-04"),
          @bridge.value("等离子刻蚀"),
        ]),
        @bridge.list([
          @bridge.value("量测"),
          @bridge.value("IN-05"),
          @bridge.value("采样"),
        ]),
        @bridge.list([
          @bridge.value("电性测试"),
          @bridge.value("TE-06"),
          @bridge.value("探针接触"),
        ]),
        @bridge.list([
          @bridge.value("单片清洗"),
          @bridge.value("WC-07"),
          @bridge.value("喷淋"),
        ]),
        @bridge.list([
          @bridge.value("涂胶显影"),
          @bridge.value("CT-08"),
          @bridge.value("烘烤"),
        ]),
        @bridge.list([
          @bridge.value("离子注入"),
          @bridge.value("IM-09"),
          @bridge.value("质量筛选"),
        ]),
        @bridge.list([
          @bridge.value("CMP 抛光"),
          @bridge.value("CP-10"),
          @bridge.value("抛光"),
        ]),
        @bridge.list([
          @bridge.value("划片贴装"),
          @bridge.value("PK-11"),
          @bridge.value("沿划片道切割"),
        ]),
        @bridge.list([
          @bridge.value("封装终测"),
          @bridge.value("FT-12"),
          @bridge.value("插座测试"),
        ]),
      ])
      for item_5821 in @bridge.entries(v_tools) {
        let group_5831 : @bridge.V = item_5821
        let v_name : @bridge.V = @bridge.get(group_5831, "0")
        let v_id : @bridge.V = @bridge.get(group_5831, "1")
        let v_step : @bridge.V = @bridge.get(group_5831, "2")
        let v_prior : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-camera"),
          ]),
        )
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_view, "locator", [
                @bridge.value("#fab-stations"),
              ]),
              "getByRole",
              [
                @bridge.value("button"),
                @bridge.object([
                  (
                    "name",
                    @bridge.checked_construct(@bridge.global("RegExp"), [v_name]),
                  ),
                ]),
              ],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.add(
                @bridge.add(
                  @bridge.value("#fab-stage:not([data-camera=\""),
                  v_prior,
                ),
                @bridge.value("\"])"),
              ),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        let v_from : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-camera"),
          ]),
        )
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "getByRole", [
              @bridge.value("button"),
              @bridge.object([("name", @bridge.value("打开设备"))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.add(
                @bridge.add(@bridge.value("#fab-stage[data-machine=\""), v_id),
                @bridge.value("\"][data-cover-lift=\"1.000\"]"),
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
                @bridge.value("#fab-route-nav"),
              ]),
              "isVisible",
              [],
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "getByText", [
              @bridge.value("设备与原理"),
              @bridge.object([("exact", @bridge.value(true))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        for
          item_6430 in @bridge.entries(
            @bridge.list([
              @bridge.value("#fab-tool-reference"),
              @bridge.value("#fab-process-reference"),
            ]),
          ) {
          let v_source : @bridge.V = item_6430
          @bridge.checked_call(v_assert.val, "match", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [v_source]),
                "getAttribute",
                [@bridge.value("href")],
              ),
            ),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^https:\\/\\/"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(v_assert.val, "ok", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [v_source]),
                "isVisible",
                [],
              ),
            ),
          ])
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "getByText", [
              @bridge.value("设备与原理"),
              @bridge.object([("exact", @bridge.value(true))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        let v_first_chapter_camera : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-camera"),
          ]),
        )
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "getByRole", [
              @bridge.value("button"),
              @bridge.object([("name", v_step), ("exact", @bridge.value(true))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-process-step"),
            ]),
          ),
          @bridge.value("1"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.add(
                @bridge.add(
                  @bridge.value("#fab-stage:not([data-camera=\""),
                  v_first_chapter_camera,
                ),
                @bridge.value("\"])"),
              ),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "ok", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_view, "locator", [
                @bridge.value("#fab-step-detail"),
              ]),
              "textContent",
              [],
            ),
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_view, "locator", [
                @bridge.value(
                  "#fab-stage[data-process-motion^=\"0.6\"], #fab-stage[data-process-motion^=\"0.7\"]",
                ),
              ]),
              "first",
              [],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.add(@bridge.value("cutaway-"), v_id),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "getByText", [
              @bridge.value("机械总成"),
              @bridge.object([("exact", @bridge.value(true))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        let v_selector : @bridge.V = @bridge.checked_call(v_view, "locator", [
          @bridge.value("#fab-assembly"),
        ])
        let v_part_ids : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_selector, "locator", [
              @bridge.value("option"),
            ]),
            "evaluateAll",
            [@bridge.get(@bridge.get(bindings, "probes"), "probe2")],
          ),
        )
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(v_part_ids, "length"),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_id, @bridge.value("LI-03"))),
            ) {
            @bridge.value(10)
          } else {
            @bridge.value(4)
          },
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.checked_construct(@bridge.global("Set"), [v_part_ids]),
            "size",
          ),
          @bridge.get(v_part_ids, "length"),
        ])
        |> ignore
        let v_all_parts : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value("#fab-assembly-detail"),
            ]),
            "textContent",
            [],
          ),
        )
        @bridge.checked_call(v_assert.val, "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(@bridge.global("Number"), "parseInt", [
                v_all_parts,
                @bridge.value(10),
              ]),
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_id, @bridge.value("LI-03"))),
                ) {
                @bridge.value(1000)
              } else {
                @bridge.value(90)
              },
              ">=",
            ),
          ),
          @bridge.add(v_id, @bridge.value(" missing hardware")),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          v_id,
          @bridge.value("assembly detail:"),
          v_all_parts,
        ])
        |> ignore
        for item_7750 in @bridge.entries(v_part_ids) {
          let v_part : @bridge.V = item_7750
          @bridge.resolve(
            @bridge.checked_call(v_selector, "selectOption", [v_part]),
          )
          |> ignore
          @bridge.checked_call(v_assert.val, "equal", [
            @bridge.resolve(@bridge.checked_call(v_selector, "inputValue", [])),
            v_part,
          ])
          |> ignore
          @bridge.checked_call(v_assert.val, "match", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [
                  @bridge.value("#fab-assembly-detail"),
                ]),
                "textContent",
                [],
              ),
            ),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("\\d+ 个建模部件"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.checked_call(
                @bridge.list([
                  @bridge.value("source"),
                  @bridge.value("controls"),
                  @bridge.value("stages"),
                  @bridge.value("spindles"),
                  @bridge.value("scrub"),
                ]),
                "includes",
                [v_part],
              ),
            ) {
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.add(@bridge.add(v_id, @bridge.value("-")), v_part),
              ]),
            )
            |> ignore
          }
        }
        @bridge.resolve(
          @bridge.checked_call(v_selector, "selectOption", [@bridge.value("")]),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-process-step"),
            ]),
          ),
          @bridge.value("1"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.add(@bridge.value("machine-"), v_id),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "getByText", [
              @bridge.value("机械总成"),
              @bridge.object([("exact", @bridge.value(true))]),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_id, @bridge.value("LI-03"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(v_view, "locator", [
                    @bridge.value("#fab-steps"),
                  ]),
                  "getByRole",
                  [@bridge.value("button")],
                ),
                "nth",
                [@bridge.value(2)],
              ),
              "click",
              [],
            ),
          )
          |> ignore
          @bridge.checked_call(v_assert.val, "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_stage, "getAttribute", [
                @bridge.value("data-process-step"),
              ]),
            ),
            @bridge.value("2"),
          ])
          |> ignore
          @bridge.checked_call(v_assert.val, "ok", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [
                  @bridge.value("#fab-step-detail"),
                ]),
                "textContent",
                [],
              ),
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("LI-03"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_view, "getByRole", [
                @bridge.value("button"),
                @bridge.object([
                  ("name", @bridge.value("锡滴光源")),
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
              @bridge.checked_call(v_view, "locator", [
                @bridge.value(
                  "#fab-stage[data-process-step=\"0\"][data-process-motion^=\"0.7\"]",
                ),
              ]),
              "waitFor",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("euv-source"),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_view, "getByRole", [
                @bridge.value("button"),
                @bridge.object([
                  ("name", @bridge.value("双台扫描")),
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
              @bridge.checked_call(v_view, "locator", [
                @bridge.value(
                  "#fab-stage[data-process-step=\"2\"][data-process-motion^=\"0.6\"]",
                ),
              ]),
              "waitFor",
              [],
            ),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_screenshot.val, [
              v_page,
              @bridge.value("euv-twinscan"),
            ]),
          )
          |> ignore
          @bridge.resolve(@bridge.checked_call(v_canvas, "focus", [])) |> ignore
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_page, "keyboard"), "press", [
              @bridge.value("Escape"),
            ]),
          )
          |> ignore
        } else {
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_view, "getByRole", [
                @bridge.value("button"),
                @bridge.object([("name", @bridge.value("返回洁净室"))]),
              ]),
              "click",
              [],
            ),
          )
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_view, "locator", [
                @bridge.add(
                  @bridge.add(
                    @bridge.value("#fab-stage[data-mode=walk][data-camera=\""),
                    v_from,
                  ),
                  @bridge.value("\"]"),
                ),
              ]),
              "waitFor",
              [],
            ),
            "catch",
            [
              @bridge.value((v_error : @bridge.V) => {
                @bridge.promise(() => {
                  return @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.add(
                        @bridge.add(
                          @bridge.add(
                            @bridge.add(
                              @bridge.add(
                                @bridge.add(
                                  v_id,
                                  @bridge.value(" return expected "),
                                ),
                                v_from,
                              ),
                              @bridge.value("; got "),
                            ),
                            @bridge.resolve(
                              @bridge.checked_call(v_stage, "getAttribute", [
                                @bridge.value("data-mode"),
                              ]),
                            ),
                          ),
                          @bridge.value(" "),
                        ),
                        @bridge.resolve(
                          @bridge.checked_call(v_stage, "getAttribute", [
                            @bridge.value("data-camera"),
                          ]),
                        ),
                      ),
                      @bridge.object([("cause", v_error)]),
                    ]),
                  )
                })
              }),
            ],
          ),
        )
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_stage, "getAttribute", [
              @bridge.value("data-camera"),
            ]),
          ),
          v_from,
        ])
        |> ignore
      }
      let v_before_switch : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-camera"),
        ]),
      )
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("打开设备"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-stage[data-machine=\"FT-12\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("播放完整工艺"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      let v_cycle_step : @bridge.V = @bridge.value((v_index : @bridge.V) => {
        @bridge.call(v_view, "locator", [
          @bridge.add(
            @bridge.add(
              @bridge.value(
                "#fab-stage[data-machine=\"FT-12\"][data-process-step=\"",
              ),
              v_index,
            ),
            @bridge.value("\"]"),
          ),
        ])
      })
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_invoke(v_cycle_step, [@bridge.value(1)]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("暂停模拟"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      let v_paused_motion : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-process-motion"),
        ]),
      )
      @bridge.resolve(
        @bridge.checked_call(v_page, "waitForTimeout", [@bridge.value(260)]),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-process-motion"),
          ]),
        ),
        v_paused_motion,
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-process-step"),
          ]),
        ),
        @bridge.value("1"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("播放模拟"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_invoke(v_cycle_step, [@bridge.value(2)]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_invoke(v_cycle_step, [@bridge.value(0)]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value("#fab-stations"),
            ]),
            "getByRole",
            [
              @bridge.value("button"),
              @bridge.object([
                (
                  "name",
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("光刻"),
                    @bridge.value(""),
                  ]),
                ),
              ]),
            ],
          ),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-stage[data-machine=\"LI-03\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("返回洁净室"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.add(
              @bridge.add(
                @bridge.value("#fab-stage[data-mode=walk][data-camera=\""),
                v_before_switch,
              ),
              @bridge.value("\"]"),
            ),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("暂停模拟"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      let v_stopped : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_stage, "getAttribute", [
          @bridge.value("data-pods"),
        ]),
      )
      @bridge.resolve(
        @bridge.checked_call(v_page, "waitForTimeout", [@bridge.value(280)]),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-pods"),
          ]),
        ),
        v_stopped,
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("播放模拟"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("总览"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("overview"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([
              ("name", @bridge.value("设施")),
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
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-stage[data-facility=stack]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([
              ("name", @bridge.value("洁净空气")),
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
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-stage[data-system=air]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("factory-air"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [@bridge.value("#fab-deck")]),
          "selectOption",
          [@bridge.value("sub")],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-stage[data-facility=sub][data-system=\"\"]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("subfab"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([
              ("name", @bridge.value("超纯水")),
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
          @bridge.checked_call(v_view, "locator", [
            @bridge.value("#fab-stage[data-facility=stack][data-system=water]"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([
              ("name", @bridge.value("步行")),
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
          @bridge.checked_call(v_view, "getByRole", [
            @bridge.value("button"),
            @bridge.object([("name", @bridge.value("跟随"))]),
          ]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "getByRole", [
              @bridge.value("button"),
              @bridge.object([("name", @bridge.value("跟随"))]),
            ]),
            "getAttribute",
            [@bridge.value("aria-pressed")],
          ),
        ),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_screenshot.val, [
          v_page,
          @bridge.value("follow"),
        ]),
      )
      |> ignore
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.value("Fab draw budget"),
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-draw-calls"),
          ]),
        ),
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-triangles"),
          ]),
        ),
        @bridge.resolve(
          @bridge.checked_call(v_stage, "getAttribute", [
            @bridge.value("data-buffer"),
          ]),
        ),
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
  let group_208 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_208, "chromium")
  let group_283 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:fs/promises"),
  ])
  v_mkdir.val = @bridge.get(group_283, "mkdir")
  v_out.val = @bridge.get(
    @bridge.get(@bridge.global("process"), "env"),
    "FAB_SCREENSHOTS",
  )
  let v_standalone : @bridge.V = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("process"), "env"), "FAB_URL"),
    () => @bridge.value("http://127.0.0.1:17880/landmark-studio/fab.html"),
  )
  let v_town : @bridge.V = @bridge.get(
    @bridge.get(@bridge.global("process"), "env"),
    "FAB_TOWN_URL",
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
                        ("width", @bridge.value(1440)),
                        ("height", @bridge.value(900)),
                      ]),
                    ),
                  ]),
                ]),
              )
              let v_errors : @bridge.V = @bridge.list([])
              @bridge.checked_call(v_page, "on", [
                @bridge.value("pageerror"),
                @bridge.value((v_e : @bridge.V) => {
                  @bridge.call(v_errors, "push", [
                    @bridge.alternative(@bridge.get(v_e, "stack"), () => {
                      @bridge.get(v_e, "message")
                    }),
                  ])
                }),
              ])
              |> ignore
              if @bridge.truth(v_town) {
                let v_loaded : @bridge.V = @bridge.list([])
                @bridge.checked_call(v_page, "on", [
                  @bridge.value("request"),
                  @bridge.value((v_r : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("\\/fab(?:-model)?\\.(html|js|css)$"),
                            @bridge.value(""),
                          ]),
                          "test",
                          [
                            @bridge.get(
                              @bridge.construct(@bridge.global("URL"), [
                                @bridge.call(v_r, "url", []),
                              ]),
                              "pathname",
                            ),
                          ],
                        ),
                      ) {
                      @bridge.call(v_loaded, "push", [
                        @bridge.call(v_r, "url", []),
                      ])
                      |> ignore
                    }
                    @bridge.missing
                  }),
                ])
                |> ignore
                @bridge.resolve(@bridge.checked_call(v_page, "goto", [v_town]))
                |> ignore
                let v_entrance : @bridge.V = @bridge.checked_call(
                  @bridge.checked_call(v_page, "getByRole", [
                    @bridge.value("button"),
                    @bridge.object([
                      ("name", @bridge.value("晶圆厂")),
                      ("exact", @bridge.value(true)),
                    ]),
                  ]),
                  "filter",
                  [@bridge.object([("visible", @bridge.value(true))])],
                )
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_entrance, "first", []),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.checked_call(v_assert.val, "deepEqual", [
                  v_loaded,
                  @bridge.list([]),
                  @bridge.value("Town loaded fab before entry"),
                ])
                |> ignore
                let v_before : @bridge.V = @bridge.checked_call(v_page, "url", [])
                let v_map_camera : @bridge.V = @bridge.value(() => {
                  @bridge.call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
                  ])
                })
                @bridge.resolve(
                  @bridge.checked_call(v_page, "waitForFunction", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
                  ]),
                )
                |> ignore
                let v_before_camera : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_map_camera, []),
                )
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_entrance, "first", []),
                    "click",
                    [],
                  ),
                )
                |> ignore
                let v_dialog : @bridge.V = @bridge.checked_call(
                  v_page,
                  "locator",
                  [@bridge.value("dialog[data-study=fab]")],
                )
                @bridge.resolve(@bridge.checked_call(v_dialog, "waitFor", []))
                |> ignore
                let v_view : @bridge.V = @bridge.checked_call(
                  v_dialog,
                  "frameLocator",
                  [@bridge.value("iframe")],
                )
                @bridge.resolve(
                  @bridge.checked_invoke(v_exercise.val, [v_page, v_view]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([("name", @bridge.value("返回小镇"))]),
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
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.checked_call(v_page, "url", []),
                  v_before,
                ])
                |> ignore
                @bridge.checked_call(v_assert.val, "deepEqual", [
                  @bridge.resolve(@bridge.checked_invoke(v_map_camera, [])),
                  v_before_camera,
                ])
                |> ignore
                @bridge.resolve(@bridge.checked_call(v_page, "goForward", []))
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value("#fab-stage[data-ready=true]"),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value("#fab-canvas"),
                    ]),
                    "focus",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.get(v_page, "keyboard"),
                    "press",
                    [@bridge.value("Escape")],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_dialog, "waitFor", [
                    @bridge.object([("state", @bridge.value("detached"))]),
                  ]),
                )
                |> ignore
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.checked_call(v_page, "url", []),
                  v_before,
                ])
                |> ignore
                let v_direct : @bridge.V = @bridge.checked_construct(
                  @bridge.global("URL"),
                  [v_town],
                )
                @bridge.checked_call(
                  @bridge.get(v_direct, "searchParams"),
                  "set",
                  [@bridge.value("study"), @bridge.value("fab")],
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_page, "goto", [
                    @bridge.get(v_direct, "href"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value("#fab-stage[data-ready=true]"),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([("name", @bridge.value("返回小镇"))]),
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
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.checked_call(v_page, "url", []),
                  v_before,
                ])
                |> ignore
                @bridge.checked_call(@bridge.global("console"), "log", [
                  @bridge.value("Town entry, return, forward and Escape passed"),
                ])
                |> ignore
              } else {
                @bridge.resolve(
                  @bridge.checked_call(v_page, "goto", [v_standalone]),
                )
                |> ignore
                let v_animations : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
                  ]),
                )
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.get(v_animations, "length"),
                  @bridge.value(36),
                ])
                |> ignore
                for item_14003 in @bridge.entries(v_animations) {
                  let group_14013 : @bridge.V = item_14003
                  let v_id : @bridge.V = @bridge.get(group_14013, "0")
                  let v_title : @bridge.V = @bridge.get(group_14013, "1")
                  let v_poses : @bridge.V = @bridge.get(group_14013, "2")
                  @bridge.checked_call(v_assert.val, "ok", [
                    @bridge.value(
                      @bridge.compare(v_poses, @bridge.value(3), ">="),
                    ),
                    @bridge.add(
                      @bridge.add(
                        @bridge.add(v_id, @bridge.value(" ")),
                        v_title,
                      ),
                      @bridge.value(" must have distinct motion"),
                    ),
                  ])
                  |> ignore
                }
                @bridge.checked_call(@bridge.global("console"), "log", [
                  @bridge.value(
                    "Checked geometry motion and finite transforms in all",
                  ),
                  @bridge.get(v_animations, "length"),
                  @bridge.value("chapters"),
                ])
                |> ignore
                let v_logistics : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
                  ]),
                )
                @bridge.checked_call(v_assert.val, "ok", [
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_logistics, "minimum"),
                      @bridge.value(1.899),
                      ">=",
                    ),
                  ),
                  @bridge.add(
                    @bridge.value("carrier clearance "),
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      v_logistics,
                    ]),
                  ),
                ])
                |> ignore
                @bridge.checked_call(v_assert.val, "ok", [
                  @bridge.checked_call(
                    @bridge.get(v_logistics, "completed"),
                    "every",
                    [
                      @bridge.value((v_value : @bridge.V) => {
                        @bridge.value(
                          @bridge.compare(v_value, @bridge.value(3), ">="),
                        )
                      }),
                    ],
                  ),
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    v_logistics,
                  ]),
                ])
                |> ignore
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.get(v_logistics, "sawTrays"),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.checked_call(v_assert.val, "ok", [
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.get(v_logistics, "crossedCorner"),
                      () => @bridge.get(v_logistics, "sawTrayPath"),
                    ),
                    () => @bridge.get(v_logistics, "routeAligned"),
                  ),
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    v_logistics,
                  ]),
                ])
                |> ignore
                @bridge.checked_call(v_assert.val, "deepEqual", [
                  @bridge.get(v_logistics, "trackVisits"),
                  @bridge.list([
                    @bridge.value("coat"),
                    @bridge.value("develop"),
                    @bridge.value("coat"),
                    @bridge.value("develop"),
                  ]),
                ])
                |> ignore
                @bridge.checked_call(v_assert.val, "deepEqual", [
                  @bridge.get(v_logistics, "implantPass"),
                  @bridge.list([
                    @bridge.value("CT-08"),
                    @bridge.value("LI-03"),
                    @bridge.value("CT-08"),
                    @bridge.value("IM-09"),
                    @bridge.value("WC-07"),
                  ]),
                ])
                |> ignore
                @bridge.checked_call(@bridge.global("console"), "log", [
                  @bridge.value("Factory route"),
                  v_logistics,
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_exercise.val, [v_page, v_page]),
                )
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
                  @bridge.checked_call(v_mobile, "addInitScript", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_mobile, "goto", [v_standalone]),
                )
                |> ignore
                let v_stage : @bridge.V = @bridge.checked_call(
                  v_mobile,
                  "locator",
                  [@bridge.value("#fab-stage[data-ready=true]")],
                )
                @bridge.resolve(@bridge.checked_call(v_stage, "waitFor", []))
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "locator", [
                      @bridge.value("#fab-stage[data-buffer]"),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.resolve(
                    @bridge.checked_call(v_stage, "getAttribute", [
                      @bridge.value("data-playing"),
                    ]),
                  ),
                  @bridge.value("false"),
                ])
                |> ignore
                let group_15332 : @bridge.V = @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.resolve(
                      @bridge.checked_call(v_stage, "getAttribute", [
                        @bridge.value("data-buffer"),
                      ]),
                    ),
                    "split",
                    [@bridge.value("x")],
                  ),
                  "map",
                  [@bridge.global("Number")],
                )
                let v_w : @bridge.V = @bridge.get(group_15332, "0")
                let v_h : @bridge.V = @bridge.get(group_15332, "1")
                @bridge.checked_call(v_assert.val, "ok", [
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(@bridge.number(v_w) * @bridge.number(v_h)),
                      @bridge.value(400000),
                      "<=",
                    ),
                  ),
                ])
                |> ignore
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.resolve(
                    @bridge.checked_call(v_mobile, "evaluate", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
                    ]),
                  ),
                  @bridge.value(390),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "getByText", [
                      @bridge.value("工艺路线"),
                      @bridge.object([("exact", @bridge.value(true))]),
                    ]),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([
                        ("name", @bridge.value("注入掩模烘烤与显影")),
                      ]),
                    ]),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([("name", @bridge.value("下一工序"))]),
                    ]),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "locator", [
                      @bridge.value(
                        "#fab-stage[data-machine=\"IM-09\"][data-process-step=\"2\"]",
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
                      @bridge.checked_call(v_mobile, "locator", [
                        @bridge.value("#fab-route-position"),
                      ]),
                      "textContent",
                      [],
                    ),
                  ),
                  @bridge.value("13 / 20"),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "locator", [
                      @bridge.value("#fab-close-tool"),
                    ]),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "getByText", [
                      @bridge.value("工艺路线"),
                      @bridge.object([("exact", @bridge.value(true))]),
                    ]),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_screenshot.val, [
                    v_mobile,
                    @bridge.value("mobile"),
                  ]),
                )
                |> ignore
                let v_touch : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "context", []),
                    "newCDPSession",
                    [v_mobile],
                  ),
                )
                let v_forward : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([("name", @bridge.value("向前"))]),
                    ]),
                    "boundingBox",
                    [],
                  ),
                )
                let v_from : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_stage, "getAttribute", [
                    @bridge.value("data-camera"),
                  ]),
                )
                @bridge.resolve(
                  @bridge.checked_call(v_touch, "send", [
                    @bridge.value("Input.dispatchTouchEvent"),
                    @bridge.object([
                      ("type", @bridge.value("touchStart")),
                      (
                        "touchPoints",
                        @bridge.list([
                          @bridge.object([
                            (
                              "x",
                              @bridge.add(
                                @bridge.get(v_forward, "x"),
                                @bridge.value(22),
                              ),
                            ),
                            (
                              "y",
                              @bridge.add(
                                @bridge.get(v_forward, "y"),
                                @bridge.value(22),
                              ),
                            ),
                          ]),
                        ]),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_mobile, "waitForTimeout", [
                    @bridge.value(600),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_touch, "send", [
                    @bridge.value("Input.dispatchTouchEvent"),
                    @bridge.object([
                      ("type", @bridge.value("touchEnd")),
                      ("touchPoints", @bridge.list([])),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.checked_call(v_assert.val, "notEqual", [
                  @bridge.resolve(
                    @bridge.checked_call(v_stage, "getAttribute", [
                      @bridge.value("data-camera"),
                    ]),
                  ),
                  v_from,
                  @bridge.value("Touch controls must walk"),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(
                      @bridge.checked_call(v_mobile, "locator", [
                        @bridge.value("#fab-stations"),
                      ]),
                      "getByRole",
                      [
                        @bridge.value("button"),
                        @bridge.object([
                          (
                            "name",
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value("光刻"),
                              @bridge.value(""),
                            ]),
                          ),
                        ]),
                      ],
                    ),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([("name", @bridge.value("打开设备"))]),
                    ]),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "locator", [
                      @bridge.value(
                        "#fab-stage[data-machine=\"LI-03\"][data-cover-lift=\"1.000\"]",
                      ),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([("name", @bridge.value("反射光路"))]),
                    ]),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "locator", [
                      @bridge.value(
                        "#fab-stage[data-process-step=\"1\"][data-process-motion=\"1.000\"]",
                      ),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.resolve(
                    @bridge.checked_call(v_mobile, "evaluate", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
                    ]),
                  ),
                  @bridge.value(390),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_screenshot.val, [
                    v_mobile,
                    @bridge.value("mobile-cutaway"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([("name", @bridge.value("双台扫描"))]),
                    ]),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "locator", [
                      @bridge.value(
                        "#fab-stage[data-process-step=\"2\"][data-process-motion=\"1.000\"]",
                      ),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_screenshot.val, [
                    v_mobile,
                    @bridge.value("mobile-twinscan"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "getByRole", [
                      @bridge.value("button"),
                      @bridge.object([
                        ("name", @bridge.value("播放完整工艺")),
                      ]),
                    ]),
                    "tap",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "locator", [
                      @bridge.value(
                        "#fab-stage[data-playing=true][data-process-step=\"0\"]",
                      ),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_mobile, "locator", [
                      @bridge.value(
                        "#fab-stage[data-process-step=\"0\"][data-process-motion^=\"0.5\"]",
                      ),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.checked_call(@bridge.global("console"), "log", [
                  @bridge.value(
                    "Standalone walking, stations, simulation, following and mobile budget passed",
                  ),
                ])
                |> ignore
              }
              @bridge.checked_call(v_assert.val, "deepEqual", [
                v_errors,
                @bridge.list([]),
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
