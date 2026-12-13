///|
/// src/ui/landmark-studio/web/fab-assembly-hardware.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_materials : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_geometries : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_y_axis : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_vector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hardware : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_add_assembly : Ref[@bridge.V] = Ref(@bridge.missing)
  v_hardware.val = @bridge.value((v_parent : @bridge.V, v_name : @bridge.V) => {
    let v_group : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_batches : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_matrix : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_size : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_orientation : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_count : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_add : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cylinder : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_line : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_screws : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_plate : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_flange : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_vents : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_connectors : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_bolt_circle : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_finish : Ref[@bridge.V] = Ref(@bridge.missing)
    v_add.val = @bridge.value((
      v_shape : @bridge.V,
      v_material : @bridge.V,
      v_at : @bridge.V,
      v_scale : @bridge.V,
      arg_4 : @bridge.V,
    ) => {
      let v_rotation : @bridge.V = @bridge.defaulted(arg_4, () => {
        @bridge.call(v_orientation.val, "identity", [])
      })
      let v_key : @bridge.V = @bridge.add(
        @bridge.add(v_shape, @bridge.value("/")),
        v_material,
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_batches.val, "has", [v_key])),
          ),
        ) {
        @bridge.call(v_batches.val, "set", [
          v_key,
          @bridge.object([
            ("shape", v_shape),
            ("material", v_material),
            ("items", @bridge.list([])),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_matrix.val, "compose", [
        @bridge.invoke(v_vector.val, [v_at]),
        v_rotation,
        @bridge.call(
          v_size.val,
          "set",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_scale]),
          ]),
        ),
      ])
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.call(v_batches.val, "get", [v_key]), "items"),
        "push",
        [@bridge.call(v_matrix.val, "clone", [])],
      )
      |> ignore
      ({
        let prior = v_count.val
        ({
          v_count.val = @bridge.add(v_count.val, @bridge.value(1))
          v_count.val
        })
        |> ignore
        prior
      })
      |> ignore
      @bridge.missing
    })
    v_cylinder.val = @bridge.value((
      v_shape : @bridge.V,
      v_m : @bridge.V,
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_r : @bridge.V,
      v_h : @bridge.V,
      arg_7 : @bridge.V,
    ) => {
      let v_axis : @bridge.V = @bridge.defaulted(arg_7, () => @bridge.value("y"))
      @bridge.call(v_orientation.val, "setFromUnitVectors", [
        v_y_axis.val,
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_axis, @bridge.value("z"))),
          ) {
          @bridge.invoke(v_vector.val, [
            @bridge.list([@bridge.value(0), @bridge.value(0), @bridge.value(1)]),
          ])
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_axis, @bridge.value("x"))),
          ) {
          @bridge.invoke(v_vector.val, [
            @bridge.list([@bridge.value(1), @bridge.value(0), @bridge.value(0)]),
          ])
        } else {
          v_y_axis.val
        },
      ])
      |> ignore
      @bridge.invoke(v_add.val, [
        v_shape,
        v_m,
        @bridge.list([v_x, v_y, v_z]),
        @bridge.list([v_r, v_h, v_r]),
        v_orientation.val,
      ])
      |> ignore
      @bridge.missing
    })
    v_line.val = @bridge.variadic(
      @bridge.value((all_args : @bridge.V) => {
        let v_m : @bridge.V = @bridge.get(all_args, "0")
        let v_r : @bridge.V = @bridge.get(all_args, "1")
        let v_points : @bridge.V = @bridge.call(all_args, "slice", [
          @bridge.value(2),
        ])
        {
          let mut v_i : @bridge.V = @bridge.value(1)
          let mut first_1564 = true
          while true {
            if first_1564 {
              first_1564 = false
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
                  @bridge.compare(v_i, @bridge.get(v_points, "length"), "<"),
                ),
              ) {
              break
            }
            let v_length : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_start : @bridge.V = @bridge.invoke(v_vector.val, [
              @bridge.get(
                v_points,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                  ),
                ),
              ),
            ])
            let v_end : @bridge.V = @bridge.invoke(v_vector.val, [
              @bridge.get(v_points, @bridge.text(v_i)),
            ])
            let v_delta : @bridge.V = @bridge.call(
              @bridge.call(v_end, "clone", []),
              "sub",
              [v_start],
            )
            v_length.val = @bridge.call(v_delta, "length", [])
            @bridge.call(v_orientation.val, "setFromUnitVectors", [
              v_y_axis.val,
              @bridge.call(v_delta, "normalize", []),
            ])
            |> ignore
            @bridge.invoke(v_add.val, [
              @bridge.value("tube"),
              v_m,
              @bridge.call(
                @bridge.call(v_start, "lerp", [v_end, @bridge.value(0.5)]),
                "toArray",
                [],
              ),
              @bridge.list([v_r, v_length.val, v_r]),
              v_orientation.val,
            ])
            |> ignore
          }
        }
        @bridge.missing
      }),
    )
    v_screws.val = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_w : @bridge.V,
      v_h : @bridge.V,
    ) => {
      for
        item_1918 in @bridge.entries(
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_w))) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
            ),
          ]),
        ) {
        let v_dx : @bridge.V = item_1918
        for
          item_1945 in @bridge.entries(
            @bridge.list([
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_h))) /
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(
                @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
              ),
            ]),
          ) {
          let v_dy : @bridge.V = item_1945
          @bridge.invoke(v_cylinder.val, [
            @bridge.value("hex"),
            @bridge.value("zinc"),
            @bridge.add(v_x, v_dx),
            @bridge.add(v_y, v_dy),
            v_z,
            @bridge.value(0.015),
            @bridge.value(0.013),
            @bridge.value("z"),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    v_plate.val = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_w : @bridge.V,
      v_h : @bridge.V,
      arg_5 : @bridge.V,
    ) => {
      let v_material : @bridge.V = @bridge.defaulted(arg_5, () => {
        @bridge.value("body")
      })
      @bridge.invoke(v_box.val, [
        v_material,
        v_x,
        v_y,
        v_z,
        v_w,
        v_h,
        @bridge.value(0.052),
      ])
      |> ignore
      @bridge.invoke(v_screws.val, [
        v_x,
        v_y,
        @bridge.add(v_z, @bridge.value(0.035)),
        @bridge.value(@bridge.number(v_w) * @bridge.number(@bridge.value(0.82))),
        @bridge.value(@bridge.number(v_h) * @bridge.number(@bridge.value(0.76))),
      ])
      |> ignore
      @bridge.missing
    })
    v_flange.val = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_r : @bridge.V,
      arg_4 : @bridge.V,
    ) => {
      let v_axis : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value("z"))
      @bridge.invoke(v_cylinder.val, [
        @bridge.value("tube"),
        @bridge.value("steel"),
        v_x,
        v_y,
        v_z,
        v_r,
        @bridge.value(0.035),
        v_axis,
      ])
      |> ignore
      @bridge.invoke(v_cylinder.val, [
        @bridge.value("tube"),
        @bridge.value("black"),
        v_x,
        v_y,
        @bridge.add(
          v_z,
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_axis, @bridge.value("z"))),
            ) {
            @bridge.value(0.025)
          } else {
            @bridge.value(0)
          },
        ),
        @bridge.value(@bridge.number(v_r) * @bridge.number(@bridge.value(0.68))),
        @bridge.value(0.021),
        v_axis,
      ])
      |> ignore
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_2320 = true
        while true {
          if first_2320 {
            first_2320 = false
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
          let v_a : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_i) *
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
              ),
            ) /
            @bridge.number(@bridge.value(3)),
          )
          let v_dx : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                ) *
                @bridge.number(v_r),
              ),
            ) *
            @bridge.number(@bridge.value(0.82)),
          )
          let v_dy : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                ) *
                @bridge.number(v_r),
              ),
            ) *
            @bridge.number(@bridge.value(0.82)),
          )
          @bridge.invoke(v_cylinder.val, [
            @bridge.value("hex"),
            @bridge.value("zinc"),
            @bridge.add(
              v_x,
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_axis, @bridge.value("x"))),
                ) {
                @bridge.value(0)
              } else {
                v_dx
              },
            ),
            @bridge.add(
              v_y,
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_axis, @bridge.value("y"))),
                ) {
                @bridge.value(0)
              } else if @bridge.truth(
                  @bridge.value(@bridge.equal(v_axis, @bridge.value("x"))),
                ) {
                v_dx
              } else {
                v_dy
              },
            ),
            @bridge.add(
              v_z,
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_axis, @bridge.value("z"))),
                ) {
                @bridge.value(0.024)
              } else {
                v_dy
              },
            ),
            @bridge.value(0.012),
            @bridge.value(0.02),
            v_axis,
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    v_vents.val = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_w : @bridge.V,
      v_rows : @bridge.V,
    ) => {
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_2589 = true
        while true {
          if first_2589 {
            first_2589 = false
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
          if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_rows, "<"))) {
            break
          }
          @bridge.invoke(v_box.val, [
            @bridge.value("black"),
            v_x,
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.034)),
                ),
              ),
            ),
            v_z,
            v_w,
            @bridge.value(0.012),
            @bridge.value(0.013),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    v_connectors.val = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_columns : @bridge.V,
      v_spacing : @bridge.V,
    ) => {
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_2705 = true
        while true {
          if first_2705 {
            first_2705 = false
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
          if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_columns, "<"))) {
            break
          }
          let v_at : @bridge.V = @bridge.add(
            v_x,
            @bridge.value(@bridge.number(v_i) * @bridge.number(v_spacing)),
          )
          @bridge.invoke(v_box.val, [
            @bridge.value("black"),
            v_at,
            v_y,
            v_z,
            @bridge.value(0.048),
            @bridge.value(0.053),
            @bridge.value(0.021),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            @bridge.value("brass"),
            v_at,
            v_y,
            @bridge.add(v_z, @bridge.value(0.014)),
            @bridge.value(0.03),
            @bridge.value(0.027),
            @bridge.value(0.01),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    v_bolt_circle.val = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_r : @bridge.V,
      v_count : @bridge.V,
    ) => {
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_2902 = true
        while true {
          if first_2902 {
            first_2902 = false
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
          if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_count, "<"))) {
            break
          }
          let v_angle : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) *
                    @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                  ),
                ) *
                @bridge.number(@bridge.value(2)),
              ),
            ) /
            @bridge.number(v_count),
          )
          @bridge.invoke(v_cylinder.val, [
            @bridge.value("hex"),
            @bridge.value("zinc"),
            @bridge.add(
              v_x,
              @bridge.value(
                @bridge.number(v_r) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                ),
              ),
            ),
            v_y,
            @bridge.add(
              v_z,
              @bridge.value(
                @bridge.number(v_r) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                ),
              ),
            ),
            @bridge.value(0.013),
            @bridge.value(0.019),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    v_finish.val = @bridge.value(() => {
      for
        item_3082 in @bridge.entries(@bridge.call(v_batches.val, "values", [])) {
        let group_3092 : @bridge.V = item_3082
        let v_shape : @bridge.V = @bridge.get(group_3092, "shape")
        let v_material : @bridge.V = @bridge.get(group_3092, "material")
        let v_items : @bridge.V = @bridge.get(group_3092, "items")
        let v_mesh : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "InstancedMesh"),
          [
            @bridge.get(v_geometries.val, @bridge.text(v_shape)),
            @bridge.get(v_materials.val, @bridge.text(v_material)),
            @bridge.get(v_items, "length"),
          ],
        )
        @bridge.call(v_items, "forEach", [
          @bridge.value((v_matrix : @bridge.V, v_index : @bridge.V) => {
            @bridge.call(v_mesh, "setMatrixAt", [v_index, v_matrix])
          }),
        ])
        |> ignore
        @bridge.call(v_mesh, "computeBoundingSphere", []) |> ignore
        @bridge.call(v_group.val, "add", [v_mesh]) |> ignore
      }
      return @bridge.object([("group", v_group.val), ("count", v_count.val)])
    })
    v_group.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.put(v_group.val, "name", v_name) |> ignore
    @bridge.call(v_parent, "add", [v_group.val]) |> ignore
    v_batches.val = @bridge.construct(@bridge.global("Map"), [])
    v_matrix.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Matrix4"),
      [],
    )
    v_size.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [],
    )
    v_orientation.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Quaternion"),
      [],
    )
    v_count.val = @bridge.value(0)
    v_box.val = @bridge.value((
      v_m : @bridge.V,
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_z : @bridge.V,
      v_w : @bridge.V,
      v_h : @bridge.V,
      v_d : @bridge.V,
    ) => {
      @bridge.invoke(v_add.val, [
        @bridge.value("box"),
        v_m,
        @bridge.list([v_x, v_y, v_z]),
        @bridge.list([v_w, v_h, v_d]),
      ])
    })
    return @bridge.object([
      ("box", v_box.val),
      ("cylinder", v_cylinder.val),
      ("line", v_line.val),
      ("screws", v_screws.val),
      ("plate", v_plate.val),
      ("flange", v_flange.val),
      ("vents", v_vents.val),
      ("connectors", v_connectors.val),
      ("boltCircle", v_bolt_circle.val),
      ("finish", v_finish.val),
    ])
  })
  v_add_assembly.val = @bridge.value((
    v_assemblies : @bridge.V,
    v_id : @bridge.V,
    v_label : @bridge.V,
    v_step : @bridge.V,
    v_aim : @bridge.V,
    v_direction : @bridge.V,
    v_description : @bridge.V,
    v_builder : @bridge.V,
  ) => {
    let v_groups : @bridge.V = @bridge.list([])
    let v_entry : @bridge.V = @bridge.object([
      ("id", v_id),
      ("label", v_label),
      ("step", v_step),
      ("aim", v_aim),
      ("direction", v_direction),
      ("description", v_description),
      ("groups", v_groups),
      ("count", @bridge.value(0)),
    ])
    let v_on : @bridge.V = @bridge.value((
      v_anchor : @bridge.V,
      v_name : @bridge.V,
      v_draw : @bridge.V,
    ) => {
      let v_kit : @bridge.V = @bridge.invoke(v_hardware.val, [v_anchor, v_name])
      @bridge.invoke(v_draw, [v_kit]) |> ignore
      let group_3748 : @bridge.V = @bridge.call(v_kit, "finish", [])
      let v_group : @bridge.V = @bridge.get(group_3748, "group")
      let v_count : @bridge.V = @bridge.get(group_3748, "count")
      @bridge.put(v_group, "visible", @bridge.value(false)) |> ignore
      @bridge.call(v_groups, "push", [v_group]) |> ignore
      @bridge.put(
        v_entry,
        "count",
        @bridge.add(@bridge.get(v_entry, "count"), v_count),
      )
      |> ignore
      @bridge.missing
    })
    @bridge.invoke(v_builder, [v_on]) |> ignore
    @bridge.call(v_assemblies, "push", [v_entry]) |> ignore
    @bridge.missing
  })
  v_materials.val = @bridge.call(@bridge.global("Object"), "fromEntries", [
    @bridge.call(
      @bridge.call(@bridge.global("Object"), "entries", [
        @bridge.object([
          ("frame", @bridge.value(2505028)),
          ("body", @bridge.value(8491418)),
          ("steel", @bridge.value(12174281)),
          ("zinc", @bridge.value(13949403)),
          ("black", @bridge.value(2437172)),
          ("brass", @bridge.value(11900001)),
          ("water", @bridge.value(6003643)),
          ("return", @bridge.value(5337982)),
          ("data", @bridge.value(3422791)),
          ("power", @bridge.value(13149017)),
          ("display", @bridge.value(10206121)),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_363 : @bridge.V = arg_0
          let v_key : @bridge.V = @bridge.get(group_363, "0")
          let v_color : @bridge.V = @bridge.get(group_363, "1")
          @bridge.list([
            v_key,
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
              [
                @bridge.object([
                  ("color", v_color),
                  (
                    "metalness",
                    if @bridge.truth(
                        @bridge.call(
                          @bridge.list([
                            @bridge.value("steel"),
                            @bridge.value("zinc"),
                            @bridge.value("brass"),
                          ]),
                          "includes",
                          [v_key],
                        ),
                      ) {
                      @bridge.value(0.28)
                    } else {
                      @bridge.value(0.08)
                    },
                  ),
                  ("roughness", @bridge.value(0.48)),
                ]),
              ],
            ),
          ])
        }),
      ],
    ),
  ])
  v_geometries.val = @bridge.object([
    (
      "box",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "BoxGeometry"),
        [],
      ),
    ),
    (
      "tube",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "CylinderGeometry"),
        [
          @bridge.value(1),
          @bridge.value(1),
          @bridge.value(1),
          @bridge.value(10),
        ],
      ),
    ),
    (
      "hex",
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "CylinderGeometry"),
        [@bridge.value(1), @bridge.value(1), @bridge.value(1), @bridge.value(6)],
      ),
    ),
  ])
  v_y_axis.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
    [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
  )
  v_vector.val = @bridge.value((v_values : @bridge.V) => {
    @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_values])]),
    )
  })
  @bridge.object([("addAssembly", v_add_assembly.val)])
}
