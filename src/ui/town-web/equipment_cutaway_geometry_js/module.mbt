///|
/// src/ui/landmark-studio/web/equipment-cutaway-geometry.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_shapes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_colors : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_materials : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_material : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_group : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mesh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_axis : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_drum : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ball : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_link : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bolts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_assembly : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_machine : Ref[@bridge.V] = Ref(@bridge.missing)
  v_material.val = @bridge.value((v_value : @bridge.V) => {
    let v_color : @bridge.V = @bridge.or_else(
      @equipment_support.required(v_colors.val, @bridge.text(v_value)),
      () => v_value,
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.call(v_materials.val, "has", [v_color])),
        ),
      ) {
      @bridge.call(v_materials.val, "set", [
        v_color,
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "MeshStandardMaterial",
          ),
          [
            @bridge.object([
              ("color", v_color),
              ("roughness", @bridge.value(0.66)),
              ("metalness", @bridge.value(0.14)),
            ]),
          ],
        ),
      ])
      |> ignore
    }
    return @bridge.call(v_materials.val, "get", [v_color])
  })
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
    let v_node : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Group",
      ),
      [],
    )
    @bridge.put(v_node, "name", v_name) |> ignore
    @bridge.call(@equipment_support.required(v_node, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_node]) |> ignore
    return v_node
  })
  v_mesh.val = @bridge.value((
    v_parent : @bridge.V,
    v_type : @bridge.V,
    v_paint : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_d : @bridge.V,
  ) => {
    let v_node : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @equipment_support.required(v_shapes.val, @bridge.text(v_type)),
        @bridge.invoke(v_material.val, [v_paint]),
      ],
    )
    @bridge.call(@equipment_support.required(v_node, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(@equipment_support.required(v_node, "scale"), "set", [
      v_w, v_h, v_d,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_node]) |> ignore
    return v_node
  })
  v_axis.val = @bridge.value((v_node : @bridge.V, v_direction : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_direction, @bridge.value("x"))),
      ) {
      @bridge.put(
        @equipment_support.required(v_node, "rotation"),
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
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_direction, @bridge.value("z"))),
      ) {
      @bridge.put(
        @equipment_support.required(v_node, "rotation"),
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
    return v_node
  })
  v_box.val = @bridge.value((
    v_parent : @bridge.V,
    v_paint : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_d : @bridge.V,
  ) => {
    return @bridge.invoke(v_mesh.val, [
      v_parent,
      @bridge.value("box"),
      v_paint,
      v_x,
      v_y,
      v_z,
      v_w,
      v_h,
      v_d,
    ])
  })
  v_drum.val = @bridge.value((
    v_parent : @bridge.V,
    v_paint : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_d : @bridge.V,
    v_h : @bridge.V,
    arg_7 : @bridge.V,
  ) => {
    let v_direction : @bridge.V = @bridge.defaulted(arg_7, () => {
      @bridge.value("y")
    })
    return @bridge.invoke(v_axis.val, [
      @bridge.invoke(v_mesh.val, [
        v_parent,
        @bridge.value("drum"),
        v_paint,
        v_x,
        v_y,
        v_z,
        v_d,
        v_h,
        v_d,
      ]),
      v_direction,
    ])
  })
  v_ball.val = @bridge.value((
    v_parent : @bridge.V,
    v_paint : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_d : @bridge.V,
  ) => {
    return @bridge.invoke(v_mesh.val, [
      v_parent,
      @bridge.value("ball"),
      v_paint,
      v_x,
      v_y,
      v_z,
      v_w,
      v_h,
      v_d,
    ])
  })
  v_ring.val = @bridge.value((
    v_parent : @bridge.V,
    v_paint : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_direction : @bridge.V,
    v_diameter : @bridge.V,
  ) => {
    let v_node : @bridge.V = @bridge.invoke(v_mesh.val, [
      v_parent,
      @bridge.value("ring"),
      v_paint,
      v_x,
      v_y,
      v_z,
      v_diameter,
      v_diameter,
      v_diameter,
    ])
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_direction, @bridge.value("y"))),
      ) {
      @bridge.put(
        @equipment_support.required(v_node, "rotation"),
        "x",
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
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_direction, @bridge.value("x"))),
      ) {
      @bridge.put(
        @equipment_support.required(v_node, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
    }
    return v_node
  })
  v_link.val = @bridge.value((
    v_parent : @bridge.V,
    v_paint : @bridge.V,
    v_from : @bridge.V,
    v_to : @bridge.V,
    v_diameter : @bridge.V,
  ) => {
    let v_a : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Vector3",
      ),
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_from])]),
    )
    let v_b : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Vector3",
      ),
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_to])]),
    )
    let v_delta : @bridge.V = @bridge.call(
      @bridge.call(v_b, "clone", []),
      "sub",
      [v_a],
    )
    let v_center : @bridge.V = @bridge.call(v_a, "lerp", [
      v_b,
      @bridge.value(0.5),
    ])
    let v_tube : @bridge.V = @bridge.invoke(v_drum.val, [
      v_parent,
      v_paint,
      @equipment_support.required(v_center, "x"),
      @equipment_support.required(v_center, "y"),
      @equipment_support.required(v_center, "z"),
      v_diameter,
      @bridge.call(v_delta, "length", []),
    ])
    @bridge.call(
      @equipment_support.required(v_tube, "quaternion"),
      "setFromUnitVectors",
      [
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Vector3",
          ),
          [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
        ),
        @equipment_shapes.dispatch_normalize(v_delta, "normalize", []),
      ],
    )
    |> ignore
    return v_tube
  })
  v_bolts.val = @bridge.value((
    v_parent : @bridge.V,
    v_points : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("y")
    })
    let v_diameter : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(0.075)
    })
    let v_paint : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value("silver")
    })
    return @bridge.call(v_points, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_2337 : @bridge.V = arg_0
        let v_x : @bridge.V = @equipment_support.required(group_2337, "0")
        let v_y : @bridge.V = @equipment_support.required(group_2337, "1")
        let v_z : @bridge.V = @equipment_support.required(group_2337, "2")
        @bridge.invoke(v_drum.val, [
          v_parent,
          v_paint,
          v_x,
          v_y,
          v_z,
          v_diameter,
          @bridge.value(
            @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.45)),
          ),
          v_direction,
        ])
      }),
    ])
  })
  v_assembly.val = @bridge.value((
    v_name : @bridge.V,
    v_detail : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_mount : @bridge.V,
    v_run : @bridge.V,
  ) => {
    return @bridge.object([
      ("name", v_name),
      ("detail", v_detail),
      (
        "target",
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Vector3",
          ),
          [v_x, v_y, v_z],
        ),
      ),
      ("mount", v_mount),
      ("run", v_run),
    ])
  })
  v_machine.val = @bridge.value((
    v_root : @bridge.V,
    v_shell : @bridge.V,
    v_assemblies : @bridge.V,
  ) => {
    return @bridge.object([
      ("root", v_root),
      ("shell", v_shell),
      ("assemblies", v_assemblies),
      (
        "animate",
        @bridge.value((
          v_index : @bridge.V,
          v_mode : @bridge.V,
          v_phase : @bridge.V,
        ) => {
          @bridge.call(v_assemblies, "forEach", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_2775 : @bridge.V = arg_0
              let v_mount : @bridge.V = @equipment_support.required(
                group_2775, "mount",
              )
              let v_run : @bridge.V = @equipment_support.required(
                group_2775, "run",
              )
              @bridge.invoke(v_mount, [@bridge.value(1)]) |> ignore
              @bridge.invoke(v_run, [@bridge.value(0)]) |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          let v_part : @bridge.V = @equipment_support.required(
            v_assemblies,
            @bridge.text(v_index),
          )
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_mode, @bridge.value("assemble"))),
            ) {
            @bridge.call(v_part, "mount", [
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
            @bridge.call(v_part, "run", [v_phase]) |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_shapes.val = @bridge.object([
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
      "drum",
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "CylinderGeometry",
        ),
        [
          @bridge.value(0.5),
          @bridge.value(0.5),
          @bridge.value(1),
          @bridge.value(24),
        ],
      ),
    ),
    (
      "ball",
      @equipment_shapes.sphere(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "SphereGeometry",
        ),
        [@bridge.value(0.5), @bridge.value(16), @bridge.value(10)],
      ),
    ),
    (
      "ring",
      @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "TorusGeometry",
        ),
        [
          @bridge.value(0.5),
          @bridge.value(0.055),
          @bridge.value(8),
          @bridge.value(24),
        ],
      ),
    ),
  ])
  v_colors.val = @bridge.object([
    ("pearl", @bridge.value(15460053)),
    ("navy", @bridge.value(2835280)),
    ("steel", @bridge.value(7771291)),
    ("silver", @bridge.value(11517374)),
    ("teal", @bridge.value(4954771)),
    ("amber", @bridge.value(14918729)),
    ("copper", @bridge.value(12151631)),
    ("rubber", @bridge.value(2634298)),
    ("glass", @bridge.value(9552591)),
    ("white", @bridge.value(16249829)),
    ("green", @bridge.value(7585677)),
  ])
  v_materials.val = @bridge.construct(@bridge.global("Map"), [])
  let v_rig : @bridge.V = @bridge.object([
    ("group", v_group.val),
    ("box", v_box.val),
    ("drum", v_drum.val),
    ("ball", v_ball.val),
    ("ring", v_ring.val),
    ("link", v_link.val),
    ("bolts", v_bolts.val),
    ("material", v_material.val),
  ])
  @bridge.object([
    ("rig", v_rig),
    ("assembly", v_assembly.val),
    ("machine", v_machine.val),
  ])
}
