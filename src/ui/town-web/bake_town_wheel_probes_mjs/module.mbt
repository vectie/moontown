///|
/// scripts/bake-town-wheel-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.put(
      @bridge.global("window"),
      "__townBakeZoomArt",
      @bridge.value(true),
    )
    |> ignore
    @bridge.call(@bridge.global("Object"), "defineProperty", [
      @bridge.global("navigator"),
      @bridge.value("deviceMemory"),
      @bridge.object([("get", @bridge.value(() => @bridge.value(8)))]),
    ])
    |> ignore
    @bridge.missing
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.global("document"), "documentElement"),
                "dataset",
              ),
              "wenyuGentleGroundTrial",
            ),
            @bridge.value("ready"),
          ),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.global("document"), "documentElement"),
                  "dataset",
                ),
                "landmarkModels",
              ),
              @bridge.value("ready"),
            ),
          )
        },
      ),
      () => {
        @bridge.method_if(
          @bridge.get(@bridge.global("window"), "__townLandmarkPainter"),
          "districtReady",
          [],
        )
      },
    )
  })
  let v_probe2 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.global("document"), "documentElement"),
            "dataset",
          ),
          "regionGround",
        ),
        @bridge.value("ready"),
      ),
    )
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.global("document"), "documentElement"),
            "dataset",
          ),
          "frontierVersion",
        ),
        @bridge.value("exterior-city-v3"),
      ),
    )
  })
  let v_probe4 : @bridge.V = @bridge.value((v_quadrants : @bridge.V) => {
    @bridge.promise(() => {
      let v_canvas : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("canvas")],
      )
      @bridge.put(v_canvas, "width", @bridge.value(2048)) |> ignore
      @bridge.put(v_canvas, "height", @bridge.value(1536)) |> ignore
      let v_ctx : @bridge.V = @bridge.checked_call(v_canvas, "getContext", [
        @bridge.value("2d"),
      ])
      @bridge.put(v_ctx, "imageSmoothingQuality", @bridge.value("high"))
      |> ignore
      for
        item_714 in @bridge.entries(
          @bridge.checked_call(v_quadrants, "entries", []),
        ) {
        let group_724 : @bridge.V = item_714
        let v_i : @bridge.V = @bridge.get(group_724, "0")
        let v_src : @bridge.V = @bridge.get(group_724, "1")
        let v_image : @bridge.V = @bridge.checked_construct(
          @bridge.global("Image"),
          [],
        )
        @bridge.put(v_image, "src", v_src) |> ignore
        @bridge.resolve(@bridge.checked_call(v_image, "decode", [])) |> ignore
        @bridge.checked_call(v_ctx, "drawImage", [
          v_image,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
              ),
            ) *
            @bridge.number(@bridge.value(1024)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.checked_call(@bridge.global("Math"), "floor", [
                @bridge.value(
                  @bridge.number(v_i) / @bridge.number(@bridge.value(2)),
                ),
              ]),
            ) *
            @bridge.number(@bridge.value(768)),
          ),
          @bridge.value(1024),
          @bridge.value(768),
        ])
        |> ignore
      }
      return @bridge.checked_call(v_canvas, "toDataURL", [
        @bridge.value("image/webp"),
        @bridge.value(0.87),
      ])
    })
  })
  let v_probe5 : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
    let group_975 : @bridge.V = arg_0
    let v_x : @bridge.V = @bridge.get(group_975, "x")
    let v_y : @bridge.V = @bridge.get(group_975, "y")
    let v_z : @bridge.V = @bridge.get(group_975, "z")
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "__moontownGoldenValleyCamera",
    )
    @bridge.remove(v_c, "streetTransition") |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      v_c,
      @bridge.object([
        ("streetFollow", @bridge.value(false)),
        ("x", v_x),
        ("y", v_y),
        ("z", v_z),
      ]),
    ])
    |> ignore
    @bridge.call(@bridge.global("window"), "__moontownGoldenValleyRender", [
      @bridge.value("bake"),
    ])
    |> ignore
    let v_a : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("#energy-valley-canvas")],
    )
    return @bridge.list([
      @bridge.get(v_c, "x"),
      @bridge.get(v_c, "y"),
      @bridge.get(v_c, "z"),
      @bridge.get(v_a, "width"),
      @bridge.get(v_a, "height"),
      @bridge.get(v_a, "clientWidth"),
      @bridge.get(v_a, "clientHeight"),
      @bridge.call(v_a, "toDataURL", [
        @bridge.value("image/webp"),
        @bridge.value(0.87),
      ]),
    ])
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
