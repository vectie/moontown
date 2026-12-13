///|
/// src/ui/landmark-studio/web/equipment-campus.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_ink : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_white : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_aluminum : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_screen : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_amber : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_asphalt : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shapes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_finish : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_solid_batch : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fixtures : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_transport : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_deposition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_optics : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_etch : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_metrology : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_probe : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cleaning : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_coating : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implantation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_polishing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dicing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_test : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_workshops : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shop_shell : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_plant : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_landscape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_service_cart : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspection_room : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_campus : Ref[@bridge.V] = Ref(@bridge.missing)
  v_solid_batch.val = @bridge.value(() => {
    let v_marks : @bridge.V = @bridge.call(
      @bridge.global("Object"),
      "fromEntries",
      [
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "keys", [v_shapes.val]),
          "map",
          [
            @bridge.value((v_shape : @bridge.V) => {
              @bridge.list([v_shape, @bridge.list([])])
            }),
          ],
        ),
      ],
    )
    let v_frame : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Object3D"),
      [],
    )
    let v_color : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Color"),
      [],
    )
    return @bridge.object([
      (
        "add",
        @bridge.value((
          v_shape : @bridge.V,
          v_shade : @bridge.V,
          v_x : @bridge.V,
          v_y : @bridge.V,
          v_z : @bridge.V,
          v_width : @bridge.V,
          v_height : @bridge.V,
          v_depth : @bridge.V,
          arg_8 : @bridge.V,
          arg_9 : @bridge.V,
        ) => {
          let v_yaw : @bridge.V = @bridge.defaulted(arg_8, () => {
            @bridge.value(0)
          })
          let v_pitch : @bridge.V = @bridge.defaulted(arg_9, () => {
            @bridge.value(0)
          })
          @bridge.call(@bridge.get(v_frame, "position"), "set", [v_x, v_y, v_z])
          |> ignore
          @bridge.call(@bridge.get(v_frame, "rotation"), "set", [
            v_pitch,
            v_yaw,
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_frame, "scale"), "set", [
            v_width, v_height, v_depth,
          ])
          |> ignore
          @bridge.call(v_frame, "updateMatrix", []) |> ignore
          @bridge.call(@bridge.get(v_marks, @bridge.text(v_shape)), "push", [
            @bridge.object([
              (
                "matrix",
                @bridge.call(@bridge.get(v_frame, "matrix"), "clone", []),
              ),
              ("shade", v_shade),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "mount",
        @bridge.value((v_scene : @bridge.V) => {
          for
            item_1031 in @bridge.entries(
              @bridge.call(@bridge.global("Object"), "entries", [v_marks]),
            ) {
            let group_1042 : @bridge.V = item_1031
            let v_shape : @bridge.V = @bridge.get(group_1042, "0")
            let v_parts : @bridge.V = @bridge.get(group_1042, "1")
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_parts, "length"))),
              ) {
              continue
            }
            let v_mesh : @bridge.V = @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "InstancedMesh"),
              [
                @bridge.get(v_shapes.val, @bridge.text(v_shape)),
                v_finish.val,
                @bridge.get(v_parts, "length"),
              ],
            )
            @bridge.call(v_parts, "forEach", [
              @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
                let group_1227 : @bridge.V = arg_0
                let v_matrix : @bridge.V = @bridge.get(group_1227, "matrix")
                let v_shade : @bridge.V = @bridge.get(group_1227, "shade")
                @bridge.call(v_mesh, "setMatrixAt", [v_index, v_matrix])
                |> ignore
                @bridge.call(v_mesh, "setColorAt", [
                  v_index,
                  @bridge.call(v_color, "setHex", [v_shade]),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(v_scene, "add", [v_mesh]) |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_fixtures.val = @bridge.value((
    v_add : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_drum : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ring : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rail : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_bench : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_console : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rack : Ref[@bridge.V] = Ref(@bridge.missing)
    v_box.val = @bridge.value((
      v_color : @bridge.V,
      v_dx : @bridge.V,
      v_y : @bridge.V,
      v_dz : @bridge.V,
      v_w : @bridge.V,
      v_h : @bridge.V,
      v_d : @bridge.V,
      arg_7 : @bridge.V,
    ) => {
      let v_yaw : @bridge.V = @bridge.defaulted(arg_7, () => @bridge.value(0))
      @bridge.invoke(v_add, [
        @bridge.value("box"),
        v_color,
        @bridge.add(v_x, v_dx),
        v_y,
        @bridge.add(v_z, v_dz),
        v_w,
        v_h,
        v_d,
        v_yaw,
      ])
      |> ignore
      @bridge.missing
    })
    v_drum.val = @bridge.value((
      v_color : @bridge.V,
      v_dx : @bridge.V,
      v_y : @bridge.V,
      v_dz : @bridge.V,
      v_r : @bridge.V,
      v_h : @bridge.V,
      arg_6 : @bridge.V,
      arg_7 : @bridge.V,
    ) => {
      let v_pitch : @bridge.V = @bridge.defaulted(arg_6, () => @bridge.value(0))
      let v_yaw : @bridge.V = @bridge.defaulted(arg_7, () => @bridge.value(0))
      @bridge.invoke(v_add, [
        @bridge.value("drum"),
        v_color,
        @bridge.add(v_x, v_dx),
        v_y,
        @bridge.add(v_z, v_dz),
        v_r,
        v_h,
        v_r,
        v_yaw,
        v_pitch,
      ])
      |> ignore
      @bridge.missing
    })
    v_ring.val = @bridge.value((
      v_color : @bridge.V,
      v_dx : @bridge.V,
      v_y : @bridge.V,
      v_dz : @bridge.V,
      v_r : @bridge.V,
      arg_5 : @bridge.V,
      arg_6 : @bridge.V,
    ) => {
      let v_vertical : @bridge.V = @bridge.defaulted(arg_5, () => {
        @bridge.value(false)
      })
      let v_yaw : @bridge.V = @bridge.defaulted(arg_6, () => @bridge.value(0))
      @bridge.invoke(v_add, [
        @bridge.value("torus"),
        v_color,
        @bridge.add(v_x, v_dx),
        v_y,
        @bridge.add(v_z, v_dz),
        v_r,
        v_r,
        v_r,
        v_yaw,
        if @bridge.truth(v_vertical) {
          @bridge.value(0)
        } else {
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
            @bridge.number(@bridge.value(2)),
          )
        },
      ])
      |> ignore
      @bridge.missing
    })
    v_rail.val = @bridge.value((
      v_color : @bridge.V,
      v_dx : @bridge.V,
      v_y : @bridge.V,
      v_dz : @bridge.V,
      v_width : @bridge.V,
      v_depth : @bridge.V,
    ) => {
      @bridge.invoke(v_box.val, [
        v_color,
        v_dx,
        v_y,
        v_dz,
        v_width,
        @bridge.value(0.14),
        v_depth,
      ])
      |> ignore
      @bridge.missing
    })
    v_bench.val = @bridge.value((
      v_dx : @bridge.V,
      v_dz : @bridge.V,
      arg_2 : @bridge.V,
      arg_3 : @bridge.V,
    ) => {
      let v_width : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(2.2)
      })
      let v_depth : @bridge.V = @bridge.defaulted(arg_3, () => {
        @bridge.value(1.05)
      })
      @bridge.invoke(v_box.val, [
        v_ink.val,
        v_dx,
        @bridge.value(0.5),
        v_dz,
        @bridge.value(
          @bridge.number(v_width) - @bridge.number(@bridge.value(0.25)),
        ),
        @bridge.value(0.72),
        @bridge.value(
          @bridge.number(v_depth) - @bridge.number(@bridge.value(0.22)),
        ),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_white.val,
        v_dx,
        @bridge.value(0.94),
        v_dz,
        v_width,
        @bridge.value(0.17),
        v_depth,
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_mint.val,
        @bridge.value(
          @bridge.number(v_dx) - @bridge.number(@bridge.value(0.18)),
        ),
        @bridge.value(0.53),
        @bridge.value(
          @bridge.number(
            @bridge.add(
              v_dz,
              @bridge.value(
                @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
              ),
            ),
          ) -
          @bridge.number(@bridge.value(0.09)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.58)),
        ),
        @bridge.value(0.36),
        @bridge.value(0.12),
      ])
      |> ignore
      @bridge.missing
    })
    v_console.val = @bridge.value((
      v_dx : @bridge.V,
      v_dz : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_tint : @bridge.V = @bridge.defaulted(arg_2, () => v_screen.val)
      @bridge.invoke(v_box.val, [
        v_white.val,
        v_dx,
        @bridge.value(0.63),
        v_dz,
        @bridge.value(0.56),
        @bridge.value(0.94),
        @bridge.value(0.45),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_ink.val,
        v_dx,
        @bridge.value(1.18),
        v_dz,
        @bridge.value(0.74),
        @bridge.value(0.42),
        @bridge.value(0.21),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_tint,
        v_dx,
        @bridge.value(1.19),
        @bridge.add(v_dz, @bridge.value(0.113)),
        @bridge.value(0.57),
        @bridge.value(0.29),
        @bridge.value(0.025),
      ])
      |> ignore
      @bridge.missing
    })
    v_rack.val = @bridge.value((
      v_dx : @bridge.V,
      v_dz : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_width : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(1.8)
      })
      @bridge.invoke(v_box.val, [
        v_ink.val,
        v_dx,
        @bridge.value(0.9),
        v_dz,
        v_width,
        @bridge.value(1.55),
        @bridge.value(0.72),
      ])
      |> ignore
      for
        item_2459 in @bridge.entries(
          @bridge.list([
            @bridge.value(0.38),
            @bridge.value(0.85),
            @bridge.value(1.32),
          ]),
        ) {
        let v_height : @bridge.V = item_2459
        @bridge.invoke(v_box.val, [
          v_aluminum.val,
          v_dx,
          v_height,
          @bridge.add(v_dz, @bridge.value(0.37)),
          @bridge.value(
            @bridge.number(v_width) - @bridge.number(@bridge.value(0.24)),
          ),
          @bridge.value(0.13),
          @bridge.value(0.15),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_amber.val,
          @bridge.add(v_dx, @bridge.value(0.25)),
          @bridge.add(v_height, @bridge.value(0.15)),
          @bridge.add(v_dz, @bridge.value(0.16)),
          @bridge.value(0.39),
          @bridge.value(0.26),
          @bridge.value(0.37),
        ])
        |> ignore
      }
      @bridge.missing
    })
    return @bridge.object([
      ("box", v_box.val),
      ("drum", v_drum.val),
      ("ring", v_ring.val),
      ("rail", v_rail.val),
      ("bench", v_bench.val),
      ("console", v_console.val),
      ("rack", v_rack.val),
    ])
  })
  v_transport.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_2723 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_2723, "box")
    let v_drum : @bridge.V = @bridge.get(group_2723, "drum")
    let v_rail : @bridge.V = @bridge.get(group_2723, "rail")
    let v_bench : @bridge.V = @bridge.get(group_2723, "bench")
    let v_rack : @bridge.V = @bridge.get(group_2723, "rack")
    for
      item_2769 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.75))),
          @bridge.value(-@bridge.number(@bridge.value(0.75))),
          @bridge.value(1.25),
        ]),
      ) {
      let v_y : @bridge.V = item_2769
      for
        item_2812 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(4.65))),
            @bridge.value(1.28),
          ]),
        ) {
        let v_x : @bridge.V = item_2812
        @bridge.invoke(v_box, [
          v_aluminum.val,
          v_x,
          @bridge.value(1.65),
          v_y,
          @bridge.value(0.22),
          @bridge.value(2.9),
          @bridge.value(0.28),
        ])
        |> ignore
      }
    }
    for
      item_2891 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.6))),
          @bridge.value(-@bridge.number(@bridge.value(1.45))),
        ]),
      ) {
      let v_z : @bridge.V = item_2891
      @bridge.invoke(v_rail, [
        v_amber.val,
        @bridge.value(-@bridge.number(@bridge.value(1.7))),
        @bridge.value(2.92),
        v_z,
        @bridge.value(6),
        @bridge.value(0.2),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(-@bridge.number(@bridge.value(2.5))),
      @bridge.value(2.66),
      @bridge.value(-@bridge.number(@bridge.value(2.03))),
      @bridge.value(1.54),
      @bridge.value(0.44),
      @bridge.value(1.02),
    ])
    |> ignore
    @bridge.invoke(v_rail, [
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(2.5))),
      @bridge.value(2.41),
      @bridge.value(-@bridge.number(@bridge.value(2.03))),
      @bridge.value(1.44),
      @bridge.value(0.84),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_ink.val,
      @bridge.value(-@bridge.number(@bridge.value(2.5))),
      @bridge.value(2.08),
      @bridge.value(-@bridge.number(@bridge.value(2.03))),
      @bridge.value(0.12),
      @bridge.value(0.66),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(2.5))),
      @bridge.value(1.68),
      @bridge.value(-@bridge.number(@bridge.value(2.03))),
      @bridge.value(0.66),
      @bridge.value(0.38),
      @bridge.value(0.58),
    ])
    |> ignore
    @bridge.invoke(v_rack, [
      @bridge.value(3.95),
      @bridge.value(-@bridge.number(@bridge.value(2.9))),
      @bridge.value(1.45),
    ])
    |> ignore
    @bridge.invoke(v_rack, [
      @bridge.value(3.95),
      @bridge.value(-@bridge.number(@bridge.value(0.94))),
      @bridge.value(1.45),
    ])
    |> ignore
    @bridge.invoke(v_bench, [
      @bridge.value(-@bridge.number(@bridge.value(0.4))),
      @bridge.value(0.35),
      @bridge.value(2.9),
    ])
    |> ignore
    for
      item_3225 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.13))),
          @bridge.value(0.38),
        ]),
      ) {
      let v_x : @bridge.V = item_3225
      @bridge.invoke(v_drum, [
        v_ink.val,
        v_x,
        @bridge.value(1.17),
        @bridge.value(0.35),
        @bridge.value(0.2),
        @bridge.value(0.29),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_deposition.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_3312 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_3312, "box")
    let v_drum : @bridge.V = @bridge.get(group_3312, "drum")
    let v_ring : @bridge.V = @bridge.get(group_3312, "ring")
    let v_bench : @bridge.V = @bridge.get(group_3312, "bench")
    let v_console : @bridge.V = @bridge.get(group_3312, "console")
    @bridge.invoke(v_box, [
      v_ink.val,
      @bridge.value(-@bridge.number(@bridge.value(0.62))),
      @bridge.value(0.42),
      @bridge.value(-@bridge.number(@bridge.value(1.8))),
      @bridge.value(6.45),
      @bridge.value(0.56),
      @bridge.value(2.36),
    ])
    |> ignore
    for
      item_3407 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.8))),
          @bridge.value(-@bridge.number(@bridge.value(0.6))),
          @bridge.value(1.62),
        ]),
      ) {
      let v_x : @bridge.V = item_3407
      @bridge.invoke(v_drum, [
        v_white.val,
        v_x,
        @bridge.value(0.98),
        @bridge.value(-@bridge.number(@bridge.value(1.8))),
        @bridge.value(0.91),
        @bridge.value(1.18),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_accent,
        v_x,
        @bridge.value(1.55),
        @bridge.value(-@bridge.number(@bridge.value(1.8))),
        @bridge.value(0.84),
        @bridge.value(0.24),
      ])
      |> ignore
      @bridge.invoke(v_ring, [
        v_aluminum.val,
        v_x,
        @bridge.value(1.72),
        @bridge.value(-@bridge.number(@bridge.value(1.8))),
        @bridge.value(0.64),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_ink.val,
        v_x,
        @bridge.value(1.66),
        @bridge.value(-@bridge.number(@bridge.value(1.8))),
        @bridge.value(0.29),
        @bridge.value(0.12),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_aluminum.val,
        v_x,
        @bridge.value(0.94),
        @bridge.value(-@bridge.number(@bridge.value(0.92))),
        @bridge.value(0.57),
        @bridge.value(0.38),
        @bridge.value(0.26),
      ])
      |> ignore
    }
    @bridge.invoke(v_bench, [
      @bridge.value(-@bridge.number(@bridge.value(3.8))),
      @bridge.value(0.8),
      @bridge.value(2),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(3.8))),
      @bridge.value(1.17),
      @bridge.value(0.8),
      @bridge.value(0.56),
      @bridge.value(0.27),
    ])
    |> ignore
    @bridge.invoke(v_console, [
      @bridge.value(3.8),
      @bridge.value(-@bridge.number(@bridge.value(0.5))),
    ])
    |> ignore
    @bridge.missing
  })
  v_optics.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_3767 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_3767, "box")
    let v_drum : @bridge.V = @bridge.get(group_3767, "drum")
    let v_ring : @bridge.V = @bridge.get(group_3767, "ring")
    let v_rail : @bridge.V = @bridge.get(group_3767, "rail")
    let v_bench : @bridge.V = @bridge.get(group_3767, "bench")
    let v_console : @bridge.V = @bridge.get(group_3767, "console")
    @bridge.invoke(v_box, [
      v_ink.val,
      @bridge.value(-@bridge.number(@bridge.value(0.3))),
      @bridge.value(0.37),
      @bridge.value(-@bridge.number(@bridge.value(1.52))),
      @bridge.value(7.54),
      @bridge.value(0.44),
      @bridge.value(2.88),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(-@bridge.number(@bridge.value(0.3))),
      @bridge.value(0.76),
      @bridge.value(-@bridge.number(@bridge.value(1.52))),
      @bridge.value(7.45),
      @bridge.value(0.37),
      @bridge.value(2.78),
    ])
    |> ignore
    for
      item_3918 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(3.65))),
          @bridge.value(-@bridge.number(@bridge.value(1.1))),
          @bridge.value(1.5),
          @bridge.value(3.35),
        ]),
      ) {
      let v_x : @bridge.V = item_3918
      @bridge.invoke(v_box, [
        v_aluminum.val,
        v_x,
        @bridge.value(1.12),
        @bridge.value(-@bridge.number(@bridge.value(1.52))),
        @bridge.value(0.26),
        @bridge.value(0.44),
        @bridge.value(1.72),
      ])
      |> ignore
      @bridge.invoke(v_ring, [
        v_accent,
        v_x,
        @bridge.value(1.83),
        @bridge.value(-@bridge.number(@bridge.value(1.52))),
        @bridge.value(0.64),
        @bridge.value(true),
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
          @bridge.number(@bridge.value(2)),
        ),
      ])
      |> ignore
    }
    @bridge.invoke(v_rail, [
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(0.12))),
      @bridge.value(1.82),
      @bridge.value(-@bridge.number(@bridge.value(1.52))),
      @bridge.value(7.07),
      @bridge.value(0.085),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_white.val,
      @bridge.value(3.36),
      @bridge.value(1.13),
      @bridge.value(-@bridge.number(@bridge.value(1.52))),
      @bridge.value(0.54),
      @bridge.value(0.48),
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_bench, [
      @bridge.value(-@bridge.number(@bridge.value(3.65))),
      @bridge.value(0.69),
      @bridge.value(1.75),
    ])
    |> ignore
    @bridge.invoke(v_console, [@bridge.value(3.85), @bridge.value(0.35)])
    |> ignore
    @bridge.missing
  })
  v_etch.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_4258 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_4258, "box")
    let v_drum : @bridge.V = @bridge.get(group_4258, "drum")
    let v_ring : @bridge.V = @bridge.get(group_4258, "ring")
    let v_rack : @bridge.V = @bridge.get(group_4258, "rack")
    let v_bench : @bridge.V = @bridge.get(group_4258, "bench")
    let v_centers : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(3.03))),
        @bridge.value(-@bridge.number(@bridge.value(1.7))),
      ]),
      @bridge.list([
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(1.7))),
      ]),
    ])
    for item_4350 in @bridge.entries(v_centers) {
      let group_4361 : @bridge.V = item_4350
      let v_x : @bridge.V = @bridge.get(group_4361, "0")
      let v_z : @bridge.V = @bridge.get(group_4361, "1")
      @bridge.invoke(v_box, [
        v_aluminum.val,
        v_x,
        @bridge.value(0.51),
        v_z,
        @bridge.value(2.43),
        @bridge.value(0.72),
        @bridge.value(2.22),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_ink.val,
        v_x,
        @bridge.value(1.08),
        v_z,
        @bridge.value(1.07),
        @bridge.value(0.39),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_white.val,
        v_x,
        @bridge.value(1.39),
        v_z,
        @bridge.value(0.93),
        @bridge.value(0.28),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_accent,
        v_x,
        @bridge.value(1.6),
        v_z,
        @bridge.value(0.58),
        @bridge.value(0.18),
      ])
      |> ignore
      @bridge.invoke(v_ring, [
        v_aluminum.val,
        v_x,
        @bridge.value(1.71),
        v_z,
        @bridge.value(0.38),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_accent,
        v_x,
        @bridge.value(0.76),
        @bridge.add(v_z, @bridge.value(1.14)),
        @bridge.value(0.49),
        @bridge.value(0.29),
        @bridge.value(0.18),
      ])
      |> ignore
    }
    @bridge.invoke(v_rack, [
      @bridge.value(3.74),
      @bridge.value(-@bridge.number(@bridge.value(2.89))),
      @bridge.value(2.2),
    ])
    |> ignore
    @bridge.invoke(v_bench, [
      @bridge.value(3.4),
      @bridge.value(-@bridge.number(@bridge.value(0.55))),
      @bridge.value(2.1),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_accent,
      @bridge.value(3.35),
      @bridge.value(1.23),
      @bridge.value(-@bridge.number(@bridge.value(0.56))),
      @bridge.value(0.48),
      @bridge.value(0.42),
    ])
    |> ignore
    @bridge.missing
  })
  v_metrology.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_4753 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_4753, "box")
    let v_drum : @bridge.V = @bridge.get(group_4753, "drum")
    let v_bench : @bridge.V = @bridge.get(group_4753, "bench")
    let v_console : @bridge.V = @bridge.get(group_4753, "console")
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(-@bridge.number(@bridge.value(1.42))),
      @bridge.value(0.47),
      @bridge.value(-@bridge.number(@bridge.value(1.36))),
      @bridge.value(4.78),
      @bridge.value(0.68),
      @bridge.value(3.02),
    ])
    |> ignore
    for
      item_4846 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(3.45))),
          @bridge.value(0.58),
        ]),
      ) {
      let v_x : @bridge.V = item_4846
      @bridge.invoke(v_box, [
        v_aluminum.val,
        v_x,
        @bridge.value(1.36),
        @bridge.value(-@bridge.number(@bridge.value(1.36))),
        @bridge.value(0.3),
        @bridge.value(1.52),
        @bridge.value(2.58),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_ink.val,
      @bridge.value(-@bridge.number(@bridge.value(1.43))),
      @bridge.value(2.13),
      @bridge.value(-@bridge.number(@bridge.value(1.36))),
      @bridge.value(4.3),
      @bridge.value(0.25),
      @bridge.value(1.34),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_ink.val,
      @bridge.value(-@bridge.number(@bridge.value(1.45))),
      @bridge.value(0.9),
      @bridge.value(-@bridge.number(@bridge.value(1.35))),
      @bridge.value(3.36),
      @bridge.value(0.18),
      @bridge.value(1.83),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_aluminum.val,
      @bridge.value(-@bridge.number(@bridge.value(1.46))),
      @bridge.value(1.06),
      @bridge.value(-@bridge.number(@bridge.value(1.36))),
      @bridge.value(0.63),
      @bridge.value(0.15),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(1.46))),
      @bridge.value(1.15),
      @bridge.value(-@bridge.number(@bridge.value(1.36))),
      @bridge.value(0.51),
      @bridge.value(0.045),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_white.val,
      @bridge.value(-@bridge.number(@bridge.value(1.46))),
      @bridge.value(1.76),
      @bridge.value(-@bridge.number(@bridge.value(1.36))),
      @bridge.value(0.38),
      @bridge.value(0.52),
    ])
    |> ignore
    @bridge.invoke(v_console, [
      @bridge.value(2.58),
      @bridge.value(-@bridge.number(@bridge.value(1.34))),
      v_accent,
    ])
    |> ignore
    @bridge.invoke(v_bench, [
      @bridge.value(3.69),
      @bridge.value(0.51),
      @bridge.value(1.54),
    ])
    |> ignore
    @bridge.missing
  })
  v_probe.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_5236 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_5236, "box")
    let v_drum : @bridge.V = @bridge.get(group_5236, "drum")
    let v_rail : @bridge.V = @bridge.get(group_5236, "rail")
    let v_console : @bridge.V = @bridge.get(group_5236, "console")
    let v_bench : @bridge.V = @bridge.get(group_5236, "bench")
    for
      item_5285 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(3.1))),
          @bridge.value(0.16),
        ]),
      ) {
      let v_x : @bridge.V = item_5285
      @bridge.invoke(v_box, [
        v_white.val,
        v_x,
        @bridge.value(0.48),
        @bridge.value(-@bridge.number(@bridge.value(1.9))),
        @bridge.value(2.62),
        @bridge.value(0.65),
        @bridge.value(2.34),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_ink.val,
        v_x,
        @bridge.value(1.05),
        @bridge.value(-@bridge.number(@bridge.value(1.9))),
        @bridge.value(2.28),
        @bridge.value(0.3),
        @bridge.value(2.01),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_aluminum.val,
        v_x,
        @bridge.value(1.27),
        @bridge.value(-@bridge.number(@bridge.value(1.9))),
        @bridge.value(0.61),
        @bridge.value(0.16),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_accent,
        v_x,
        @bridge.value(1.84),
        @bridge.value(-@bridge.number(@bridge.value(2.87))),
        @bridge.value(0.68),
        @bridge.value(1.74),
        @bridge.value(0.26),
      ])
      |> ignore
      @bridge.invoke(v_rail, [
        v_aluminum.val,
        v_x,
        @bridge.value(2.04),
        @bridge.value(-@bridge.number(@bridge.value(2.36))),
        @bridge.value(1.04),
        @bridge.value(0.9),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_amber.val,
        v_x,
        @bridge.value(1.78),
        @bridge.value(-@bridge.number(@bridge.value(1.94))),
        @bridge.value(0.34),
        @bridge.value(0.52),
      ])
      |> ignore
      @bridge.invoke(v_console, [
        @bridge.add(v_x, @bridge.value(0.87)),
        @bridge.value(-@bridge.number(@bridge.value(0.08))),
        v_accent,
      ])
      |> ignore
    }
    @bridge.invoke(v_bench, [
      @bridge.value(3.72),
      @bridge.value(-@bridge.number(@bridge.value(2.45))),
      @bridge.value(1.62),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_accent,
      @bridge.value(3.66),
      @bridge.value(1.24),
      @bridge.value(-@bridge.number(@bridge.value(2.43))),
      @bridge.value(0.91),
      @bridge.value(0.41),
      @bridge.value(0.65),
    ])
    |> ignore
    @bridge.missing
  })
  v_cleaning.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_5730 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_5730, "box")
    let v_drum : @bridge.V = @bridge.get(group_5730, "drum")
    let v_ring : @bridge.V = @bridge.get(group_5730, "ring")
    let v_rail : @bridge.V = @bridge.get(group_5730, "rail")
    let v_rack : @bridge.V = @bridge.get(group_5730, "rack")
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(-@bridge.number(@bridge.value(0.6))),
      @bridge.value(0.67),
      @bridge.value(-@bridge.number(@bridge.value(1.5))),
      @bridge.value(6.85),
      @bridge.value(1.04),
      @bridge.value(2.75),
    ])
    |> ignore
    for
      item_5824 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.9))),
          @bridge.value(-@bridge.number(@bridge.value(0.6))),
          @bridge.value(1.7),
        ]),
      ) {
      let v_x : @bridge.V = item_5824
      @bridge.invoke(v_ring, [
        v_accent,
        v_x,
        @bridge.value(1.32),
        @bridge.value(-@bridge.number(@bridge.value(1.5))),
        @bridge.value(0.82),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_ink.val,
        v_x,
        @bridge.value(1.22),
        @bridge.value(-@bridge.number(@bridge.value(1.5))),
        @bridge.value(0.72),
        @bridge.value(0.19),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_aluminum.val,
        v_x,
        @bridge.value(1.36),
        @bridge.value(-@bridge.number(@bridge.value(1.5))),
        @bridge.value(0.42),
        @bridge.value(0.12),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_accent,
        @bridge.add(v_x, @bridge.value(0.58)),
        @bridge.value(1.55),
        @bridge.value(-@bridge.number(@bridge.value(1.52))),
        @bridge.value(0.18),
        @bridge.value(0.57),
        @bridge.value(0.18),
      ])
      |> ignore
      @bridge.invoke(v_rail, [
        v_aluminum.val,
        @bridge.add(v_x, @bridge.value(0.28)),
        @bridge.value(1.81),
        @bridge.value(-@bridge.number(@bridge.value(1.52))),
        @bridge.value(0.64),
        @bridge.value(0.16),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_accent,
        v_x,
        @bridge.value(0.6),
        @bridge.value(-@bridge.number(@bridge.value(0.1))),
        @bridge.value(1.29),
        @bridge.value(0.38),
        @bridge.value(0.07),
      ])
      |> ignore
    }
    @bridge.invoke(v_rack, [
      @bridge.value(4.08),
      @bridge.value(-@bridge.number(@bridge.value(2.56))),
      @bridge.value(1.15),
    ])
    |> ignore
    @bridge.missing
  })
  v_coating.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_6188 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_6188, "box")
    let v_drum : @bridge.V = @bridge.get(group_6188, "drum")
    let v_ring : @bridge.V = @bridge.get(group_6188, "ring")
    let v_console : @bridge.V = @bridge.get(group_6188, "console")
    @bridge.invoke(v_box, [
      v_ink.val,
      @bridge.value(-@bridge.number(@bridge.value(0.18))),
      @bridge.value(0.37),
      @bridge.value(-@bridge.number(@bridge.value(1.63))),
      @bridge.value(7.58),
      @bridge.value(0.44),
      @bridge.value(2.8),
    ])
    |> ignore
    for
      item_6276 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(2.8))),
            @bridge.value(0),
            @bridge.value(2.8),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_6287 : @bridge.V = item_6276
      let v_index : @bridge.V = @bridge.get(group_6287, "0")
      let v_x : @bridge.V = @bridge.get(group_6287, "1")
      @bridge.invoke(v_box, [
        v_white.val,
        v_x,
        @bridge.value(1.12),
        @bridge.value(-@bridge.number(@bridge.value(1.63))),
        @bridge.value(2.18),
        @bridge.value(1.31),
        @bridge.value(2.7),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_aluminum.val,
        v_x,
        @bridge.value(1.26),
        @bridge.value(-@bridge.number(@bridge.value(0.25))),
        @bridge.value(1.68),
        @bridge.value(0.77),
        @bridge.value(0.14),
      ])
      |> ignore
      if @bridge.truth(@bridge.value(@bridge.equal(v_index, @bridge.value(1)))) {
        for
          item_6458 in @bridge.entries(
            @bridge.list([
              @bridge.value(1.9),
              @bridge.value(2.11),
              @bridge.value(2.32),
            ]),
          ) {
          let v_y : @bridge.V = item_6458
          @bridge.invoke(v_box, [
            v_accent,
            v_x,
            v_y,
            @bridge.value(-@bridge.number(@bridge.value(1.65))),
            @bridge.value(1.75),
            @bridge.value(0.14),
            @bridge.value(1.86),
          ])
          |> ignore
        }
      } else {
        @bridge.invoke(v_ring, [
          v_accent,
          v_x,
          @bridge.value(1.86),
          @bridge.value(-@bridge.number(@bridge.value(1.64))),
          @bridge.value(0.71),
        ])
        |> ignore
        @bridge.invoke(v_drum, [
          v_ink.val,
          v_x,
          @bridge.value(1.78),
          @bridge.value(-@bridge.number(@bridge.value(1.64))),
          @bridge.value(0.59),
          @bridge.value(0.15),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_console, [
      @bridge.value(3.88),
      @bridge.value(0.65),
      v_accent,
    ])
    |> ignore
    @bridge.missing
  })
  v_implantation.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_6716 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_6716, "box")
    let v_drum : @bridge.V = @bridge.get(group_6716, "drum")
    let v_ring : @bridge.V = @bridge.get(group_6716, "ring")
    let v_console : @bridge.V = @bridge.get(group_6716, "console")
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(-@bridge.number(@bridge.value(3.36))),
      @bridge.value(0.91),
      @bridge.value(-@bridge.number(@bridge.value(2.45))),
      @bridge.value(2.16),
      @bridge.value(1.54),
      @bridge.value(2.3),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_ink.val,
      @bridge.value(3.4),
      @bridge.value(1.04),
      @bridge.value(-@bridge.number(@bridge.value(0.33))),
      @bridge.value(1.8),
      @bridge.value(1.8),
      @bridge.value(2.3),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_aluminum.val,
      @bridge.value(-@bridge.number(@bridge.value(1.23))),
      @bridge.value(1.25),
      @bridge.value(-@bridge.number(@bridge.value(2.43))),
      @bridge.value(0.38),
      @bridge.value(2.48),
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_accent,
      @bridge.value(0.32),
      @bridge.value(1.22),
      @bridge.value(-@bridge.number(@bridge.value(2.43))),
      @bridge.value(0.67),
      @bridge.value(1.15),
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_aluminum.val,
      @bridge.value(1.14),
      @bridge.value(1.24),
      @bridge.value(-@bridge.number(@bridge.value(1.58))),
      @bridge.value(1.98),
      @bridge.value(0.56),
      @bridge.value(0.55),
      @bridge.value(-@bridge.number(@bridge.value(0.82))),
    ])
    |> ignore
    for
      item_7059 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.9))),
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(0.8),
        ]),
      ) {
      let v_x : @bridge.V = item_7059
      @bridge.invoke(v_ring, [
        v_ink.val,
        v_x,
        @bridge.value(1.24),
        @bridge.value(-@bridge.number(@bridge.value(2.43))),
        @bridge.value(0.46),
        @bridge.value(true),
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
          @bridge.number(@bridge.value(2)),
        ),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_accent,
      @bridge.value(3.4),
      @bridge.value(1.08),
      @bridge.value(0.85),
      @bridge.value(1.31),
      @bridge.value(1.13),
      @bridge.value(0.08),
    ])
    |> ignore
    @bridge.invoke(v_console, [
      @bridge.value(-@bridge.number(@bridge.value(3.56))),
      @bridge.value(0.33),
      v_accent,
    ])
    |> ignore
    @bridge.missing
  })
  v_polishing.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_7245 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_7245, "box")
    let v_drum : @bridge.V = @bridge.get(group_7245, "drum")
    let v_ring : @bridge.V = @bridge.get(group_7245, "ring")
    let v_rail : @bridge.V = @bridge.get(group_7245, "rail")
    let v_bench : @bridge.V = @bridge.get(group_7245, "bench")
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(-@bridge.number(@bridge.value(0.74))),
      @bridge.value(0.61),
      @bridge.value(-@bridge.number(@bridge.value(1.53))),
      @bridge.value(6.7),
      @bridge.value(0.9),
      @bridge.value(2.68),
    ])
    |> ignore
    for
      item_7339 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.9))),
          @bridge.value(-@bridge.number(@bridge.value(0.63))),
          @bridge.value(1.65),
        ]),
      ) {
      let v_x : @bridge.V = item_7339
      @bridge.invoke(v_drum, [
        v_ink.val,
        v_x,
        @bridge.value(1.2),
        @bridge.value(-@bridge.number(@bridge.value(1.54))),
        @bridge.value(0.86),
        @bridge.value(0.28),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_accent,
        v_x,
        @bridge.value(1.41),
        @bridge.value(-@bridge.number(@bridge.value(1.54))),
        @bridge.value(0.78),
        @bridge.value(0.14),
      ])
      |> ignore
      @bridge.invoke(v_ring, [
        v_white.val,
        v_x,
        @bridge.value(1.48),
        @bridge.value(-@bridge.number(@bridge.value(1.54))),
        @bridge.value(0.6),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_aluminum.val,
        @bridge.add(v_x, @bridge.value(0.69)),
        @bridge.value(1.56),
        @bridge.value(-@bridge.number(@bridge.value(2.43))),
        @bridge.value(0.2),
        @bridge.value(0.93),
        @bridge.value(0.23),
      ])
      |> ignore
      @bridge.invoke(v_rail, [
        v_aluminum.val,
        @bridge.add(v_x, @bridge.value(0.29)),
        @bridge.value(2.02),
        @bridge.value(-@bridge.number(@bridge.value(1.99))),
        @bridge.value(0.96),
        @bridge.value(0.19),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_amber.val,
        @bridge.value(@bridge.number(v_x) - @bridge.number(@bridge.value(0.16))),
        @bridge.value(1.92),
        @bridge.value(-@bridge.number(@bridge.value(1.94))),
        @bridge.value(0.25),
        @bridge.value(0.2),
      ])
      |> ignore
    }
    @bridge.invoke(v_bench, [
      @bridge.value(3.99),
      @bridge.value(-@bridge.number(@bridge.value(2.23))),
      @bridge.value(1.4),
      @bridge.value(1.6),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_accent,
      @bridge.value(3.96),
      @bridge.value(1.16),
      @bridge.value(-@bridge.number(@bridge.value(2.24))),
      @bridge.value(0.43),
      @bridge.value(0.3),
    ])
    |> ignore
    @bridge.missing
  })
  v_dicing.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_7755 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_7755, "box")
    let v_drum : @bridge.V = @bridge.get(group_7755, "drum")
    let v_rail : @bridge.V = @bridge.get(group_7755, "rail")
    let v_console : @bridge.V = @bridge.get(group_7755, "console")
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(-@bridge.number(@bridge.value(2.09))),
      @bridge.value(0.6),
      @bridge.value(-@bridge.number(@bridge.value(1.65))),
      @bridge.value(4.38),
      @bridge.value(0.9),
      @bridge.value(2.64),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_ink.val,
      @bridge.value(-@bridge.number(@bridge.value(2.1))),
      @bridge.value(1.12),
      @bridge.value(-@bridge.number(@bridge.value(1.65))),
      @bridge.value(3.21),
      @bridge.value(0.2),
      @bridge.value(1.55),
    ])
    |> ignore
    @bridge.invoke(v_drum, [
      v_aluminum.val,
      @bridge.value(-@bridge.number(@bridge.value(2.1))),
      @bridge.value(1.27),
      @bridge.value(-@bridge.number(@bridge.value(1.65))),
      @bridge.value(0.6),
      @bridge.value(0.14),
    ])
    |> ignore
    for
      item_7942 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(3.39))),
          @bridge.value(-@bridge.number(@bridge.value(0.78))),
        ]),
      ) {
      let v_x : @bridge.V = item_7942
      @bridge.invoke(v_box, [
        v_accent,
        v_x,
        @bridge.value(1.88),
        @bridge.value(-@bridge.number(@bridge.value(1.65))),
        @bridge.value(0.51),
        @bridge.value(1.56),
        @bridge.value(0.68),
      ])
      |> ignore
      @bridge.invoke(v_drum, [
        v_amber.val,
        v_x,
        @bridge.value(1.59),
        @bridge.value(-@bridge.number(@bridge.value(1.65))),
        @bridge.value(0.32),
        @bridge.value(0.09),
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
          @bridge.number(@bridge.value(2)),
        ),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(2.46),
      @bridge.value(0.67),
      @bridge.value(-@bridge.number(@bridge.value(1.4))),
      @bridge.value(2.4),
      @bridge.value(1.06),
      @bridge.value(2.36),
    ])
    |> ignore
    @bridge.invoke(v_rail, [
      v_aluminum.val,
      @bridge.value(2.46),
      @bridge.value(2.24),
      @bridge.value(-@bridge.number(@bridge.value(1.41))),
      @bridge.value(2.4),
      @bridge.value(0.25),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_accent,
      @bridge.value(2.38),
      @bridge.value(1.93),
      @bridge.value(-@bridge.number(@bridge.value(1.41))),
      @bridge.value(0.37),
      @bridge.value(0.6),
      @bridge.value(0.37),
    ])
    |> ignore
    @bridge.invoke(v_console, [
      @bridge.value(3.87),
      @bridge.value(0.53),
      v_accent,
    ])
    |> ignore
    @bridge.missing
  })
  v_test.val = @bridge.value((arg_0 : @bridge.V, v_accent : @bridge.V) => {
    let group_8290 : @bridge.V = arg_0
    let v_box : @bridge.V = @bridge.get(group_8290, "box")
    let v_rail : @bridge.V = @bridge.get(group_8290, "rail")
    let v_console : @bridge.V = @bridge.get(group_8290, "console")
    let v_rack : @bridge.V = @bridge.get(group_8290, "rack")
    for
      item_8332 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(3.71))),
          @bridge.value(-@bridge.number(@bridge.value(2.58))),
          @bridge.value(-@bridge.number(@bridge.value(1.45))),
        ]),
      ) {
      let v_x : @bridge.V = item_8332
      @bridge.invoke(v_rack, [
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(2.56))),
        @bridge.value(0.87),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_accent,
        v_x,
        @bridge.value(1.47),
        @bridge.value(-@bridge.number(@bridge.value(2.17))),
        @bridge.value(0.6),
        @bridge.value(0.16),
        @bridge.value(0.08),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(2.15),
      @bridge.value(0.65),
      @bridge.value(-@bridge.number(@bridge.value(1.28))),
      @bridge.value(4.07),
      @bridge.value(0.99),
      @bridge.value(2.79),
    ])
    |> ignore
    for
      item_8501 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.8),
          @bridge.value(2.14),
          @bridge.value(3.48),
        ]),
      ) {
      let v_x : @bridge.V = item_8501
      @bridge.invoke(v_box, [
        v_accent,
        v_x,
        @bridge.value(1.25),
        @bridge.value(-@bridge.number(@bridge.value(1.3))),
        @bridge.value(1.07),
        @bridge.value(0.16),
        @bridge.value(1.03),
      ])
      |> ignore
      for
        item_8590 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.58))),
            @bridge.value(-@bridge.number(@bridge.value(1.31))),
            @bridge.value(-@bridge.number(@bridge.value(1.04))),
          ]),
        ) {
        let v_z : @bridge.V = item_8590
        @bridge.invoke(v_box, [
          v_ink.val,
          v_x,
          @bridge.value(1.36),
          v_z,
          @bridge.value(0.71),
          @bridge.value(0.08),
          @bridge.value(0.12),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_rail, [
      v_aluminum.val,
      @bridge.value(2.15),
      @bridge.value(2.1),
      @bridge.value(-@bridge.number(@bridge.value(1.34))),
      @bridge.value(4.1),
      @bridge.value(0.2),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_amber.val,
      @bridge.value(2.41),
      @bridge.value(1.72),
      @bridge.value(-@bridge.number(@bridge.value(1.34))),
      @bridge.value(0.38),
      @bridge.value(0.78),
      @bridge.value(0.32),
    ])
    |> ignore
    @bridge.invoke(v_console, [
      @bridge.value(4.19),
      @bridge.value(0.64),
      v_accent,
    ])
    |> ignore
    @bridge.missing
  })
  v_shop_shell.val = @bridge.value((
    v_add : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_accent : @bridge.V,
    v_serial : @bridge.V,
  ) => {
    let group_9702 : @bridge.V = @bridge.invoke(v_fixtures.val, [
      v_add, v_x, v_z,
    ])
    let v_box : @bridge.V = @bridge.get(group_9702, "box")
    let v_bench : @bridge.V = @bridge.get(group_9702, "bench")
    let v_rack : @bridge.V = @bridge.get(group_9702, "rack")
    @bridge.invoke(v_box, [
      @bridge.value(5466465),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(12.75),
      @bridge.value(0.28),
      @bridge.value(10),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      @bridge.value(15789015),
      @bridge.value(0),
      @bridge.value(0.16),
      @bridge.value(0),
      @bridge.value(12.5),
      @bridge.value(0.21),
      @bridge.value(9.76),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      @bridge.value(14213585),
      @bridge.value(-@bridge.number(@bridge.value(0.25))),
      @bridge.value(0.276),
      @bridge.value(-@bridge.number(@bridge.value(1.14))),
      @bridge.value(10.46),
      @bridge.value(0.035),
      @bridge.value(6.77),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      @bridge.value(16117472),
      @bridge.value(0),
      @bridge.value(0.291),
      @bridge.value(3.66),
      @bridge.value(12.13),
      @bridge.value(0.06),
      @bridge.value(1.82),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_accent,
      @bridge.value(0),
      @bridge.value(0.329),
      @bridge.value(3.02),
      @bridge.value(12.1),
      @bridge.value(0.018),
      @bridge.value(0.082),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_white.val,
      @bridge.value(0),
      @bridge.value(1.14),
      @bridge.value(-@bridge.number(@bridge.value(4.74))),
      @bridge.value(12.46),
      @bridge.value(1.77),
      @bridge.value(0.29),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_accent,
      @bridge.value(0),
      @bridge.value(1.97),
      @bridge.value(-@bridge.number(@bridge.value(4.73))),
      @bridge.value(12.46),
      @bridge.value(0.2),
      @bridge.value(0.4),
    ])
    |> ignore
    for
      item_10087 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(5.6))),
          @bridge.value(-@bridge.number(@bridge.value(2.8))),
          @bridge.value(0),
          @bridge.value(2.8),
          @bridge.value(5.6),
        ]),
      ) {
      let v_dx : @bridge.V = item_10087
      @bridge.invoke(v_box, [
        @bridge.value(14868947),
        v_dx,
        @bridge.value(1.21),
        @bridge.value(-@bridge.number(@bridge.value(4.52))),
        @bridge.value(0.21),
        @bridge.value(1.53),
        @bridge.value(0.17),
      ])
      |> ignore
    }
    for
      item_10191 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(6.05))),
          @bridge.value(6.05),
        ]),
      ) {
      let v_dx : @bridge.V = item_10191
      @bridge.invoke(v_box, [
        v_white.val,
        v_dx,
        @bridge.value(0.66),
        @bridge.value(-@bridge.number(@bridge.value(0.93))),
        @bridge.value(0.24),
        @bridge.value(0.77),
        @bridge.value(7.48),
      ])
      |> ignore
      @bridge.invoke(v_box, [
        v_accent,
        v_dx,
        @bridge.value(1.1),
        @bridge.value(-@bridge.number(@bridge.value(0.93))),
        @bridge.value(0.33),
        @bridge.value(0.14),
        @bridge.value(7.48),
      ])
      |> ignore
      for
        item_10324 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(4.17))),
            @bridge.value(0.43),
            @bridge.value(3.8),
          ]),
        ) {
        let v_dz : @bridge.V = item_10324
        @bridge.invoke(v_box, [
          v_aluminum.val,
          v_dx,
          @bridge.value(1.26),
          v_dz,
          @bridge.value(0.3),
          @bridge.value(1.9),
          @bridge.value(0.28),
        ])
        |> ignore
      }
    }
    for
      item_10411 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(4.48))),
          @bridge.value(-@bridge.number(@bridge.value(3.86))),
          @bridge.value(-@bridge.number(@bridge.value(3.24))),
        ]),
      ) {
      let v_dx : @bridge.V = item_10411
      @bridge.invoke(v_box, [
        v_white.val,
        v_dx,
        @bridge.value(0.08),
        @bridge.value(5.23),
        @bridge.value(0.33),
        @bridge.value(0.02),
        @bridge.value(1),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(
              @bridge.number(v_serial) % @bridge.number(@bridge.value(3)),
            ),
            @bridge.value(0),
          ),
        ),
      ) {
      @bridge.invoke(v_rack, [
        @bridge.value(-@bridge.number(@bridge.value(4.65))),
        @bridge.value(-@bridge.number(@bridge.value(3.6))),
        @bridge.value(1.15),
      ])
      |> ignore
    } else {
      @bridge.invoke(v_bench, [
        @bridge.value(4.42),
        @bridge.value(1.72),
        @bridge.value(1.4),
        @bridge.value(0.75),
      ])
      |> ignore
    }
    @bridge.invoke(v_box, [
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(5.08))),
      @bridge.value(0.54),
      @bridge.value(3.66),
      @bridge.value(0.43),
      @bridge.value(0.48),
      @bridge.value(0.72),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_amber.val,
      @bridge.value(5.05),
      @bridge.value(0.52),
      @bridge.value(3.68),
      @bridge.value(0.63),
      @bridge.value(0.44),
      @bridge.value(0.65),
    ])
    |> ignore
    @bridge.missing
  })
  v_plant.val = @bridge.value((
    v_add : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_style : @bridge.V,
  ) => {
    let v_scale : @bridge.V = @bridge.get(
      @bridge.list([
        @bridge.value(0.95),
        @bridge.value(1.12),
        @bridge.value(0.82),
      ]),
      @bridge.text(v_style),
    )
    let v_foliage : @bridge.V = @bridge.get(
      @bridge.list([
        @bridge.value(8366453),
        @bridge.value(6131823),
        @bridge.value(10204790),
      ]),
      @bridge.text(v_style),
    )
    @bridge.invoke(v_add, [
      @bridge.value("drum"),
      @bridge.value(10858891),
      v_x,
      @bridge.value(0.014),
      v_z,
      @bridge.value(0.91),
      @bridge.value(0.04),
      @bridge.value(0.68),
    ])
    |> ignore
    @bridge.invoke(v_add, [
      @bridge.value("drum"),
      @bridge.value(8613716),
      v_x,
      @bridge.value(0.6),
      v_z,
      @bridge.value(0.12),
      @bridge.value(1.19),
      @bridge.value(0.12),
    ])
    |> ignore
    if @bridge.truth(@bridge.value(@bridge.equal(v_style, @bridge.value(1)))) {
      for
        item_10965 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value(1.4), @bridge.value(0.87)]),
            @bridge.list([@bridge.value(2.04), @bridge.value(0.72)]),
            @bridge.list([@bridge.value(2.67), @bridge.value(0.53)]),
          ]),
        ) {
        let group_10976 : @bridge.V = item_10965
        let v_y : @bridge.V = @bridge.get(group_10976, "0")
        let v_radius : @bridge.V = @bridge.get(group_10976, "1")
        @bridge.invoke(v_add, [
          @bridge.value("cone"),
          v_foliage,
          v_x,
          v_y,
          v_z,
          v_radius,
          @bridge.value(1.39),
          v_radius,
          @bridge.value(0.35),
        ])
        |> ignore
      }
    } else {
      @bridge.invoke(v_add, [
        @bridge.value("crown"),
        v_foliage,
        v_x,
        @bridge.value(1.48),
        v_z,
        @bridge.value(
          @bridge.number(@bridge.value(0.94)) * @bridge.number(v_scale),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(1.05)) * @bridge.number(v_scale),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(0.88)) * @bridge.number(v_scale),
        ),
        @bridge.value(0.4),
      ])
      |> ignore
      @bridge.invoke(v_add, [
        @bridge.value("crown"),
        @bridge.value(10665859),
        @bridge.value(@bridge.number(v_x) - @bridge.number(@bridge.value(0.35))),
        @bridge.value(1.78),
        @bridge.value(@bridge.number(v_z) - @bridge.number(@bridge.value(0.29))),
        @bridge.value(
          @bridge.number(@bridge.value(0.64)) * @bridge.number(v_scale),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(0.78)) * @bridge.number(v_scale),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(0.6)) * @bridge.number(v_scale),
        ),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_build_landscape.val = @bridge.value((v_add : @bridge.V) => {
    let group_11334 : @bridge.V = @bridge.invoke(v_fixtures.val, [
      v_add,
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_box : @bridge.V = @bridge.get(group_11334, "box")
    let v_rail : @bridge.V = @bridge.get(group_11334, "rail")
    @bridge.invoke(v_box, [
      @bridge.value(7506801),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.48))),
      @bridge.value(0),
      @bridge.value(62.9),
      @bridge.value(0.48),
      @bridge.value(48.9),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      @bridge.value(13161386),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.18))),
      @bridge.value(0),
      @bridge.value(62.9),
      @bridge.value(0.16),
      @bridge.value(48.9),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_asphalt.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.082))),
      @bridge.value(0),
      @bridge.value(57.8),
      @bridge.value(0.032),
      @bridge.value(43.4),
    ])
    |> ignore
    for
      item_11512 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(8.2))),
          @bridge.value(7.4),
          @bridge.value(21.82),
          @bridge.value(-@bridge.number(@bridge.value(21.67))),
        ]),
      ) {
      let v_z : @bridge.V = item_11512
      @bridge.invoke(v_box, [
        @bridge.value(14405043),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.051))),
        v_z,
        @bridge.value(57.5),
        @bridge.value(0.024),
        @bridge.value(0.62),
      ])
      |> ignore
    }
    for
      item_11613 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(28.86))),
          @bridge.value(-@bridge.number(@bridge.value(0.05))),
          @bridge.value(28.81),
        ]),
      ) {
      let v_x : @bridge.V = item_11613
      @bridge.invoke(v_box, [
        @bridge.value(14536889),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.049))),
        @bridge.value(0),
        @bridge.value(0.52),
        @bridge.value(0.024),
        @bridge.value(43.8),
      ])
      |> ignore
    }
    for
      item_11699 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(7.6))),
          @bridge.value(8.15),
        ]),
      ) {
      let v_z : @bridge.V = item_11699
      let mut v_x : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(25)),
      )
      let mut first_11735 = true
      while true {
        if first_11735 {
          first_11735 = false
        } else {
          ({
            v_x = @bridge.add(v_x, @bridge.value(2))
            v_x
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_x, @bridge.value(27), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box, [
          @bridge.value(16116434),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.048))),
          v_z,
          @bridge.value(0.84),
          @bridge.value(0.018),
          @bridge.value(0.095),
        ])
        |> ignore
      }
    }
    for
      item_11834 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(29.89))),
          @bridge.value(29.89),
        ]),
      ) {
      let v_x : @bridge.V = item_11834
      @bridge.invoke(v_box, [
        @bridge.value(10400895),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.019))),
        @bridge.value(0),
        @bridge.value(1.92),
        @bridge.value(0.08),
        @bridge.value(45.4),
      ])
      |> ignore
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_11922 = true
      while true {
        if first_11922 {
          first_11922 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(9), "<")),
          ) {
          break
        }
        @bridge.invoke(v_plant.val, [
          v_add,
          v_x,
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(19.9))),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(4.86)),
            ),
          ),
          @bridge.value(@bridge.number(v_i) % @bridge.number(@bridge.value(3))),
        ])
        |> ignore
      }
    }
    for
      item_11996 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(23))),
          @bridge.value(23.04),
        ]),
      ) {
      let v_z : @bridge.V = item_11996
      @bridge.invoke(v_box, [
        @bridge.value(11649423),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.018))),
        v_z,
        @bridge.value(57.2),
        @bridge.value(0.08),
        @bridge.value(1.8),
      ])
      |> ignore
      let mut v_x : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(24)),
      )
      let mut first_12082 = true
      while true {
        if first_12082 {
          first_12082 = false
        } else {
          ({
            v_x = @bridge.add(v_x, @bridge.value(6))
            v_x
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_x, @bridge.value(24), "<=")),
          ) {
          break
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [v_x]),
                @bridge.value(0.1),
                ">",
              ),
            ),
          ) {
          @bridge.invoke(v_plant.val, [
            v_add,
            v_x,
            v_z,
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(v_x) / @bridge.number(@bridge.value(6)),
                  ),
                ]),
              ) %
              @bridge.number(@bridge.value(3)),
            ),
          ])
          |> ignore
        }
      }
    }
    for
      item_12198 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(14.6))),
          @bridge.value(14.6),
        ]),
      ) {
      let v_x : @bridge.V = item_12198
      for
        item_12235 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(7.54))),
            @bridge.value(7.98),
          ]),
        ) {
        let v_z : @bridge.V = item_12235
        @bridge.invoke(v_box, [
          @bridge.value(11518098),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.02))),
          v_z,
          @bridge.value(1.45),
          @bridge.value(0.13),
          @bridge.value(1.35),
        ])
        |> ignore
        @bridge.invoke(v_plant.val, [
          v_add,
          v_x,
          v_z,
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_x, @bridge.value(0), ">")),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(0)
          },
        ])
        |> ignore
        @bridge.invoke(v_rail, [
          v_white.val,
          v_x,
          @bridge.value(0.28),
          @bridge.add(v_z, @bridge.value(0.9)),
          @bridge.value(0.96),
          @bridge.value(0.26),
        ])
        |> ignore
      }
    }
    {
      let mut v_x : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(26.7)),
      )
      let mut first_12414 = true
      while true {
        if first_12414 {
          first_12414 = false
        } else {
          ({
            v_x = @bridge.add(v_x, @bridge.value(7.6))
            v_x
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_x, @bridge.value(27), "<=")),
          ) {
          break
        }
        for
          item_12459 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(22.16))),
              @bridge.value(22.25),
            ]),
          ) {
          let v_z : @bridge.V = item_12459
          @bridge.invoke(v_box, [
            v_ink.val,
            v_x,
            @bridge.value(0.76),
            v_z,
            @bridge.value(0.07),
            @bridge.value(1.48),
            @bridge.value(0.07),
          ])
          |> ignore
          @bridge.invoke(v_box, [
            v_white.val,
            v_x,
            @bridge.value(1.49),
            @bridge.value(
              @bridge.number(v_z) - @bridge.number(@bridge.value(0.16)),
            ),
            @bridge.value(0.26),
            @bridge.value(0.1),
            @bridge.value(0.45),
          ])
          |> ignore
        }
      }
    }
    @bridge.missing
  })
  v_service_cart.val = @bridge.value((
    v_scene : @bridge.V,
    v_z : @bridge.V,
    v_color : @bridge.V,
    v_phase : @bridge.V,
  ) => {
    let v_cart : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.put(@bridge.get(v_cart, "position"), "z", v_z) |> ignore
    let v_batch : @bridge.V = @bridge.invoke(v_solid_batch.val, [])
    let group_12741 : @bridge.V = @bridge.invoke(v_fixtures.val, [
      @bridge.get(v_batch, "add"),
      @bridge.value(0),
      @bridge.value(0),
    ])
    let v_box : @bridge.V = @bridge.get(group_12741, "box")
    @bridge.invoke(v_box, [
      v_ink.val,
      @bridge.value(0),
      @bridge.value(0.27),
      @bridge.value(0),
      @bridge.value(1.35),
      @bridge.value(0.26),
      @bridge.value(0.63),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_color,
      @bridge.value(-@bridge.number(@bridge.value(0.36))),
      @bridge.value(0.49),
      @bridge.value(0),
      @bridge.value(0.52),
      @bridge.value(0.41),
      @bridge.value(0.63),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      v_amber.val,
      @bridge.value(0.28),
      @bridge.value(0.43),
      @bridge.value(0),
      @bridge.value(0.48),
      @bridge.value(0.33),
      @bridge.value(0.51),
    ])
    |> ignore
    @bridge.invoke(v_box, [
      @bridge.value(5732223),
      @bridge.value(-@bridge.number(@bridge.value(0.31))),
      @bridge.value(0.6),
      @bridge.value(0.326),
      @bridge.value(0.33),
      @bridge.value(0.19),
      @bridge.value(0.035),
    ])
    |> ignore
    for
      item_12954 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.48))),
          @bridge.value(0.47),
        ]),
      ) {
      let v_x : @bridge.V = item_12954
      for
        item_12989 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.27))),
            @bridge.value(0.27),
          ]),
        ) {
        let v_z : @bridge.V = item_12989
        @bridge.invoke(v_box, [
          v_ink.val,
          v_x,
          @bridge.value(0.1),
          v_z,
          @bridge.value(0.23),
          @bridge.value(0.2),
          @bridge.value(0.13),
        ])
        |> ignore
      }
    }
    @bridge.call(v_batch, "mount", [v_cart]) |> ignore
    @bridge.call(v_scene, "add", [v_cart]) |> ignore
    return @bridge.object([("cart", v_cart), ("phase", v_phase)])
  })
  // geometry and vehicle allocation on the walkable campus path.
  v_inspection_room.val = @bridge.value((v_id : @bridge.V) => {
    let v_match : @bridge.V = @bridge.call(v_workshops.val, "find", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_13334 : @bridge.V = arg_0
        let v_key : @bridge.V = @bridge.get(group_13334, "0")
        @bridge.value(@bridge.equal(v_key, v_id))
      }),
    ])
    return @bridge.and_then(v_match, () => {
      @bridge.object([
        ("id", v_id),
        ("name", @bridge.get(v_match, @bridge.text(@bridge.value(1)))),
      ])
    })
  })
  v_build_campus.val = @bridge.value((v_scene : @bridge.V) => {
    let v_carts : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_animate : Ref[@bridge.V] = Ref(@bridge.missing)
    v_animate.val = @bridge.value((arg_0 : @bridge.V) => {
      let v_time : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.value(0))
      for item_14063 in @bridge.entries(v_carts.val) {
        let group_14074 : @bridge.V = item_14063
        let v_cart : @bridge.V = @bridge.get(group_14074, "cart")
        let v_phase : @bridge.V = @bridge.get(group_14074, "phase")
        let v_progress : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_time) / @bridge.number(@bridge.value(47)),
                    ),
                    v_phase,
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              ),
              @bridge.value(1),
            ),
          ) %
          @bridge.number(@bridge.value(1)),
        )
        let v_out : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.compare(v_progress, @bridge.value(0.5), "<")),
          ) {
          @bridge.value(
            @bridge.number(v_progress) * @bridge.number(@bridge.value(2)),
          )
        } else {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_progress),
              ),
            ) *
            @bridge.number(@bridge.value(2)),
          )
        }
        @bridge.put(
          @bridge.get(v_cart, "position"),
          "x",
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(26.4))),
            @bridge.value(
              @bridge.number(@bridge.value(52.8)) * @bridge.number(v_out),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_cart, "rotation"),
          "y",
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(v_progress, @bridge.value(0.5), "<"),
              ),
            ) {
            @bridge.get(@bridge.global("Math"), "PI")
          } else {
            @bridge.value(0)
          },
        )
        |> ignore
      }
      @bridge.missing
    })
    let v_batch : @bridge.V = @bridge.invoke(v_solid_batch.val, [])
    @bridge.invoke(v_build_landscape.val, [@bridge.get(v_batch, "add")])
    |> ignore
    let v_rooms : @bridge.V = @bridge.call(v_workshops.val, "map", [
      @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
        let group_13528 : @bridge.V = arg_0
        let v_id : @bridge.V = @bridge.get(group_13528, "0")
        let v_name : @bridge.V = @bridge.get(group_13528, "1")
        let v_work : @bridge.V = @bridge.get(group_13528, "2")
        let v_color : @bridge.V = @bridge.get(group_13528, "3")
        let v_install : @bridge.V = @bridge.get(group_13528, "4")
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_index) % @bridge.number(@bridge.value(4)),
                ),
              ) -
              @bridge.number(@bridge.value(1.5)),
            ),
          ) *
          @bridge.number(@bridge.value(14.63)),
        )
        let v_z : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "floor", [
                  @bridge.value(
                    @bridge.number(v_index) / @bridge.number(@bridge.value(4)),
                  ),
                ]),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ) *
          @bridge.number(@bridge.value(14.84)),
        )
        @bridge.invoke(v_shop_shell.val, [
          @bridge.get(v_batch, "add"),
          v_x,
          v_z,
          v_color,
          v_index,
        ])
        |> ignore
        @bridge.invoke(v_install, [
          @bridge.invoke(v_fixtures.val, [@bridge.get(v_batch, "add"), v_x, v_z]),
          v_color,
        ])
        |> ignore
        return @bridge.object([
          ("id", v_id),
          ("name", v_name),
          ("work", v_work),
          ("color", v_color),
          (
            "position",
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
              [v_x, @bridge.value(1.3), @bridge.add(v_z, @bridge.value(3.54))],
            ),
          ),
        ])
      }),
    ])
    @bridge.call(v_batch, "mount", [v_scene]) |> ignore
    v_carts.val = @bridge.list([
      @bridge.invoke(v_service_cart.val, [
        v_scene,
        @bridge.value(-@bridge.number(@bridge.value(5.83))),
        @bridge.value(15656661),
        @bridge.value(0),
      ]),
      @bridge.invoke(v_service_cart.val, [
        v_scene,
        @bridge.value(8.53),
        @bridge.value(8561819),
        @bridge.value(0.44),
      ]),
      @bridge.invoke(v_service_cart.val, [
        v_scene,
        @bridge.value(22.4),
        @bridge.value(12888183),
        @bridge.value(0.7),
      ]),
    ])
    @bridge.invoke(v_animate.val, []) |> ignore
    return @bridge.object([("rooms", v_rooms), ("animate", v_animate.val)])
  })
  v_ink.val = @bridge.value(2506050)
  v_white.val = @bridge.value(16249828)
  v_aluminum.val = @bridge.value(11059136)
  v_screen.val = @bridge.value(4948101)
  v_amber.val = @bridge.value(15380828)
  v_asphalt.val = @bridge.value(11056038)
  v_mint.val = @bridge.value(9677205)
  v_shapes.val = @bridge.object([
    (
      "box",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "BoxGeometry"),
        [],
      ),
    ),
    (
      "drum",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "CylinderGeometry"),
        [
          @bridge.value(1),
          @bridge.value(1),
          @bridge.value(1),
          @bridge.value(16),
        ],
      ),
    ),
    (
      "cone",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "ConeGeometry"),
        [@bridge.value(1), @bridge.value(1), @bridge.value(8)],
      ),
    ),
    (
      "crown",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "IcosahedronGeometry"),
        [@bridge.value(1), @bridge.value(1)],
      ),
    ),
    (
      "torus",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "TorusGeometry"),
        [
          @bridge.value(1),
          @bridge.value(0.07),
          @bridge.value(8),
          @bridge.value(18),
        ],
      ),
    ),
  ])
  v_finish.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [@bridge.object([("roughness", @bridge.value(0.78))])],
  )
  v_workshops.val = @bridge.list([
    @bridge.list([
      @bridge.value("ST-01"),
      @bridge.value("天车与库架"),
      @bridge.value(
        "洁净搬运系统从装配、试车到安装和首次接盒。",
      ),
      @bridge.value(1342323),
      v_transport.val,
    ]),
    @bridge.list([
      @bridge.value("DP-02"),
      @bridge.value("薄膜沉积"),
      @bridge.value(
        "在装配台合装反应腔、气体分布板和转位台，再测膜厚均匀性。",
      ),
      @bridge.value(4685222),
      v_deposition.val,
    ]),
    @bridge.list([
      @bridge.value("LI-03"),
      @bridge.value("EUV 光刻"),
      @bridge.value(
        "汇合光源、反射光学与工件台，在总装台做整机测试。",
      ),
      @bridge.value(8022178),
      v_optics.val,
    ]),
    @bridge.list([
      @bridge.value("ET-04"),
      @bridge.value("等离子刻蚀"),
      @bridge.value(
        "装配真空腔、射频模块和静电吸盘，安排气密及刻蚀检查。",
      ),
      @bridge.value(9069973),
      v_etch.val,
    ]),
    @bridge.list([
      @bridge.value("IN-05"),
      @bridge.value("光学量测"),
      @bridge.value(
        "在隔振基座上装配光学头、探测器和样品台，用标定片复测。",
      ),
      @bridge.value(4357009),
      v_metrology.val,
    ]),
    @bridge.list([
      @bridge.value("TE-06"),
      @bridge.value("晶圆探针"),
      @bridge.value(
        "装配承片台和探针卡接口，用参考片验证接触与信号。",
      ),
      @bridge.value(6195546),
      v_probe.val,
    ]),
    @bridge.list([
      @bridge.value("WC-07"),
      @bridge.value("单片清洗"),
      @bridge.value(
        "成套装配旋转卡盘、喷淋臂和集液杯，再跑一次湿试。",
      ),
      @bridge.value(4035211),
      v_cleaning.val,
    ]),
    @bridge.list([
      @bridge.value("CT-08"),
      @bridge.value("涂胶显影"),
      @bridge.value(
        "把旋涂、热板和显影单元接入传片机构，验证交接。",
      ),
      @bridge.value(12088648),
      v_coating.val,
    ]),
    @bridge.list([
      @bridge.value("IM-09"),
      @bridge.value("离子注入"),
      @bridge.value(
        "分段装配离子源、分析磁铁、束线和晶圆终端。",
      ),
      @bridge.value(11633990),
      v_implantation.val,
    ]),
    @bridge.list([
      @bridge.value("CP-10"),
      @bridge.value("CMP 抛光"),
      @bridge.value(
        "把载头、抛光盘、修整器和清洗模块合成整机。",
      ),
      @bridge.value(9598294),
      v_polishing.val,
    ]),
    @bridge.list([
      @bridge.value("PK-11"),
      @bridge.value("划片与贴装"),
      @bridge.value(
        "独立装配划片主轴和贴装头，再分别验证走台和拾取。",
      ),
      @bridge.value(11562848),
      v_dicing.val,
    ]),
    @bridge.list([
      @bridge.value("FT-12"),
      @bridge.value("封装终测"),
      @bridge.value(
        "把测试机柜与分选机联调，用参考芯片验证进出盘。",
      ),
      @bridge.value(7629469),
      v_test.val,
    ]),
  ])
  @bridge.object([
    ("inspectionRoom", v_inspection_room.val),
    ("buildCampus", v_build_campus.val),
  ])
}
