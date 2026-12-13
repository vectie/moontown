///|
/// scripts/bake-science-city-landmarks-probes.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((v_places : @bridge.V) => {
    @bridge.promise(() => {
      let group_47 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./town-bake.js"), []),
      )
      let v_bake_tiles : @bridge.V = @bridge.get(group_47, "bakeTiles")
      let v_records : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_bake_tiles, [v_places]),
      )
      for
        item_136 in @bridge.entries(
          @bridge.checked_call(v_records, "flatMap", [
            @bridge.value((v_r : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_r, "front")) {
                @bridge.list([v_r, @bridge.get(v_r, "front")])
              } else {
                @bridge.list([v_r])
              }
            }),
          ]),
        ) {
        let v_tile : @bridge.V = item_136
        let v_image : @bridge.V = @bridge.checked_construct(
          @bridge.global("Image"),
          [],
        )
        @bridge.put(v_image, "src", @bridge.get(v_tile, "source")) |> ignore
        @bridge.resolve(@bridge.checked_call(v_image, "decode", [])) |> ignore
        let v_canvas : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("canvas")],
        )
        let v_ratio : @bridge.V = @bridge.checked_call(
          @bridge.global("Math"),
          "min",
          [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(850)) /
              @bridge.number(@bridge.get(v_image, "width")),
            ),
          ],
        )
        @bridge.put(
          v_canvas,
          "width",
          @bridge.checked_call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(@bridge.get(v_image, "width")) *
              @bridge.number(v_ratio),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          v_canvas,
          "height",
          @bridge.checked_call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(@bridge.get(v_image, "height")) *
              @bridge.number(v_ratio),
            ),
          ]),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_call(v_canvas, "getContext", [@bridge.value("2d")]),
          "drawImage",
          [
            v_image,
            @bridge.value(0),
            @bridge.value(0),
            @bridge.get(v_canvas, "width"),
            @bridge.get(v_canvas, "height"),
          ],
        )
        |> ignore
        @bridge.put(
          v_tile,
          "source",
          @bridge.checked_call(v_canvas, "toDataURL", [
            @bridge.value("image/webp"),
            @bridge.value(0.87),
          ]),
        )
        |> ignore
      }
      return v_records
    })
  })
  @bridge.object([("probe0", v_probe0)])
}
