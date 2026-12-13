///|
/// scripts/bake-science-city-landmarks.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let group_254 : @bridge.V = @bridge.checked_call(
      @bridge.get(@bridge.global("process"), "argv"),
      "slice",
      [@bridge.value(2)],
    )
    let v_origin : @bridge.V = @bridge.get(group_254, "0")
    let v_library : @bridge.V = @bridge.get(group_254, "1")
    let group_300 : @bridge.V = @bridge.resolve(
      @bridge.invoke(@bridge.get(bindings, "load"), [
        @bridge.checked_invoke(@bridge.get(bindings, "pathToFileURL"), [
          v_library,
        ]),
      ]),
    )
    let v_chromium : @bridge.V = @bridge.get(group_300, "chromium")
    let v_root : @bridge.V = @bridge.value("src/ui/landmark-studio/web/")
    let v_inputs : @bridge.V = @bridge.list([
      @bridge.value("models.js"),
      @bridge.value("town-bake.js"),
      @bridge.value("scene-adapter.js"),
      @bridge.value("region-geometry.js"),
      @bridge.value("vendor/moonrend-v1.js"),
    ])
    let v_hash : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "createHash"),
      [@bridge.value("sha256")],
    )
    for item_531 in @bridge.entries(v_inputs) {
      let v_name : @bridge.V = item_531
      @bridge.checked_call(v_hash, "update", [
        @bridge.checked_call(@bridge.get(bindings, "fs"), "readFileSync", [
          @bridge.add(v_root, v_name),
        ]),
      ])
      |> ignore
    }
    let v_anchors : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.checked_call(@bridge.get(bindings, "fs"), "readFileSync", [
          @bridge.add(v_root, @bridge.value("region-anchors.json")),
        ]),
      ],
    )
    @bridge.checked_call(v_hash, "update", [
      @bridge.checked_call(@bridge.global("JSON"), "stringify", [
        @bridge.get(v_anchors, "landmarkAxes"),
      ]),
    ])
    |> ignore
    let v_places : @bridge.V = @bridge.checked_call(
      @bridge.checked_call(@bridge.global("Object"), "entries", [
        @bridge.get(v_anchors, "landmarkAxes"),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_774 : @bridge.V = arg_0
          let v_id : @bridge.V = @bridge.get(group_774, "0")
          let group_778 : @bridge.V = @bridge.get(group_774, "1")
          let v_e : @bridge.V = @bridge.get(group_778, "0")
          let v_s : @bridge.V = @bridge.get(group_778, "1")
          let object_788 = @bridge.object([])
          @bridge.put(object_788, "id", v_id) |> ignore
          @bridge.put(
            object_788,
            "component",
            if @bridge.truth(
                @bridge.call(v_id, "startsWith", [@bridge.value("center-")]),
              ) {
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.call(v_id, "slice", [@bridge.value(7)]),
              ])
            } else {
              @bridge.value(0)
            },
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_788,
            @bridge.invoke(@bridge.get(bindings, "bakeAxes"), [v_e, v_s]),
          ])
          |> ignore
          object_788
        }),
      ],
    )
    let v_browser : @bridge.V = @bridge.resolve(
      @bridge.checked_call(v_chromium, "launch", [
        @bridge.object([
          ("channel", @bridge.value("chrome")),
          ("args", @bridge.list([@bridge.value("--enable-unsafe-swiftshader")])),
        ]),
      ]),
    )
    {
      let outcome = @bridge.attempt_async(() => {
        let v_page : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_browser, "newPage", []),
        )
        @bridge.resolve(
          @bridge.checked_call(v_page, "goto", [
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.value("landmark-studio/districts.html#incubator"),
                v_origin,
              ]),
              "href",
            ),
          ]),
        )
        |> ignore
        let v_tiles : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_page, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
            v_places,
          ]),
        )
        for item_1146 in @bridge.entries(v_tiles) {
          let v_tile : @bridge.V = item_1146
          for
            item_1175 in @bridge.entries(
              if @bridge.truth(@bridge.get(v_tile, "front")) {
                @bridge.list([
                  @bridge.list([v_tile, @bridge.value("")]),
                  @bridge.list([
                    @bridge.get(v_tile, "front"),
                    @bridge.value("-front"),
                  ]),
                ])
              } else {
                @bridge.list([@bridge.list([v_tile, @bridge.value("")])])
              },
            ) {
            let group_1185 : @bridge.V = item_1175
            let v_part : @bridge.V = @bridge.get(group_1185, "0")
            let v_suffix : @bridge.V = @bridge.get(group_1185, "1")
            let v_path : @bridge.V = @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.value("town-projections/region-"),
                  @bridge.get(v_tile, "id"),
                ),
                v_suffix,
              ),
              @bridge.value(".webp"),
            )
            @bridge.checked_call(@bridge.get(bindings, "fs"), "writeFileSync", [
              @bridge.add(v_root, v_path),
              @bridge.checked_call(@bridge.global("Buffer"), "from", [
                @bridge.get(
                  @bridge.checked_call(@bridge.get(v_part, "source"), "split", [
                    @bridge.value(","),
                  ]),
                  @bridge.text(@bridge.value(1)),
                ),
                @bridge.value("base64"),
              ]),
            ])
            |> ignore
            @bridge.put(v_part, "source", v_path) |> ignore
          }
        }
        @bridge.checked_call(@bridge.get(bindings, "fs"), "writeFileSync", [
          @bridge.add(v_root, @bridge.value("region-projections.json")),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "version",
                @bridge.checked_call(v_hash, "digest", [@bridge.value("hex")]),
              ),
              ("tiles", v_tiles),
            ]),
          ]),
        ])
        |> ignore
        None
      })
      @bridge.resolve(@bridge.checked_call(v_browser, "close", [])) |> ignore
      match outcome {
        Ok(_) => ()
        Err(cause) => @bridge.throw_error(cause) |> ignore
      }
    }
    @bridge.object([])
  })
}
