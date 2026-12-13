///|
/// scripts/check-map-editor-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    if @bridge.truth(
        @bridge.call(@bridge.global("localStorage"), "getItem", [
          @bridge.value("moontown-town-life-v3-migrated"),
        ]),
      ) {
      return @bridge.missing
    }
    @bridge.call(@bridge.global("localStorage"), "setItem", [
      @bridge.value("moontown-town-life-v1"),
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("spark", @bridge.value(1000)),
          (
            "quest_done",
            @bridge.list([
              @bridge.value("create-avatar"),
              @bridge.value("first-walk"),
              @bridge.value("visit-building"),
              @bridge.value("first-chat"),
              @bridge.value("build-knowledge"),
              @bridge.value("publish-knowledge"),
              @bridge.value("collect-building"),
            ]),
          ),
          ("phone_log", @bridge.list([])),
          ("posts", @bridge.list([])),
          ("analytics", @bridge.list([])),
          ("last_report_tick", @bridge.value(0)),
          ("checkin_day", @bridge.value(-@bridge.number(@bridge.value(1)))),
        ]),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  let v_probe1 : @bridge.V = @bridge.value((v_c : @bridge.V) => {
    @bridge.get(
      @bridge.invoke(@bridge.global("getComputedStyle"), [v_c]),
      "pointerEvents",
    )
  })
  let v_probe2 : @bridge.V = @bridge.value(() => {
    let group_564 : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "__moontownGoldenValleyCamera",
    )
    let v_x : @bridge.V = @bridge.get(group_564, "x")
    let v_y : @bridge.V = @bridge.get(group_564, "y")
    let v_z : @bridge.V = @bridge.get(group_564, "z")
    return @bridge.list([v_x, v_y, v_z])
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.get(
            @bridge.call(@bridge.global("document"), "getElementById", [
              @bridge.value("energy-valley-canvas"),
            ]),
            "dataset",
          ),
          "townTool",
        ),
        @bridge.value("paint"),
      ),
    )
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "entries", [
            @bridge.global("localStorage"),
          ]),
          "filter",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_846 : @bridge.V = arg_0
              let v_key : @bridge.V = @bridge.get(group_846, "0")
              @bridge.call(v_key, "startsWith", [
                @bridge.value("moontown-town-life-v3"),
              ])
            }),
          ],
        ),
        "sort",
        [],
      ),
    ])
  })
  let v_probe5 : @bridge.V = @bridge.value(() => {
    let v_canvas : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("energy-valley-canvas")],
    )
    let v_camera : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "__moontownGoldenValleyCamera",
    )
    @bridge.call(@bridge.global("Object"), "assign", [
      v_camera,
      @bridge.object([
        ("x", @bridge.value(-@bridge.number(@bridge.value(10000)))),
        ("y", @bridge.value(-@bridge.number(@bridge.value(10000)))),
      ]),
    ])
    |> ignore
    @bridge.call(@bridge.global("window"), "__moontownGoldenValleyRender", [
      @bridge.value("map-editor-test"),
    ])
    |> ignore
    for
      item_1195 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.global("innerHeight")) *
            @bridge.number(@bridge.value(0.63)),
          ),
          @bridge.value(
            @bridge.number(@bridge.global("innerHeight")) *
            @bridge.number(@bridge.value(0.77)),
          ),
        ]),
      ) {
      let v_y : @bridge.V = item_1195
      for
        item_1263 in @bridge.entries(
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.global("innerWidth")) *
              @bridge.number(@bridge.value(0.55)),
            ),
            @bridge.value(
              @bridge.number(@bridge.global("innerWidth")) *
              @bridge.number(@bridge.value(0.78)),
            ),
          ]),
        ) {
        let v_x : @bridge.V = item_1263
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.call(@bridge.global("document"), "elementFromPoint", [
                  v_x, v_y,
                ]),
                v_canvas,
              ),
            ),
          ) {
          return @bridge.object([("x", v_x), ("y", v_y)])
        }
      }
    }
    return @bridge.null_value
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    let v_nodes : Ref[@bridge.V] = Ref(@bridge.missing)
    v_nodes.val = @bridge.get(
      @bridge.get(
        @bridge.get(
          @bridge.get(@bridge.global("window"), "__townPublicBaseline"),
          "world",
        ),
        "road_network",
      ),
      "nodes",
    )
    let v_occupied : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.call(v_nodes.val, "map", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_1600 : @bridge.V = arg_0
          let v_grid : @bridge.V = @bridge.get(group_1600, "grid")
          @bridge.add(
            @bridge.add(@bridge.get(v_grid, "column"), @bridge.value(",")),
            @bridge.get(v_grid, "row"),
          )
        }),
      ]),
    ])
    let v_points : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_1689 in @bridge.entries(v_nodes.val) {
      let group_1700 : @bridge.V = item_1689
      let group_1708 : @bridge.V = @bridge.get(group_1700, "grid")
      let v_column : @bridge.V = @bridge.get(group_1708, "column")
      let v_row : @bridge.V = @bridge.get(group_1708, "row")
      for
        item_1750 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value(1), @bridge.value(0)]),
            @bridge.list([@bridge.value(0), @bridge.value(1)]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(0),
            ]),
            @bridge.list([
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ]),
          ]),
        ) {
        let group_1761 : @bridge.V = item_1750
        let v_dx : @bridge.V = @bridge.get(group_1761, "0")
        let v_dy : @bridge.V = @bridge.get(group_1761, "1")
        let v_x : @bridge.V = @bridge.add(v_column, v_dx)
        let v_y : @bridge.V = @bridge.add(v_row, v_dy)
        let v_key : @bridge.V = @bridge.add(
          @bridge.add(v_x, @bridge.value(",")),
          v_y,
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_occupied, "has", [v_key])),
            ),
          ) {
          @bridge.call(v_points, "set", [v_key, @bridge.list([v_x, v_y])])
          |> ignore
        }
      }
    }
    return @bridge.call(
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_points, "values", []),
            ]),
          ]),
        ),
        "sort",
        [
          @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
            let group_2014 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_2014, "0")
            let v_y : @bridge.V = @bridge.get(group_2014, "1")
            let group_2022 : @bridge.V = arg_1
            let v_a : @bridge.V = @bridge.get(group_2022, "0")
            let v_b : @bridge.V = @bridge.get(group_2022, "1")
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "hypot", [
                  @bridge.value(
                    @bridge.number(v_x) - @bridge.number(@bridge.value(204)),
                  ),
                  @bridge.value(
                    @bridge.number(v_y) - @bridge.number(@bridge.value(100)),
                  ),
                ]),
              ) -
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "hypot", [
                  @bridge.value(
                    @bridge.number(v_a) - @bridge.number(@bridge.value(204)),
                  ),
                  @bridge.value(
                    @bridge.number(v_b) - @bridge.number(@bridge.value(100)),
                  ),
                ]),
              ),
            )
          }),
        ],
      ),
      "slice",
      [@bridge.value(0), @bridge.value(120)],
    )
  })
  let v_probe7 : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
    let group_2155 : @bridge.V = arg_0
    let group_2163 : @bridge.V = @bridge.get(group_2155, "cell")
    let v_x : @bridge.V = @bridge.get(group_2163, "0")
    let v_y : @bridge.V = @bridge.get(group_2163, "1")
    let v_point : @bridge.V = @bridge.get(group_2155, "point")
    let v_local_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_canvas : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("energy-valley-canvas")],
    )
    let v_rect : @bridge.V = @bridge.call(v_canvas, "getBoundingClientRect", [])
    let v_camera : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "__moontownGoldenValleyCamera",
    )
    let v_projection : @bridge.V = @bridge.get(v_canvas, "townProjection")
    let v_local_x : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_point, "x")) -
      @bridge.number(@bridge.get(v_rect, "left")),
    )
    let v_screen_y : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_point, "y")) -
      @bridge.number(@bridge.get(v_rect, "top")),
    )
    v_local_y.val = @bridge.or_else(
      @bridge.method_if(v_projection, "localY", [v_local_x, v_screen_y]),
      () => v_screen_y,
    )
    @bridge.put(
      v_camera,
      "x",
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(32)) *
            @bridge.number(
              @bridge.value(@bridge.number(v_x) - @bridge.number(v_y)),
            ),
          ),
        ) -
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_local_x) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_rect, "width")) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
            ) /
            @bridge.number(@bridge.get(v_camera, "z")),
          ),
        ),
      ),
    )
    |> ignore
    @bridge.put(
      v_camera,
      "y",
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(16)) *
            @bridge.number(@bridge.add(@bridge.add(v_x, v_y), @bridge.value(1))),
          ),
        ) -
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_local_y.val) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.or_else(@bridge.get(v_projection, "h"), () => {
                        @bridge.get(v_rect, "height")
                      }),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
            ) /
            @bridge.number(@bridge.get(v_camera, "z")),
          ),
        ),
      ),
    )
    |> ignore
    @bridge.call(@bridge.global("window"), "__moontownGoldenValleyRender", [
      @bridge.value("map-editor-test"),
    ])
    |> ignore
    @bridge.missing
  })
  let v_probe8 : @bridge.V = @bridge.value(() => {
    @bridge.put(
      @bridge.get(@bridge.global("window"), "__moontownGoldenValleyCamera"),
      "z",
      @bridge.value(0.65),
    )
    |> ignore
    @bridge.missing
  })
  let v_probe9 : @bridge.V = @bridge.value(() => {
    @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_resolve : @bridge.V) => {
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          @bridge.value(() => {
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [v_resolve])
          }),
        ])
      }),
    ])
  })
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
    ("probe3", v_probe3),
    ("probe4", v_probe4),
    ("probe5", v_probe5),
    ("probe6", v_probe6),
    ("probe7", v_probe7),
    ("probe8", v_probe8),
    ("probe9", v_probe9),
  ])
}
