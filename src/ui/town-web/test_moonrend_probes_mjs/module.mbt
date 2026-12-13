///|
/// src/ui/rabbita-town/scripts/test-moonrend-probes.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((v_places : @bridge.V) => {
    @bridge.promise(() => {
      let group_58 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./town-bake.js"), []),
      )
      let v_bake_tiles : @bridge.V = @bridge.get(group_58, "bakeTiles")
      let v_tiles : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_bake_tiles, [v_places]),
      )
      for
        item_163 in @bridge.entries(
          @bridge.checked_call(v_tiles, "flatMap", [
            @bridge.value((v_t : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_t, "front")) {
                @bridge.list([v_t, @bridge.get(v_t, "front")])
              } else {
                @bridge.list([v_t])
              }
            }),
          ]),
        ) {
        let v_part : @bridge.V = item_163
        let v_im : @bridge.V = @bridge.checked_construct(
          @bridge.global("Image"),
          [],
        )
        @bridge.put(v_im, "src", @bridge.get(v_part, "source")) |> ignore
        @bridge.resolve(@bridge.checked_call(v_im, "decode", [])) |> ignore
        let v_c : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("canvas")],
        )
        @bridge.put(
          v_c,
          "width",
          @bridge.put(v_c, "height", @bridge.value(128)),
        )
        |> ignore
        let v_ctx : @bridge.V = @bridge.checked_call(v_c, "getContext", [
          @bridge.value("2d"),
        ])
        @bridge.checked_call(v_ctx, "drawImage", [
          v_im,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(128),
          @bridge.value(128),
        ])
        |> ignore
        let v_rgba : @bridge.V = @bridge.get(
          @bridge.checked_call(v_ctx, "getImageData", [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(128),
            @bridge.value(128),
          ]),
          "data",
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_rgba, "some", [
                  @bridge.value((v_v : @bridge.V, v_i : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(
                            @bridge.number(v_i) %
                            @bridge.number(@bridge.value(4)),
                          ),
                          @bridge.value(3),
                        ),
                      ),
                      () => v_v,
                    )
                  }),
                ]),
              ),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_invoke(@bridge.global("Error"), [
              @bridge.value("Empty projection"),
            ]),
          )
        }
      }
      return v_tiles
    })
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      let group_766 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./town-space.js"), []),
      )
      let v_install_town_spaces : @bridge.V = @bridge.get(
        group_766, "installTownSpaces",
      )
      let v_host : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("section")],
      )
      @bridge.put(v_host, "className", @bridge.value("town-space-host"))
      |> ignore
      @bridge.put(
        @bridge.get(v_host, "dataset"),
        "space",
        @bridge.checked_call(@bridge.global("JSON"), "stringify", [
          @bridge.object([
            ("context", @bridge.object([("key", @bridge.value("compute"))])),
            ("kind", @bridge.value("compute")),
          ]),
        ]),
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_call(@bridge.global("document"), "querySelector", [
          @bridge.value("#app"),
        ]),
        "append",
        [v_host],
      )
      |> ignore
      @bridge.checked_invoke(v_install_town_spaces, [
        @bridge.value(() => @bridge.missing),
      ])
      |> ignore
      @bridge.missing
    })
  })
  let v_probe2 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.equal(
        @bridge.call(@bridge.global("document"), "querySelector", [
          @bridge.value("[data-traffic],[data-draw-calls]"),
        ]),
        @bridge.null_value,
      ),
    )
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
    @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_resolve : @bridge.V) => {
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          @bridge.value(() => {
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [
              @bridge.value(() => @bridge.invoke(v_resolve, [])),
            ])
          }),
        ])
      }),
    ])
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    @bridge.alternative(@bridge.get(@bridge.global("window"), "wenyuStudio"), () => {
      let object_1393 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_1393,
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("[data-traffic],[data-draw-calls]"),
          ]),
          "dataset",
        ),
      ])
      |> ignore
      object_1393
    })
  })
  let v_probe5 : @bridge.V = @bridge.value(() => {
    @bridge.get(@bridge.global("window"), "wenyuStudio")
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    for
      item_1556 in @bridge.entries(
        @bridge.list([
          @bridge.value("#projection"),
          @bridge.value("#clay"),
          @bridge.value("[data-light=\"blue\"]"),
        ]),
      ) {
      let v_s : @bridge.V = item_1556
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelector", [v_s]),
        "click",
        [],
      )
      |> ignore
    }
    @bridge.missing
  })
  let v_probe7 : @bridge.V = @bridge.value((v_b : @bridge.V) => {
    @bridge.call(v_b, "click", [])
  })
  let v_probe8 : @bridge.V = @bridge.value(() => {
    @bridge.call(
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelector", [
          @bridge.value("canvas"),
        ]),
        "getContext",
        [@bridge.value("webgl2")],
      ),
      "getError",
      [],
    )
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
  ])
}
