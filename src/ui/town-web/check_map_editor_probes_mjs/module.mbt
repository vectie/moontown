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
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
    ("probe3", v_probe3),
    ("probe4", v_probe4),
    ("probe5", v_probe5),
  ])
}
