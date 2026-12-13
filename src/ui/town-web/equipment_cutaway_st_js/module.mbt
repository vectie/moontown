///|
/// src/ui/landmark-studio/web/equipment-cutaway-st.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_group : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_drum : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_link : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bolts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_trolley_serial : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dock_face_y : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pad_base_y : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pad_height : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cushion_z : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reel_radius : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_belt_thickness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_roller_y : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_roller_z : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_roller_radius : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_trolley_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_spectra_carrier : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_timing_loop : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hoist_floor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_strap_span : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_spur_gear : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_trolley_mechanics : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_armature : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_hoist_tape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_trolley_motion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_induction_receiver : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_tdk_dock : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_cutaway : Ref[@bridge.V] = Ref(@bridge.missing)
  v_build_trolley_cover.val = @bridge.value((v_parent : @bridge.V) => {
    let v_shell : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Cleanway-style open-bottom enclosure"),
    ])
    let v_skirt : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Shape",
      ),
      [],
    )
    @bridge.call(v_skirt, "moveTo", [@bridge.value(0.54), @bridge.value(0.312)])
    |> ignore
    @bridge.call(v_skirt, "lineTo", [@bridge.value(0.647), @bridge.value(0.312)])
    |> ignore
    @bridge.call(v_skirt, "quadraticCurveTo", [
      @bridge.value(0.755),
      @bridge.value(0.312),
      @bridge.value(0.755),
      @bridge.value(0.202),
    ])
    |> ignore
    @bridge.call(v_skirt, "lineTo", [
      @bridge.value(0.755),
      @bridge.value(-@bridge.number(@bridge.value(0.725))),
    ])
    |> ignore
    @bridge.call(v_skirt, "quadraticCurveTo", [
      @bridge.value(0.755),
      @bridge.value(-@bridge.number(@bridge.value(0.798))),
      @bridge.value(0.688),
      @bridge.value(-@bridge.number(@bridge.value(0.798))),
    ])
    |> ignore
    @bridge.call(v_skirt, "lineTo", [
      @bridge.value(0.542),
      @bridge.value(-@bridge.number(@bridge.value(0.798))),
    ])
    |> ignore
    @bridge.call(v_skirt, "lineTo", [@bridge.value(0.542), @bridge.value(0.268)])
    |> ignore
    @bridge.call(v_skirt, "closePath", []) |> ignore
    let v_geometry : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "ExtrudeGeometry",
      ),
      [
        v_skirt,
        @bridge.object([
          ("depth", @bridge.value(1.006)),
          ("bevelEnabled", @bridge.value(false)),
          ("curveSegments", @bridge.value(8)),
        ]),
      ],
    )
    for
      item_1069 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_1069
      let v_cheek : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          v_geometry,
          @bridge.call(
            @equipment_support.required(bindings, "rig"),
            "material",
            [@bridge.value("pearl")],
          ),
        ],
      )
      @bridge.put(v_cheek, "name", @bridge.value("Rounded end cowl")) |> ignore
      @bridge.put(
        @equipment_support.required(v_cheek, "position"),
        "z",
        @bridge.value(-@bridge.number(@bridge.value(0.503))),
      )
      |> ignore
      @bridge.put(@equipment_support.required(v_cheek, "scale"), "x", v_side)
      |> ignore
      @bridge.call(v_shell, "add", [v_cheek]) |> ignore
      for
        item_1282 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_face : @bridge.V = item_1282
        @bridge.invoke(v_box.val, [
          v_shell,
          @bridge.value("rubber"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.655)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.648))),
          @bridge.value(
            @bridge.number(v_face) * @bridge.number(@bridge.value(0.511)),
          ),
          @bridge.value(0.066),
          @bridge.value(0.105),
          @bridge.value(0.017),
        ])
        |> ignore
        @bridge.invoke(v_bolts.val, [
          v_shell,
          @bridge.list([
            @bridge.list([
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.602)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.255))),
              @bridge.value(
                @bridge.number(v_face) * @bridge.number(@bridge.value(0.515)),
              ),
            ]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.685)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.767))),
              @bridge.value(
                @bridge.number(v_face) * @bridge.number(@bridge.value(0.515)),
              ),
            ]),
          ]),
          @bridge.value("z"),
          @bridge.value(0.026),
        ])
        |> ignore
      }
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("silver"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.566)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.64))),
        @bridge.value(0),
        @bridge.value(0.052),
        @bridge.value(0.036),
        @bridge.value(0.89),
      ])
      |> ignore
      @bridge.invoke(v_link.val, [
        v_shell,
        @bridge.value("silver"),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.56)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.68))),
          @bridge.value(-@bridge.number(@bridge.value(0.42))),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.56)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.36))),
          @bridge.value(0.43),
        ]),
        @bridge.value(0.028),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("pearl"),
      @bridge.value(0),
      @bridge.value(0.272),
      @bridge.value(0),
      @bridge.value(1.11),
      @bridge.value(0.08),
      @bridge.value(1.002),
    ])
    |> ignore
    for
      item_1653 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.493))),
          @bridge.value(0.493),
        ]),
      ) {
      let v_z : @bridge.V = item_1653
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("pearl"),
        @bridge.value(0),
        @bridge.value(0.146),
        v_z,
        @bridge.value(1.094),
        @bridge.value(0.256),
        @bridge.value(0.05),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("rubber"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.023))),
        v_z,
        @bridge.value(1.086),
        @bridge.value(0.079),
        @bridge.value(0.046),
      ])
      |> ignore
      @bridge.invoke(v_bolts.val, [
        v_shell,
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.49))),
            @bridge.value(0.212),
            v_z,
          ]),
          @bridge.list([@bridge.value(0.49), @bridge.value(0.212), v_z]),
        ]),
        @bridge.value("z"),
        @bridge.value(0.026),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("rubber"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.173))),
      @bridge.value(-@bridge.number(@bridge.value(0.49))),
      @bridge.value(1.06),
      @bridge.value(0.21),
      @bridge.value(0.028),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("silver"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.17))),
      @bridge.value(0.507),
      @bridge.value(0.117),
      @bridge.value(0.23),
      @bridge.value(0.027),
    ])
    |> ignore
    for
      item_1945 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.105))),
          @bridge.value(-@bridge.number(@bridge.value(0.174))),
          @bridge.value(-@bridge.number(@bridge.value(0.238))),
        ]),
      ) {
      let v_y : @bridge.V = item_1945
      @bridge.invoke(v_drum.val, [
        v_shell,
        @bridge.value("rubber"),
        @bridge.value(0),
        v_y,
        @bridge.value(0.524),
        @bridge.value(0.043),
        @bridge.value(0.011),
        @bridge.value("z"),
      ])
      |> ignore
    }
    return v_shell
  })
  v_build_spectra_carrier.val = @bridge.value((
    v_parent : @bridge.V,
    v_width : @bridge.V,
    v_flange_bottom : @bridge.V,
    v_flange_height : @bridge.V,
    v_flange_width : @bridge.V,
    v_flange_depth : @bridge.V,
    arg_6 : @bridge.V,
  ) => {
    let v_inspectable : @bridge.V = @bridge.defaulted(arg_6, () => {
      @bridge.value(false)
    })
    let v_depth : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(333)),
        ),
      ) /
      @bridge.number(@bridge.value(416)),
    )
    let v_height : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(335)),
        ),
      ) /
      @bridge.number(@bridge.value(416)),
    )
    let v_flange_top : @bridge.V = @bridge.add(v_flange_bottom, v_flange_height)
    let v_bottom : @bridge.V = @bridge.value(
      @bridge.number(v_flange_top) - @bridge.number(v_height),
    )
    let v_plinth : @bridge.V = @bridge.value(
      @bridge.number(v_height) * @bridge.number(@bridge.value(0.077)),
    )
    let v_housing_top : @bridge.V = @bridge.value(
      @bridge.number(v_flange_bottom) -
      @bridge.number(
        @bridge.value(
          @bridge.number(v_height) * @bridge.number(@bridge.value(0.04)),
        ),
      ),
    )
    let v_skin_height : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(@bridge.number(v_housing_top) - @bridge.number(v_bottom)),
      ) -
      @bridge.number(v_plinth),
    )
    let v_middle : @bridge.V = @bridge.add(
      @bridge.add(v_bottom, v_plinth),
      @bridge.value(
        @bridge.number(v_skin_height) / @bridge.number(@bridge.value(2)),
      ),
    )
    let v_flange : @bridge.V = @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("silver"),
      @bridge.value(0),
      @bridge.add(
        v_flange_bottom,
        @bridge.value(
          @bridge.number(v_flange_height) / @bridge.number(@bridge.value(2)),
        ),
      ),
      @bridge.value(0),
      v_flange_width,
      v_flange_height,
      v_flange_depth,
    ])
    @bridge.put(
      v_flange,
      "name",
      @bridge.value("Spectra carrier lifting flange"),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.add(
        v_housing_top,
        @bridge.value(
          @bridge.number(v_height) * @bridge.number(@bridge.value(0.02)),
        ),
      ),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_flange_width) * @bridge.number(@bridge.value(0.73)),
      ),
      @bridge.value(
        @bridge.number(v_height) * @bridge.number(@bridge.value(0.04)),
      ),
      @bridge.value(
        @bridge.number(v_flange_depth) * @bridge.number(@bridge.value(0.71)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("navy"),
      @bridge.value(0),
      @bridge.add(
        v_bottom,
        @bridge.value(
          @bridge.number(v_plinth) / @bridge.number(@bridge.value(2)),
        ),
      ),
      @bridge.value(0),
      v_width,
      v_plinth,
      v_depth,
    ])
    |> ignore
    if @bridge.truth(v_inspectable) {
      let v_near_side : @bridge.V = @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("rubber"),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.433)),
        ),
        v_middle,
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
          @bridge.number(@bridge.value(0.027)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.054)),
        ),
        v_skin_height,
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.846)),
        ),
      ])
      @bridge.put(
        v_near_side,
        "material",
        @bridge.call(
          @equipment_support.required(v_near_side, "material"),
          "clone",
          [],
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_near_side, "material"),
        "transparent",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_near_side, "material"),
        "opacity",
        @bridge.value(0.28),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_near_side, "material"),
        "depthWrite",
        @bridge.value(false),
      )
      |> ignore
      @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("rubber"),
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_width))) *
          @bridge.number(@bridge.value(0.433)),
        ),
        v_middle,
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
          @bridge.number(@bridge.value(0.027)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.054)),
        ),
        v_skin_height,
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.846)),
        ),
      ])
      |> ignore
      for
        item_3398 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.467))),
            @bridge.value(0.467),
          ]),
        ) {
        let v_y : @bridge.V = item_3398
        @bridge.invoke(v_box.val, [
          v_parent,
          @bridge.value("rubber"),
          @bridge.value(0),
          @bridge.add(
            v_middle,
            @bridge.value(@bridge.number(v_y) * @bridge.number(v_skin_height)),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
            @bridge.number(@bridge.value(0.027)),
          ),
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.827)),
          ),
          @bridge.value(
            @bridge.number(v_skin_height) * @bridge.number(@bridge.value(0.066)),
          ),
          @bridge.value(
            @bridge.number(v_depth) * @bridge.number(@bridge.value(0.846)),
          ),
        ])
        |> ignore
      }
      @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("rubber"),
        @bridge.value(0),
        v_middle,
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
          @bridge.number(@bridge.value(0.428)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.827)),
        ),
        @bridge.value(
          @bridge.number(v_skin_height) * @bridge.number(@bridge.value(0.87)),
        ),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.044)),
        ),
      ])
      |> ignore
    } else {
      @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("rubber"),
        @bridge.value(0),
        v_middle,
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
          @bridge.number(@bridge.value(0.027)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.92)),
        ),
        v_skin_height,
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.846)),
        ),
      ])
      |> ignore
    }
    let v_door : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value("Spectra removable door"),
      @bridge.value(0),
      v_middle,
      @bridge.value(0),
    ])
    @bridge.invoke(v_box.val, [
      v_door,
      @bridge.value("navy"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_depth) * @bridge.number(@bridge.value(0.436)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.906)),
      ),
      @bridge.value(
        @bridge.number(v_skin_height) * @bridge.number(@bridge.value(0.853)),
      ),
      @bridge.value(
        @bridge.number(v_depth) * @bridge.number(@bridge.value(0.071)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_door,
      @bridge.value("rubber"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_depth) * @bridge.number(@bridge.value(0.482)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.82)),
      ),
      @bridge.value(
        @bridge.number(v_skin_height) * @bridge.number(@bridge.value(0.754)),
      ),
      @bridge.value(
        @bridge.number(v_depth) * @bridge.number(@bridge.value(0.036)),
      ),
    ])
    |> ignore
    for
      item_3916 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_width))) *
            @bridge.number(@bridge.value(0.38)),
          ),
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.38)),
          ),
        ]),
      ) {
      let v_x : @bridge.V = item_3916
      @bridge.invoke(v_box.val, [
        v_door,
        @bridge.value("teal"),
        v_x,
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.497)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.026)),
        ),
        @bridge.value(
          @bridge.number(v_skin_height) * @bridge.number(@bridge.value(0.7)),
        ),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.006)),
        ),
      ])
      |> ignore
      @bridge.invoke(v_drum.val, [
        v_door,
        @bridge.value("steel"),
        @bridge.value(@bridge.number(v_x) * @bridge.number(@bridge.value(0.71))),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.496)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.085)),
        ),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.008)),
        ),
        @bridge.value("z"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_door,
        @bridge.value("rubber"),
        @bridge.value(@bridge.number(v_x) * @bridge.number(@bridge.value(0.71))),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.497)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.044)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.013)),
        ),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.006)),
        ),
      ])
      |> ignore
    }
    for
      item_4183 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_width))) *
            @bridge.number(@bridge.value(0.476)),
          ),
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.476)),
          ),
        ]),
      ) {
      let v_x : @bridge.V = item_4183
      for
        item_4231 in @bridge.entries(
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
              @bridge.number(@bridge.value(0.3)),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
              @bridge.number(@bridge.value(0.13)),
            ),
            @bridge.value(
              @bridge.number(v_depth) * @bridge.number(@bridge.value(0.04)),
            ),
            @bridge.value(
              @bridge.number(v_depth) * @bridge.number(@bridge.value(0.21)),
            ),
          ]),
        ) {
        let v_z : @bridge.V = item_4231
        @bridge.invoke(v_box.val, [
          v_parent,
          @bridge.value("navy"),
          v_x,
          v_middle,
          v_z,
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.048)),
          ),
          @bridge.value(
            @bridge.number(v_skin_height) * @bridge.number(@bridge.value(0.95)),
          ),
          @bridge.value(
            @bridge.number(v_depth) * @bridge.number(@bridge.value(0.031)),
          ),
        ])
        |> ignore
      }
    }
    for
      item_4380 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.26))),
          @bridge.value(-@bridge.number(@bridge.value(0.13))),
          @bridge.value(0),
          @bridge.value(0.13),
          @bridge.value(0.26),
        ]),
      ) {
      let v_band : @bridge.V = item_4380
      @bridge.invoke(v_box.val, [
        v_door,
        @bridge.value("navy"),
        @bridge.value(0),
        @bridge.value(@bridge.number(v_skin_height) * @bridge.number(v_band)),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.499)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.53)),
        ),
        @bridge.value(
          @bridge.number(v_skin_height) * @bridge.number(@bridge.value(0.034)),
        ),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.002)),
        ),
      ])
      |> ignore
    }
    return v_flange
  })
  v_timing_loop.val = @bridge.value((v_parent : @bridge.V) => {
    let v_loop : @bridge.V = @bridge.value((
      v_path : @bridge.V,
      v_radius : @bridge.V,
    ) => {
      @bridge.call(v_path, "moveTo", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(0.16)) - @bridge.number(v_radius),
        ),
      ])
      |> ignore
      @bridge.call(v_path, "lineTo", [
        @bridge.value(0.23),
        @bridge.value(
          @bridge.number(@bridge.value(0.16)) - @bridge.number(v_radius),
        ),
      ])
      |> ignore
      @bridge.call(v_path, "absarc", [
        @bridge.value(0.23),
        @bridge.value(0.16),
        v_radius,
        @bridge.value(
          @bridge.number(
            @bridge.value(
              -@bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ])
      |> ignore
      @bridge.call(v_path, "lineTo", [
        @bridge.value(0),
        @bridge.add(@bridge.value(0.16), v_radius),
      ])
      |> ignore
      @bridge.call(v_path, "absarc", [
        @bridge.value(0),
        @bridge.value(0.16),
        v_radius,
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) *
          @bridge.number(@bridge.value(1.5)),
        ),
      ])
      |> ignore
      @bridge.call(v_path, "closePath", []) |> ignore
      return v_path
    })
    let v_shape : @bridge.V = @bridge.invoke(v_loop, [
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Shape",
        ),
        [],
      ),
      @bridge.value(0.059),
    ])
    @bridge.call(@equipment_support.required(v_shape, "holes"), "push", [
      @bridge.invoke(v_loop, [
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Path",
          ),
          [],
        ),
        @bridge.value(0.047),
      ]),
    ])
    |> ignore
    let v_belt : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "ExtrudeGeometry",
          ),
          [
            v_shape,
            @bridge.object([
              ("depth", @bridge.value(0.027)),
              ("bevelEnabled", @bridge.value(false)),
              ("curveSegments", @bridge.value(12)),
            ]),
          ],
        ),
        @bridge.call(@equipment_support.required(bindings, "rig"), "material", [
          @bridge.value("rubber"),
        ]),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_belt, "rotation"),
      "y",
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_belt, "position"),
      "x",
      @bridge.value(0.291),
    )
    |> ignore
    @bridge.call(v_parent, "add", [v_belt]) |> ignore
    @bridge.missing
  })
  v_hoist_floor.val = @bridge.value((
    v_parent : @bridge.V,
    v_y : @bridge.V,
    v_width : @bridge.V,
    v_height : @bridge.V,
    v_depth : @bridge.V,
    v_paint : @bridge.V,
  ) => {
    for
      item_5226 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_5226
      @bridge.invoke(v_box.val, [
        v_parent,
        v_paint,
        @bridge.value(0),
        v_y,
        @bridge.add(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_side) *
                @bridge.number(@bridge.add(v_depth, @bridge.value(0.13))),
              ),
            ) /
            @bridge.number(@bridge.value(4)),
          ),
          @bridge.value(0.055),
        ),
        v_width,
        v_height,
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_depth) - @bridge.number(@bridge.value(0.13)),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_parent,
      v_paint,
      @bridge.value(0),
      v_y,
      @bridge.value(0.055),
      @bridge.value(0.264),
      v_height,
      @bridge.value(0.13),
    ])
    |> ignore
    for
      item_5385 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_5385
      @bridge.invoke(v_box.val, [
        v_parent,
        v_paint,
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_side) *
              @bridge.number(@bridge.add(v_width, @bridge.value(0.496))),
            ),
          ) /
          @bridge.number(@bridge.value(4)),
        ),
        v_y,
        @bridge.value(0.055),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_width) - @bridge.number(@bridge.value(0.496)),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        v_height,
        @bridge.value(0.13),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_strap_span.val = @bridge.value((
    v_panel : @bridge.V,
    v_ax : @bridge.V,
    v_ay : @bridge.V,
    v_az : @bridge.V,
    v_bx : @bridge.V,
    v_by : @bridge.V,
    v_bz : @bridge.V,
  ) => {
    let v_direction : Ref[@bridge.V] = Ref(@bridge.missing)
    v_direction.val = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(v_panel, "userData"),
        "direction",
      ),
      "set",
      [
        @bridge.value(@bridge.number(v_bx) - @bridge.number(v_ax)),
        @bridge.value(@bridge.number(v_by) - @bridge.number(v_ay)),
        @bridge.value(@bridge.number(v_bz) - @bridge.number(v_az)),
      ],
    )
    @bridge.call(@equipment_support.required(v_panel, "position"), "set", [
      @bridge.value(
        @bridge.number(@bridge.add(v_ax, v_bx)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(
        @bridge.number(@bridge.add(v_ay, v_by)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(
        @bridge.number(@bridge.add(v_az, v_bz)) /
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    @bridge.put(
      @equipment_support.required(v_panel, "scale"),
      "y",
      @bridge.call(v_direction.val, "length", []),
    )
    |> ignore
    @bridge.call(
      @equipment_support.required(v_panel, "quaternion"),
      "setFromUnitVectors",
      [
        @equipment_support.required(
          @equipment_support.required(v_panel, "userData"),
          "axis",
        ),
        @equipment_shapes.dispatch_normalize(v_direction.val, "normalize", []),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_spur_gear.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_paint : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_teeth : @bridge.V,
  ) => {
    let v_pitch : @bridge.V = @bridge.value(
      @bridge.number(v_teeth) * @bridge.number(@bridge.value(0.006)),
    )
    let v_shape : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Shape",
      ),
      [],
    )
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_5917 = true
      while true {
        if first_5917 {
          first_5917 = false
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
              @bridge.compare(
                v_i,
                @bridge.value(
                  @bridge.number(v_teeth) * @bridge.number(@bridge.value(4)),
                ),
                "<",
              ),
            ),
          ) {
          break
        }
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_i) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ) /
          @bridge.number(
            @bridge.value(
              @bridge.number(v_teeth) * @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        let v_r : @bridge.V = @bridge.add(
          v_pitch,
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(4)),
                    ),
                    @bridge.value(1),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.number(v_i) % @bridge.number(@bridge.value(4)),
                      ),
                      @bridge.value(2),
                    ),
                  )
                },
              ),
            ) {
            @bridge.value(0.007)
          } else {
            @bridge.value(-@bridge.number(@bridge.value(0.007)))
          },
        )
        let v_px : @bridge.V = @bridge.value(
          @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])) *
          @bridge.number(v_r),
        )
        let v_py : @bridge.V = @bridge.value(
          @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])) *
          @bridge.number(v_r),
        )
        if @bridge.truth(@bridge.value(@bridge.equal(v_i, @bridge.value(0)))) {
          @bridge.call(v_shape, "moveTo", [v_px, v_py]) |> ignore
        } else {
          @bridge.call(v_shape, "lineTo", [v_px, v_py]) |> ignore
        }
      }
    }
    @bridge.call(v_shape, "closePath", []) |> ignore
    let v_bore : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Path",
      ),
      [],
    )
    @bridge.call(v_bore, "absarc", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.014),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@equipment_support.required(v_shape, "holes"), "push", [v_bore])
    |> ignore
    let v_gear : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "ExtrudeGeometry",
          ),
          [
            v_shape,
            @bridge.object([
              ("depth", @bridge.value(0.022)),
              ("bevelEnabled", @bridge.value(false)),
            ]),
          ],
        ),
        @bridge.call(@equipment_support.required(bindings, "rig"), "material", [
          v_paint,
        ]),
      ],
    )
    @bridge.put(v_gear, "name", v_name) |> ignore
    @bridge.call(@equipment_support.required(v_gear, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_gear]) |> ignore
    return v_gear
  })
  // geometry is used in the workshop timeline and on the inspection test stand.
  v_build_trolley_mechanics.val = @bridge.value((v_body : @bridge.V) => {
    let v_drive : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("走行轮架"),
    ])
    @bridge.invoke(v_box.val, [
      v_drive,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.26),
      @bridge.value(0),
      @bridge.value(1.28),
      @bridge.value(0.18),
      @bridge.value(0.54),
    ])
    |> ignore
    let v_wheels : @bridge.V = @bridge.list([])
    let v_guide_rollers : @bridge.V = @bridge.list([])
    for
      item_6820 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.47))),
          @bridge.value(0.47),
        ]),
      ) {
      let v_x : @bridge.V = item_6820
      @bridge.invoke(v_drum.val, [
        v_drive,
        @bridge.value("silver"),
        v_x,
        @bridge.value(0.38),
        @bridge.value(0),
        @bridge.value(0.065),
        @bridge.value(0.87),
        @bridge.value("z"),
      ])
      |> ignore
      for
        item_6901 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.45))),
            @bridge.value(0.45),
          ]),
        ) {
        let v_z : @bridge.V = item_6901
        let v_side : @bridge.V = @bridge.call(@bridge.global("Math"), "sign", [
          v_z,
        ])
        @bridge.invoke(v_box.val, [
          v_drive,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0.29),
          @bridge.value(
            @bridge.number(v_z) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.134)),
              ),
            ),
          ),
          @bridge.value(0.17),
          @bridge.value(0.15),
          @bridge.value(0.09),
        ])
        |> ignore
        @bridge.invoke(v_ring.val, [
          v_drive,
          @bridge.value("copper"),
          v_x,
          @bridge.value(0.38),
          @bridge.value(
            @bridge.number(v_z) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.119)),
              ),
            ),
          ),
          @bridge.value("z"),
          @bridge.value(0.128),
        ])
        |> ignore
        @bridge.invoke(v_drum.val, [
          v_drive,
          @bridge.value("navy"),
          v_x,
          @bridge.value(0.38),
          @bridge.value(
            @bridge.number(v_z) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.144)),
              ),
            ),
          ),
          @bridge.value(0.086),
          @bridge.value(0.045),
          @bridge.value("z"),
        ])
        |> ignore
        let v_pivot : @bridge.V = @bridge.invoke(v_group.val, [
          v_drive,
          @bridge.value("走行轮"),
          v_x,
          @bridge.value(0.38),
          v_z,
        ])
        @bridge.invoke(v_drum.val, [
          v_pivot,
          @bridge.value("rubber"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.236),
          @bridge.value(0.1),
          @bridge.value("z"),
        ])
        |> ignore
        @bridge.invoke(v_drum.val, [
          v_pivot,
          @bridge.value("silver"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.call(@bridge.global("Math"), "sign", [v_z])) *
            @bridge.number(@bridge.value(0.06)),
          ),
          @bridge.value(0.148),
          @bridge.value(0.038),
          @bridge.value("z"),
        ])
        |> ignore
        @bridge.invoke(v_drum.val, [
          v_pivot,
          @bridge.value("navy"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.call(@bridge.global("Math"), "sign", [v_z])) *
            @bridge.number(@bridge.value(0.086)),
          ),
          @bridge.value(0.065),
          @bridge.value(0.018),
          @bridge.value("z"),
        ])
        |> ignore
        @bridge.invoke(v_ring.val, [
          v_pivot,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.call(@bridge.global("Math"), "sign", [v_z])) *
            @bridge.number(@bridge.value(0.082)),
          ),
          @bridge.value("z"),
          @bridge.value(0.15),
        ])
        |> ignore
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_7416 = true
          while true {
            if first_7416 {
              first_7416 = false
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
            let v_theta : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @equipment_support.required(
                          @bridge.global("Math"),
                          "PI",
                        ),
                      ) *
                      @bridge.number(@bridge.value(2)),
                    ),
                  ) *
                  @bridge.number(v_i),
                ),
              ) /
              @bridge.number(@bridge.value(5)),
            )
            @bridge.invoke(v_drum.val, [
              v_pivot,
              @bridge.value("amber"),
              @bridge.value(
                @bridge.number(@bridge.value(0.049)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_theta]),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.049)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_theta]),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sign", [v_z]),
                ) *
                @bridge.number(@bridge.value(0.086)),
              ),
              @bridge.value(0.026),
              @bridge.value(0.018),
              @bridge.value("z"),
            ])
            |> ignore
          }
        }
        @bridge.call(v_wheels, "push", [v_pivot]) |> ignore
      }
    }
    for
      item_7632 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.58))),
          @bridge.value(0.58),
        ]),
      ) {
      let v_x : @bridge.V = item_7632
      for
        item_7660 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_7660
        @bridge.invoke(v_box.val, [
          v_drive,
          @bridge.value("navy"),
          v_x,
          @bridge.value(0.303),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.247)),
          ),
          @bridge.value(0.14),
          @bridge.value(0.13),
          @bridge.value(0.13),
        ])
        |> ignore
        let v_roller : @bridge.V = @bridge.invoke(v_group.val, [
          v_drive,
          @bridge.value("Rail side guide roller"),
          v_x,
          @bridge.value(0.283),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.2975)),
          ),
        ])
        @bridge.invoke(v_drum.val, [
          v_roller,
          @bridge.value("teal"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.135),
          @bridge.value(0.059),
        ])
        |> ignore
        @bridge.invoke(v_drum.val, [
          v_roller,
          @bridge.value("silver"),
          @bridge.value(0.027),
          @bridge.value(0.03),
          @bridge.value(0),
          @bridge.value(0.035),
          @bridge.value(0.009),
        ])
        |> ignore
        @bridge.call(v_guide_rollers, "push", [
          @bridge.object([("roller", v_roller), ("side", v_side)]),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_bolts.val, [
      v_drive,
      @bridge.list([
        @bridge.list([
          @bridge.value(0.53),
          @bridge.value(0.36),
          @bridge.value(0.2),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.53))),
          @bridge.value(0.36),
          @bridge.value(0.2),
        ]),
        @bridge.list([
          @bridge.value(0.53),
          @bridge.value(0.36),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.53))),
          @bridge.value(0.36),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
        ]),
      ]),
    ])
    |> ignore
    let v_motor : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("走行电机与减速箱"),
    ])
    let v_axle_x : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.47)),
    )
    let v_input_x : @bridge.V = @bridge.add(v_axle_x, @bridge.value(0.216))
    let v_shaft_y : @bridge.V = @bridge.value(0.38)
    @bridge.invoke(v_box.val, [
      v_motor,
      @bridge.value("navy"),
      v_input_x,
      @bridge.value(
        @bridge.number(v_shaft_y) - @bridge.number(@bridge.value(0.14)),
      ),
      @bridge.value(0.05),
      @bridge.value(0.32),
      @bridge.value(0.14),
      @bridge.value(0.3),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_motor,
      @bridge.value("teal"),
      v_input_x,
      v_shaft_y,
      @bridge.value(0.075),
      @bridge.value(0.195),
      @bridge.value(0.2),
      @bridge.value("z"),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_8232 = true
      while true {
        if first_8232 {
          first_8232 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(6), "<")),
          ) {
          break
        }
        @bridge.invoke(v_drum.val, [
          v_motor,
          @bridge.value("steel"),
          v_input_x,
          v_shaft_y,
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.017))),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.032)),
            ),
          ),
          @bridge.value(0.213),
          @bridge.value(0.012),
          @bridge.value("z"),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_drum.val, [
      v_motor,
      @bridge.value("navy"),
      v_input_x,
      v_shaft_y,
      @bridge.value(-@bridge.number(@bridge.value(0.058))),
      @bridge.value(0.174),
      @bridge.value(0.033),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_armature.val, [
      v_motor,
      v_input_x,
      v_shaft_y,
      @bridge.value(0.2),
    ])
    |> ignore
    let v_coupling : @bridge.V = @bridge.invoke(v_group.val, [
      v_motor,
      @bridge.value("输出联轴器"),
      v_input_x,
      v_shaft_y,
      @bridge.value(0.225),
    ])
    @bridge.invoke(v_drum.val, [
      v_coupling,
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.133),
      @bridge.value(0.094),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_coupling,
      @bridge.value("navy"),
      @bridge.value(0.042),
      @bridge.value(0.018),
      @bridge.value(0.05),
      @bridge.value(0.036),
      @bridge.value(0.025),
      @bridge.value(0.012),
    ])
    |> ignore
    let v_encoder : @bridge.V = @bridge.invoke(v_group.val, [
      v_motor,
      @bridge.value("编码器盘"),
      v_input_x,
      v_shaft_y,
      @bridge.value(0.287),
    ])
    @bridge.invoke(v_drum.val, [
      v_encoder,
      @bridge.value("silver"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.127),
      @bridge.value(0.023),
      @bridge.value("z"),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_8674 = true
      while true {
        if first_8674 {
          first_8674 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(10), "<")),
          ) {
          break
        }
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ) *
                  @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(v_i),
            ),
          ) /
          @bridge.number(@bridge.value(10)),
        )
        @bridge.invoke(v_box.val, [
          v_encoder,
          @bridge.value("navy"),
          @bridge.value(
            @bridge.number(@bridge.value(0.047)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.047)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
            ),
          ),
          @bridge.value(0.014),
          @bridge.value(0.014),
          @bridge.value(0.017),
          @bridge.value(0.012),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_motor,
      @bridge.value("amber"),
      @bridge.add(v_input_x, @bridge.value(0.07)),
      @bridge.add(v_shaft_y, @bridge.value(0.065)),
      @bridge.value(0.304),
      @bridge.value(0.047),
      @bridge.value(0.034),
      @bridge.value(0.04),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_motor,
      @bridge.value("steel"),
      @bridge.add(v_input_x, @bridge.value(0.11)),
      @bridge.add(v_shaft_y, @bridge.value(0.105)),
      @bridge.value(0.314),
      @bridge.value(0.127),
      @bridge.value(0.05),
      @bridge.value(0.063),
    ])
    |> ignore
    let v_pinion : @bridge.V = @bridge.invoke(v_spur_gear.val, [
      v_motor,
      @bridge.value("减速箱输入小齿轮"),
      @bridge.value("amber"),
      v_input_x,
      v_shaft_y,
      @bridge.value(0.339),
      @bridge.value(12),
    ])
    let v_reduction : @bridge.V = @bridge.invoke(v_spur_gear.val, [
      v_motor,
      @bridge.value("减速箱输出齿轮"),
      @bridge.value("steel"),
      v_axle_x,
      v_shaft_y,
      @bridge.value(0.339),
      @bridge.value(24),
    ])
    @bridge.invoke(v_drum.val, [
      v_motor,
      @bridge.value("silver"),
      v_input_x,
      v_shaft_y,
      @bridge.value(0.322),
      @bridge.value(0.027),
      @bridge.value(0.14),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_motor,
      @bridge.value("silver"),
      v_axle_x,
      v_shaft_y,
      @bridge.value(0.31),
      @bridge.value(0.027),
      @bridge.value(0.15),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_link.val, [
      v_motor,
      @bridge.value("rubber"),
      @bridge.list([
        v_input_x,
        @bridge.value(0.33),
        @bridge.value(-@bridge.number(@bridge.value(0.075))),
      ]),
      @bridge.list([
        v_input_x,
        @bridge.value(0.24),
        @bridge.value(-@bridge.number(@bridge.value(0.27))),
      ]),
      @bridge.value(0.027),
    ])
    |> ignore
    @bridge.invoke(v_link.val, [
      v_motor,
      @bridge.value("rubber"),
      @bridge.list([
        v_input_x,
        @bridge.value(0.24),
        @bridge.value(-@bridge.number(@bridge.value(0.27))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.25))),
        @bridge.value(0.16),
        @bridge.value(-@bridge.number(@bridge.value(0.32))),
      ]),
      @bridge.value(0.027),
    ])
    |> ignore
    @bridge.invoke(v_bolts.val, [
      v_motor,
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.39))),
          @bridge.value(0.322),
          @bridge.value(0.14),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(0.322),
          @bridge.value(0.14),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.39))),
          @bridge.value(0.322),
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(0.322),
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
        ]),
      ]),
      @bridge.value("y"),
      @bridge.value(0.044),
    ])
    |> ignore
    let v_hoist : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("卷筒与双吊带"),
    ])
    @bridge.invoke(v_box.val, [
      v_hoist,
      @bridge.value("silver"),
      @bridge.value(0.15),
      @bridge.value(0.064),
      @bridge.value(-@bridge.number(@bridge.value(0.11))),
      @bridge.value(0.66),
      @bridge.value(0.065),
      @bridge.value(0.16),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_hoist,
      @bridge.value("teal"),
      @bridge.value(0.13),
      @bridge.value(0.162),
      @bridge.value(-@bridge.number(@bridge.value(0.23))),
      @bridge.value(0.163),
      @bridge.value(0.22),
      @bridge.value("x"),
    ])
    |> ignore
    for
      item_9583 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.048),
          @bridge.value(0.092),
          @bridge.value(0.136),
          @bridge.value(0.18),
          @bridge.value(0.224),
        ]),
      ) {
      let v_x : @bridge.V = item_9583
      @bridge.invoke(v_drum.val, [
        v_hoist,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.162),
        @bridge.value(-@bridge.number(@bridge.value(0.23))),
        @bridge.value(0.175),
        @bridge.value(0.02),
        @bridge.value("x"),
      ])
      |> ignore
    }
    @bridge.invoke(v_drum.val, [
      v_hoist,
      @bridge.value("silver"),
      @bridge.value(0.272),
      @bridge.value(0.16),
      @bridge.value(-@bridge.number(@bridge.value(0.23))),
      @bridge.value(0.041),
      @bridge.value(0.111),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_hoist,
      @bridge.value("silver"),
      @bridge.value(0.02),
      @bridge.value(0.16),
      @bridge.value(0),
      @bridge.value(0.051),
      @bridge.value(0.57),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_timing_loop.val, [v_hoist]) |> ignore
    let v_drive_pulleys : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.23))),
      ]),
      "map",
      [
        @bridge.value((v_z : @bridge.V) => {
          let v_pulley : @bridge.V = @bridge.invoke(v_group.val, [
            v_hoist,
            @bridge.value("Hoist timing pulley"),
            @bridge.value(0.305),
            @bridge.value(0.16),
            v_z,
          ])
          @bridge.invoke(v_drum.val, [
            v_pulley,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.098),
            @bridge.value(0.046),
            @bridge.value("x"),
          ])
          |> ignore
          @bridge.invoke(v_drum.val, [
            v_pulley,
            @bridge.value("navy"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.037),
            @bridge.value(0.058),
            @bridge.value("x"),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_pulley,
            @bridge.value("amber"),
            @bridge.value(0.026),
            @bridge.value(0.031),
            @bridge.value(0),
            @bridge.value(0.009),
            @bridge.value(0.023),
            @bridge.value(0.011),
          ])
          |> ignore
          return v_pulley
        }),
      ],
    )
    let v_reels : @bridge.V = @bridge.list([])
    for
      item_10091 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.19))),
          @bridge.value(0.19),
        ]),
      ) {
      let v_x : @bridge.V = item_10091
      let v_spool : @bridge.V = @bridge.invoke(v_group.val, [
        v_hoist,
        @bridge.value("Suspension tape reel"),
        v_x,
        @bridge.value(0.16),
        @bridge.value(0),
      ])
      @bridge.invoke(v_drum.val, [
        v_spool,
        @bridge.value("navy"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.128),
        @bridge.value(0.109),
        @bridge.value("x"),
      ])
      |> ignore
      let v_winding : @bridge.V = @bridge.invoke(v_drum.val, [
        v_spool,
        @bridge.value("amber"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_reel_radius.val) * @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0.075),
        @bridge.value("x"),
      ])
      @bridge.put(v_winding, "name", @bridge.value("Wound suspension tape"))
      |> ignore
      for
        item_10345 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.051))),
            @bridge.value(0.051),
          ]),
        ) {
        let v_delta : @bridge.V = item_10345
        @bridge.invoke(v_ring.val, [
          v_spool,
          @bridge.value("steel"),
          v_delta,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value("x"),
          @bridge.value(0.204),
        ])
        |> ignore
        @bridge.invoke(v_drum.val, [
          v_spool,
          @bridge.value("navy"),
          v_delta,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.155),
          @bridge.value(0.016),
          @bridge.value("x"),
        ])
        |> ignore
      }
      let v_mark : @bridge.V = @bridge.invoke(v_box.val, [
        v_spool,
        @bridge.value("pearl"),
        @bridge.value(0),
        v_reel_radius.val,
        @bridge.value(0),
        @bridge.value(0.071),
        @bridge.value(0.006),
        @bridge.value(0.025),
      ])
      let v_roller : @bridge.V = @bridge.invoke(v_group.val, [
        v_hoist,
        @bridge.value("Suspension tape guide roller"),
        v_x,
        v_roller_y.val,
        v_roller_z.val,
      ])
      @bridge.invoke(v_drum.val, [
        v_roller,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_roller_radius.val) * @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0.108),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_roller,
        @bridge.value("navy"),
        @bridge.value(0),
        @bridge.value(0.027),
        @bridge.value(0.027),
        @bridge.value(0.098),
        @bridge.value(0.012),
        @bridge.value(0.013),
      ])
      |> ignore
      for
        item_10743 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.057))),
            @bridge.value(0.057),
          ]),
        ) {
        let v_dx : @bridge.V = item_10743
        @bridge.invoke(v_drum.val, [
          v_hoist,
          @bridge.value("navy"),
          @bridge.add(v_x, v_dx),
          v_roller_y.val,
          v_roller_z.val,
          @bridge.value(0.051),
          @bridge.value(0.024),
          @bridge.value("x"),
        ])
        |> ignore
      }
      @bridge.invoke(v_box.val, [
        v_hoist,
        @bridge.value("navy"),
        v_x,
        @bridge.value(
          @bridge.number(v_roller_y.val) - @bridge.number(@bridge.value(0.04)),
        ),
        @bridge.value(
          @bridge.number(v_roller_z.val) - @bridge.number(@bridge.value(0.008)),
        ),
        @bridge.value(0.14),
        @bridge.value(0.034),
        @bridge.value(0.073),
      ])
      |> ignore
      let v_ribbon : @bridge.V = @bridge.value((
        v_parent : @bridge.V,
        v_name : @bridge.V,
      ) => {
        let v_tape : @bridge.V = @bridge.invoke(v_box.val, [
          v_parent,
          @bridge.value("amber"),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(0.08),
          @bridge.value(0.073),
          @bridge.value(0.1),
          @bridge.value(0.011),
        ])
        @bridge.put(v_tape, "name", v_name) |> ignore
        @bridge.put(
          @equipment_support.required(v_tape, "userData"),
          "direction",
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector3",
            ),
            [],
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_tape, "userData"),
          "axis",
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector3",
            ),
            [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
          ),
        )
        |> ignore
        return v_tape
      })
      let v_lead : @bridge.V = @bridge.invoke(v_ribbon, [
        v_hoist,
        @bridge.value("Reel-to-roller tape span"),
      ])
      let v_wrap : @bridge.V = @bridge.invoke(v_ribbon, [
        v_hoist,
        @bridge.value("Tape at guide roller"),
      ])
      let v_tail : @bridge.V = @bridge.invoke(v_ribbon, [
        v_body,
        @bridge.value("Hanging tape span"),
      ])
      @bridge.call(v_reels, "push", [
        @bridge.object([
          ("x", v_x),
          ("spool", v_spool),
          ("winding", v_winding),
          ("mark", v_mark),
          ("roller", v_roller),
          ("lead", v_lead),
          ("wrap", v_wrap),
          ("tail", v_tail),
        ]),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_hoist,
      @bridge.value("navy"),
      @bridge.value(0.32),
      @bridge.value(0.19),
      @bridge.value(0.15),
      @bridge.value(0.1),
      @bridge.value(0.085),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.invoke(v_bolts.val, [
      v_hoist,
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
          @bridge.value(0.095),
          @bridge.value(0.16),
        ]),
        @bridge.list([
          @bridge.value(0.4),
          @bridge.value(0.095),
          @bridge.value(0.16),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
          @bridge.value(0.095),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
        ]),
        @bridge.list([
          @bridge.value(0.4),
          @bridge.value(0.095),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
        ]),
      ]),
      @bridge.value("y"),
      @bridge.value(0.05),
    ])
    |> ignore
    let v_dock : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("Hoist dock stops"),
    ])
    for
      item_11567 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_11567
      @bridge.invoke(v_box.val, [
        v_dock,
        @bridge.value("navy"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.243)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.267))),
        v_cushion_z.val,
        @bridge.value(0.145),
        @bridge.value(0.133),
        @bridge.value(0.151),
      ])
      |> ignore
      let v_stop : @bridge.V = @bridge.invoke(v_box.val, [
        v_dock,
        @bridge.value("silver"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.243)),
        ),
        @bridge.add(v_dock_face_y.val, @bridge.value(0.018)),
        v_cushion_z.val,
        @bridge.value(0.146),
        @bridge.value(0.036),
        @bridge.value(0.163),
      ])
      @bridge.put(v_stop, "name", @bridge.value("Hoist dock face")) |> ignore
      @bridge.invoke(v_bolts.val, [
        v_dock,
        @bridge.list([
          @bridge.list([
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.243)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.205))),
            @bridge.value(
              @bridge.number(v_cushion_z.val) -
              @bridge.number(@bridge.value(0.053)),
            ),
          ]),
          @bridge.list([
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.243)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.205))),
            @bridge.add(v_cushion_z.val, @bridge.value(0.053)),
          ]),
        ]),
        @bridge.value("y"),
        @bridge.value(0.036),
      ])
      |> ignore
    }
    let v_hook : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("抓具总成"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.48))),
      @bridge.value(0),
    ])
    for
      item_11921 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.19))),
          @bridge.value(0.19),
        ]),
      ) {
      let v_x : @bridge.V = item_11921
      @bridge.invoke(v_box.val, [
        v_hook,
        @bridge.value("navy"),
        v_x,
        @bridge.value(0.085),
        @bridge.add(v_roller_z.val, v_roller_radius.val),
        @bridge.value(0.104),
        @bridge.value(0.064),
        @bridge.value(0.053),
      ])
      |> ignore
      @bridge.invoke(v_drum.val, [
        v_hook,
        @bridge.value("silver"),
        v_x,
        @bridge.value(0.114),
        @bridge.add(v_roller_z.val, v_roller_radius.val),
        @bridge.value(0.067),
        @bridge.value(0.021),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_hook,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.016),
      @bridge.value(0),
      @bridge.value(0.69),
      @bridge.value(0.09),
      @bridge.value(0.115),
    ])
    |> ignore
    for
      item_12273 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.172))),
          @bridge.value(0.172),
        ]),
      ) {
      let v_z : @bridge.V = item_12273
      @bridge.invoke(v_box.val, [
        v_hook,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0.016),
        v_z,
        @bridge.value(0.69),
        @bridge.value(0.09),
        @bridge.value(0.072),
      ])
      |> ignore
    }
    for
      item_12346 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.327))),
          @bridge.value(0.327),
        ]),
      ) {
      let v_x : @bridge.V = item_12346
      @bridge.invoke(v_box.val, [
        v_hook,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.016),
        @bridge.value(0),
        @bridge.value(0.037),
        @bridge.value(0.09),
        @bridge.value(0.42),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_hook,
      @bridge.value("navy"),
      @bridge.value(0),
      @bridge.value(0.074),
      @bridge.value(-@bridge.number(@bridge.value(0.06))),
      @bridge.value(0.34),
      @bridge.value(0.088),
      @bridge.value(0.22),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_hook,
      @bridge.value("teal"),
      @bridge.value(0.03),
      @bridge.value(0.09),
      @bridge.value(0.086),
      @bridge.value(0.09),
      @bridge.value(0.18),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_hook,
      @bridge.value("silver"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.029))),
      @bridge.value(0),
      @bridge.value(0.055),
      @bridge.value(0.59),
      @bridge.value("x"),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_hook,
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.055))),
      @bridge.value(0.113),
      @bridge.value(0.14),
      @bridge.value(0.028),
      @bridge.value(0.062),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_hook,
      @bridge.value("silver"),
      @bridge.value(0),
      @bridge.value(0.073),
      @bridge.value(0),
      @bridge.value(0.61),
      @bridge.value(0.034),
      @bridge.value(0.057),
    ])
    |> ignore
    @bridge.invoke(v_bolts.val, [
      v_hook,
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.29))),
          @bridge.value(0.074),
          @bridge.value(-@bridge.number(@bridge.value(0.172))),
        ]),
        @bridge.list([
          @bridge.value(0.29),
          @bridge.value(0.074),
          @bridge.value(-@bridge.number(@bridge.value(0.172))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.29))),
          @bridge.value(0.074),
          @bridge.value(0.172),
        ]),
        @bridge.list([
          @bridge.value(0.29),
          @bridge.value(0.074),
          @bridge.value(0.172),
        ]),
      ]),
      @bridge.value("y"),
      @bridge.value(0.047),
    ])
    |> ignore
    let v_pads : @bridge.V = @bridge.list([])
    let v_jaws : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_jaw : @bridge.V = @bridge.invoke(v_group.val, [
            v_hook,
            @bridge.value("夹爪"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.25)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.06))),
            @bridge.value(0),
          ])
          @bridge.invoke(v_box.val, [
            v_jaw,
            @bridge.value("navy"),
            @bridge.value(0),
            @bridge.value(0.129),
            @bridge.value(0.032),
            @bridge.value(0.104),
            @bridge.value(0.028),
            @bridge.value(0.301),
          ])
          |> ignore
          let v_pad : @bridge.V = @bridge.invoke(v_box.val, [
            v_jaw,
            @bridge.value("teal"),
            @bridge.value(0),
            @bridge.add(
              v_pad_base_y.val,
              @bridge.value(
                @bridge.number(v_pad_height.val) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
            v_cushion_z.val,
            @bridge.value(0.091),
            v_pad_height.val,
            @bridge.value(0.108),
          ])
          @bridge.put(v_pad, "name", @bridge.value("Jaw docking cushion"))
          |> ignore
          @bridge.call(v_pads, "push", [v_pad]) |> ignore
          for
            item_13042 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.103))),
                @bridge.value(0.103),
              ]),
            ) {
            let v_z : @bridge.V = item_13042
            @bridge.invoke(v_box.val, [
              v_jaw,
              @bridge.value("navy"),
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.004))),
              v_z,
              @bridge.value(0.079),
              @bridge.value(0.263),
              @bridge.value(0.058),
            ])
            |> ignore
          }
          @bridge.invoke(v_box.val, [
            v_jaw,
            @bridge.value("steel"),
            @bridge.value(
              @bridge.number(v_side) *
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.058))),
              ),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.122))),
            @bridge.value(0),
            @bridge.value(0.191),
            @bridge.value(0.055),
            @bridge.value(0.29),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_box.val, [
              v_jaw,
              @bridge.value("rubber"),
              @bridge.value(
                @bridge.number(v_side) *
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(0.063))),
                ),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.089))),
              @bridge.value(0),
              @bridge.value(0.147),
              @bridge.value(0.02),
              @bridge.value(0.252),
            ]),
            "name",
            @bridge.value("Jaw flange contact pad"),
          )
          |> ignore
          return v_jaw
        }),
      ],
    )
    let v_jaw_gear : @bridge.V = @bridge.invoke(v_spur_gear.val, [
      v_hook,
      @bridge.value("夹爪同步齿轮"),
      @bridge.value("amber"),
      @bridge.value(0),
      @bridge.value(0.098),
      @bridge.value(0.044),
      @bridge.value(12),
    ])
    let v_racks : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_rack : @bridge.V = @bridge.invoke(v_group.val, [
            v_hook,
            @bridge.value("夹爪滑动齿条"),
            @bridge.value(0),
            @bridge.add(
              @bridge.value(0.098),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.071)),
              ),
            ),
            @bridge.value(0.061),
          ])
          @bridge.invoke(v_box.val, [
            v_rack,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.3),
            @bridge.value(0.032),
            @bridge.value(0.029),
          ])
          |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(
              -@bridge.number(@bridge.value(4)),
            )
            let mut first_13569 = true
            while true {
              if first_13569 {
                first_13569 = false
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
                  @bridge.value(@bridge.compare(v_i, @bridge.value(4), "<=")),
                ) {
                break
              }
              @bridge.invoke(v_box.val, [
                v_rack,
                @bridge.value("amber"),
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.027)),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_side))) *
                  @bridge.number(@bridge.value(0.023)),
                ),
                @bridge.value(0),
                @bridge.value(0.015),
                @bridge.value(0.023),
                @bridge.value(0.024),
              ])
              |> ignore
            }
          }
          return v_rack
        }),
      ],
    )
    return @bridge.object([
      ("drive", v_drive),
      ("motor", v_motor),
      ("hoist", v_hoist),
      ("wheels", v_wheels),
      ("guideRollers", v_guide_rollers),
      ("coupling", v_coupling),
      ("encoder", v_encoder),
      ("pinion", v_pinion),
      ("reduction", v_reduction),
      ("reels", v_reels),
      ("drivePulleys", v_drive_pulleys),
      ("hook", v_hook),
      ("jaws", v_jaws),
      ("pads", v_pads),
      ("jawGear", v_jaw_gear),
      ("racks", v_racks),
    ])
  })
  v_armature.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.invoke(v_drum.val, [
      v_parent,
      @bridge.value("silver"),
      v_x,
      v_y,
      v_z,
      @bridge.value(0.07),
      @bridge.value(0.19),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_parent,
      @bridge.value("amber"),
      v_x,
      v_y,
      @bridge.value(@bridge.number(v_z) - @bridge.number(@bridge.value(0.023))),
      @bridge.value("z"),
      @bridge.value(0.16),
    ])
    |> ignore
    @bridge.missing
  })
  v_set_hoist_tape.val = @bridge.value((v_parts : @bridge.V, v_drop : @bridge.V) => {
    let v_paid_out : @bridge.V = @bridge.value(
      @bridge.number(v_drop) - @bridge.number(@bridge.value(0.48)),
    )
    let v_radius : @bridge.V = @bridge.call(@bridge.global("Math"), "sqrt", [
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.call(@bridge.global("Math"), "pow", [
          @bridge.value(0.064),
          @bridge.value(2),
        ]),
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "pow", [
              v_reel_radius.val,
              @bridge.value(2),
            ]),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_belt_thickness.val) *
                  @bridge.number(v_paid_out),
                ),
              ) /
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ),
        ),
      ]),
    ])
    let v_rotation : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) *
              @bridge.number(@bridge.value(2)),
            ),
          ) *
          @bridge.number(
            @bridge.value(
              @bridge.number(v_reel_radius.val) - @bridge.number(v_radius),
            ),
          ),
        ),
      ) /
      @bridge.number(v_belt_thickness.val),
    )
    @bridge.call(
      @equipment_support.required(v_parts, "drivePulleys"),
      "forEach",
      [
        @bridge.value((v_pulley : @bridge.V) => {
          @bridge.put(
            @equipment_support.required(v_pulley, "rotation"),
            "x",
            v_rotation,
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    let v_dy : @bridge.V = @bridge.value(
      @bridge.number(v_roller_y.val) - @bridge.number(@bridge.value(0.16)),
    )
    let v_distance : @bridge.V = @bridge.call(@bridge.global("Math"), "hypot", [
      v_dy,
      v_roller_z.val,
    ])
    let v_along : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_radius) - @bridge.number(v_roller_radius.val),
        ),
      ) /
      @bridge.number(v_distance),
    )
    let v_across : @bridge.V = @bridge.call(@bridge.global("Math"), "sqrt", [
      @bridge.value(
        @bridge.number(@bridge.value(1)) -
        @bridge.number(
          @bridge.value(@bridge.number(v_along) * @bridge.number(v_along)),
        ),
      ),
    ])
    let v_ny : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.add(
          @bridge.value(@bridge.number(v_dy) * @bridge.number(v_along)),
          @bridge.value(
            @bridge.number(v_roller_z.val) * @bridge.number(v_across),
          ),
        ),
      ) /
      @bridge.number(v_distance),
    )
    let v_nz : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_roller_z.val) * @bridge.number(v_along),
            ),
          ) -
          @bridge.number(
            @bridge.value(@bridge.number(v_dy) * @bridge.number(v_across)),
          ),
        ),
      ) /
      @bridge.number(v_distance),
    )
    let v_end_z : @bridge.V = @bridge.add(v_roller_z.val, v_roller_radius.val)
    let v_offset : @bridge.V = @equipment_support.required(
      @equipment_support.required(v_parts, "hoist"),
      "position",
    )
    for
      item_14560 in @bridge.entries(
        @equipment_support.required(v_parts, "reels"),
      ) {
      let group_14571 : @bridge.V = item_14560
      let v_x : @bridge.V = @equipment_support.required(group_14571, "x")
      let v_spool : @bridge.V = @equipment_support.required(
        group_14571, "spool",
      )
      let v_winding : @bridge.V = @equipment_support.required(
        group_14571, "winding",
      )
      let v_mark : @bridge.V = @equipment_support.required(group_14571, "mark")
      let v_roller : @bridge.V = @equipment_support.required(
        group_14571, "roller",
      )
      let v_lead : @bridge.V = @equipment_support.required(group_14571, "lead")
      let v_wrap : @bridge.V = @equipment_support.required(group_14571, "wrap")
      let v_tail : @bridge.V = @equipment_support.required(group_14571, "tail")
      @bridge.put(
        @equipment_support.required(v_spool, "rotation"),
        "x",
        v_rotation,
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_winding, "scale"),
        "x",
        @bridge.put(
          @equipment_support.required(v_winding, "scale"),
          "z",
          @bridge.value(
            @bridge.number(v_radius) * @bridge.number(@bridge.value(2)),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_mark, "position"),
        "y",
        v_radius,
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_roller, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(v_paid_out) / @bridge.number(v_roller_radius.val),
        ),
      )
      |> ignore
      let v_contact_y : @bridge.V = @bridge.add(
        v_roller_y.val,
        @bridge.value(
          @bridge.number(v_ny) * @bridge.number(v_roller_radius.val),
        ),
      )
      let v_contact_z : @bridge.V = @bridge.add(
        v_roller_z.val,
        @bridge.value(
          @bridge.number(v_nz) * @bridge.number(v_roller_radius.val),
        ),
      )
      @bridge.invoke(v_strap_span.val, [
        v_lead,
        v_x,
        @bridge.add(
          @bridge.value(0.16),
          @bridge.value(@bridge.number(v_ny) * @bridge.number(v_radius)),
        ),
        @bridge.value(@bridge.number(v_nz) * @bridge.number(v_radius)),
        v_x,
        v_contact_y,
        v_contact_z,
      ])
      |> ignore
      @bridge.invoke(v_strap_span.val, [
        v_wrap,
        v_x,
        v_contact_y,
        v_contact_z,
        v_x,
        v_roller_y.val,
        v_end_z,
      ])
      |> ignore
      @bridge.invoke(v_strap_span.val, [
        v_tail,
        @bridge.add(v_x, @equipment_support.required(v_offset, "x")),
        @bridge.add(v_roller_y.val, @equipment_support.required(v_offset, "y")),
        @bridge.add(v_end_z, @equipment_support.required(v_offset, "z")),
        v_x,
        @bridge.add(
          @bridge.value(-@bridge.number(v_drop)),
          @bridge.value(0.124),
        ),
        v_end_z,
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_set_trolley_motion.val = @bridge.value((
    v_parts : @bridge.V,
    v_wheel_angle : @bridge.V,
    v_drop : @bridge.V,
    v_closed : @bridge.V,
  ) => {
    @bridge.call(@equipment_support.required(v_parts, "wheels"), "forEach", [
      @bridge.value((v_wheel : @bridge.V) => {
        @bridge.put(
          @equipment_support.required(v_wheel, "rotation"),
          "z",
          v_wheel_angle,
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(
      @equipment_support.required(v_parts, "guideRollers"),
      "forEach",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_15263 : @bridge.V = arg_0
          let v_roller : @bridge.V = @equipment_support.required(
            group_15263, "roller",
          )
          let v_side : @bridge.V = @equipment_support.required(
            group_15263, "side",
          )
          @bridge.put(
            @equipment_support.required(v_roller, "rotation"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_side) * @bridge.number(v_wheel_angle),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.118)),
                ),
              ) /
              @bridge.number(@bridge.value(0.0675)),
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_parts, "coupling"),
        "rotation",
      ),
      "z",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_wheel_angle))) *
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_parts, "encoder"),
        "rotation",
      ),
      "z",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_wheel_angle))) *
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_parts, "pinion"),
        "rotation",
      ),
      "z",
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_wheel_angle))) *
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_parts, "reduction"),
        "rotation",
      ),
      "z",
      @bridge.add(
        v_wheel_angle,
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(24)),
        ),
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_parts, "hook"),
        "position",
      ),
      "y",
      @bridge.value(-@bridge.number(v_drop)),
    )
    |> ignore
    @bridge.invoke(v_set_hoist_tape.val, [v_parts, v_drop]) |> ignore
    @bridge.call(@equipment_support.required(v_parts, "jaws"), "forEach", [
      @bridge.value((v_jaw : @bridge.V, v_index : @bridge.V) => {
        @bridge.put(
          @equipment_support.required(v_jaw, "position"),
          "x",
          @bridge.value(
            @bridge.number(
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                ) {
                @bridge.value(-@bridge.number(@bridge.value(1)))
              } else {
                @bridge.value(1)
              },
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.36)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_closed) *
                    @bridge.number(@bridge.value(0.117)),
                  ),
                ),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    let v_pad_top : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.add(
          @equipment_support.required(
            @equipment_support.required(
              @equipment_support.required(v_parts, "hook"),
              "position",
            ),
            "y",
          ),
          @equipment_support.required(
            @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(v_parts, "jaws"),
                @bridge.text(@bridge.value(0)),
              ),
              "position",
            ),
            "y",
          ),
        ),
        v_pad_base_y.val,
      ),
      v_pad_height.val,
    )
    let v_compression : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_closed, @bridge.value(0.94), ">=")),
      ) {
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_pad_top) - @bridge.number(v_dock_face_y.val),
        ),
      ])
    } else {
      @bridge.value(0)
    }
    let v_height : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0.016),
      @bridge.value(
        @bridge.number(v_pad_height.val) - @bridge.number(v_compression),
      ),
    ])
    @bridge.call(@equipment_support.required(v_parts, "pads"), "forEach", [
      @bridge.value((v_pad : @bridge.V) => {
        @bridge.put(@equipment_support.required(v_pad, "scale"), "y", v_height)
        |> ignore
        @bridge.put(
          @equipment_support.required(v_pad, "position"),
          "y",
          @bridge.add(
            v_pad_base_y.val,
            @bridge.value(
              @bridge.number(v_height) / @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.put(
      @equipment_support.required(
        @equipment_support.required(v_parts, "jawGear"),
        "rotation",
      ),
      "z",
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_closed) * @bridge.number(@bridge.value(0.117)),
          ),
        ) /
        @bridge.number(@bridge.value(0.072)),
      ),
    )
    |> ignore
    @bridge.call(@equipment_support.required(v_parts, "racks"), "forEach", [
      @bridge.value((v_rack : @bridge.V, v_index : @bridge.V) => {
        @bridge.put(
          @equipment_support.required(v_rack, "position"),
          "x",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                    ) {
                    @bridge.value(1)
                  } else {
                    @bridge.value(-@bridge.number(@bridge.value(1)))
                  },
                ) *
                @bridge.number(v_closed),
              ),
            ) *
            @bridge.number(@bridge.value(0.117)),
          ),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_induction_receiver.val = @bridge.value((
    v_body : @bridge.V,
    v_stand : @bridge.V,
  ) => {
    let v_pickup : @bridge.V = @bridge.invoke(v_group.val, [
      v_body,
      @bridge.value("HID pickup and inverter"),
      @bridge.value(0.27),
      @bridge.value(0.48),
      @bridge.value(-@bridge.number(@bridge.value(0.23))),
    ])
    let v_core : @bridge.V = @bridge.invoke(v_group.val, [
      v_pickup,
      @bridge.value("Open ferrite core"),
    ])
    @bridge.invoke(v_box.val, [
      v_core,
      @bridge.value("rubber"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.23),
      @bridge.value(0.23),
      @bridge.value(0.062),
    ])
    |> ignore
    for
      item_16525 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.105))),
          @bridge.value(0),
          @bridge.value(0.105),
        ]),
      ) {
      let v_y : @bridge.V = item_16525
      @bridge.invoke(v_box.val, [
        v_core,
        @bridge.value("navy"),
        @bridge.value(0),
        v_y,
        @bridge.value(-@bridge.number(@bridge.value(0.074))),
        @bridge.value(0.23),
        @bridge.value(0.035),
        @bridge.value(0.148),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_pickup,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.132))),
      @bridge.value(0.025),
      @bridge.value(0.29),
      @bridge.value(0.045),
      @bridge.value(0.21),
    ])
    |> ignore
    @bridge.invoke(v_bolts.val, [
      v_pickup,
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.11))),
          @bridge.value(-@bridge.number(@bridge.value(0.11))),
          @bridge.value(0.058),
        ]),
        @bridge.list([
          @bridge.value(0.11),
          @bridge.value(-@bridge.number(@bridge.value(0.11))),
          @bridge.value(0.058),
        ]),
      ]),
      @bridge.value("y"),
      @bridge.value(0.034),
    ])
    |> ignore
    for
      item_16711 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.051))),
          @bridge.value(0.051),
        ]),
      ) {
      let v_y : @bridge.V = item_16711
      let v_winding : @bridge.V = @bridge.invoke(v_group.val, [
        v_pickup,
        @bridge.value("Pickup winding"),
        @bridge.value(0),
        v_y,
        @bridge.value(-@bridge.number(@bridge.value(0.045))),
      ])
      @bridge.invoke(v_box.val, [
        v_winding,
        @bridge.value("copper"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.022))),
        @bridge.value(0.205),
        @bridge.value(0.049),
        @bridge.value(0.019),
      ])
      |> ignore
      for
        item_16861 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.109))),
            @bridge.value(0.109),
          ]),
        ) {
        let v_x : @bridge.V = item_16861
        @bridge.invoke(v_box.val, [
          v_winding,
          @bridge.value("copper"),
          v_x,
          @bridge.value(0),
          @bridge.value(0.023),
          @bridge.value(0.018),
          @bridge.value(0.049),
          @bridge.value(0.104),
        ])
        |> ignore
      }
    }
    @bridge.put(
      @bridge.invoke(v_box.val, [
        v_pickup,
        @bridge.value("navy"),
        @bridge.value(0.17),
        @bridge.value(-@bridge.number(@bridge.value(0.206))),
        @bridge.value(0.12),
        @bridge.value(0.202),
        @bridge.value(0.098),
        @bridge.value(0.182),
      ]),
      "name",
      @bridge.value("Pickup power converter"),
    )
    |> ignore
    @bridge.invoke(v_link.val, [
      v_pickup,
      @bridge.value("rubber"),
      @bridge.list([
        @bridge.value(0.11),
        @bridge.value(0.045),
        @bridge.value(0.042),
      ]),
      @bridge.list([
        @bridge.value(0.18),
        @bridge.value(-@bridge.number(@bridge.value(0.12))),
        @bridge.value(0.101),
      ]),
      @bridge.value(0.022),
    ])
    |> ignore
    @bridge.invoke(v_link.val, [
      v_pickup,
      @bridge.value("rubber"),
      @bridge.list([
        @bridge.value(0.18),
        @bridge.value(-@bridge.number(@bridge.value(0.12))),
        @bridge.value(0.101),
      ]),
      @bridge.list([
        @bridge.value(0.17),
        @bridge.value(-@bridge.number(@bridge.value(0.207))),
        @bridge.value(0.216),
      ]),
      @bridge.value(0.022),
    ])
    |> ignore
    let v_feed : @bridge.V = @bridge.invoke(v_group.val, [
      v_stand,
      @bridge.value("Fixed insulated HID induction feed"),
    ])
    for
      item_17218 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.051))),
          @bridge.value(0.051),
        ]),
      ) {
      let v_y : @bridge.V = item_17218
      @bridge.put(
        @bridge.invoke(v_box.val, [
          v_feed,
          @bridge.value("amber"),
          @bridge.value(0),
          @bridge.add(
            @bridge.value(2.8),
            @bridge.value(
              @bridge.number(@bridge.value(2)) *
              @bridge.number(@bridge.add(@bridge.value(0.48), v_y)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.674))),
          @bridge.value(4.57),
          @bridge.value(0.034),
          @bridge.value(0.035),
        ]),
        "name",
        @bridge.value("Insulated induction conductor"),
      )
      |> ignore
    }
    for
      item_17355 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.77))),
          @bridge.value(-@bridge.number(@bridge.value(0.88))),
          @bridge.value(0.88),
          @bridge.value(1.77),
        ]),
      ) {
      let v_x : @bridge.V = item_17355
      @bridge.invoke(v_box.val, [
        v_feed,
        @bridge.value("steel"),
        v_x,
        @bridge.value(3.562),
        @bridge.value(-@bridge.number(@bridge.value(0.83))),
        @bridge.value(0.068),
        @bridge.value(0.45),
        @bridge.value(0.051),
      ])
      |> ignore
      for
        item_17450 in @bridge.entries(
          @bridge.list([@bridge.value(3.658), @bridge.value(3.862)]),
        ) {
        let v_y : @bridge.V = item_17450
        @bridge.invoke(v_box.val, [
          v_feed,
          @bridge.value("pearl"),
          v_x,
          v_y,
          @bridge.value(-@bridge.number(@bridge.value(0.766))),
          @bridge.value(0.061),
          @bridge.value(0.046),
          @bridge.value(0.14),
        ])
        |> ignore
      }
    }
    return v_pickup
  })
  v_build_tdk_dock.val = @bridge.value((v_root : @bridge.V) => {
    let v_deck : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_stroke : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_face : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lower_cover : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_panel : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_slide : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_door : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_carrier_door_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_hold : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fims_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fims : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_smooth : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_run : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mount : Ref[@bridge.V] = Ref(@bridge.missing)
    v_run.val = @bridge.value((v_p : @bridge.V) => {
      let v_engage : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(v_smooth.val, [
            v_p,
            @bridge.value(0.05),
            @bridge.value(0.17),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(v_smooth.val, [
            v_p,
            @bridge.value(0.91),
            @bridge.value(1),
          ]),
        ),
      )
      let v_dock : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(v_smooth.val, [
            v_p,
            @bridge.value(0.18),
            @bridge.value(0.34),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(v_smooth.val, [
            v_p,
            @bridge.value(0.83),
            @bridge.value(0.92),
          ]),
        ),
      )
      let v_release : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(v_smooth.val, [
            v_p,
            @bridge.value(0.38),
            @bridge.value(0.47),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(v_smooth.val, [
            v_p,
            @bridge.value(0.73),
            @bridge.value(0.82),
          ]),
        ),
      )
      let v_opened : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.invoke(v_smooth.val, [
            v_p,
            @bridge.value(0.47),
            @bridge.value(0.61),
          ]),
        ) -
        @bridge.number(
          @bridge.invoke(v_smooth.val, [
            v_p,
            @bridge.value(0.64),
            @bridge.value(0.73),
          ]),
        ),
      )
      let v_pull : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(0.136)) * @bridge.number(v_release),
      )
      let v_lower : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(0.781)) * @bridge.number(v_opened),
      )
      @bridge.put(
        @equipment_support.required(v_slide.val, "position"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_stroke.val))) *
          @bridge.number(v_dock),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_hold.val, "position"),
        "y",
        @bridge.add(
          @bridge.value(
            @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.044)),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.047)) * @bridge.number(v_engage),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_door.val, "position"),
        "y",
        @bridge.value(
          @bridge.number(v_carrier_door_y.val) - @bridge.number(v_lower),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_door.val, "position"),
        "z",
        v_pull,
      )
      |> ignore
      @bridge.call(@equipment_support.required(v_fims.val, "position"), "set", [
        @bridge.value(0),
        @bridge.value(@bridge.number(v_fims_y.val) - @bridge.number(v_lower)),
        @bridge.value(@bridge.number(v_face.val) - @bridge.number(v_pull)),
      ])
      |> ignore
      @bridge.put(
        @equipment_support.required(v_panel.val, "material"),
        "opacity",
        @bridge.value(
          @bridge.number(@bridge.value(1)) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.73)) * @bridge.number(v_release),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_panel.val, "material"),
        "depthWrite",
        @bridge.value(@bridge.equal(v_release, @bridge.value(0))),
      )
      |> ignore
      @bridge.missing
    })
    v_mount.val = @bridge.value((v_p : @bridge.V) => {
      @bridge.invoke(v_run.val, [@bridge.value(0)]) |> ignore
      @bridge.put(
        @equipment_support.required(v_slide.val, "position"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.value(0.24)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_fims.val, "position"),
        "y",
        @bridge.add(
          @equipment_support.required(
            @equipment_support.required(v_fims.val, "position"),
            "y",
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.29)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
              ),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_fims.val, "position"),
        "z",
        @bridge.add(
          @equipment_support.required(
            @equipment_support.required(v_fims.val, "position"),
            "z",
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.29)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
              ),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.call(
        @equipment_support.required(v_lower_cover.val, "position"),
        "set",
        [
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.49)))) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
              ),
            ),
          ),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(0.43)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
              ),
            ),
          ),
        ],
      )
      |> ignore
      @bridge.missing
    })
    let v_scene : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("TAS300 J1 with Spectra carrier"),
    ])
    let v_mm : @bridge.V = @bridge.value(0.003)
    let v_width : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(472)) * @bridge.number(v_mm),
    )
    let v_top : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(1386)) * @bridge.number(v_mm),
    )
    let v_reach : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(493)) * @bridge.number(v_mm),
    )
    v_deck.val = @bridge.value(
      @bridge.number(@bridge.value(900)) * @bridge.number(v_mm),
    )
    v_stroke.val = @bridge.value(
      @bridge.number(@bridge.value(70)) * @bridge.number(v_mm),
    )
    v_face.val = @bridge.value(0.198)
    let v_frame : @bridge.V = @bridge.invoke(v_group.val, [
      v_scene,
      @bridge.value("TAS300 J1 measured enclosure"),
    ])
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.081),
      @bridge.value(0.137),
      v_width,
      @bridge.value(0.162),
      @bridge.value(0.274),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("pearl"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_top) - @bridge.number(@bridge.value(0.085)),
      ),
      @bridge.value(0.075),
      v_width,
      @bridge.value(0.17),
      @bridge.value(0.15),
    ])
    |> ignore
    for
      item_17963 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_17963
      @bridge.invoke(v_box.val, [
        v_frame,
        @bridge.value("pearl"),
        @bridge.value(
          @bridge.number(v_side) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
                ),
              ) -
              @bridge.number(@bridge.value(0.073)),
            ),
          ),
        ),
        @bridge.value(@bridge.number(v_top) / @bridge.number(@bridge.value(2))),
        @bridge.value(0.085),
        @bridge.value(0.146),
        @bridge.value(
          @bridge.number(v_top) - @bridge.number(@bridge.value(0.19)),
        ),
        @bridge.value(0.17),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_frame,
        @bridge.value("silver"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.56)),
        ),
        @bridge.value(
          @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.17)),
        ),
        @bridge.value(
          @bridge.number(v_reach) / @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0.084),
        @bridge.value(0.12),
        v_reach,
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_frame,
        @bridge.value("rubber"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.43)),
        ),
        @bridge.value(
          @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.099)),
        ),
        @bridge.value(0.77),
        @bridge.value(0.105),
        @bridge.value(0.069),
        @bridge.value(0.93),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("pearl"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.12)),
      ),
      @bridge.value(0.083),
      @bridge.value(1.15),
      @bridge.value(0.21),
      @bridge.value(0.16),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_frame,
      @bridge.value("pearl"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_top) - @bridge.number(@bridge.value(0.367)),
      ),
      @bridge.value(0.086),
      @bridge.value(1.16),
      @bridge.value(0.391),
      @bridge.value(0.16),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_18301 = true
      while true {
        if first_18301 {
          first_18301 = false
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
        @bridge.invoke(v_drum.val, [
          v_frame,
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_i, @bridge.value(1))),
                () => @bridge.value(@bridge.equal(v_i, @bridge.value(5))),
              ),
            ) {
            @bridge.value("copper")
          } else {
            @bridge.value("green")
          },
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.402))),
            @bridge.value(
              @bridge.number(@bridge.value(0.114)) * @bridge.number(v_i),
            ),
          ),
          @bridge.value(
            @bridge.number(v_top) - @bridge.number(@bridge.value(0.24)),
          ),
          @bridge.value(0.179),
          @bridge.value(0.053),
          @bridge.value(0.033),
          @bridge.value("z"),
        ])
        |> ignore
      }
    }
    let v_services : @bridge.V = @bridge.invoke(v_group.val, [
      v_scene,
      @bridge.value("Power, communication, CDA, vacuum and exhaust"),
    ])
    @bridge.invoke(v_box.val, [
      v_services,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.511),
      @bridge.value(0.095),
      @bridge.value(1.04),
      @bridge.value(0.41),
      @bridge.value(0.105),
    ])
    |> ignore
    for
      item_18541 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("TAS300 serial connector"),
            @bridge.value(-@bridge.number(@bridge.value(0.38))),
            @bridge.value(0.56),
            @bridge.value(0.16),
            @bridge.value("amber"),
          ]),
          @bridge.list([
            @bridge.value("TAS300 power connector"),
            @bridge.value(-@bridge.number(@bridge.value(0.38))),
            @bridge.value(0.43),
            @bridge.value(0.1),
            @bridge.value("copper"),
          ]),
        ]),
      ) {
      let group_18552 : @bridge.V = item_18541
      let v_name : @bridge.V = @equipment_support.required(group_18552, "0")
      let v_x : @bridge.V = @equipment_support.required(group_18552, "1")
      let v_y : @bridge.V = @equipment_support.required(group_18552, "2")
      let v_w : @bridge.V = @equipment_support.required(group_18552, "3")
      let v_color : @bridge.V = @equipment_support.required(group_18552, "4")
      let v_connector : @bridge.V = @bridge.invoke(v_group.val, [
        v_services,
        v_name,
        v_x,
        v_y,
        @bridge.value(0.151),
      ])
      @bridge.invoke(v_box.val, [
        v_connector,
        @bridge.value("silver"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        v_w,
        @bridge.value(0.06),
        @bridge.value(0.05),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_connector,
        @bridge.value("navy"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.031),
        @bridge.value(@bridge.number(v_w) * @bridge.number(@bridge.value(0.66))),
        @bridge.value(0.043),
        @bridge.value(0.029),
      ])
      |> ignore
      for
        item_18845 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_18845
        @bridge.invoke(v_drum.val, [
          v_connector,
          v_color,
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_side) * @bridge.number(v_w)),
            ) *
            @bridge.number(@bridge.value(0.42)),
          ),
          @bridge.value(0),
          @bridge.value(0.032),
          @bridge.value(0.018),
          @bridge.value(0.017),
          @bridge.value("z"),
        ])
        |> ignore
      }
    }
    let v_utility : @bridge.V = @bridge.invoke(v_group.val, [
      v_services,
      @bridge.value("TAS300 three pneumatic connections"),
      @bridge.value(0.28),
      @bridge.value(0.464),
      @bridge.value(0.15),
    ])
    @bridge.invoke(v_box.val, [
      v_utility,
      @bridge.value("navy"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.37),
      @bridge.value(0.102),
      @bridge.value(0.065),
    ])
    |> ignore
    for
      item_19062 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value("CDA"),
            @bridge.value("teal"),
          ]),
          @bridge.list([
            @bridge.value(0),
            @bridge.value("VAC"),
            @bridge.value("amber"),
          ]),
          @bridge.list([
            @bridge.value(1),
            @bridge.value("EXH"),
            @bridge.value("rubber"),
          ]),
        ]),
      ) {
      let group_19073 : @bridge.V = item_19062
      let v_i : @bridge.V = @equipment_support.required(group_19073, "0")
      let v_name : @bridge.V = @equipment_support.required(group_19073, "1")
      let v_color : @bridge.V = @equipment_support.required(group_19073, "2")
      let v_x : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(0.105)) * @bridge.number(v_i),
      )
      @bridge.invoke(v_drum.val, [
        v_utility,
        @bridge.value("silver"),
        v_x,
        @bridge.value(0),
        @bridge.value(0.051),
        @bridge.value(0.063),
        @bridge.value(0.038),
        @bridge.value("z"),
      ])
      |> ignore
      @bridge.invoke(v_drum.val, [
        v_utility,
        v_color,
        v_x,
        @bridge.value(0),
        @bridge.value(0.073),
        @bridge.value(0.052),
        @bridge.value(0.019),
        @bridge.value("z"),
      ])
      |> ignore
      @bridge.put(
        @bridge.invoke(v_link.val, [
          v_utility,
          v_color,
          @bridge.list([v_x, @bridge.value(0), @bridge.value(0.082)]),
          @bridge.list([v_x, @bridge.value(0), @bridge.value(0.144)]),
          @bridge.value(@bridge.number(@bridge.value(6)) * @bridge.number(v_mm)),
        ]),
        "name",
        @bridge.add(
          @bridge.add(@bridge.value("TAS300 "), v_name),
          @bridge.value(" 6 mm tube"),
        ),
      )
      |> ignore
      @bridge.invoke(v_link.val, [
        v_utility,
        v_color,
        @bridge.list([v_x, @bridge.value(0), @bridge.value(0.144)]),
        @bridge.list([
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.278))),
          @bridge.value(0.144),
        ]),
        @bridge.value(@bridge.number(@bridge.value(6)) * @bridge.number(v_mm)),
      ])
      |> ignore
    }
    v_lower_cover.val = @bridge.invoke(v_group.val, [
      v_scene,
      @bridge.value("Removable lower service panel"),
    ])
    v_panel.val = @bridge.invoke(v_box.val, [
      v_lower_cover.val,
      @bridge.value("white"),
      @bridge.value(0),
      @bridge.value(1.3),
      @bridge.value(0.358),
      @bridge.value(1.169),
      @bridge.value(2.24),
      @bridge.value(0.105),
    ])
    @bridge.put(
      v_panel.val,
      "material",
      @bridge.call(
        @equipment_support.required(v_panel.val, "material"),
        "clone",
        [],
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_panel.val, "material"),
      "transparent",
      @bridge.value(true),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_lower_cover.val,
      @bridge.value("navy"),
      @bridge.value(0),
      @bridge.value(0.53),
      @bridge.value(0.42),
      @bridge.value(0.239),
      @bridge.value(0.145),
      @bridge.value(0.018),
    ])
    |> ignore
    v_slide.val = @bridge.invoke(v_group.val, [
      v_scene,
      @bridge.value("Pneumatic docking table"),
    ])
    let v_pod : @bridge.V = @bridge.invoke(v_group.val, [
      v_slide.val,
      @bridge.value("Mounted Spectra carrier"),
      @bridge.value(0),
      v_deck.val,
      @bridge.value(0),
    ])
    @bridge.put(
      @equipment_support.required(v_pod, "rotation"),
      "y",
      @equipment_support.required(@bridge.global("Math"), "PI"),
    )
    |> ignore
    @bridge.invoke(v_build_spectra_carrier.val, [
      v_pod,
      @bridge.value(@bridge.number(@bridge.value(416)) * @bridge.number(v_mm)),
      @bridge.value(@bridge.number(@bridge.value(300)) * @bridge.number(v_mm)),
      @bridge.value(@bridge.number(@bridge.value(35)) * @bridge.number(v_mm)),
      @bridge.value(0.463),
      @bridge.value(0.385),
      @bridge.value(true),
    ])
    |> ignore
    v_door.val = @bridge.call(v_pod, "getObjectByName", [
      @bridge.value("Spectra removable door"),
    ])
    v_carrier_door_y.val = @equipment_support.required(
      @equipment_support.required(v_door.val, "position"),
      "y",
    )
    let v_ready_z : @bridge.V = @bridge.add(
      v_face.val,
      @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.value(333)) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(70),
          ),
        ) *
        @bridge.number(v_mm),
      ),
    )
    @bridge.put(@equipment_support.required(v_pod, "position"), "z", v_ready_z)
    |> ignore
    @bridge.invoke(v_box.val, [
      v_slide.val,
      @bridge.value("silver"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.037)),
      ),
      v_ready_z,
      @bridge.value(1.294),
      @bridge.value(0.074),
      @bridge.value(1.09),
    ])
    |> ignore
    let v_actuator : @bridge.V = @bridge.invoke(v_group.val, [
      v_scene,
      @bridge.value("Docking cylinder and fixed bracket"),
    ])
    @bridge.invoke(v_drum.val, [
      v_actuator,
      @bridge.value("navy"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.203)),
      ),
      @bridge.value(0.486),
      @bridge.value(0.119),
      @bridge.value(0.372),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_actuator,
      @bridge.value("silver"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.203)),
      ),
      @bridge.value(0.683),
      @bridge.value(0.177),
      @bridge.value(0.041),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_actuator,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.268)),
      ),
      @bridge.value(0.42),
      @bridge.value(0.286),
      @bridge.value(0.096),
      @bridge.value(0.248),
    ])
    |> ignore
    @bridge.invoke(v_link.val, [
      v_actuator,
      @bridge.value("teal"),
      @bridge.list([
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.262)),
        ),
        @bridge.value(0.392),
      ]),
      @bridge.list([
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.34)),
        ),
        @bridge.value(0.257),
      ]),
      @bridge.value(0.027),
    ])
    |> ignore
    let v_rod : @bridge.V = @bridge.invoke(v_drum.val, [
      v_slide.val,
      @bridge.value("silver"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.203)),
      ),
      @bridge.value(
        @bridge.number(v_ready_z) - @bridge.number(@bridge.value(0.155)),
      ),
      @bridge.value(0.051),
      @bridge.value(0.387),
      @bridge.value("z"),
    ])
    @bridge.put(
      v_rod,
      "name",
      @bridge.value("Docking rod following the 70 mm table travel"),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_slide.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.113)),
      ),
      @bridge.add(v_ready_z, @bridge.value(0.039)),
      @bridge.value(0.124),
      @bridge.value(0.226),
      @bridge.value(0.105),
    ])
    |> ignore
    for
      item_20631 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.38))),
            @bridge.value(-@bridge.number(@bridge.value(0.28))),
          ]),
          @bridge.list([
            @bridge.value(0.38),
            @bridge.value(-@bridge.number(@bridge.value(0.28))),
          ]),
          @bridge.list([@bridge.value(0), @bridge.value(0.33)]),
        ]),
      ) {
      let group_20642 : @bridge.V = item_20631
      let v_x : @bridge.V = @equipment_support.required(group_20642, "0")
      let v_z : @bridge.V = @equipment_support.required(group_20642, "1")
      @bridge.invoke(v_drum.val, [
        v_slide.val,
        @bridge.value("navy"),
        v_x,
        @bridge.value(
          @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.01)),
        ),
        @bridge.add(v_ready_z, v_z),
        @bridge.value(0.078),
        @bridge.value(0.02),
      ])
      |> ignore
    }
    v_hold.val = @bridge.invoke(v_box.val, [
      v_slide.val,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_deck.val) - @bridge.number(@bridge.value(0.044)),
      ),
      @bridge.add(v_ready_z, @bridge.value(0.404)),
      @bridge.value(0.159),
      @bridge.value(0.078),
      @bridge.value(0.086),
    ])
    @bridge.put(v_hold.val, "name", @bridge.value("Pneumatic front retainer"))
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_20855 = true
      while true {
        if first_20855 {
          first_20855 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(6), "<")),
          ) {
          break
        }
        let v_y : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(93),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(10)),
              ),
            ),
          ) *
          @bridge.number(v_mm),
        )
        @bridge.invoke(v_drum.val, [
          v_pod,
          @bridge.value("glass"),
          @bridge.value(0),
          v_y,
          @bridge.value(0.023),
          @bridge.value(
            @bridge.number(@bridge.value(300)) * @bridge.number(v_mm),
          ),
          @bridge.value(0.004),
        ])
        |> ignore
        for
          item_20953 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.44))),
              @bridge.value(0.44),
            ]),
          ) {
          let v_x : @bridge.V = item_20953
          @bridge.invoke(v_box.val, [
            v_pod,
            @bridge.value("white"),
            v_x,
            @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.value(0.011)),
            ),
            @bridge.value(0),
            @bridge.value(0.1),
            @bridge.value(0.016),
            @bridge.value(0.72),
          ])
          |> ignore
        }
      }
    }
    v_fims_y.val = @bridge.add(v_deck.val, v_carrier_door_y.val)
    let v_guide : @bridge.V = @bridge.invoke(v_group.val, [
      v_scene,
      @bridge.value("FIMS linear guide below the wafer plane"),
    ])
    for
      item_21139 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.37))),
          @bridge.value(0.37),
        ]),
      ) {
      let v_x : @bridge.V = item_21139
      @bridge.invoke(v_box.val, [
        v_guide,
        @bridge.value("steel"),
        v_x,
        @bridge.value(1.66),
        @bridge.value(0.019),
        @bridge.value(0.069),
        @bridge.value(2.77),
        @bridge.value(0.069),
      ])
      |> ignore
    }
    v_fims.val = @bridge.invoke(v_group.val, [
      v_scene,
      @bridge.value("FIMS vacuum door and keys"),
      @bridge.value(0),
      v_fims_y.val,
      v_face.val,
    ])
    @bridge.invoke(v_box.val, [
      v_fims.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.099))),
      @bridge.value(1.159),
      @bridge.value(0.672),
      @bridge.value(0.19),
    ])
    |> ignore
    let v_pad : @bridge.V = @bridge.invoke(v_box.val, [
      v_fims.val,
      @bridge.value("rubber"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.004))),
      @bridge.value(1.129),
      @bridge.value(0.647),
      @bridge.value(0.008),
    ])
    @bridge.put(v_pad, "name", @bridge.value("FIMS door contact plane"))
    |> ignore
    for
      item_21432 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_21432
      @bridge.invoke(v_drum.val, [
        v_fims.val,
        @bridge.value("navy"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.289)),
        ),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.14)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.006))),
        @bridge.value(0.141),
        @bridge.value(0.012),
        @bridge.value("z"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_fims.val,
        @bridge.value("amber"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.336)),
        ),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.002))),
        @bridge.value(0.061),
        @bridge.value(0.019),
        @bridge.value(0.009),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_fims.val,
        @bridge.value("silver"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.374)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.32))),
        @bridge.value(-@bridge.number(@bridge.value(0.101))),
        @bridge.value(0.129),
        @bridge.value(0.101),
        @bridge.value(0.17),
      ])
      |> ignore
    }
    v_smooth.val = @equipment_support.required(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MathUtils",
      ),
      "smoothstep",
    )
    return @bridge.object([
      ("scene", v_scene),
      ("mount", v_mount.val),
      ("run", v_run.val),
    ])
  })
  v_build_cutaway.val = @bridge.value(() => {
    let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_core : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_foup : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rest : Ref[@bridge.V] = Ref(@bridge.missing)
    v_rest.val = @bridge.value(() => {
      @bridge.put(
        @equipment_support.required(v_body.val, "position"),
        "x",
        @bridge.value(0),
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_foup.val, "position"),
        "y",
        @bridge.value(0.4),
      )
      |> ignore
      @bridge.invoke(v_set_trolley_motion.val, [
        v_core.val,
        @bridge.value(0),
        @bridge.value(0.48),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    })
    let v_root : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Group",
      ),
      [],
    )
    @bridge.put(v_root, "name", v_trolley_serial.val) |> ignore
    v_body.val = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("天车"),
      @bridge.value(0),
      @bridge.value(2.8),
    ])
    @bridge.call(
      @equipment_support.required(v_body.val, "scale"),
      "setScalar",
      [@bridge.value(2)],
    )
    |> ignore
    v_core.val = @bridge.invoke(v_build_trolley_mechanics.val, [v_body.val])
    @bridge.invoke(v_hoist_floor.val, [
      v_body.val,
      @bridge.value(-@bridge.number(@bridge.value(0.044))),
      @bridge.value(1.45),
      @bridge.value(0.1),
      @bridge.value(0.81),
      @bridge.value("navy"),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_body.val,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.083),
      @bridge.value(-@bridge.number(@bridge.value(0.37))),
      @bridge.value(1.38),
      @bridge.value(0.25),
      @bridge.value(0.047),
    ])
    |> ignore
    let v_travel_control : @bridge.V = @bridge.invoke(v_box.val, [
      v_body.val,
      @bridge.value("navy"),
      @bridge.value(0.44),
      @bridge.value(0.15),
      @bridge.value(-@bridge.number(@bridge.value(0.1))),
      @bridge.value(0.23),
      @bridge.value(0.22),
      @bridge.value(0.27),
    ])
    for
      item_22878 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(0.7),
        ]),
      ) {
      let v_x : @bridge.V = item_22878
      @bridge.invoke(v_box.val, [
        v_body.val,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.12),
        @bridge.value(0),
        @bridge.value(0.054),
        @bridge.value(0.35),
        @bridge.value(0.77),
      ])
      |> ignore
    }
    let v_shell : @bridge.V = @bridge.invoke(v_build_trolley_cover.val, [
      v_body.val,
    ])
    @bridge.put(v_shell, "visible", @bridge.value(false)) |> ignore
    let v_stand : @bridge.V = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("试验支架"),
    ])
    @bridge.invoke(v_box.val, [
      v_stand,
      @bridge.value("pearl"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.12))),
      @bridge.value(0),
      @bridge.value(5.6),
      @bridge.value(0.24),
      @bridge.value(3.45),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_stand,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.012),
      @bridge.value(0),
      @bridge.value(5.34),
      @bridge.value(0.024),
      @bridge.value(3.18),
    ])
    |> ignore
    let v_front_rail : @bridge.V = @bridge.invoke(v_group.val, [
      v_stand,
      @bridge.value("Front rail section"),
    ])
    for
      item_23194 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.96))),
          @bridge.value(0.96),
        ]),
      ) {
      let v_z : @bridge.V = item_23194
      let v_beam : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.compare(v_z, @bridge.value(0), ">")),
        ) {
        v_front_rail
      } else {
        v_stand
      }
      @bridge.invoke(v_box.val, [
        v_beam,
        @bridge.value("navy"),
        @bridge.value(0),
        @bridge.value(3.283),
        v_z,
        @bridge.value(4.7),
        @bridge.value(0.082),
        @bridge.value(0.103),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_beam,
        @bridge.value("amber"),
        @bridge.value(0),
        @bridge.value(3.239),
        v_z,
        @bridge.value(4.7),
        @bridge.value(0.027),
        @bridge.value(0.12),
      ])
      |> ignore
      let v_side : @bridge.V = @bridge.call(@bridge.global("Math"), "sign", [
        v_z,
      ])
      @bridge.invoke(v_box.val, [
        v_beam,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(3.245),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.853)),
        ),
        @bridge.value(4.7),
        @bridge.value(0.052),
        @bridge.value(0.246),
      ])
      |> ignore
      @bridge.put(
        @bridge.invoke(v_box.val, [
          v_beam,
          @bridge.value("copper"),
          @bridge.value(0),
          @bridge.value(3.325),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.7525)),
          ),
          @bridge.value(4.7),
          @bridge.value(0.139),
          @bridge.value(0.045),
        ]),
        "name",
        @bridge.value("Guide rail contact face"),
      )
      |> ignore
      for
        item_23540 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(2.23))),
            @bridge.value(2.23),
          ]),
        ) {
        let v_x : @bridge.V = item_23540
        @bridge.invoke(v_box.val, [
          v_stand,
          @bridge.value("steel"),
          v_x,
          @bridge.value(1.65),
          v_z,
          @bridge.value(0.15),
          @bridge.value(3.3),
          @bridge.value(0.154),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_stand,
          @bridge.value("navy"),
          v_x,
          @bridge.value(0.11),
          v_z,
          @bridge.value(0.37),
          @bridge.value(0.1),
          @bridge.value(0.35),
        ])
        |> ignore
      }
    }
    v_foup.val = @bridge.invoke(v_group.val, [
      v_root,
      @bridge.value("试验晶圆盒"),
      @bridge.value(0),
      @bridge.value(0.4),
      @bridge.value(0.05),
    ])
    @bridge.invoke(v_build_spectra_carrier.val, [
      v_foup.val,
      @bridge.value(0.976),
      @bridge.value(0.33),
      @bridge.value(0.08),
      @bridge.value(0.78),
      @bridge.value(0.61),
    ])
    |> ignore
    let v_pickup : @bridge.V = @bridge.invoke(v_induction_receiver.val, [
      v_body.val,
      v_stand,
    ])
    let mut v_dock : @bridge.V = @bridge.missing
    let v_steps : @bridge.V = @bridge.list([
      {
        let object_23965 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_23965,
          @bridge.invoke(@equipment_support.required(bindings, "assembly"), [
            @bridge.value("轮组"),
            @bridge.value(
              "走行轮压在轨面上，四枚侧向滚轮沿竖直导向面滚动，限制横向偏移。",
            ),
            @bridge.value(0),
            @bridge.value(3.45),
            @bridge.value(0.32),
            @bridge.value((v_p : @bridge.V) => {
              @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(v_core.val, "drive"),
                  "position",
                ),
                "set",
                [
                  @bridge.value(0),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.62)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                      ),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(-@bridge.number(@bridge.value(0.27))),
                    ) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                      ),
                    ),
                  ),
                ],
              )
              |> ignore
              @bridge.missing
            }),
            @bridge.value((v_p : @bridge.V) => {
              let v_travel : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(0.43)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_p) *
                          @bridge.number(
                            @equipment_support.required(
                              @bridge.global("Math"),
                              "PI",
                            ),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.value(2)),
                    ),
                  ]),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_body.val, "position"),
                "x",
                v_travel,
              )
              |> ignore
              @bridge.invoke(v_set_trolley_motion.val, [
                v_core.val,
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_travel))) /
                  @bridge.number(@bridge.value(0.236)),
                ),
                @bridge.value(0.48),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
        @bridge.put(
          object_23965,
          "view",
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector3",
            ),
            [@bridge.value(4.21), @bridge.value(1.12), @bridge.value(1.61)],
          ),
        )
        |> ignore
        object_23965
      },
      @bridge.invoke(@equipment_support.required(bindings, "assembly"), [
        @bridge.value("电机与编码器"),
        @bridge.value(
          "输入小齿轮带动同轴连接车轮的大齿轮。编码盘随输入轴转动，读头保持固定。",
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.74))),
        @bridge.value(3.52),
        @bridge.value(0.5),
        @bridge.value((v_p : @bridge.V) => {
          @bridge.call(
            @equipment_support.required(
              @equipment_support.required(v_core.val, "motor"),
              "position",
            ),
            "set",
            [
              @bridge.value(
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(0.39))),
                ) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.21)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.67)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                  ),
                ),
              ),
            ],
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          @bridge.invoke(v_set_trolley_motion.val, [
            v_core.val,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_p))) *
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ),
                ),
              ) *
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(0.48),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.missing
        }),
      ]),
      {
        let object_24505 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_24505,
          @bridge.invoke(@equipment_support.required(bindings, "assembly"), [
            @bridge.value("卷筒与吊带"),
            @bridge.value(
              "电机通过同步带带动共轴的两个卷筒。吊带越放越薄，并贴着导向轮下行到抓具。",
            ),
            @bridge.value(0.23),
            @bridge.value(2.76),
            @bridge.value(0.14),
            @bridge.value((v_p : @bridge.V) => {
              @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(v_core.val, "hoist"),
                  "position",
                ),
                "set",
                [
                  @bridge.value(
                    @bridge.number(@bridge.value(0.29)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                      ),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.42)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                      ),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.36)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                      ),
                    ),
                  ),
                ],
              )
              |> ignore
              @bridge.invoke(v_set_hoist_tape.val, [
                v_core.val,
                @bridge.value(0.48),
              ])
              |> ignore
              @bridge.missing
            }),
            @bridge.value((v_p : @bridge.V) => {
              @bridge.invoke(v_set_trolley_motion.val, [
                v_core.val,
                @bridge.value(0),
                @bridge.add(
                  @bridge.value(0.48),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.56)) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "pow", [
                        @bridge.call(@bridge.global("Math"), "sin", [
                          @bridge.value(
                            @bridge.number(
                              @equipment_support.required(
                                @bridge.global("Math"),
                                "PI",
                              ),
                            ) *
                            @bridge.number(v_p),
                          ),
                        ]),
                        @bridge.value(2),
                      ]),
                    ),
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
        @bridge.put(
          object_24505,
          "view",
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector3",
            ),
            [@bridge.value(1.75), @bridge.value(1.36), @bridge.value(4.16)],
          ),
        )
        |> ignore
        object_24505
      },
      @bridge.invoke(@equipment_support.required(bindings, "assembly"), [
        @bridge.value("抓具"),
        @bridge.value(
          "夹爪托住顶法兰。抓具升至车体后，止挡压紧两侧缓冲垫，限制夹爪张开；下降后解除。",
        ),
        @bridge.value(0),
        @bridge.value(1.58),
        @bridge.value(0.3),
        @bridge.value((v_p : @bridge.V) => {
          @bridge.invoke(v_set_trolley_motion.val, [
            v_core.val,
            @bridge.value(0),
            @bridge.add(
              @bridge.value(0.48),
              @bridge.value(
                @bridge.number(@bridge.value(0.42)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                  ),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.6)) * @bridge.number(v_p),
            ),
          ])
          |> ignore
          @bridge.call(
            @equipment_support.required(v_core.val, "jaws"),
            "forEach",
            [
              @bridge.value((v_jaw : @bridge.V, v_index : @bridge.V) => {
                @bridge.put(
                  @equipment_support.required(v_jaw, "position"),
                  "x",
                  @bridge.add(
                    @equipment_support.required(
                      @equipment_support.required(v_jaw, "position"),
                      "x",
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            if @bridge.truth(v_index) {
                              @bridge.value(1)
                            } else {
                              @bridge.value(-@bridge.number(@bridge.value(1)))
                            },
                          ) *
                          @bridge.number(@bridge.value(0.19)),
                        ),
                      ) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                        ),
                      ),
                    ),
                  ),
                )
                |> ignore
                @bridge.missing
              }),
            ],
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.value((v_p : @bridge.V) => {
          if @bridge.truth(@bridge.value(@bridge.equal(v_p, @bridge.value(0)))) {
            return @bridge.missing
          }
          let v_step : @bridge.V = @bridge.value((
            v_from : @bridge.V,
            v_to : @bridge.V,
          ) => {
            @bridge.call(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "MathUtils",
              ),
              "smoothstep",
              [v_p, v_from, v_to],
            )
          })
          let v_lift : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_step, [@bridge.value(0.34), @bridge.value(0.55)]),
            ) -
            @bridge.number(
              @bridge.invoke(v_step, [@bridge.value(0.56), @bridge.value(0.76)]),
            ),
          )
          let v_closed : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_step, [@bridge.value(0.22), @bridge.value(0.34)]),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    @bridge.value(0.76),
                    @bridge.value(0.86),
                  ]),
                ),
              ),
            ),
          )
          let v_drop : @bridge.V = @bridge.add(
            @bridge.value(0.48),
            @bridge.value(
              @bridge.number(@bridge.value(0.416)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          @bridge.value(0.03),
                          @bridge.value(0.22),
                        ]),
                      ) -
                      @bridge.number(v_lift),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      @bridge.value(0.86),
                      @bridge.value(1),
                    ]),
                  ),
                ),
              ),
            ),
          )
          @bridge.invoke(v_set_trolley_motion.val, [
            v_core.val,
            @bridge.value(0),
            v_drop,
            v_closed,
          ])
          |> ignore
          @bridge.put(
            @equipment_support.required(v_foup.val, "position"),
            "y",
            @bridge.add(
              @bridge.value(0.4),
              @bridge.value(
                @bridge.number(@bridge.value(0.832)) * @bridge.number(v_lift),
              ),
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ]),
      {
        let object_25477 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_25477,
          @bridge.invoke(@equipment_support.required(bindings, "assembly"), [
            @bridge.value("感应供电"),
            @bridge.value(
              "随车磁芯和绕组沿固定的两根绝缘供电线移动。供电线穿过磁芯开口，保留空气间隙，不发生滑动接触。",
            ),
            @bridge.value(0.4),
            @bridge.value(3.72),
            @bridge.value(-@bridge.number(@bridge.value(0.55))),
            @bridge.value((v_p : @bridge.V) => {
              @bridge.call(
                @equipment_support.required(v_pickup, "position"),
                "set",
                [
                  @bridge.add(
                    @bridge.value(0.27),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.38)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                        ),
                      ),
                    ),
                  ),
                  @bridge.add(
                    @bridge.value(0.48),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.35)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                        ),
                      ),
                    ),
                  ),
                  @bridge.add(
                    @bridge.value(-@bridge.number(@bridge.value(0.23))),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.52)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                        ),
                      ),
                    ),
                  ),
                ],
              )
              |> ignore
              @bridge.missing
            }),
            @bridge.value((v_p : @bridge.V) => {
              let v_travel : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(0.52)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_p) *
                          @bridge.number(
                            @equipment_support.required(
                              @bridge.global("Math"),
                              "PI",
                            ),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.value(2)),
                    ),
                  ]),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_body.val, "position"),
                "x",
                v_travel,
              )
              |> ignore
              @bridge.invoke(v_set_trolley_motion.val, [
                v_core.val,
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_travel))) /
                  @bridge.number(@bridge.value(0.236)),
                ),
                @bridge.value(0.48),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
        @bridge.put(
          object_25477,
          "view",
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector3",
            ),
            [
              @bridge.value(3.42),
              @bridge.value(1.6),
              @bridge.value(-@bridge.number(@bridge.value(1.75))),
            ],
          ),
        )
        |> ignore
        object_25477
      },
    ])
    let v_dock_chapter : @bridge.V = @bridge.object([
      ("name", @bridge.value("装载口与真空开门")),
      (
        "detail",
        @bridge.value(
          "TDK TAS300 J1 对接台推进 70 毫米。夹紧后，两扇门贴合、一起缩回并下沉，晶圆盒留在承台上。面板半透显示门的去向。",
        ),
      ),
      (
        "target",
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Vector3",
          ),
          [@bridge.value(0), @bridge.value(2.15), @bridge.value(0.39)],
        ),
      ),
      (
        "view",
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Vector3",
          ),
          [
            @bridge.value(-@bridge.number(@bridge.value(4.55))),
            @bridge.value(1.7),
            @bridge.value(7.2),
          ],
        ),
      ),
    ])
    return @bridge.object([
      ("root", v_root),
      ("shell", v_shell),
      (
        "assemblies",
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_steps]),
            @bridge.list([v_dock_chapter]),
          ]),
        ),
      ),
      ("serial", v_trolley_serial.val),
      (
        "animate",
        @bridge.value((
          v_index : @bridge.V,
          v_mode : @bridge.V,
          v_phase : @bridge.V,
        ) => {
          @bridge.invoke(v_rest.val, []) |> ignore
          let v_dock_focus : @bridge.V = @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                v_index,
                @equipment_support.required(v_steps, "length"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@equipment_support.required(v_shell, "visible")),
              )
            },
          )
          if @bridge.truth(v_dock_focus) {
            ({
              v_dock = @bridge.or_else(v_dock, () => {
                @bridge.invoke(v_build_tdk_dock.val, [v_root])
              })
              v_dock
            })
            |> ignore
          }
          if @bridge.truth(v_dock) {
            @bridge.put(
              @equipment_support.required(v_dock, "scene"),
              "visible",
              v_dock_focus,
            )
            |> ignore
          }
          for
            item_26361 in @bridge.entries(
              @bridge.list([v_body.val, v_stand, v_foup.val]),
            ) {
            let v_item : @bridge.V = item_26361
            @bridge.put(
              v_item,
              "visible",
              @bridge.value(!@bridge.truth(v_dock_focus)),
            )
            |> ignore
          }
          if @bridge.truth(v_dock_focus) {
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_mode, @bridge.value("assemble"))),
              ) {
              @bridge.call(v_dock, "mount", [
                @bridge.call(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "MathUtils",
                  ),
                  "smoothstep",
                  [v_phase, @bridge.value(0), @bridge.value(1)],
                ),
              ])
              |> ignore
            } else {
              @bridge.call(v_dock, "mount", [@bridge.value(1)]) |> ignore
              @bridge.call(v_dock, "run", [v_phase]) |> ignore
            }
            return @bridge.missing
          }
          for
            item_26711 in @bridge.entries(
              @bridge.list([
                @equipment_support.required(v_core.val, "drive"),
                @equipment_support.required(v_core.val, "motor"),
                v_travel_control,
                v_front_rail,
              ]),
            ) {
            let v_component : @bridge.V = item_26711
            @bridge.put(
              v_component,
              "visible",
              @bridge.value(!@bridge.equal(v_index, @bridge.value(2))),
            )
            |> ignore
          }
          @bridge.call(v_steps, "forEach", [
            @bridge.value((v_step : @bridge.V) => {
              @bridge.call(v_step, "mount", [@bridge.value(1)])
            }),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  v_index,
                  @equipment_support.required(v_steps, "length"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_mode, @bridge.value("assemble"))),
            ) {
            @bridge.call(
              @equipment_support.required(v_steps, @bridge.text(v_index)),
              "mount",
              [
                @bridge.call(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "MathUtils",
                  ),
                  "smoothstep",
                  [v_phase, @bridge.value(0), @bridge.value(1)],
                ),
              ],
            )
            |> ignore
          } else {
            @bridge.call(
              @equipment_support.required(v_steps, @bridge.text(v_index)),
              "run",
              [v_phase],
            )
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  let group_121 : @bridge.V = @equipment_support.required(bindings, "rig")
  v_group.val = @equipment_support.required(group_121, "group")
  v_box.val = @equipment_support.required(group_121, "box")
  v_drum.val = @equipment_support.required(group_121, "drum")
  v_ring.val = @equipment_support.required(group_121, "ring")
  v_link.val = @equipment_support.required(group_121, "link")
  v_bolts.val = @equipment_support.required(group_121, "bolts")
  v_trolley_serial.val = @bridge.value("OHT-ST01-0027")
  v_dock_face_y.val = @bridge.value(-@bridge.number(@bridge.value(0.35)))
  v_pad_base_y.val = @bridge.value(0.143)
  v_pad_height.val = @bridge.value(0.064)
  v_cushion_z.val = @bridge.value(0.125)
  v_reel_radius.val = @bridge.value(0.096)
  v_belt_thickness.val = @bridge.value(0.008)
  v_roller_y.val = @bridge.value(-@bridge.number(@bridge.value(0.157)))
  v_roller_z.val = @bridge.value(0.057)
  v_roller_radius.val = @bridge.value(0.039)
  @bridge.object([
    ("trolleySerial", v_trolley_serial.val),
    ("buildTrolleyCover", v_build_trolley_cover.val),
    ("buildSpectraCarrier", v_build_spectra_carrier.val),
    ("hoistFloor", v_hoist_floor.val),
    ("buildTrolleyMechanics", v_build_trolley_mechanics.val),
    ("setTrolleyMotion", v_set_trolley_motion.val),
    ("buildCutaway", v_build_cutaway.val),
  ])
}
