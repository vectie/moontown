///|
/// src/ui/landmark-studio/web/datacenter-flows.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_palette : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_flows : Ref[@bridge.V] = Ref(@bridge.missing)
  v_build_flows.val = @bridge.value((
    v_definitions : @bridge.V,
    v_span : @bridge.V,
  ) => {
    let v_items : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_up : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_tick : Ref[@bridge.V] = Ref(@bridge.missing)
    v_tick.val = @bridge.value((v_time : @bridge.V) => {
      for item_1213 in @bridge.entries(v_items.val) {
        let v_item : @bridge.V = item_1213
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_item, "tube"), "visible"),
              ),
            ),
          ) {
          continue
        }
        @bridge.call(@bridge.get(v_item, "arrows"), "forEach", [
          @bridge.value((v_a : @bridge.V, v_i : @bridge.V) => {
            let v_t : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_i) / @bridge.number(@bridge.value(5)),
                  ),
                  @bridge.value(
                    @bridge.number(v_time) * @bridge.number(@bridge.value(0.09)),
                  ),
                ),
              ) %
              @bridge.number(@bridge.value(1)),
            )
            @bridge.call(@bridge.get(v_a, "position"), "copy", [
              @bridge.call(@bridge.get(v_item, "curve"), "getPoint", [v_t]),
            ])
            |> ignore
            @bridge.call(@bridge.get(v_a, "quaternion"), "setFromUnitVectors", [
              v_up.val,
              @bridge.call(
                @bridge.call(@bridge.get(v_item, "curve"), "getTangent", [v_t]),
                "normalize",
                [],
              ),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
      }
      @bridge.missing
    })
    let v_root : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    v_items.val = @bridge.list([])
    @bridge.put(v_root, "renderOrder", @bridge.value(20)) |> ignore
    for item_313 in @bridge.entries(v_definitions) {
      let v_flow : @bridge.V = item_313
      let v_points : Ref[@bridge.V] = Ref(@bridge.missing)
      v_points.val = @bridge.call(@bridge.get(v_flow, "points"), "map", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.call(
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
              [],
            ),
            "fromArray",
            [v_p],
          )
        }),
      ])
      let v_curve : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "CurvePath"),
        [],
      )
      {
        let mut v_i : @bridge.V = @bridge.value(1)
        let mut first_446 = true
        while true {
          if first_446 {
            first_446 = false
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
                @bridge.compare(v_i, @bridge.get(v_points.val, "length"), "<"),
              ),
            ) {
            break
          }
          @bridge.call(v_curve, "add", [
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "LineCurve3"),
              [
                @bridge.get(
                  v_points.val,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                    ),
                  ),
                ),
                @bridge.get(v_points.val, @bridge.text(v_i)),
              ],
            ),
          ])
          |> ignore
        }
      }
      let v_material : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
        [
          @bridge.object([
            (
              "color",
              @bridge.get(
                v_palette.val,
                @bridge.text(@bridge.get(v_flow, "family")),
              ),
            ),
            ("transparent", @bridge.value(true)),
            ("opacity", @bridge.value(0.85)),
            ("depthTest", @bridge.value(false)),
            ("depthWrite", @bridge.value(false)),
          ]),
        ],
      )
      let v_tube : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
        [
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "TubeGeometry"),
            [
              v_curve,
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(32),
                @bridge.value(
                  @bridge.number(@bridge.get(v_points.val, "length")) *
                  @bridge.number(@bridge.value(12)),
                ),
              ]),
              @bridge.value(
                @bridge.number(v_span) * @bridge.number(@bridge.value(0.0022)),
              ),
              @bridge.value(6),
              @bridge.value(false),
            ],
          ),
          v_material,
        ],
      )
      @bridge.put(v_tube, "renderOrder", @bridge.value(20)) |> ignore
      let v_arrows : @bridge.V = @bridge.list([])
      let v_geometry : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "ConeGeometry"),
        [
          @bridge.value(
            @bridge.number(v_span) * @bridge.number(@bridge.value(0.006)),
          ),
          @bridge.value(
            @bridge.number(v_span) * @bridge.number(@bridge.value(0.02)),
          ),
          @bridge.value(7),
        ],
      )
      let v_arrow_material : @bridge.V = @bridge.call(v_material, "clone", [])
      @bridge.put(v_arrow_material, "opacity", @bridge.value(1)) |> ignore
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_949 = true
        while true {
          if first_949 {
            first_949 = false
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
          let v_m : @bridge.V = @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
            [v_geometry, v_arrow_material],
          )
          @bridge.put(v_m, "renderOrder", @bridge.value(21)) |> ignore
          @bridge.call(v_root, "add", [v_m]) |> ignore
          @bridge.call(v_arrows, "push", [v_m]) |> ignore
        }
      }
      @bridge.call(v_root, "add", [v_tube]) |> ignore
      @bridge.call(v_items.val, "push", [
        @bridge.object([
          ("flow", v_flow),
          ("curve", v_curve),
          ("tube", v_tube),
          ("arrows", v_arrows),
          ("geometry", v_geometry),
          ("material", v_material),
          ("arrowMaterial", v_arrow_material),
        ]),
      ])
      |> ignore
    }
    v_up.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
    )
    return @bridge.object([
      ("root", v_root),
      ("tick", v_tick.val),
      (
        "set",
        @bridge.value((v_family : @bridge.V, v_active : @bridge.V) => {
          for item_1480 in @bridge.entries(v_items.val) {
            let v_item : @bridge.V = item_1480
            let v_visible : @bridge.V = @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_item, "flow"), "family"),
                  v_family,
                ),
              ),
              () => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(v_family, @bridge.value("cooling")),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_item, "flow"), "family"),
                        @bridge.value("heat"),
                      ),
                    )
                  },
                )
              },
            )
            @bridge.put(@bridge.get(v_item, "tube"), "visible", v_visible)
            |> ignore
            @bridge.call(@bridge.get(v_item, "arrows"), "forEach", [
              @bridge.value((v_a : @bridge.V) => {
                @bridge.put(v_a, "visible", v_visible)
              }),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(v_item, "material"),
              "opacity",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_item, "flow"), "id"),
                      v_active,
                    ),
                  ),
                ) {
                @bridge.value(0.9)
              } else {
                @bridge.value(0.22)
              },
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_item, "arrowMaterial"),
              "opacity",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_item, "flow"), "id"),
                      v_active,
                    ),
                  ),
                ) {
                @bridge.value(1)
              } else {
                @bridge.value(0.25)
              },
            )
            |> ignore
          }
          @bridge.invoke(v_tick.val, [@bridge.value(0)]) |> ignore
          @bridge.missing
        }),
      ),
      (
        "dispose",
        @bridge.value(() => {
          for item_1789 in @bridge.entries(v_items.val) {
            let v_i : @bridge.V = item_1789
            @bridge.call(
              @bridge.get(@bridge.get(v_i, "tube"), "geometry"),
              "dispose",
              [],
            )
            |> ignore
            @bridge.call(@bridge.get(v_i, "geometry"), "dispose", []) |> ignore
            @bridge.call(@bridge.get(v_i, "material"), "dispose", []) |> ignore
            @bridge.call(@bridge.get(v_i, "arrowMaterial"), "dispose", [])
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_palette.val = @bridge.object([
    ("data", @bridge.value(2653301)),
    ("power", @bridge.value(13077566)),
    ("cooling", @bridge.value(3772356)),
    ("heat", @bridge.value(13003592)),
  ])
  @bridge.object([("buildFlows", v_build_flows.val)])
}
