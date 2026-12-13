///|
/// src/ui/landmark-studio/web/equipment-cutaway-package-rig.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_materials : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__y : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_point : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ease : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lerp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_group : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mesh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_block : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moving : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_batch_rigid_parts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_drum : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rim : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_conduit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rail_pair : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_motor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bench : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_guarding_glass : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_glazing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_signal_tower : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_emergency_stop : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_operator_screen : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_vents : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_part : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_inspection : Ref[@bridge.V] = Ref(@bridge.missing)
  v_group.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_x : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
    let v_y : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(0))
    let v_z : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(0))
    let v_part : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Group",
      ),
      [],
    )
    @bridge.put(v_part, "name", v_name) |> ignore
    @bridge.call(@equipment_support.required(v_part, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_part]) |> ignore
    return v_part
  })
  v_mesh.val = @bridge.value((
    v_parent : @bridge.V,
    v_shape : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_sx : @bridge.V,
    v_sy : @bridge.V,
    v_sz : @bridge.V,
  ) => {
    let v_part : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @equipment_support.required(v_geometry.val, @bridge.text(v_shape)),
        @equipment_support.required(v_materials.val, @bridge.text(v_material)),
      ],
    )
    @bridge.call(@equipment_support.required(v_part, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(@equipment_support.required(v_part, "scale"), "set", [
      v_sx, v_sy, v_sz,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_part]) |> ignore
    return v_part
  })
  v_block.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_height : @bridge.V,
    v_depth : @bridge.V,
  ) => {
    return @bridge.invoke(v_mesh.val, [
      v_parent,
      @bridge.value("box"),
      v_material,
      v_x,
      v_y,
      v_z,
      v_width,
      v_height,
      v_depth,
    ])
  })
  v_moving.val = @bridge.value((v_part : @bridge.V) => {
    @bridge.put(
      @equipment_support.required(v_part, "userData"),
      "animated",
      @bridge.value(true),
    )
    |> ignore
    return v_part
  })
  v_batch_rigid_parts.val = @bridge.value((v_root : @bridge.V) => {
    let v_groups : @bridge.V = @bridge.list([])
    @bridge.call(v_root, "traverse", [
      @bridge.value((v_node : @bridge.V) => {
        if @bridge.truth(@equipment_support.required(v_node, "isGroup")) {
          @bridge.call(v_groups, "push", [v_node]) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    for item_1671 in @bridge.entries(v_groups) {
      let v_parent : @bridge.V = item_1671
      let v_batches : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      for
        item_1737 in @bridge.entries(
          @equipment_support.required(v_parent, "children"),
        ) {
        let v_child : @bridge.V = item_1737
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@equipment_support.required(v_child, "isMesh")),
              ),
              () => {
                @equipment_support.required(
                  @equipment_support.required(v_child, "userData"),
                  "animated",
                )
              },
            ),
          ) {
          continue
        }
        let v_key : @bridge.V = @equipment_shapes.batch_key(v_child)
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_batches, "has", [v_key])),
            ),
          ) {
          @bridge.call(v_batches, "set", [v_key, @bridge.list([])]) |> ignore
        }
        @bridge.call(@bridge.call(v_batches, "get", [v_key]), "push", [v_child])
        |> ignore
      }
      for item_1998 in @bridge.entries(@bridge.call(v_batches, "values", [])) {
        let v_parts : @bridge.V = item_1998
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @equipment_support.required(v_parts, "length"),
                @bridge.value(2),
                "<",
              ),
            ),
          ) {
          continue
        }
        let group_2088 : @bridge.V = v_parts
        let v_first : @bridge.V = @equipment_support.required(group_2088, "0")
        let v_instance : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "InstancedMesh",
          ),
          [
            @equipment_support.required(v_first, "geometry"),
            @equipment_support.required(v_first, "material"),
            @equipment_support.required(v_parts, "length"),
          ],
        )
        @bridge.call(v_parts, "forEach", [
          @bridge.value((v_part : @bridge.V, v_index : @bridge.V) => {
            @bridge.call(v_part, "updateMatrix", []) |> ignore
            @bridge.call(v_instance, "setMatrixAt", [
              v_index,
              @equipment_support.required(v_part, "matrix"),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(
          v_parent,
          "remove",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_parts]),
          ]),
        )
        |> ignore
        @bridge.call(v_parent, "add", [v_instance]) |> ignore
      }
    }
    @bridge.missing
  })
  v_drum.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
    v_height : @bridge.V,
    arg_7 : @bridge.V,
  ) => {
    let v_axis : @bridge.V = @bridge.defaulted(arg_7, () => @bridge.value("y"))
    let v_part : @bridge.V = @bridge.invoke(v_mesh.val, [
      v_parent,
      @bridge.value("cylinder"),
      v_material,
      v_x,
      v_y,
      v_z,
      v_diameter,
      v_height,
      v_diameter,
    ])
    if @bridge.truth(@bridge.value(@bridge.equal(v_axis, @bridge.value("x")))) {
      @bridge.put(
        @equipment_support.required(v_part, "rotation"),
        "z",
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
      )
      |> ignore
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_axis, @bridge.value("z")))) {
      @bridge.put(
        @equipment_support.required(v_part, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
    }
    return v_part
  })
  v_rim.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
  ) => {
    let v_ring : @bridge.V = @bridge.invoke(v_mesh.val, [
      v_parent,
      @bridge.value("torus"),
      v_material,
      v_x,
      v_y,
      v_z,
      v_diameter,
      v_diameter,
      v_diameter,
    ])
    @bridge.put(
      @equipment_support.required(v_ring, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    return v_ring
  })
  v_conduit.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_from : @bridge.V,
    v_to : @bridge.V,
    v_width : @bridge.V,
  ) => {
    let v_a : @bridge.V = @bridge.invoke(
      v_point.val,
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_from])]),
    )
    let v_b : @bridge.V = @bridge.invoke(
      v_point.val,
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_to])]),
    )
    let v_middle : @bridge.V = @bridge.call(
      @bridge.call(v_a, "clone", []),
      "lerp",
      [v_b, @bridge.value(0.5)],
    )
    let v_part : @bridge.V = @bridge.invoke(
      v_drum.val,
      @bridge.spread([
        @bridge.list([v_parent]),
        @bridge.list([v_material]),
        @bridge.call(v_middle, "toArray", []),
        @bridge.list([v_width]),
        @bridge.list([@bridge.call(v_a, "distanceTo", [v_b])]),
      ]),
    )
    @bridge.call(
      @equipment_support.required(v_part, "quaternion"),
      "setFromUnitVectors",
      [
        v__y.val,
        @equipment_shapes.dispatch_normalize(
          @bridge.call(v_b, "sub", [v_a]),
          "normalize",
          [],
        ),
      ],
    )
    |> ignore
    return v_part
  })
  v_rail_pair.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_spacing : @bridge.V,
    v_length : @bridge.V,
    arg_6 : @bridge.V,
  ) => {
    let v_axis : @bridge.V = @bridge.defaulted(arg_6, () => @bridge.value("z"))
    for
      item_3241 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_3241
      let v_across : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_side) * @bridge.number(v_spacing)),
        ) /
        @bridge.number(@bridge.value(2)),
      )
      if @bridge.truth(@bridge.value(@bridge.equal(v_axis, @bridge.value("z")))) {
        @bridge.invoke(v_block.val, [
          v_parent,
          @bridge.value("frame"),
          @bridge.add(v_x, v_across),
          v_y,
          v_z,
          @bridge.value(0.18),
          @bridge.value(0.13),
          v_length,
        ])
        |> ignore
        @bridge.invoke(v_block.val, [
          v_parent,
          @bridge.value("steel"),
          @bridge.add(v_x, v_across),
          @bridge.add(v_y, @bridge.value(0.08)),
          v_z,
          @bridge.value(0.09),
          @bridge.value(0.045),
          v_length,
        ])
        |> ignore
      } else {
        @bridge.invoke(v_block.val, [
          v_parent,
          @bridge.value("frame"),
          v_x,
          v_y,
          @bridge.add(v_z, v_across),
          v_length,
          @bridge.value(0.13),
          @bridge.value(0.18),
        ])
        |> ignore
        @bridge.invoke(v_block.val, [
          v_parent,
          @bridge.value("steel"),
          v_x,
          @bridge.add(v_y, @bridge.value(0.08)),
          @bridge.add(v_z, v_across),
          v_length,
          @bridge.value(0.045),
          @bridge.value(0.09),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_motor.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
    v_length : @bridge.V,
    v_axis : @bridge.V,
  ) => {
    @bridge.invoke(v_drum.val, [
      v_parent,
      @bridge.value("steelDark"),
      v_x,
      v_y,
      v_z,
      v_diameter,
      v_length,
      v_axis,
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(2)))
      let mut first_3760 = true
      while true {
        if first_3760 {
          first_3760 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(2), "<=")),
          ) {
          break
        }
        @bridge.invoke(v_drum.val, [
          v_parent,
          @bridge.value("charcoal"),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_axis, @bridge.value("x"))),
            ) {
            @bridge.add(
              v_x,
              @bridge.value(
                @bridge.number(
                  @bridge.value(@bridge.number(v_i) * @bridge.number(v_length)),
                ) /
                @bridge.number(@bridge.value(7)),
              ),
            )
          } else {
            v_x
          },
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_axis, @bridge.value("y"))),
            ) {
            @bridge.add(
              v_y,
              @bridge.value(
                @bridge.number(
                  @bridge.value(@bridge.number(v_i) * @bridge.number(v_length)),
                ) /
                @bridge.number(@bridge.value(7)),
              ),
            )
          } else {
            v_y
          },
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_axis, @bridge.value("z"))),
            ) {
            @bridge.add(
              v_z,
              @bridge.value(
                @bridge.number(
                  @bridge.value(@bridge.number(v_i) * @bridge.number(v_length)),
                ) /
                @bridge.number(@bridge.value(7)),
              ),
            )
          } else {
            v_z
          },
          @bridge.value(
            @bridge.number(v_diameter) * @bridge.number(@bridge.value(1.02)),
          ),
          @bridge.value(0.035),
          v_axis,
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_bench.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_d : @bridge.V,
  ) => {
    @bridge.invoke(v_block.val, [
      v_parent,
      @bridge.value("frame"),
      v_x,
      @bridge.value(0.22),
      v_z,
      v_w,
      @bridge.value(0.44),
      v_d,
    ])
    |> ignore
    @bridge.invoke(v_block.val, [
      v_parent,
      @bridge.value("steel"),
      v_x,
      @bridge.value(0.47),
      v_z,
      @bridge.add(v_w, @bridge.value(0.08)),
      @bridge.value(0.09),
      @bridge.add(v_d, @bridge.value(0.08)),
    ])
    |> ignore
    for
      item_4134 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_w))) *
            @bridge.number(@bridge.value(0.39)),
          ),
          @bridge.value(
            @bridge.number(v_w) * @bridge.number(@bridge.value(0.39)),
          ),
        ]),
      ) {
      let v_dx : @bridge.V = item_4134
      for
        item_4178 in @bridge.entries(
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_d))) *
              @bridge.number(@bridge.value(0.38)),
            ),
            @bridge.value(
              @bridge.number(v_d) * @bridge.number(@bridge.value(0.38)),
            ),
          ]),
        ) {
        let v_dz : @bridge.V = item_4178
        @bridge.invoke(v_block.val, [
          v_parent,
          @bridge.value("charcoal"),
          @bridge.add(v_x, v_dx),
          @bridge.value(0.04),
          @bridge.add(v_z, v_dz),
          @bridge.value(0.3),
          @bridge.value(0.08),
          @bridge.value(0.28),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_glazing.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_height : @bridge.V,
    v_depth : @bridge.V,
  ) => {
    let v_pane : @bridge.V = @bridge.invoke(v_block.val, [
      v_parent,
      @bridge.value("steelDark"),
      v_x,
      v_y,
      v_z,
      v_width,
      v_height,
      v_depth,
    ])
    @bridge.put(v_pane, "material", v_guarding_glass.val) |> ignore
    return v_pane
  })
  v_signal_tower.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.invoke(v_drum.val, [
      v_parent,
      @bridge.value("steelDark"),
      v_x,
      @bridge.add(v_y, @bridge.value(0.153)),
      v_z,
      @bridge.value(0.061),
      @bridge.value(0.306),
    ])
    |> ignore
    for
      item_4728 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value("green"),
            @bridge.value("amber"),
            @bridge.value("red"),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_4739 : @bridge.V = item_4728
      let v_level : @bridge.V = @equipment_support.required(group_4739, "0")
      let v_color : @bridge.V = @equipment_support.required(group_4739, "1")
      @bridge.invoke(v_drum.val, [
        v_parent,
        v_color,
        v_x,
        @bridge.add(
          @bridge.add(v_y, @bridge.value(0.34)),
          @bridge.value(
            @bridge.number(v_level) * @bridge.number(@bridge.value(0.086)),
          ),
        ),
        v_z,
        @bridge.value(0.12),
        @bridge.value(0.084),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_emergency_stop.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.invoke(v_drum.val, [
      v_parent,
      @bridge.value("amber"),
      v_x,
      v_y,
      v_z,
      @bridge.value(0.155),
      @bridge.value(0.027),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_parent,
      @bridge.value("red"),
      v_x,
      v_y,
      @bridge.add(v_z, @bridge.value(0.028)),
      @bridge.value(0.099),
      @bridge.value(0.045),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.missing
  })
  v_operator_screen.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_height : @bridge.V,
  ) => {
    @bridge.invoke(v_block.val, [
      v_parent,
      @bridge.value("charcoal"),
      v_x,
      v_y,
      v_z,
      @bridge.add(v_width, @bridge.value(0.088)),
      @bridge.add(v_height, @bridge.value(0.1)),
      @bridge.value(0.085),
    ])
    |> ignore
    @bridge.invoke(v_block.val, [
      v_parent,
      @bridge.value("steelDark"),
      v_x,
      v_y,
      @bridge.add(v_z, @bridge.value(0.05)),
      v_width,
      v_height,
      @bridge.value(0.021),
    ])
    |> ignore
    @bridge.invoke(v_block.val, [
      v_parent,
      @bridge.value("white"),
      @bridge.value(
        @bridge.number(v_x) -
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(0.04)) * @bridge.number(v_width),
          ),
        ),
      ),
      @bridge.add(
        v_y,
        @bridge.value(
          @bridge.number(@bridge.value(0.34)) * @bridge.number(v_height),
        ),
      ),
      @bridge.add(v_z, @bridge.value(0.065)),
      @bridge.value(
        @bridge.number(@bridge.value(0.8)) * @bridge.number(v_width),
      ),
      @bridge.value(
        @bridge.number(@bridge.value(0.065)) * @bridge.number(v_height),
      ),
      @bridge.value(0.009),
    ])
    |> ignore
    for
      item_5294 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_5294
      @bridge.invoke(v_block.val, [
        v_parent,
        @bridge.value("steel"),
        @bridge.add(
          v_x,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.23)),
              ),
            ) *
            @bridge.number(v_width),
          ),
        ),
        @bridge.value(
          @bridge.number(v_y) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.061)) * @bridge.number(v_height),
            ),
          ),
        ),
        @bridge.add(v_z, @bridge.value(0.065)),
        @bridge.value(
          @bridge.number(@bridge.value(0.37)) * @bridge.number(v_width),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(0.44)) * @bridge.number(v_height),
        ),
        @bridge.value(0.008),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_vents.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_height : @bridge.V,
  ) => {
    @bridge.invoke(v_block.val, [
      v_parent,
      @bridge.value("charcoal"),
      v_x,
      v_y,
      v_z,
      v_width,
      v_height,
      @bridge.value(0.024),
    ])
    |> ignore
    {
      let mut v_index : @bridge.V = @bridge.value(1)
      let mut first_5538 = true
      while true {
        if first_5538 {
          first_5538 = false
        } else {
          ({
            let prior = v_index
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_index, @bridge.value(8), "<")),
          ) {
          break
        }
        @bridge.invoke(v_block.val, [
          v_parent,
          @bridge.value("steelDark"),
          v_x,
          @bridge.add(
            v_y,
            @bridge.value(
              @bridge.number(v_height) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_index) / @bridge.number(@bridge.value(8)),
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.5)),
                ),
              ),
            ),
          ),
          @bridge.add(v_z, @bridge.value(0.015)),
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.97)),
          ),
          @bridge.value(0.023),
          @bridge.value(0.016),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_part.val = @bridge.value((
    v_name : @bridge.V,
    v_detail : @bridge.V,
    v_target : @bridge.V,
    v_mount : @bridge.V,
    v_run : @bridge.V,
    v_view : @bridge.V,
  ) => {
    return @bridge.object([
      ("name", v_name),
      ("detail", v_detail),
      (
        "target",
        @bridge.invoke(
          v_point.val,
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_target]),
          ]),
        ),
      ),
      ("mount", v_mount),
      ("run", v_run),
      ("view", v_view),
    ])
  })
  v_make_inspection.val = @bridge.value((
    v_root : @bridge.V,
    v_shell : @bridge.V,
    v_parts : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_before_pose : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(() => @bridge.missing)
    })
    @bridge.invoke(v_batch_rigid_parts.val, [v_root]) |> ignore
    return @bridge.object([
      ("root", v_root),
      ("shell", v_shell),
      (
        "assemblies",
        @bridge.call(v_parts, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_5955 : @bridge.V = arg_0
            let v_name : @bridge.V = @equipment_support.required(
              group_5955, "name",
            )
            let v_detail : @bridge.V = @equipment_support.required(
              group_5955, "detail",
            )
            let v_target : @bridge.V = @equipment_support.required(
              group_5955, "target",
            )
            let v_view : @bridge.V = @equipment_support.required(
              group_5955, "view",
            )
            @bridge.object([
              ("name", v_name),
              ("detail", v_detail),
              ("target", v_target),
              ("view", v_view),
            ])
          }),
        ]),
      ),
      (
        "animate",
        @bridge.value((
          v_index : @bridge.V,
          v_mode : @bridge.V,
          v_phase : @bridge.V,
        ) => {
          let v_current : @bridge.V = @equipment_support.required(
            v_parts,
            @bridge.text(v_index),
          )
          let v_t : @bridge.V = @bridge.call(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "MathUtils",
            ),
            "clamp",
            [v_phase, @bridge.value(0), @bridge.value(1)],
          )
          @bridge.invoke(v_before_pose, [v_index]) |> ignore
          for item_6177 in @bridge.entries(v_parts) {
            let v_entry : @bridge.V = item_6177
            let v_selected : @bridge.V = @bridge.value(
              @bridge.equal(v_entry, v_current),
            )
            @bridge.call(v_entry, "mount", [
              @bridge.value(1),
              @bridge.and_then(v_selected, () => {
                @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
              }),
              @bridge.and_then(v_selected, () => {
                @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell")))
              }),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_mode, @bridge.value("assemble"))),
            ) {
            @bridge.call(v_current, "mount", [
              @bridge.invoke(v_ease.val, [
                v_t,
                @bridge.value(0),
                @bridge.value(1),
              ]),
              @bridge.value(false),
              @bridge.value(true),
            ])
            |> ignore
          } else {
            @bridge.call(v_current, "run", [v_t]) |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_geometry.val = @bridge.object([
    (
      "box",
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "BoxGeometry",
        ),
        [],
      ),
    ),
    (
      "cylinder",
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "CylinderGeometry",
        ),
        [
          @bridge.value(0.5),
          @bridge.value(0.5),
          @bridge.value(1),
          @bridge.value(32),
        ],
      ),
    ),
    (
      "torus",
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "TorusGeometry",
        ),
        [
          @bridge.value(0.5),
          @bridge.value(0.035),
          @bridge.value(8),
          @bridge.value(44),
        ],
      ),
    ),
  ])
  let v_palette : @bridge.V = @bridge.object([
    ("frame", @bridge.value(4940913)),
    ("steel", @bridge.value(10794941)),
    ("steelDark", @bridge.value(6783114)),
    ("skin", @bridge.value(15657174)),
    ("charcoal", @bridge.value(2702663)),
    ("blue", @bridge.value(4488088)),
    ("cyan", @bridge.value(6862271)),
    ("white", @bridge.value(14476763)),
    ("green", @bridge.value(5086071)),
    ("amber", @bridge.value(15048791)),
    ("gold", @bridge.value(14465142)),
    ("copper", @bridge.value(12151621)),
    ("purple", @bridge.value(7500708)),
    ("red", @bridge.value(13000290)),
    ("board", @bridge.value(4093027)),
  ])
  v_materials.val = @bridge.call(@bridge.global("Object"), "fromEntries", [
    @bridge.call(
      @bridge.call(@bridge.global("Object"), "entries", [v_palette]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_560 : @bridge.V = arg_0
          let v_name : @bridge.V = @equipment_support.required(group_560, "0")
          let v_color : @bridge.V = @equipment_support.required(group_560, "1")
          @bridge.list([
            v_name,
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "MeshStandardMaterial",
              ),
              [
                @bridge.object([
                  ("color", v_color),
                  (
                    "roughness",
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_name, @bridge.value("steel")),
                        ),
                      ) {
                      @bridge.value(0.35)
                    } else {
                      @bridge.value(0.65)
                    },
                  ),
                  (
                    "metalness",
                    if @bridge.truth(
                        @bridge.call(v_name, "startsWith", [
                          @bridge.value("steel"),
                        ]),
                      ) {
                      @bridge.value(0.45)
                    } else {
                      @bridge.value(0.1)
                    },
                  ),
                ]),
              ],
            ),
          ])
        }),
      ],
    ),
  ])
  v__y.val = @bridge.construct(
    @equipment_support.required(
      @equipment_support.required(bindings, "Rend"),
      "Vector3",
    ),
    [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
  )
  v_point.val = @bridge.value((
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Vector3",
      ),
      [v_x, v_y, v_z],
    )
  })
  v_ease.val = @bridge.value((
    v_p : @bridge.V,
    v_start : @bridge.V,
    v_end : @bridge.V,
  ) => {
    @bridge.call(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MathUtils",
      ),
      "smoothstep",
      [v_p, v_start, v_end],
    )
  })
  v_lerp.val = @equipment_support.required(
    @equipment_support.required(
      @equipment_support.required(bindings, "Rend"),
      "MathUtils",
    ),
    "lerp",
  )
  v_guarding_glass.val = @bridge.call(
    @equipment_support.required(v_materials.val, "steelDark"),
    "clone",
    [],
  )
  @bridge.put(v_guarding_glass.val, "transparent", @bridge.value(true))
  |> ignore
  @bridge.put(v_guarding_glass.val, "depthWrite", @bridge.value(false))
  |> ignore
  @bridge.put(v_guarding_glass.val, "opacity", @bridge.value(0.38)) |> ignore
  @bridge.object([
    ("geometry", v_geometry.val),
    ("materials", v_materials.val),
    ("point", v_point.val),
    ("ease", v_ease.val),
    ("lerp", v_lerp.val),
    ("group", v_group.val),
    ("mesh", v_mesh.val),
    ("block", v_block.val),
    ("moving", v_moving.val),
    ("batchRigidParts", v_batch_rigid_parts.val),
    ("drum", v_drum.val),
    ("rim", v_rim.val),
    ("conduit", v_conduit.val),
    ("railPair", v_rail_pair.val),
    ("motor", v_motor.val),
    ("bench", v_bench.val),
    ("glazing", v_glazing.val),
    ("signalTower", v_signal_tower.val),
    ("emergencyStop", v_emergency_stop.val),
    ("operatorScreen", v_operator_screen.val),
    ("vents", v_vents.val),
    ("part", v_part.val),
    ("makeInspection", v_make_inspection.val),
  ])
}
