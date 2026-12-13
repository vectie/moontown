///|
/// src/ui/landmark-studio/web/fab-model.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_stations : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_box_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rig_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wafer_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_crown_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_drum_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ring_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sphere_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_steel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shell : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dark : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_slate_blue : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_carrier_amber : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_glass : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wafer_surface : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wafer_pattern : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tray_colors : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_drum : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_group_at : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_foup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_ports : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint_label : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sign : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_grid_texture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_wafer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stocker : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_deposition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_euv_purple : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_euv_volume : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_laser_orange : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_polished : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chamber_wall : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_vertical : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scan_axis : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_euv_exposure : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_link : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reflector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lithography : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_etch : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_metrology : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prober : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clean_tool : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_track : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_implant : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cmp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_package_tool : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_final_test : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tool_builders : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sign_heights : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wafer_centers : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wafer_depths : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_machine : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pose_tool : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pod : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_corridor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_batch_boxes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_fab : Ref[@bridge.V] = Ref(@bridge.missing)
  v_box.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_height : @bridge.V,
    v_depth : @bridge.V,
  ) => {
    let v_mesh : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [v_box_geometry.val, v_material],
    )
    @bridge.call(@bridge.get(v_mesh, "position"), "set", [v_x, v_y, v_z])
    |> ignore
    @bridge.call(@bridge.get(v_mesh, "scale"), "set", [
      v_width, v_height, v_depth,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_mesh]) |> ignore
    return v_mesh
  })
  v_drum.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_radius : @bridge.V,
    v_height : @bridge.V,
  ) => {
    let v_mesh : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [v_drum_geometry.val, v_material],
    )
    @bridge.call(@bridge.get(v_mesh, "position"), "set", [v_x, v_y, v_z])
    |> ignore
    @bridge.call(@bridge.get(v_mesh, "scale"), "set", [
      v_radius, v_height, v_radius,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_mesh]) |> ignore
    return v_mesh
  })
  v_ring.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_radius : @bridge.V,
  ) => {
    let v_mesh : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [v_ring_geometry.val, v_material],
    )
    @bridge.call(@bridge.get(v_mesh, "position"), "set", [v_x, v_y, v_z])
    |> ignore
    @bridge.put(
      @bridge.get(v_mesh, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.call(@bridge.get(v_mesh, "scale"), "setScalar", [v_radius])
    |> ignore
    @bridge.call(v_parent, "add", [v_mesh]) |> ignore
    return v_mesh
  })
  v_group_at.val = @bridge.value((
    v_parent : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_x : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(0))
    let v_y : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
    let v_z : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(0))
    let v_group : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.call(@bridge.get(v_group, "position"), "set", [v_x, v_y, v_z])
    |> ignore
    @bridge.call(v_parent, "add", [v_group]) |> ignore
    return v_group
  })
  v_foup.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_parent,
      v_material,
      v_x,
      v_y,
      v_z,
      @bridge.value(0.53),
      @bridge.value(0.48),
      @bridge.value(0.52),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      v_dark.val,
      v_x,
      @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(0.01))),
      @bridge.add(v_z, @bridge.value(0.272)),
      @bridge.value(0.39),
      @bridge.value(0.34),
      @bridge.value(0.045),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      v_steel.val,
      v_x,
      @bridge.add(v_y, @bridge.value(0.264)),
      v_z,
      @bridge.value(0.34),
      @bridge.value(0.056),
      @bridge.value(0.2),
    ])
    |> ignore
    for
      item_7219 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_7219
      for
        item_7250 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.16))),
            @bridge.value(-@bridge.number(@bridge.value(0.08))),
            @bridge.value(0),
            @bridge.value(0.08),
            @bridge.value(0.16),
          ]),
        ) {
        let v_offset : @bridge.V = item_7250
        @bridge.invoke(v_box.val, [
          v_parent,
          v_material,
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.273)),
            ),
          ),
          @bridge.add(v_y, v_offset),
          v_z,
          @bridge.value(0.032),
          @bridge.value(0.032),
          @bridge.value(0.38),
        ])
        |> ignore
      }
      @bridge.invoke(v_box.val, [
        v_parent,
        v_steel.val,
        @bridge.add(
          v_x,
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.13)),
          ),
        ),
        @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(0.05))),
        @bridge.add(v_z, @bridge.value(0.3)),
        @bridge.value(0.044),
        @bridge.value(0.084),
        @bridge.value(0.014),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_load_ports.val = @bridge.value((
    v_parent : @bridge.V,
    v_positions : @bridge.V,
  ) => {
    for item_7547 in @bridge.entries(v_positions) {
      let v_x : @bridge.V = item_7547
      @bridge.invoke(v_box.val, [
        v_parent,
        v_dark.val,
        v_x,
        @bridge.value(1.41),
        @bridge.value(0.2),
        @bridge.value(0.61),
        @bridge.value(0.58),
        @bridge.value(0.074),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_parent,
        v_steel.val,
        v_x,
        @bridge.value(1.11),
        @bridge.value(0.48),
        @bridge.value(0.58),
        @bridge.value(0.066),
        @bridge.value(0.48),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_parent,
        v_shell.val,
        v_x,
        @bridge.value(1.174),
        @bridge.value(0.53),
        @bridge.value(0.46),
        @bridge.value(0.057),
        @bridge.value(0.31),
      ])
      |> ignore
      for
        item_7719 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_7719
        @bridge.invoke(v_box.val, [
          v_parent,
          v_steel.val,
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.21)),
            ),
          ),
          @bridge.value(1.19),
          @bridge.value(0.48),
          @bridge.value(0.038),
          @bridge.value(0.026),
          @bridge.value(0.27),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_paint_label.val = @bridge.value((
    v_text : @bridge.V,
    v_sub : @bridge.V,
    v_accent : @bridge.V,
  ) => {
    let v_canvas : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("canvas")],
    )
    @bridge.put(v_canvas, "width", @bridge.value(512)) |> ignore
    @bridge.put(v_canvas, "height", @bridge.value(160)) |> ignore
    let v_ctx : @bridge.V = @bridge.call(v_canvas, "getContext", [
      @bridge.value("2d"),
    ])
    @bridge.put(v_ctx, "fillStyle", @bridge.value("#183746")) |> ignore
    @bridge.call(v_ctx, "fillRect", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(512),
      @bridge.value(160),
    ])
    |> ignore
    @bridge.put(v_ctx, "fillStyle", v_accent) |> ignore
    @bridge.call(v_ctx, "fillRect", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(12),
      @bridge.value(160),
    ])
    |> ignore
    @bridge.put(v_ctx, "fillStyle", @bridge.value("#9ed1d9")) |> ignore
    @bridge.put(v_ctx, "font", @bridge.value("24px monospace")) |> ignore
    @bridge.call(v_ctx, "fillText", [
      v_sub,
      @bridge.value(37),
      @bridge.value(48),
    ])
    |> ignore
    @bridge.put(v_ctx, "fillStyle", @bridge.value("#f3f8f4")) |> ignore
    @bridge.put(v_ctx, "font", @bridge.value("600 54px system-ui")) |> ignore
    @bridge.call(v_ctx, "fillText", [
      v_text,
      @bridge.value(36),
      @bridge.value(119),
    ])
    |> ignore
    let v_texture : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "CanvasTexture"),
      [v_canvas],
    )
    @bridge.put(
      v_texture,
      "colorSpace",
      @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
    )
    |> ignore
    return @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
      [@bridge.object([("map", v_texture)])],
    )
  })
  v_sign.val = @bridge.value((
    v_parent : @bridge.V,
    v_text : @bridge.V,
    v_sub : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
  ) => {
    let v_plate : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "PlaneGeometry"),
          [
            v_width,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width) * @bridge.number(@bridge.value(160)),
                ),
              ) /
              @bridge.number(@bridge.value(512)),
            ),
          ],
        ),
        @bridge.invoke(v_paint_label.val, [v_text, v_sub, v_color]),
      ],
    )
    @bridge.call(@bridge.get(v_plate, "position"), "set", [v_x, v_y, v_z])
    |> ignore
    @bridge.call(v_parent, "add", [v_plate]) |> ignore
    return v_plate
  })
  v_grid_texture.val = @bridge.value(() => {
    let v_canvas : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("canvas")],
    )
    @bridge.put(v_canvas, "width", @bridge.value(128)) |> ignore
    @bridge.put(v_canvas, "height", @bridge.value(128)) |> ignore
    let v_ctx : @bridge.V = @bridge.call(v_canvas, "getContext", [
      @bridge.value("2d"),
    ])
    @bridge.put(v_ctx, "fillStyle", @bridge.value("#d3e2e4")) |> ignore
    @bridge.call(v_ctx, "fillRect", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(128),
      @bridge.value(128),
    ])
    |> ignore
    @bridge.put(v_ctx, "strokeStyle", @bridge.value("#accaCF")) |> ignore
    @bridge.call(v_ctx, "strokeRect", [
      @bridge.value(0.5),
      @bridge.value(0.5),
      @bridge.value(127),
      @bridge.value(127),
    ])
    |> ignore
    {
      let mut v_x : @bridge.V = @bridge.value(12)
      let mut first_8895 = true
      while true {
        if first_8895 {
          first_8895 = false
        } else {
          ({
            v_x = @bridge.add(v_x, @bridge.value(15))
            v_x
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_x, @bridge.value(128), "<")),
          ) {
          break
        }
        let mut v_y : @bridge.V = @bridge.value(12)
        let mut first_8920 = true
        while true {
          if first_8920 {
            first_8920 = false
          } else {
            ({
              v_y = @bridge.add(v_y, @bridge.value(15))
              v_y
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_y, @bridge.value(128), "<")),
            ) {
            break
          }
          @bridge.put(v_ctx, "fillStyle", @bridge.value("#bdd1d6")) |> ignore
          @bridge.call(v_ctx, "fillRect", [
            v_x,
            v_y,
            @bridge.value(2),
            @bridge.value(2),
          ])
          |> ignore
        }
      }
    }
    let v_texture : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "CanvasTexture"),
      [v_canvas],
    )
    @bridge.put(
      v_texture,
      "colorSpace",
      @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
    )
    |> ignore
    @bridge.put(
      v_texture,
      "wrapS",
      @bridge.put(
        v_texture,
        "wrapT",
        @bridge.get(@bridge.get(bindings, "Rend"), "RepeatWrapping"),
      ),
    )
    |> ignore
    @bridge.call(@bridge.get(v_texture, "repeat"), "set", [
      @bridge.value(22),
      @bridge.value(54),
    ])
    |> ignore
    return v_texture
  })
  v_build_wafer.val = @bridge.value((v_parent : @bridge.V) => {
    let v_wafer : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.call(v_parent, "add", [v_wafer]) |> ignore
    @bridge.call(v_wafer, "add", [
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Mesh"), [
        v_wafer_geometry.val,
        v_wafer_surface.val,
      ]),
    ])
    |> ignore
    let v_dies : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "InstancedMesh"),
      [v_box_geometry.val, v_wafer_pattern.val, @bridge.value(37)],
    )
    let v_matrix : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Matrix4"),
      [],
    )
    let mut v_i : @bridge.V = @bridge.value(0)
    {
      let mut v_x : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(3)))
      let mut first_9442 = true
      while true {
        if first_9442 {
          first_9442 = false
        } else {
          ({
            let prior = v_x
            ({
              v_x = @bridge.add(v_x, @bridge.value(1))
              v_x
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_x, @bridge.value(3), "<=")),
          ) {
          break
        }
        let mut v_z : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(3)),
        )
        let mut first_9464 = true
        while true {
          if first_9464 {
            first_9464 = false
          } else {
            ({
              let prior = v_z
              ({
                v_z = @bridge.add(v_z, @bridge.value(1))
                v_z
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_z, @bridge.value(3), "<=")),
            ) {
            break
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.add(
                    @bridge.value(@bridge.number(v_x) * @bridge.number(v_x)),
                    @bridge.value(@bridge.number(v_z) * @bridge.number(v_z)),
                  ),
                  @bridge.value(12),
                  ">",
                ),
              ),
            ) {
            continue
          }
          @bridge.call(
            @bridge.call(v_matrix, "makeScale", [
              @bridge.value(0.071),
              @bridge.value(0.002),
              @bridge.value(0.071),
            ]),
            "setPosition",
            [
              @bridge.value(
                @bridge.number(v_x) * @bridge.number(@bridge.value(0.085)),
              ),
              @bridge.value(0.014),
              @bridge.value(
                @bridge.number(v_z) * @bridge.number(@bridge.value(0.085)),
              ),
            ],
          )
          |> ignore
          @bridge.call(v_dies, "setMatrixAt", [
            {
              let prior = v_i
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
              prior
            },
            v_matrix,
          ])
          |> ignore
        }
      }
    }
    @bridge.call(v_wafer, "add", [v_dies]) |> ignore
    return v_wafer
  })
  v_stocker.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(1.65),
      @bridge.value(-@bridge.number(@bridge.value(1.46))),
      @bridge.value(2.75),
      @bridge.value(2.85),
      @bridge.value(0.12),
    ])
    |> ignore
    for
      item_9766 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.35))),
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(1.35),
        ]),
      ) {
      let v_x : @bridge.V = item_9766
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_steel.val,
        v_x,
        @bridge.value(1.65),
        @bridge.value(-@bridge.number(@bridge.value(0.87))),
        @bridge.value(0.09),
        @bridge.value(2.85),
        @bridge.value(1.3),
      ])
      |> ignore
    }
    for
      item_9845 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.93),
          @bridge.value(1.53),
          @bridge.value(2.13),
          @bridge.value(2.73),
        ]),
      ) {
      let v_y : @bridge.V = item_9845
      for
        item_9887 in @bridge.entries(
          @bridge.list([@bridge.value(0.31), @bridge.value(0.91)]),
        ) {
        let v_x : @bridge.V = item_9887
        @bridge.invoke(v_box.val, [
          v_fixed,
          v_steel.val,
          v_x,
          v_y,
          @bridge.value(-@bridge.number(@bridge.value(0.86))),
          @bridge.value(0.18),
          @bridge.value(0.07),
          @bridge.value(1.18),
        ])
        |> ignore
      }
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_dark.val,
        @bridge.value(0.61),
        @bridge.add(v_y, @bridge.value(0.04)),
        @bridge.value(-@bridge.number(@bridge.value(1.38))),
        @bridge.value(1.38),
        @bridge.value(0.16),
        @bridge.value(0.12),
      ])
      |> ignore
      if @bridge.truth(@bridge.value(@bridge.equal(v_y, @bridge.value(2.13)))) {
        continue
      }
      @bridge.invoke(v_foup.val, [
        v_fixed,
        v_carrier_amber.val,
        @bridge.value(0.61),
        @bridge.add(v_y, @bridge.value(0.27)),
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ])
      |> ignore
    }
    for
      item_10077 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.17))),
          @bridge.value(-@bridge.number(@bridge.value(0.32))),
        ]),
      ) {
      let v_x : @bridge.V = item_10077
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_polished.val,
        v_x,
        @bridge.value(1.83),
        @bridge.value(-@bridge.number(@bridge.value(1.12))),
        @bridge.value(0.042),
        @bridge.value(2.53),
        @bridge.value(0.046),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(-@bridge.number(@bridge.value(0.74))),
      @bridge.value(2.98),
      @bridge.value(-@bridge.number(@bridge.value(1.03))),
      @bridge.value(0.78),
      @bridge.value(0.2),
      @bridge.value(0.22),
    ])
    |> ignore
    let v_lift : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
      @bridge.value(0.92),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
    ])
    @bridge.invoke(v_box.val, [
      v_lift,
      v_accent,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
      @bridge.value(0),
      @bridge.value(0.79),
      @bridge.value(0.12),
      @bridge.value(0.71),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_lift,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.035))),
      @bridge.value(0),
      @bridge.value(1),
      @bridge.value(0.042),
      @bridge.value(0.34),
    ])
    |> ignore
    for
      item_10330 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0.16),
        ]),
      ) {
      let v_z : @bridge.V = item_10330
      @bridge.invoke(v_box.val, [
        v_lift,
        v_dark.val,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.008))),
        v_z,
        @bridge.value(0.81),
        @bridge.value(0.04),
        @bridge.value(0.06),
      ])
      |> ignore
    }
    let v_fork : @bridge.V = @bridge.invoke(v_group_at.val, [v_lift])
    for
      item_10425 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.13))),
          @bridge.value(0.13),
        ]),
      ) {
      let v_z : @bridge.V = item_10425
      @bridge.invoke(v_box.val, [
        v_fork,
        v_polished.val,
        @bridge.value(0.07),
        @bridge.value(0.012),
        v_z,
        @bridge.value(0.61),
        @bridge.value(0.047),
        @bridge.value(0.064),
      ])
      |> ignore
    }
    let v_stored : @bridge.V = @bridge.invoke(v_group_at.val, [v_lift])
    @bridge.invoke(v_foup.val, [
      v_stored,
      v_carrier_amber.val,
      @bridge.value(0),
      @bridge.value(0.27),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_stored,
      v_signal,
      @bridge.value(0),
      @bridge.value(0.31),
      @bridge.value(0.3),
      @bridge.value(0.24),
      @bridge.value(0.035),
      @bridge.value(0.014),
    ])
    |> ignore
    let v_transfer : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
    ])
    @bridge.invoke(v_box.val, [
      v_transfer,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(2.49),
      @bridge.value(0),
      @bridge.value(0.64),
      @bridge.value(0.17),
      @bridge.value(0.63),
    ])
    |> ignore
    let v_belts : @bridge.V = @bridge.invoke(v_group_at.val, [v_transfer])
    for
      item_10733 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.1))),
          @bridge.value(0.1),
        ]),
      ) {
      let v_x : @bridge.V = item_10733
      @bridge.invoke(v_box.val, [
        v_belts,
        v_steel.val,
        v_x,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.023),
        @bridge.value(1),
        @bridge.value(0.046),
      ])
      |> ignore
    }
    @bridge.invoke(v_batch_boxes.val, [v_belts]) |> ignore
    let v_home : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    @bridge.invoke(v_foup.val, [
      v_home,
      v_carrier_amber.val,
      @bridge.value(0.61),
      @bridge.value(2.4),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(1.47))),
      @bridge.value(1.79),
      @bridge.value(-@bridge.number(@bridge.value(0.85))),
      @bridge.value(0.19),
      @bridge.value(2.97),
      @bridge.value(1.47),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(1.46),
      @bridge.value(1.79),
      @bridge.value(-@bridge.number(@bridge.value(0.85))),
      @bridge.value(0.19),
      @bridge.value(2.97),
      @bridge.value(1.47),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(3.32),
      @bridge.value(-@bridge.number(@bridge.value(0.85))),
      @bridge.value(3.12),
      @bridge.value(0.25),
      @bridge.value(1.49),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_glass.val,
      @bridge.value(0),
      @bridge.value(2.1),
      @bridge.value(-@bridge.number(@bridge.value(0.18))),
      @bridge.value(2.73),
      @bridge.value(2.15),
      @bridge.value(0.045),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_accent,
      @bridge.value(0),
      @bridge.value(3.17),
      @bridge.value(-@bridge.number(@bridge.value(0.1))),
      @bridge.value(2.8),
      @bridge.value(0.08),
      @bridge.value(0.08),
    ])
    |> ignore
    @bridge.invoke(v_add_details, [
      @bridge.object([
        ("lift", v_lift),
        ("fork", v_fork),
        ("transfer", v_transfer),
      ]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      _v__sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      let v_traverse : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(1),
        @bridge.value(@bridge.number(v_t) / @bridge.number(@bridge.value(0.63))),
      ])
      let v_withdraw : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_t) - @bridge.number(@bridge.value(0.73)),
            ),
          ) /
          @bridge.number(@bridge.value(0.27)),
        ),
      ])
      let v_dock : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "smoothstep",
        [v_t, @bridge.value(0), @bridge.value(0.77)],
      )
      @bridge.put(
        v_transfer,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(0)))
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_stored, "position"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.value(
            @bridge.number(@bridge.value(0.87)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_dock),
              ),
            ),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      let v_belt_end : @bridge.V = @bridge.add(
        @bridge.value(1.46),
        @bridge.get(@bridge.get(v_stored, "position"), "y"),
      )
      @bridge.put(
        @bridge.get(v_belts, "scale"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.value(2.41)) - @bridge.number(v_belt_end),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_belts, "position"),
        "y",
        @bridge.value(
          @bridge.number(@bridge.add(@bridge.value(2.41), v_belt_end)) *
          @bridge.number(@bridge.value(0.5)),
        ),
      )
      |> ignore
      @bridge.put(
        v_belts,
        "visible",
        @bridge.value(@bridge.compare(v_t, @bridge.value(0.87), "<")),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_fork, "position"),
        "x",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(2)))) {
          @bridge.value(
            @bridge.number(@bridge.value(1.33)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(v_traverse) - @bridge.number(v_withdraw),
              ),
            ),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_stored, "position"),
        "x",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(2)))) {
          @bridge.value(
            @bridge.number(@bridge.value(1.33)) * @bridge.number(v_traverse),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.put(
        v_stored,
        "visible",
        @bridge.alternative(
          @bridge.value(!@bridge.equal(v_step, @bridge.value(2))),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.73), "<")),
        ),
      )
      |> ignore
      @bridge.put(
        v_home,
        "visible",
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.73), ">=")),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_lift, "position"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.value(0.92)
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
          ) {
          @bridge.add(
            @bridge.value(0.92),
            @bridge.value(
              @bridge.number(@bridge.value(1.24)) * @bridge.number(v_t),
            ),
          )
        } else {
          @bridge.value(
            @bridge.number(@bridge.value(2.16)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.05)) * @bridge.number(v_withdraw),
              ),
            ),
          )
        },
      )
      |> ignore
      @bridge.missing
    })
  })
  v_deposition.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    let v_cx : @bridge.V = @bridge.value(0.57)
    let v_cz : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(0.82)))
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      v_cx,
      @bridge.value(1.08),
      v_cz,
      @bridge.value(0.91),
      @bridge.value(0.23),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_cover,
      v_shell.val,
      v_cx,
      @bridge.value(1.75),
      v_cz,
      @bridge.value(0.92),
      @bridge.value(1.15),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_cover,
      v_accent,
      v_cx,
      @bridge.value(2.33),
      v_cz,
      @bridge.value(0.86),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(0.96))),
      @bridge.value(1.65),
      @bridge.value(-@bridge.number(@bridge.value(0.76))),
      @bridge.value(1.12),
      @bridge.value(1.15),
      @bridge.value(1.39),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_slate_blue.val,
      @bridge.value(-@bridge.number(@bridge.value(0.96))),
      @bridge.value(1.89),
      @bridge.value(-@bridge.number(@bridge.value(0.052))),
      @bridge.value(0.86),
      @bridge.value(0.39),
      @bridge.value(0.041),
    ])
    |> ignore
    @bridge.invoke(v_load_ports.val, [
      v_fixed,
      @bridge.list([@bridge.value(-@bridge.number(@bridge.value(0.9)))]),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(0.83))),
      @bridge.value(1.19),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
      @bridge.value(0.82),
      @bridge.value(0.09),
      @bridge.value(0.82),
    ])
    |> ignore
    let v_gate : @bridge.V = @bridge.invoke(v_box.val, [
      @bridge.invoke(v_group_at.val, [v_fixed]),
      v_dark.val,
      @bridge.value(-@bridge.number(@bridge.value(0.37))),
      @bridge.value(1.36),
      @bridge.value(-@bridge.number(@bridge.value(0.73))),
      @bridge.value(0.075),
      @bridge.value(0.25),
      @bridge.value(0.62),
    ])
    let v_offset : @bridge.V = @bridge.value(0.37)
    let v_sites : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(-@bridge.number(v_offset)), v_offset]),
      @bridge.list([v_offset, v_offset]),
      @bridge.list([v_offset, @bridge.value(-@bridge.number(v_offset))]),
      @bridge.list([
        @bridge.value(-@bridge.number(v_offset)),
        @bridge.value(-@bridge.number(v_offset)),
      ]),
    ])
    let v_rotor : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      v_cx,
      @bridge.value(1.16),
      v_cz,
    ])
    @bridge.invoke(v_drum.val, [
      v_rotor,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.19),
      @bridge.value(0.12),
    ])
    |> ignore
    let v_heads : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      v_cx,
      @bridge.value(1.8),
      v_cz,
    ])
    for item_12474 in @bridge.entries(v_sites) {
      let group_12484 : @bridge.V = item_12474
      let v_x : @bridge.V = @bridge.get(group_12484, "0")
      let v_z : @bridge.V = @bridge.get(group_12484, "1")
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_box.val, [
            v_rotor,
            v_steel.val,
            @bridge.value(
              @bridge.number(v_x) * @bridge.number(@bridge.value(0.55)),
            ),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_z) * @bridge.number(@bridge.value(0.55)),
            ),
            @bridge.value(0.63),
            @bridge.value(0.07),
            @bridge.value(0.084),
          ]),
          "rotation",
        ),
        "y",
        @bridge.value(
          -@bridge.number(
            @bridge.call(@bridge.global("Math"), "atan2", [v_z, v_x]),
          ),
        ),
      )
      |> ignore
      @bridge.invoke(v_drum.val, [
        v_rotor,
        v_polished.val,
        v_x,
        @bridge.value(0.052),
        v_z,
        @bridge.value(0.325),
        @bridge.value(0.1),
      ])
      |> ignore
      @bridge.invoke(v_ring.val, [
        v_rotor,
        v_dark.val,
        v_x,
        @bridge.value(0.101),
        v_z,
        @bridge.value(0.293),
      ])
      |> ignore
      @bridge.invoke(v_drum.val, [
        v_heads,
        v_steel.val,
        v_x,
        @bridge.value(0),
        v_z,
        @bridge.value(0.31),
        @bridge.value(0.09),
      ])
      |> ignore
      @bridge.invoke(v_drum.val, [
        v_heads,
        v_polished.val,
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.052))),
        v_z,
        @bridge.value(0.271),
        @bridge.value(0.026),
      ])
      |> ignore
      @bridge.invoke(v_drum.val, [
        v_heads,
        v_steel.val,
        v_x,
        @bridge.value(0.1),
        v_z,
        @bridge.value(0.057),
        @bridge.value(0.17),
      ])
      |> ignore
    }
    let v_glow : @bridge.V = @bridge.invoke(v_drum.val, [
      v_heads,
      @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
        [
          @bridge.object([
            ("color", @bridge.value(8830701)),
            ("transparent", @bridge.value(true)),
            ("opacity", @bridge.value(0.2)),
            ("depthWrite", @bridge.value(false)),
          ]),
        ],
      ),
      @bridge.value(-@bridge.number(v_offset)),
      @bridge.value(-@bridge.number(@bridge.value(0.26))),
      v_offset,
      @bridge.value(0.274),
      @bridge.value(0.35),
    ])
    let v_film : @bridge.V = @bridge.invoke(v_drum.val, [
      v_fixed,
      v_signal,
      v_cx,
      @bridge.value(1.295),
      v_cz,
      @bridge.value(0.3),
      @bridge.value(0.009),
    ])
    @bridge.invoke(v_add_details, [
      @bridge.object([
        ("rotor", v_rotor),
        ("heads", v_heads),
        ("sites", v_sites),
      ]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      v_sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      let v_index_time : @bridge.V = @bridge.value(
        @bridge.number(v_t) * @bridge.number(@bridge.value(3)),
      )
      let v_elapsed : @bridge.V = @bridge.value(
        @bridge.number(v_index_time) -
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "floor", [v_index_time]),
        ),
      )
      let v_index : @bridge.V = @bridge.add(
        @bridge.call(@bridge.global("Math"), "floor", [v_index_time]),
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "smoothstep",
          [v_elapsed, @bridge.value(0.7), @bridge.value(0.99)],
        ),
      )
      @bridge.put(
        @bridge.get(v_rotor, "rotation"),
        "y",
        @bridge.value(
          @bridge.number(
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
              ) {
              v_index
            } else if @bridge.truth(
                @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
              ) {
              @bridge.value(3)
            } else {
              @bridge.value(0)
            },
          ) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
        ),
      )
      |> ignore
      let v_px : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_offset))) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "cos", [
              @bridge.get(@bridge.get(v_rotor, "rotation"), "y"),
            ]),
          ),
        ),
        @bridge.value(
          @bridge.number(v_offset) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sin", [
              @bridge.get(@bridge.get(v_rotor, "rotation"), "y"),
            ]),
          ),
        ),
      )
      let v_pz : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(v_offset) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sin", [
              @bridge.get(@bridge.get(v_rotor, "rotation"), "y"),
            ]),
          ),
        ),
        @bridge.value(
          @bridge.number(v_offset) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "cos", [
              @bridge.get(@bridge.get(v_rotor, "rotation"), "y"),
            ]),
          ),
        ),
      )
      let v_travel : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
        ) {
        v_t
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
        ) {
        @bridge.value(1)
      } else {
        @bridge.value(@bridge.number(@bridge.value(1)) - @bridge.number(v_t))
      }
      @bridge.call(@bridge.get(v_sample, "position"), "set", [
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "lerp",
          [
            @bridge.value(-@bridge.number(@bridge.value(0.83))),
            @bridge.add(v_cx, v_px),
            v_travel,
          ],
        ),
        @bridge.value(1.279),
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "lerp",
          [
            @bridge.value(-@bridge.number(@bridge.value(0.72))),
            @bridge.add(v_cz, v_pz),
            v_travel,
          ],
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_sample, "scale"), "setScalar", [
        @bridge.value(0.9),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_gate, "position"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(1)))) {
          @bridge.value(1.36)
        } else {
          @bridge.value(1.63)
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_heads, "position"),
        "y",
        if @bridge.truth(v_inspection) {
          @bridge.value(1.78)
        } else {
          @bridge.value(1.72)
        },
      )
      |> ignore
      @bridge.put(
        v_glow,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(1)))
        }),
      )
      |> ignore
      @bridge.put(@bridge.get(v_glow, "position"), "x", v_px) |> ignore
      @bridge.put(@bridge.get(v_glow, "position"), "z", v_pz) |> ignore
      @bridge.put(
        v_film,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.compare(v_step, @bridge.value(0), ">"))
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_film, "scale"),
        "y",
        @bridge.add(
          @bridge.value(0.003),
          @bridge.value(
            @bridge.number(@bridge.value(0.02)) *
            @bridge.number(
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
                ) {
                v_t
              } else {
                @bridge.value(1)
              },
            ),
          ),
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(v_film, "position"), "set", [
        @bridge.get(@bridge.get(v_sample, "position"), "x"),
        @bridge.add(
          @bridge.value(1.291),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.get(v_film, "scale"), "y")) /
            @bridge.number(@bridge.value(2)),
          ),
        ),
        @bridge.get(@bridge.get(v_sample, "position"), "z"),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_link.val = @bridge.value((
    v_parent : @bridge.V,
    v_material : @bridge.V,
    v_a : @bridge.V,
    v_b : @bridge.V,
    v_radius : @bridge.V,
  ) => {
    let v_vector : @bridge.V = @bridge.call(
      @bridge.call(v_b, "clone", []),
      "sub",
      [v_a],
    )
    let v_mesh : @bridge.V = @bridge.invoke(v_drum.val, [
      v_parent,
      v_material,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      v_radius,
      @bridge.call(v_vector, "length", []),
    ])
    @bridge.call(
      @bridge.call(@bridge.get(v_mesh, "position"), "copy", [v_a]),
      "lerp",
      [v_b, @bridge.value(0.5)],
    )
    |> ignore
    @bridge.call(@bridge.get(v_mesh, "quaternion"), "setFromUnitVectors", [
      v_vertical.val,
      @bridge.call(v_vector, "normalize", []),
    ])
    |> ignore
    return v_mesh
  })
  v_reflector.val = @bridge.value((
    v_parent : @bridge.V,
    v_point : @bridge.V,
    v_normal : @bridge.V,
    v_radius : @bridge.V,
  ) => {
    let v_face : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_parent,
      @bridge.get(v_point, "x"),
      @bridge.get(v_point, "y"),
      @bridge.get(v_point, "z"),
    ])
    @bridge.call(@bridge.get(v_face, "quaternion"), "setFromUnitVectors", [
      v_vertical.val,
      v_normal,
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_face,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.061))),
      @bridge.value(0),
      v_radius,
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_face,
      v_polished.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.008))),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_radius) * @bridge.number(@bridge.value(0.88)),
      ),
      @bridge.value(0.016),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_face,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_radius) * @bridge.number(@bridge.value(0.95)),
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_lithography.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    _v__signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(0.2),
      @bridge.value(-@bridge.number(@bridge.value(0.74))),
      @bridge.value(5.22),
      @bridge.value(0.39),
      @bridge.value(2.18),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0.69),
      @bridge.value(-@bridge.number(@bridge.value(0.76))),
      @bridge.value(5),
      @bridge.value(0.53),
      @bridge.value(1.99),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(1.05),
      @bridge.value(-@bridge.number(@bridge.value(0.87))),
      @bridge.value(3.22),
      @bridge.value(0.22),
      @bridge.value(1.39),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(1.147),
      @bridge.value(-@bridge.number(@bridge.value(0.84))),
      @bridge.value(2.56),
      @bridge.value(0.043),
      @bridge.value(1.32),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_chamber_wall.val,
      @bridge.value(0),
      @bridge.value(1.92),
      @bridge.value(-@bridge.number(@bridge.value(1.64))),
      @bridge.value(5.18),
      @bridge.value(2.87),
      @bridge.value(0.1),
    ])
    |> ignore
    for
      item_15585 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.49))),
          @bridge.value(2.49),
        ]),
      ) {
      let v_x : @bridge.V = item_15585
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_dark.val,
        v_x,
        @bridge.value(1.87),
        @bridge.value(-@bridge.number(@bridge.value(0.71))),
        @bridge.value(0.13),
        @bridge.value(3.19),
        @bridge.value(1.99),
      ])
      |> ignore
    }
    for
      item_15658 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.49))),
          @bridge.value(-@bridge.number(@bridge.value(1.36))),
          @bridge.value(1.3),
          @bridge.value(2.49),
        ]),
      ) {
      let v_x : @bridge.V = item_15658
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_steel.val,
        v_x,
        @bridge.value(1.91),
        @bridge.value(-@bridge.number(@bridge.value(1.56))),
        @bridge.value(0.09),
        @bridge.value(3.08),
        @bridge.value(0.12),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(3.42),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
      @bridge.value(5.12),
      @bridge.value(0.13),
      @bridge.value(1.91),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0.05),
      @bridge.value(3.25),
      @bridge.value(-@bridge.number(@bridge.value(0.81))),
      @bridge.value(2.44),
      @bridge.value(0.2),
      @bridge.value(1.07),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(1.64))),
      @bridge.value(2.89),
      @bridge.value(-@bridge.number(@bridge.value(1.09))),
      @bridge.value(0.87),
      @bridge.value(0.45),
      @bridge.value(0.66),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_shell.val,
      @bridge.value(1.62),
      @bridge.value(2.99),
      @bridge.value(-@bridge.number(@bridge.value(1.13))),
      @bridge.value(0.82),
      @bridge.value(0.49),
      @bridge.value(0.56),
    ])
    |> ignore
    for
      item_15933 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.78))),
            @bridge.value(2.01),
            @bridge.value(1.52),
            @bridge.value(1.65),
          ]),
          @bridge.list([
            @bridge.value(1.13),
            @bridge.value(2.07),
            @bridge.value(1.68),
            @bridge.value(1.5),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.99))),
            @bridge.value(2.38),
            @bridge.value(0.57),
            @bridge.value(0.55),
          ]),
          @bridge.list([
            @bridge.value(1.91),
            @bridge.value(0.91),
            @bridge.value(0.78),
            @bridge.value(0.52),
          ]),
        ]),
      ) {
      let group_15943 : @bridge.V = item_15933
      let v_x : @bridge.V = @bridge.get(group_15943, "0")
      let v_y : @bridge.V = @bridge.get(group_15943, "1")
      let v_w : @bridge.V = @bridge.get(group_15943, "2")
      let v_h : @bridge.V = @bridge.get(group_15943, "3")
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_chamber_wall.val,
        v_x,
        v_y,
        @bridge.value(-@bridge.number(@bridge.value(1.39))),
        v_w,
        v_h,
        @bridge.value(0.39),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_steel.val,
        v_x,
        @bridge.add(
          v_y,
          @bridge.value(@bridge.number(v_h) / @bridge.number(@bridge.value(2))),
        ),
        @bridge.value(-@bridge.number(@bridge.value(1.19))),
        v_w,
        @bridge.value(0.042),
        @bridge.value(0.038),
      ])
      |> ignore
      for
        item_16142 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_sign : @bridge.V = item_16142
        @bridge.invoke(v_box.val, [
          v_fixed,
          v_steel.val,
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_sign) * @bridge.number(v_w)),
              ) *
              @bridge.number(@bridge.value(0.4)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_y) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_h) * @bridge.number(@bridge.value(0.37)),
              ),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(1.178))),
          @bridge.value(0.05),
          @bridge.value(0.05),
          @bridge.value(0.037),
        ])
        |> ignore
      }
    }
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_16232 = true
      while true {
        if first_16232 {
          first_16232 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(4), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_fixed,
          v_steel.val,
          @bridge.value(2.22),
          @bridge.add(
            @bridge.value(1.53),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.31)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.39))),
          @bridge.value(0.4),
          @bridge.value(0.23),
          @bridge.value(0.62),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_fixed,
          v_shell.val,
          @bridge.value(2.22),
          @bridge.add(
            @bridge.value(1.6),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.31)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.073))),
          @bridge.value(0.37),
          @bridge.value(0.095),
          @bridge.value(0.022),
        ])
        |> ignore
      }
    }
    for
      item_16373 in @bridge.entries(
        @bridge.list([@bridge.value(1.98), @bridge.value(2.08)]),
      ) {
      let v_x : @bridge.V = item_16373
      @bridge.invoke(v_link.val, [
        v_fixed,
        v_polished.val,
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [
            v_x,
            @bridge.value(0.86),
            @bridge.value(-@bridge.number(@bridge.value(0.15))),
          ],
        ),
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [
            v_x,
            @bridge.value(2.43),
            @bridge.value(-@bridge.number(@bridge.value(0.15))),
          ],
        ),
        @bridge.value(0.024),
      ])
      |> ignore
      @bridge.invoke(v_link.val, [
        v_fixed,
        v_polished.val,
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [
            v_x,
            @bridge.value(2.43),
            @bridge.value(-@bridge.number(@bridge.value(0.15))),
          ],
        ),
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [
            v_x,
            @bridge.value(2.61),
            @bridge.value(-@bridge.number(@bridge.value(0.66))),
          ],
        ),
        @bridge.value(0.024),
      ])
      |> ignore
    }
    for
      item_16591 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.9))),
          @bridge.value(-@bridge.number(@bridge.value(0.95))),
          @bridge.value(0),
          @bridge.value(0.95),
          @bridge.value(1.9),
        ]),
      ) {
      let v_x : @bridge.V = item_16591
      @bridge.invoke(v_box.val, [
        v_cover,
        v_shell.val,
        v_x,
        @bridge.value(2.02),
        @bridge.value(0.218),
        @bridge.value(0.925),
        @bridge.value(2.52),
        @bridge.value(0.14),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cover,
        v_steel.val,
        @bridge.add(v_x, @bridge.value(0.31)),
        @bridge.value(1.79),
        @bridge.value(0.299),
        @bridge.value(0.028),
        @bridge.value(0.23),
        @bridge.value(0.04),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cover,
        v_shell.val,
        v_x,
        @bridge.value(0.62),
        @bridge.value(0.218),
        @bridge.value(0.925),
        @bridge.value(0.27),
        @bridge.value(0.14),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_cover,
      v_accent,
      @bridge.value(0.97),
      @bridge.value(3),
      @bridge.value(0.298),
      @bridge.value(1.66),
      @bridge.value(0.09),
      @bridge.value(0.023),
    ])
    |> ignore
    for
      item_16830 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.43))),
          @bridge.value(2.43),
        ]),
      ) {
      let v_x : @bridge.V = item_16830
      @bridge.invoke(v_box.val, [
        v_cover,
        v_shell.val,
        v_x,
        @bridge.value(1.92),
        @bridge.value(-@bridge.number(@bridge.value(0.75))),
        @bridge.value(0.14),
        @bridge.value(2.89),
        @bridge.value(2.02),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(3.5),
      @bridge.value(-@bridge.number(@bridge.value(0.74))),
      @bridge.value(5.1),
      @bridge.value(0.11),
      @bridge.value(1.99),
    ])
    |> ignore
    let v_light_path : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_points : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value(1.85),
          @bridge.value(1.08),
          @bridge.value(-@bridge.number(@bridge.value(0.32))),
        ]),
        @bridge.list([
          @bridge.value(1.93),
          @bridge.value(0.79),
          @bridge.value(-@bridge.number(@bridge.value(0.63))),
        ]),
        @bridge.list([
          @bridge.value(1.57),
          @bridge.value(2.49),
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
        ]),
        @bridge.list([
          @bridge.value(1.05),
          @bridge.value(1.57),
          @bridge.value(-@bridge.number(@bridge.value(0.84))),
        ]),
        @bridge.list([
          @bridge.value(0.85),
          @bridge.value(2.48),
          @bridge.value(-@bridge.number(@bridge.value(0.93))),
        ]),
        @bridge.list([
          @bridge.value(0.48),
          @bridge.value(1.66),
          @bridge.value(-@bridge.number(@bridge.value(0.81))),
        ]),
        @bridge.list([
          @bridge.value(0.05),
          @bridge.value(3),
          @bridge.value(-@bridge.number(@bridge.value(0.72))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
          @bridge.value(1.94),
          @bridge.value(-@bridge.number(@bridge.value(0.8))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.63))),
          @bridge.value(2.47),
          @bridge.value(-@bridge.number(@bridge.value(0.89))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.9))),
          @bridge.value(1.82),
          @bridge.value(-@bridge.number(@bridge.value(0.96))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.23))),
          @bridge.value(2.4),
          @bridge.value(-@bridge.number(@bridge.value(0.97))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.13))),
          @bridge.value(1.38),
          @bridge.value(-@bridge.number(@bridge.value(0.8))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.74))),
          @bridge.value(1.76),
          @bridge.value(-@bridge.number(@bridge.value(0.76))),
        ]),
      ]),
      "map",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_p]),
            ]),
          )
        }),
      ],
    )
    @bridge.call(v_points, "push", [v_euv_exposure.val]) |> ignore
    let v_mask_index : @bridge.V = @bridge.value(6)
    let mut v_mask : @bridge.V = @bridge.missing
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_17351 = true
      while true {
        if first_17351 {
          first_17351 = false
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
        let v_prev : @bridge.V = @bridge.get(
          v_points,
          @bridge.text(
            @bridge.value(
              @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
            ),
          ),
        )
        let v_point : @bridge.V = @bridge.get(v_points, @bridge.text(v_i))
        @bridge.invoke(v_link.val, [
          v_light_path,
          v_euv_volume.val,
          v_prev,
          v_point,
          if @bridge.truth(@bridge.value(@bridge.equal(v_i, @bridge.value(1)))) {
            @bridge.value(0.066)
          } else if @bridge.truth(
              @bridge.value(@bridge.compare(v_i, v_mask_index, "<")),
            ) {
            @bridge.value(0.043)
          } else {
            @bridge.value(0.028)
          },
        ])
        |> ignore
        @bridge.invoke(v_link.val, [
          v_light_path,
          v_euv_purple.val,
          v_prev,
          v_point,
          @bridge.value(0.011),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                v_i,
                @bridge.value(
                  @bridge.number(@bridge.get(v_points, "length")) -
                  @bridge.number(@bridge.value(1)),
                ),
              ),
            ),
          ) {
          continue
        }
        let v_normal : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.call(@bridge.call(v_prev, "clone", []), "sub", [v_point]),
              "normalize",
              [],
            ),
            "add",
            [
              @bridge.call(
                @bridge.call(
                  @bridge.call(
                    @bridge.get(
                      v_points,
                      @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                    ),
                    "clone",
                    [],
                  ),
                  "sub",
                  [v_point],
                ),
                "normalize",
                [],
              ),
            ],
          ),
          "normalize",
          [],
        )
        if @bridge.truth(@bridge.value(@bridge.equal(v_i, v_mask_index))) {
          ({
            v_mask = @bridge.invoke(v_group_at.val, [
              v_fixed,
              @bridge.get(v_point, "x"),
              @bridge.get(v_point, "y"),
              @bridge.get(v_point, "z"),
            ])
            v_mask
          })
          |> ignore
          let v_plate : @bridge.V = @bridge.invoke(v_group_at.val, [v_mask])
          @bridge.call(
            @bridge.get(v_plate, "quaternion"),
            "setFromUnitVectors",
            [v_vertical.val, v_normal],
          )
          |> ignore
          @bridge.invoke(v_box.val, [
            v_plate,
            v_polished.val,
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.02))),
            @bridge.value(0),
            @bridge.value(0.42),
            @bridge.value(0.045),
            @bridge.value(0.47),
          ])
          |> ignore
          let mut v_p : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.value(2)),
          )
          let mut first_17917 = true
          while true {
            if first_17917 {
              first_17917 = false
            } else {
              ({
                let prior = v_p
                ({
                  v_p = @bridge.add(v_p, @bridge.value(1))
                  v_p
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_p, @bridge.value(2), "<=")),
              ) {
              break
            }
            @bridge.invoke(v_box.val, [
              v_plate,
              v_dark.val,
              @bridge.value(
                @bridge.number(v_p) * @bridge.number(@bridge.value(0.056)),
              ),
              @bridge.value(0.007),
              @bridge.value(0),
              @bridge.value(0.027),
              @bridge.value(0.013),
              @bridge.value(
                @bridge.number(@bridge.value(0.25)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "abs", [v_p]),
                    ) *
                    @bridge.number(@bridge.value(0.028)),
                  ),
                ),
              ),
            ])
            |> ignore
          }
        } else {
          let v_back : @bridge.V = @bridge.call(
            @bridge.call(v_point, "clone", []),
            "addScaledVector",
            [v_normal, @bridge.value(-@bridge.number(@bridge.value(0.081)))],
          )
          @bridge.invoke(v_link.val, [
            v_fixed,
            v_steel.val,
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
              [
                @bridge.get(v_back, "x"),
                @bridge.get(v_back, "y"),
                @bridge.value(-@bridge.number(@bridge.value(1.24))),
              ],
            ),
            v_back,
            @bridge.value(0.05),
          ])
          |> ignore
          @bridge.invoke(v_reflector.val, [
            v_fixed,
            v_point,
            v_normal,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_i, @bridge.value(1))),
              ) {
              @bridge.value(0.3)
            } else if @bridge.truth(
                @bridge.value(@bridge.compare(v_i, v_mask_index, "<")),
              ) {
              @bridge.value(0.21)
            } else {
              @bridge.value(0.175)
            },
          ])
          |> ignore
        }
      }
    }
    let v_light_marker : @bridge.V = @bridge.invoke(v_drum.val, [
      v_light_path,
      v_euv_purple.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.029),
      @bridge.value(0.047),
    ])
    let v_light_length : @bridge.V = @bridge.call(
      @bridge.call(v_points, "slice", [@bridge.value(1)]),
      "reduce",
      [
        @bridge.value((v_sum : @bridge.V, v_p : @bridge.V, v_i : @bridge.V) => {
          @bridge.add(
            v_sum,
            @bridge.call(v_p, "distanceTo", [
              @bridge.get(v_points, @bridge.text(v_i)),
            ]),
          )
        }),
        @bridge.value(0),
      ],
    )
    let v_source : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_lamp : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [v_sphere_geometry.val, v_euv_purple.val],
    )
    @bridge.call(@bridge.get(v_lamp, "position"), "copy", [
      @bridge.get(v_points, @bridge.text(@bridge.value(0))),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_lamp, "scale"), "set", [
      @bridge.value(0.071),
      @bridge.value(0.052),
      @bridge.value(0.059),
    ])
    |> ignore
    @bridge.call(v_source, "add", [v_lamp]) |> ignore
    let v_drop : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [v_sphere_geometry.val, v_polished.val],
    )
    @bridge.call(@bridge.get(v_drop, "position"), "set", [
      @bridge.value(1.85),
      @bridge.value(1.08),
      @bridge.value(0.13),
    ])
    |> ignore
    @bridge.call(v_source, "add", [v_drop]) |> ignore
    let v_nozzle : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(1.85),
      @bridge.value(1.08),
      @bridge.value(0.24),
    ])
    let v_nozzle_barrel : @bridge.V = @bridge.invoke(v_drum.val, [
      v_nozzle,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.097),
      @bridge.value(0.23),
    ])
    @bridge.put(
      @bridge.get(v_nozzle_barrel, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    let v_laser_origin : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [
        @bridge.value(2.29),
        @bridge.value(1.22),
        @bridge.value(-@bridge.number(@bridge.value(0.36))),
      ],
    )
    @bridge.invoke(v_link.val, [
      v_fixed,
      v_steel.val,
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
        @bridge.value(2.49),
        @bridge.value(1.29),
        @bridge.value(-@bridge.number(@bridge.value(0.37))),
      ]),
      v_laser_origin,
      @bridge.value(0.09),
    ])
    |> ignore
    let v_source_services : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_delivery : @bridge.V = @bridge.list([
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
        @bridge.value(2.31),
        @bridge.value(0.55),
        @bridge.value(-@bridge.number(@bridge.value(1.26))),
      ]),
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
        @bridge.value(2.31),
        @bridge.value(1.22),
        @bridge.value(-@bridge.number(@bridge.value(1.26))),
      ]),
      v_laser_origin,
    ])
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_19116 = true
      while true {
        if first_19116 {
          first_19116 = false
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
              @bridge.compare(v_i, @bridge.get(v_delivery, "length"), "<"),
            ),
          ) {
          break
        }
        @bridge.invoke(v_link.val, [
          v_source_services,
          v_steel.val,
          @bridge.get(
            v_delivery,
            @bridge.text(
              @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
          @bridge.get(v_delivery, @bridge.text(v_i)),
          @bridge.value(0.069),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_drum.val, [
      v_source_services,
      v_polished.val,
      @bridge.value(2.31),
      @bridge.value(1.23),
      @bridge.value(-@bridge.number(@bridge.value(1.26))),
      @bridge.value(0.106),
      @bridge.value(0.09),
    ])
    |> ignore
    let v_collector_housing : @bridge.V = @bridge.invoke(v_drum.val, [
      v_source_services,
      v_chamber_wall.val,
      @bridge.value(1.93),
      @bridge.value(0.66),
      @bridge.value(-@bridge.number(@bridge.value(0.68))),
      @bridge.value(0.34),
      @bridge.value(0.105),
    ])
    @bridge.put(
      @bridge.get(v_collector_housing, "rotation"),
      "x",
      @bridge.value(0.54),
    )
    |> ignore
    @bridge.put(
      @bridge.get(
        @bridge.invoke(v_ring.val, [
          v_source_services,
          v_polished.val,
          @bridge.value(1.93),
          @bridge.value(0.695),
          @bridge.value(-@bridge.number(@bridge.value(0.64))),
          @bridge.value(0.29),
        ]),
        "rotation",
      ),
      "x",
      @bridge.value(-@bridge.number(@bridge.value(1.03))),
    )
    |> ignore
    for
      item_19455 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.37))),
          @bridge.value(-@bridge.number(@bridge.value(2.19))),
          @bridge.value(-@bridge.number(@bridge.value(2.01))),
        ]),
      ) {
      let v_x : @bridge.V = item_19455
      @bridge.invoke(v_box.val, [
        v_source_services,
        v_steel.val,
        v_x,
        @bridge.value(1.01),
        @bridge.value(-@bridge.number(@bridge.value(1.09))),
        @bridge.value(0.094),
        @bridge.value(0.16),
        @bridge.value(0.61),
      ])
      |> ignore
    }
    let v_pulse : @bridge.V = @bridge.invoke(v_link.val, [
      v_source,
      v_laser_orange.val,
      v_laser_origin,
      @bridge.get(v_points, @bridge.text(@bridge.value(0))),
      @bridge.value(0.016),
    ])
    let v_collected : @bridge.V = @bridge.invoke(v_link.val, [
      v_source,
      v_euv_volume.val,
      @bridge.get(v_points, @bridge.text(@bridge.value(0))),
      @bridge.get(v_points, @bridge.text(@bridge.value(1))),
      @bridge.value(0.067),
    ])
    let v_stage_a : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_stage_b : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(1.67))),
      @bridge.value(1.295),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
    ])
    for item_19759 in @bridge.entries(@bridge.list([v_stage_a, v_stage_b])) {
      let v_stage : @bridge.V = item_19759
      @bridge.invoke(v_box.val, [
        v_stage,
        v_steel.val,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.082))),
        @bridge.value(0),
        @bridge.value(0.83),
        @bridge.value(0.14),
        @bridge.value(0.79),
      ])
      |> ignore
      @bridge.invoke(v_drum.val, [
        v_stage,
        v_dark.val,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.024))),
        @bridge.value(0),
        @bridge.value(0.349),
        @bridge.value(0.05),
      ])
      |> ignore
      @bridge.invoke(v_ring.val, [
        v_stage,
        v_polished.val,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.01))),
        @bridge.value(0),
        @bridge.value(0.345),
      ])
      |> ignore
    }
    let v_next_wafer : @bridge.V = @bridge.invoke(v_build_wafer.val, [v_stage_b])
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(1.68))),
      @bridge.value(1.81),
      @bridge.value(-@bridge.number(@bridge.value(1.05))),
      @bridge.value(0.51),
      @bridge.value(0.25),
      @bridge.value(0.66),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(1.67))),
      @bridge.value(1.64),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
      @bridge.value(0.08),
      @bridge.value(0.3),
    ])
    |> ignore
    let v_alignment : @bridge.V = @bridge.invoke(v_link.val, [
      v_fixed,
      v_laser_orange.val,
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
        @bridge.value(-@bridge.number(@bridge.value(1.67))),
        @bridge.value(1.49),
        @bridge.value(-@bridge.number(@bridge.value(0.65))),
      ]),
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
        @bridge.value(-@bridge.number(@bridge.value(1.67))),
        @bridge.value(1.322),
        @bridge.value(-@bridge.number(@bridge.value(0.65))),
      ]),
      @bridge.value(0.011),
    ])
    let v_metrology_marks : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_stage_b,
      @bridge.value(0),
      @bridge.value(0.018),
      @bridge.value(0),
    ])
    for
      item_20226 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.15))),
          @bridge.value(0.15),
        ]),
      ) {
      let v_x : @bridge.V = item_20226
      for
        item_20252 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.17))),
            @bridge.value(0.17),
          ]),
        ) {
        let v_z : @bridge.V = item_20252
        @bridge.invoke(v_box.val, [
          v_metrology_marks,
          v_laser_orange.val,
          v_x,
          @bridge.value(0),
          v_z,
          @bridge.value(0.068),
          @bridge.value(0.007),
          @bridge.value(0.009),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_metrology_marks,
          v_laser_orange.val,
          v_x,
          @bridge.value(0),
          v_z,
          @bridge.value(0.009),
          @bridge.value(0.007),
          @bridge.value(0.048),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_batch_boxes.val, [v_metrology_marks]) |> ignore
    let v_slit : @bridge.V = @bridge.invoke(v_box.val, [
      @bridge.invoke(v_group_at.val, [v_fixed]),
      v_euv_purple.val,
      @bridge.get(v_euv_exposure.val, "x"),
      @bridge.add(@bridge.get(v_euv_exposure.val, "y"), @bridge.value(0.009)),
      @bridge.get(v_euv_exposure.val, "z"),
      @bridge.value(0.0572),
      @bridge.value(0.012),
      @bridge.value(0.012),
    ])
    let v_airlock : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(2.11))),
      @bridge.value(1.12),
      @bridge.value(0.09),
    ])
    @bridge.invoke(v_box.val, [
      v_airlock,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.54),
      @bridge.value(0.45),
      @bridge.value(0.59),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_airlock,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(0.03),
      @bridge.value(0.304),
      @bridge.value(0.37),
      @bridge.value(0.055),
      @bridge.value(0.018),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(2.17))),
      @bridge.value(0.95),
      @bridge.value(0.5),
      @bridge.value(0.56),
      @bridge.value(0.085),
      @bridge.value(0.56),
    ])
    |> ignore
    let v_handler : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(2.08))),
      @bridge.value(1.42),
      @bridge.value(-@bridge.number(@bridge.value(0.57))),
    ])
    @bridge.invoke(v_drum.val, [
      v_handler,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.19),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_handler,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(0.2),
      @bridge.value(0),
      @bridge.value(0.135),
      @bridge.value(0.38),
    ])
    |> ignore
    let v_upper : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_handler,
      @bridge.value(0),
      @bridge.value(0.39),
      @bridge.value(0),
    ])
    @bridge.invoke(v_box.val, [
      v_upper,
      v_shell.val,
      @bridge.value(0.16),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.35),
      @bridge.value(0.12),
      @bridge.value(0.16),
    ])
    |> ignore
    let v_wrist : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_upper,
      @bridge.value(0.31),
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.invoke(v_drum.val, [
      v_wrist,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.075),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_wrist,
      v_shell.val,
      @bridge.value(0.15),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.33),
      @bridge.value(0.083),
      @bridge.value(0.115),
    ])
    |> ignore
    for
      item_21040 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.055))),
          @bridge.value(0.055),
        ]),
      ) {
      let v_z : @bridge.V = item_21040
      @bridge.invoke(v_box.val, [
        v_wrist,
        v_polished.val,
        @bridge.value(0.34),
        @bridge.value(-@bridge.number(@bridge.value(0.022))),
        v_z,
        @bridge.value(0.15),
        @bridge.value(0.027),
        @bridge.value(0.035),
      ])
      |> ignore
    }
    @bridge.invoke(v_add_details, [
      @bridge.object([
        ("stageA", v_stage_a),
        ("stageB", v_stage_b),
        ("mask", v_mask),
        ("upper", v_upper),
        ("wrist", v_wrist),
        ("points", v_points),
      ]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      v_sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      let v_source_view : @bridge.V = @bridge.and_then(v_inspection, () => {
        @bridge.value(@bridge.equal(v_step, @bridge.value(0)))
      })
      let v_optical_view : @bridge.V = @bridge.and_then(v_inspection, () => {
        @bridge.value(@bridge.equal(v_step, @bridge.value(1)))
      })
      let v_scan_view : @bridge.V = @bridge.and_then(v_inspection, () => {
        @bridge.value(@bridge.equal(v_step, @bridge.value(2)))
      })
      let v_ignition : @bridge.V = @bridge.and_then(
        @bridge.value(@bridge.compare(v_t, @bridge.value(0.62), ">=")),
        () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.79), "<")),
      )
      let v_prepulse : @bridge.V = @bridge.and_then(
        @bridge.value(@bridge.compare(v_t, @bridge.value(0.43), ">=")),
        () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.55), "<")),
      )
      @bridge.put(v_source, "visible", v_source_view) |> ignore
      @bridge.put(v_source_services, "visible", v_inspection) |> ignore
      @bridge.put(
        v_pulse,
        "visible",
        @bridge.alternative(v_ignition, () => v_prepulse),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_pulse, "scale"),
        "x",
        @bridge.put(
          @bridge.get(v_pulse, "scale"),
          "z",
          if @bridge.truth(v_ignition) {
            @bridge.value(0.024)
          } else {
            @bridge.value(0.011)
          },
        ),
      )
      |> ignore
      @bridge.put(v_lamp, "visible", v_ignition) |> ignore
      @bridge.put(v_collected, "visible", v_ignition) |> ignore
      @bridge.put(
        v_drop,
        "visible",
        @bridge.value(@bridge.compare(v_t, @bridge.value(0.62), "<")),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_drop, "position"),
        "z",
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "lerp",
          [
            @bridge.value(0.17),
            @bridge.value(-@bridge.number(@bridge.value(0.32))),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(v_t) / @bridge.number(@bridge.value(0.43)),
              ),
            ]),
          ],
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(v_drop, "scale"), "set", [
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_t, @bridge.value(0.43), ">=")),
          ) {
          @bridge.value(0.051)
        } else {
          @bridge.value(0.034)
        },
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_t, @bridge.value(0.43), ">=")),
          ) {
          @bridge.value(0.01)
        } else {
          @bridge.value(0.034)
        },
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_t, @bridge.value(0.43), ">=")),
          ) {
          @bridge.value(0.051)
        } else {
          @bridge.value(0.034)
        },
      ])
      |> ignore
      @bridge.put(
        v_light_path,
        "visible",
        @bridge.alternative(v_optical_view, () => v_scan_view),
      )
      |> ignore
      @bridge.put(v_light_marker, "visible", v_optical_view) |> ignore
      let v_distance : @bridge.V = @bridge.value(
        @bridge.number(v_t) * @bridge.number(v_light_length),
      )
      let mut v_advanced : @bridge.V = @bridge.value(0)
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_21930 = true
        while true {
          if first_21930 {
            first_21930 = false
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
                    @bridge.number(@bridge.get(v_points, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  "<",
                ),
              ),
            ) {
            break
          }
          let v_a : @bridge.V = @bridge.get(v_points, @bridge.text(v_i))
          let v_b : @bridge.V = @bridge.get(
            v_points,
            @bridge.text(@bridge.add(v_i, @bridge.value(1))),
          )
          let v_length : @bridge.V = @bridge.call(v_a, "distanceTo", [v_b])
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_distance, v_advanced, ">=")),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_distance,
                      @bridge.add(v_advanced, v_length),
                      "<=",
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(
              @bridge.call(@bridge.get(v_light_marker, "position"), "copy", [
                v_a,
              ]),
              "lerp",
              [
                v_b,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_distance) - @bridge.number(v_advanced),
                    ),
                  ) /
                  @bridge.number(v_length),
                ),
              ],
            )
            |> ignore
            break
          }
          ({
            v_advanced = @bridge.add(v_advanced, v_length)
            v_advanced
          })
          |> ignore
        }
      }
      let v_sweep : @bridge.V = if @bridge.truth(v_scan_view) {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.5)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "cos", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_t) *
                                @bridge.number(
                                  @bridge.get(@bridge.global("Math"), "PI"),
                                ),
                              ),
                            ) *
                            @bridge.number(@bridge.value(4)),
                          ),
                        ]),
                      ) *
                      @bridge.number(@bridge.value(0.5)),
                    ),
                  ),
                ),
              ) *
              @bridge.number(@bridge.value(0.094)),
            ),
          ) -
          @bridge.number(@bridge.value(0.047)),
        )
      } else {
        @bridge.value(0)
      }
      @bridge.call(
        @bridge.call(@bridge.get(v_mask, "position"), "copy", [
          @bridge.get(v_points, @bridge.text(v_mask_index)),
        ]),
        "addScaledVector",
        [
          v_scan_axis.val,
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(4)))) *
            @bridge.number(v_sweep),
          ),
        ],
      )
      |> ignore
      @bridge.call(@bridge.get(v_stage_a, "position"), "set", [
        if @bridge.truth(v_inspection) {
          @bridge.get(v_euv_exposure.val, "x")
        } else {
          @bridge.get(@bridge.get(v_sample, "position"), "x")
        },
        @bridge.value(1.295),
        @bridge.add(@bridge.get(v_euv_exposure.val, "z"), v_sweep),
      ])
      |> ignore
      if @bridge.truth(v_inspection) {
        @bridge.call(@bridge.get(v_sample, "position"), "copy", [
          @bridge.get(v_stage_a, "position"),
        ])
        |> ignore
      }
      @bridge.put(
        @bridge.get(v_stage_b, "position"),
        "z",
        @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          if @bridge.truth(v_scan_view) {
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_t) *
                        @bridge.number(
                          @bridge.get(@bridge.global("Math"), "PI"),
                        ),
                      ),
                    ) *
                    @bridge.number(@bridge.value(2)),
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(0.075)),
            )
          } else {
            @bridge.value(0)
          },
        ),
      )
      |> ignore
      @bridge.put(v_next_wafer, "visible", v_inspection) |> ignore
      @bridge.put(v_alignment, "visible", v_scan_view) |> ignore
      @bridge.put(v_metrology_marks, "visible", v_scan_view) |> ignore
      @bridge.put(
        v_slit,
        "visible",
        @bridge.alternative(v_optical_view, () => v_scan_view),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_upper, "rotation"),
        "y",
        if @bridge.truth(v_inspection) {
          @bridge.value(0.64)
        } else {
          @bridge.call(
            @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
            "lerp",
            [
              @bridge.value(0.64),
              @bridge.value(-@bridge.number(@bridge.value(0.32))),
              v_t,
            ],
          )
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_wrist, "rotation"),
        "y",
        if @bridge.truth(v_inspection) {
          @bridge.value(-@bridge.number(@bridge.value(0.82)))
        } else {
          @bridge.call(
            @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
            "lerp",
            [
              @bridge.value(-@bridge.number(@bridge.value(0.82))),
              @bridge.value(0.47),
              v_t,
            ],
          )
        },
      )
      |> ignore
      @bridge.missing
    })
  })
  v_etch.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0.14),
      @bridge.value(0.74),
      @bridge.value(-@bridge.number(@bridge.value(0.78))),
      @bridge.value(2.64),
      @bridge.value(0.93),
      @bridge.value(1.58),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0.67),
      @bridge.value(1.12),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.78),
      @bridge.value(0.21),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_fixed,
      v_accent,
      @bridge.value(0.67),
      @bridge.value(1.22),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.72),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0.67),
      @bridge.value(1.77),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.8),
      @bridge.value(1.04),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_cover,
      v_accent,
      @bridge.value(0.67),
      @bridge.value(2.35),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.85),
      @bridge.value(0.16),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_cover,
      v_steel.val,
      @bridge.value(0.67),
      @bridge.value(2.5),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.32),
      @bridge.value(0.15),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(1.12))),
      @bridge.value(1.83),
      @bridge.value(-@bridge.number(@bridge.value(1.02))),
      @bridge.value(0.7),
      @bridge.value(1.43),
      @bridge.value(0.94),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(1.12))),
      @bridge.value(2.56),
      @bridge.value(-@bridge.number(@bridge.value(1.02))),
      @bridge.value(0.7),
      @bridge.value(0.1),
      @bridge.value(0.94),
    ])
    |> ignore
    for
      item_23282 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.3))),
          @bridge.value(-@bridge.number(@bridge.value(1.07))),
          @bridge.value(-@bridge.number(@bridge.value(0.84))),
        ]),
      ) {
      let v_x : @bridge.V = item_23282
      @bridge.invoke(v_drum.val, [
        v_fixed,
        v_steel.val,
        v_x,
        @bridge.value(1.78),
        @bridge.value(-@bridge.number(@bridge.value(1.16))),
        @bridge.value(0.088),
        @bridge.value(0.99),
      ])
      |> ignore
    }
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_polished.val,
      @bridge.value(0.67),
      @bridge.value(2.15),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.24),
      @bridge.value(0.24),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(-@bridge.number(@bridge.value(0.96))),
      @bridge.value(0.83),
      @bridge.value(-@bridge.number(@bridge.value(0.81))),
      @bridge.value(0.76),
      @bridge.value(0.63),
      @bridge.value(0.73),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_23450 = true
      while true {
        if first_23450 {
          first_23450 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(4), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_fixed,
          v_steel.val,
          @bridge.value(-@bridge.number(@bridge.value(0.96))),
          @bridge.add(
            @bridge.value(0.67),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.11)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
          @bridge.value(0.6),
          @bridge.value(0.038),
          @bridge.value(0.034),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0.67),
      @bridge.value(2.01),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.6),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_fixed,
      v_polished.val,
      @bridge.value(0.67),
      @bridge.value(1.28),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.38),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0.67),
      @bridge.value(1.245),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.353),
      @bridge.value(0.082),
    ])
    |> ignore
    let v_slit_door : @bridge.V = @bridge.invoke(v_box.val, [
      @bridge.invoke(v_group_at.val, [v_fixed]),
      v_chamber_wall.val,
      @bridge.value(-@bridge.number(@bridge.value(0.11))),
      @bridge.value(1.37),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0.09),
      @bridge.value(0.28),
      @bridge.value(0.65),
    ])
    for
      item_23731 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.07))),
          @bridge.value(-@bridge.number(@bridge.value(0.35))),
        ]),
      ) {
      let v_z : @bridge.V = item_23731
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_steel.val,
        @bridge.value(-@bridge.number(@bridge.value(0.11))),
        @bridge.value(1.47),
        v_z,
        @bridge.value(0.105),
        @bridge.value(0.46),
        @bridge.value(0.056),
      ])
      |> ignore
    }
    let v_section : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(0.84))),
      @bridge.value(1.58),
      @bridge.value(0.06),
    ])
    @bridge.invoke(v_box.val, [
      v_section,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.18))),
      @bridge.value(0),
      @bridge.value(1.18),
      @bridge.value(0.19),
      @bridge.value(0.61),
    ])
    |> ignore
    let v_etched_channels : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_section,
    ])
    let v_etched : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.175))),
        @bridge.value(0.175),
      ]),
      "map",
      [
        @bridge.value((v_x : @bridge.V) => {
          @bridge.invoke(v_box.val, [
            v_etched_channels,
            v_accent,
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.016))),
            @bridge.value(0),
            @bridge.value(0.13),
            @bridge.value(0.14),
            @bridge.value(0.6),
          ])
        }),
      ],
    )
    for
      item_24022 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.35))),
          @bridge.value(0),
          @bridge.value(0.35),
        ]),
      ) {
      let v_x : @bridge.V = item_24022
      @bridge.invoke(v_box.val, [
        v_section,
        v_accent,
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.016))),
        @bridge.value(0),
        @bridge.value(0.22),
        @bridge.value(0.14),
        @bridge.value(0.61),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_section,
        v_shell.val,
        v_x,
        @bridge.value(0.079),
        @bridge.value(0),
        @bridge.value(0.22),
        @bridge.value(0.05),
        @bridge.value(0.61),
      ])
      |> ignore
    }
    let v_chamber : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.67),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
    ])
    for
      item_24194 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.18),
          @bridge.value(0.32),
          @bridge.value(0.47),
        ]),
      ) {
      let v_radius : @bridge.V = item_24194
      @bridge.invoke(v_ring.val, [
        v_chamber,
        v_carrier_amber.val,
        @bridge.value(0),
        @bridge.value(2.089),
        @bridge.value(0),
        v_radius,
      ])
      |> ignore
    }
    let v_plasma_mat : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
      [
        @bridge.object([
          ("color", @bridge.value(10846207)),
          ("transparent", @bridge.value(true)),
          ("opacity", @bridge.value(0.21)),
          ("depthWrite", @bridge.value(false)),
        ]),
      ],
    )
    let v_plasma : @bridge.V = @bridge.invoke(v_drum.val, [
      v_chamber,
      v_plasma_mat,
      @bridge.value(0),
      @bridge.value(1.6),
      @bridge.value(0),
      @bridge.value(0.51),
      @bridge.value(0.16),
    ])
    let v_ions : @bridge.V = @bridge.list([])
    for
      item_24459 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.23))),
          @bridge.value(0),
          @bridge.value(0.23),
        ]),
      ) {
      let v_x : @bridge.V = item_24459
      for
        item_24487 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.17))),
            @bridge.value(0.17),
          ]),
        ) {
        let v_z : @bridge.V = item_24487
        @bridge.call(v_ions, "push", [
          @bridge.invoke(v_drum.val, [
            v_chamber,
            v_signal,
            v_x,
            @bridge.value(1.6),
            v_z,
            @bridge.value(0.012),
            @bridge.value(0.064),
          ]),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_batch_boxes.val, [v_section]) |> ignore
    @bridge.invoke(v_add_details, [@bridge.object([("chamber", v_chamber)])])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      _v__sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      @bridge.put(
        @bridge.get(v_slit_door, "position"),
        "y",
        @bridge.add(
          @bridge.value(1.37),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
            ) {
            @bridge.value(
              @bridge.number(@bridge.value(0.31)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                    @bridge.number(
                      @bridge.call(
                        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                        "smoothstep",
                        [v_t, @bridge.value(0), @bridge.value(1)],
                      ),
                    ),
                  ),
                ]),
              ),
            )
          } else {
            @bridge.value(0)
          },
        ),
      )
      |> ignore
      @bridge.put(v_chamber, "visible", v_inspection) |> ignore
      @bridge.put(
        v_plasma,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(1)))
        }),
      )
      |> ignore
      @bridge.put(
        v_plasma_mat,
        "opacity",
        @bridge.add(
          @bridge.value(0.12),
          @bridge.value(
            @bridge.number(@bridge.value(0.11)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(v_t) *
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                ),
              ]),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.call(v_ions, "forEach", [
        @bridge.value((v_ion : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(v_ion, "visible", @bridge.get(v_plasma, "visible"))
          |> ignore
          @bridge.put(
            @bridge.get(v_ion, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(1.79)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.44)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_t) *
                            @bridge.number(@bridge.value(2)),
                          ),
                          @bridge.value(
                            @bridge.number(v_i) *
                            @bridge.number(@bridge.value(0.17)),
                          ),
                        ),
                      ) %
                      @bridge.number(@bridge.value(1)),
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
      @bridge.put(
        v_section,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(2)))
        }),
      )
      |> ignore
      for item_25037 in @bridge.entries(v_etched) {
        let v_strip : @bridge.V = item_25037
        @bridge.put(
          @bridge.get(v_strip, "scale"),
          "y",
          @bridge.value(
            @bridge.number(@bridge.value(0.14)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.117)) * @bridge.number(v_t),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_strip, "position"),
          "y",
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.086))),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.get(v_strip, "scale"), "y")) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        |> ignore
      }
      @bridge.missing
    })
  })
  v_metrology.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0.02),
      @bridge.value(0.86),
      @bridge.value(-@bridge.number(@bridge.value(0.68))),
      @bridge.value(2.56),
      @bridge.value(0.71),
      @bridge.value(1.53),
    ])
    |> ignore
    for
      item_25244 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.03))),
          @bridge.value(1.23),
        ]),
      ) {
      let v_x : @bridge.V = item_25244
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_steel.val,
        v_x,
        @bridge.value(1.68),
        @bridge.value(-@bridge.number(@bridge.value(1.03))),
        @bridge.value(0.16),
        @bridge.value(1.39),
        @bridge.value(0.21),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0.1),
      @bridge.value(2.36),
      @bridge.value(-@bridge.number(@bridge.value(0.98))),
      @bridge.value(2.4),
      @bridge.value(0.18),
      @bridge.value(0.39),
    ])
    |> ignore
    let v_head : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.67),
      @bridge.value(2.04),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
    ])
    @bridge.invoke(v_box.val, [
      v_head,
      v_accent,
      @bridge.value(0),
      @bridge.value(0.106),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(0.31),
      @bridge.value(0.39),
      @bridge.value(0.56),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_head,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(0),
      @bridge.value(0.17),
      @bridge.value(0.24),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_head,
      v_signal,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.27))),
      @bridge.value(0),
      @bridge.value(0.11),
      @bridge.value(0.048),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0.12),
      @bridge.value(2.67),
      @bridge.value(-@bridge.number(@bridge.value(0.82))),
      @bridge.value(2.82),
      @bridge.value(0.93),
      @bridge.value(1.26),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(1.31),
      @bridge.value(1.9),
      @bridge.value(-@bridge.number(@bridge.value(0.69))),
      @bridge.value(0.43),
      @bridge.value(2.36),
      @bridge.value(1.51),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(1.3))),
      @bridge.value(1.63),
      @bridge.value(-@bridge.number(@bridge.value(0.68))),
      @bridge.value(0.34),
      @bridge.value(1.92),
      @bridge.value(1.46),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_dark.val,
      @bridge.value(-@bridge.number(@bridge.value(0.015))),
      @bridge.value(1.72),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(2.2),
      @bridge.value(0.84),
      @bridge.value(0.057),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(0.015))),
      @bridge.value(2.17),
      @bridge.value(-@bridge.number(@bridge.value(0.093))),
      @bridge.value(2.22),
      @bridge.value(0.072),
      @bridge.value(0.055),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_accent,
      @bridge.value(1.3),
      @bridge.value(2.55),
      @bridge.value(0.076),
      @bridge.value(0.25),
      @bridge.value(0.06),
      @bridge.value(0.037),
    ])
    |> ignore
    @bridge.invoke(v_load_ports.val, [
      v_fixed,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.77))),
        @bridge.value(0.77),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_foup.val, [
      v_fixed,
      v_carrier_amber.val,
      @bridge.value(-@bridge.number(@bridge.value(0.77))),
      @bridge.value(1.448),
      @bridge.value(0.48),
    ])
    |> ignore
    let v_stage : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.67),
      @bridge.value(1.238),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
    ])
    @bridge.invoke(v_drum.val, [
      v_stage,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.43),
      @bridge.value(0.089),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_stage,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.091))),
      @bridge.value(0),
      @bridge.value(0.82),
      @bridge.value(0.09),
      @bridge.value(0.77),
    ])
    |> ignore
    let v_target : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_stage,
      @bridge.value(0),
      @bridge.value(0.075),
      @bridge.value(0),
    ])
    @bridge.invoke(v_box.val, [
      v_target,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.216),
      @bridge.value(0.01),
      @bridge.value(0.16),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_26101 = true
      while true {
        if first_26101 {
          first_26101 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(4), "<")),
          ) {
          break
        }
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_i) - @bridge.number(@bridge.value(1.5)),
            ),
          ) *
          @bridge.number(@bridge.value(0.047)),
        )
        @bridge.invoke(v_box.val, [
          v_target,
          v_signal,
          v_x,
          @bridge.value(0.009),
          @bridge.value(-@bridge.number(@bridge.value(0.037))),
          @bridge.value(0.022),
          @bridge.value(0.01),
          @bridge.value(0.067),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_target,
          v_carrier_amber.val,
          @bridge.add(v_x, @bridge.value(0.013)),
          @bridge.value(0.009),
          @bridge.value(0.045),
          @bridge.value(0.022),
          @bridge.value(0.01),
          @bridge.value(0.067),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_batch_boxes.val, [v_target]) |> ignore
    let v_optics : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.67),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
    ])
    let v_incident : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [@bridge.value(0), @bridge.value(1.76), @bridge.value(0)],
    )
    let v_grating : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [@bridge.value(0), @bridge.value(1.32), @bridge.value(0)],
    )
    let v_light : @bridge.V = @bridge.invoke(v_drum.val, [
      v_optics,
      v_signal,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.026),
      @bridge.value(0.031),
    ])
    @bridge.invoke(v_link.val, [
      v_optics,
      v_signal,
      v_incident,
      v_grating,
      @bridge.value(0.014),
    ])
    |> ignore
    let v_receivers : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_direction : @bridge.V) => {
          let v_receiver : @bridge.V = @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [
              @bridge.value(
                @bridge.number(v_direction) *
                @bridge.number(@bridge.value(0.31)),
              ),
              @bridge.value(1.7),
              @bridge.value(0.15),
            ],
          )
          @bridge.put(
            @bridge.get(
              @bridge.invoke(v_box.val, [
                v_optics,
                v_steel.val,
                @bridge.get(v_receiver, "x"),
                @bridge.get(v_receiver, "y"),
                @bridge.get(v_receiver, "z"),
                @bridge.value(0.13),
                @bridge.value(0.19),
                @bridge.value(0.17),
              ]),
              "rotation",
            ),
            "z",
            @bridge.value(
              @bridge.number(v_direction) * @bridge.number(@bridge.value(0.44)),
            ),
          )
          |> ignore
          @bridge.invoke(v_link.val, [
            v_optics,
            v_polished.val,
            v_grating,
            v_receiver,
            @bridge.value(0.012),
          ])
          |> ignore
          return @bridge.object([
            ("receiver", v_receiver),
            (
              "pulse",
              @bridge.invoke(v_drum.val, [
                v_optics,
                v_signal,
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0.021),
                @bridge.value(0.03),
              ]),
            ),
          ])
        }),
      ],
    )
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0.67),
      @bridge.value(1.103),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
      @bridge.value(1.15),
      @bridge.value(0.09),
      @bridge.value(0.84),
    ])
    |> ignore
    let v_spot : @bridge.V = @bridge.invoke(v_drum.val, [
      v_fixed,
      v_signal,
      @bridge.value(0.67),
      @bridge.value(1.315),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
      @bridge.value(0.067),
      @bridge.value(0.012),
    ])
    let v_result : @bridge.V = @bridge.invoke(v_box.val, [
      v_fixed,
      v_signal,
      @bridge.value(1.18),
      @bridge.value(1.51),
      @bridge.value(0.15),
      @bridge.value(0.27),
      @bridge.value(0.12),
      @bridge.value(0.026),
    ])
    @bridge.invoke(v_add_details, [
      @bridge.object([
        ("stage", v_stage),
        ("head", v_head),
        ("optics", v_optics),
      ]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      v_sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      let v_travel : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
        ) {
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.22)))) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
            ),
          ),
        )
      } else {
        @bridge.value(0)
      }
      if @bridge.truth(v_inspection) {
        @bridge.put(
          @bridge.get(v_sample, "position"),
          "x",
          @bridge.add(@bridge.value(0.67), v_travel),
        )
        |> ignore
      } else {
        @bridge.put(
          @bridge.get(v_sample, "position"),
          "x",
          @bridge.add(
            @bridge.get(@bridge.get(v_sample, "position"), "x"),
            v_travel,
          ),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.get(v_stage, "position"),
        "x",
        @bridge.add(@bridge.value(0.67), v_travel),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_stage, "position"),
        "z",
        @bridge.get(@bridge.get(v_sample, "position"), "z"),
      )
      |> ignore
      @bridge.put(v_target, "visible", v_inspection) |> ignore
      @bridge.put(
        v_optics,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(1)))
        }),
      )
      |> ignore
      if @bridge.truth(@bridge.get(v_optics, "visible")) {
        let v_pulse_time : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_t) * @bridge.number(@bridge.value(3)),
            ),
          ) %
          @bridge.number(@bridge.value(1)),
        )
        @bridge.call(
          @bridge.call(@bridge.get(v_light, "position"), "copy", [v_incident]),
          "lerp",
          [
            v_grating,
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(v_pulse_time) /
                @bridge.number(@bridge.value(0.45)),
              ),
            ]),
          ],
        )
        |> ignore
        for item_27479 in @bridge.entries(v_receivers) {
          let group_27489 : @bridge.V = item_27479
          let v_receiver : @bridge.V = @bridge.get(group_27489, "receiver")
          let v_pulse : @bridge.V = @bridge.get(group_27489, "pulse")
          @bridge.put(
            v_pulse,
            "visible",
            @bridge.value(
              @bridge.compare(v_pulse_time, @bridge.value(0.45), ">="),
            ),
          )
          |> ignore
          @bridge.call(
            @bridge.call(@bridge.get(v_pulse, "position"), "copy", [v_grating]),
            "lerp",
            [
              v_receiver,
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_pulse_time) -
                      @bridge.number(@bridge.value(0.45)),
                    ),
                  ) /
                  @bridge.number(@bridge.value(0.55)),
                ),
              ]),
            ],
          )
          |> ignore
        }
      }
      @bridge.put(
        v_spot,
        "visible",
        @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
      )
      |> ignore
      @bridge.call(@bridge.get(v_spot, "scale"), "set", [
        @bridge.add(
          @bridge.value(0.023),
          @bridge.value(
            @bridge.number(@bridge.value(0.038)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(v_t),
                ),
              ]),
            ),
          ),
        ),
        @bridge.value(0.012),
        @bridge.add(
          @bridge.value(0.023),
          @bridge.value(
            @bridge.number(@bridge.value(0.038)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(v_t),
                ),
              ]),
            ),
          ),
        ),
      ])
      |> ignore
      @bridge.put(
        v_result,
        "visible",
        @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_result, "scale"),
        "y",
        @bridge.add(
          @bridge.value(0.045),
          @bridge.value(
            @bridge.number(@bridge.value(0.13)) * @bridge.number(v_t),
          ),
        ),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_prober.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0.12),
      @bridge.value(0.88),
      @bridge.value(-@bridge.number(@bridge.value(0.73))),
      @bridge.value(3.4),
      @bridge.value(0.72),
      @bridge.value(1.6),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(1.54),
      @bridge.value(-@bridge.number(@bridge.value(1.25))),
      @bridge.value(2.8),
      @bridge.value(0.35),
      @bridge.value(0.24),
    ])
    |> ignore
    for
      item_27987 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
          @bridge.value(0.34),
        ]),
      ) {
      let v_x : @bridge.V = item_27987
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_steel.val,
        @bridge.add(@bridge.value(0.67), v_x),
        @bridge.value(1.115),
        @bridge.value(-@bridge.number(@bridge.value(0.67))),
        @bridge.value(0.074),
        @bridge.value(0.05),
        @bridge.value(0.77),
      ])
      |> ignore
    }
    let v_stage : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.67),
      @bridge.value(1.245),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
    ])
    @bridge.invoke(v_drum.val, [
      v_stage,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.45),
      @bridge.value(0.075),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_stage,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(0.04),
      @bridge.value(0),
      @bridge.value(0.42),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_stage,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.11))),
      @bridge.value(0),
      @bridge.value(0.91),
      @bridge.value(0.14),
      @bridge.value(0.77),
    ])
    |> ignore
    let v_head : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.67),
      @bridge.value(1.65),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
    ])
    @bridge.invoke(v_box.val, [
      v_head,
      v_accent,
      @bridge.value(0),
      @bridge.value(0.17),
      @bridge.value(-@bridge.number(@bridge.value(0.2))),
      @bridge.value(0.95),
      @bridge.value(0.28),
      @bridge.value(0.71),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_head,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.025))),
      @bridge.value(0),
      @bridge.value(0.39),
    ])
    |> ignore
    let v_probes : @bridge.V = @bridge.invoke(v_group_at.val, [v_head])
    for
      item_28367 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.07))),
          @bridge.value(0.07),
        ]),
      ) {
      let v_z : @bridge.V = item_28367
      for
        item_28393 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.115))),
            @bridge.value(-@bridge.number(@bridge.value(0.035))),
            @bridge.value(0.035),
            @bridge.value(0.115),
          ]),
        ) {
        let v_x : @bridge.V = item_28393
        let v_pin : @bridge.V = @bridge.invoke(v_box.val, [
          v_probes,
          v_polished.val,
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.105))),
          v_z,
          @bridge.value(0.014),
          @bridge.value(0.186),
          @bridge.value(0.016),
        ])
        @bridge.put(
          @bridge.get(v_pin, "rotation"),
          "z",
          @bridge.value(
            @bridge.number(v_x) * @bridge.number(@bridge.value(1.3)),
          ),
        )
        |> ignore
      }
    }
    @bridge.invoke(v_batch_boxes.val, [v_probes]) |> ignore
    let v_signal_path : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_signal_nodes : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.18))),
          @bridge.value(1.63),
          @bridge.value(-@bridge.number(@bridge.value(0.41))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.18))),
          @bridge.value(1.95),
          @bridge.value(-@bridge.number(@bridge.value(1.14))),
        ]),
        @bridge.list([
          @bridge.value(0.67),
          @bridge.value(1.95),
          @bridge.value(-@bridge.number(@bridge.value(1.14))),
        ]),
        @bridge.list([
          @bridge.value(0.67),
          @bridge.value(1.7),
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
        ]),
      ]),
      "map",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_p]),
            ]),
          )
        }),
      ],
    )
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_28708 = true
      while true {
        if first_28708 {
          first_28708 = false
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
              @bridge.compare(v_i, @bridge.get(v_signal_nodes, "length"), "<"),
            ),
          ) {
          break
        }
        @bridge.invoke(v_link.val, [
          v_signal_path,
          v_signal,
          @bridge.get(
            v_signal_nodes,
            @bridge.text(
              @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
          @bridge.get(v_signal_nodes, @bridge.text(v_i)),
          @bridge.value(0.016),
        ])
        |> ignore
      }
    }
    let v_pulse : @bridge.V = @bridge.invoke(v_drum.val, [
      v_signal_path,
      v_signal,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.037),
      @bridge.value(0.067),
    ])
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(1.65),
      @bridge.value(-@bridge.number(@bridge.value(0.76))),
      @bridge.value(3.3),
      @bridge.value(0.3),
      @bridge.value(1.38),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(1.04))),
      @bridge.value(1.84),
      @bridge.value(-@bridge.number(@bridge.value(1.07))),
      @bridge.value(1.09),
      @bridge.value(0.56),
      @bridge.value(0.78),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0.74),
      @bridge.value(1.85),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(1.45),
      @bridge.value(0.3),
      @bridge.value(1.56),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_slate_blue.val,
      @bridge.value(0.74),
      @bridge.value(1.985),
      @bridge.value(-@bridge.number(@bridge.value(0.63))),
      @bridge.value(1.06),
      @bridge.value(0.04),
      @bridge.value(0.78),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_steel.val,
      @bridge.value(0.74),
      @bridge.value(1.47),
      @bridge.value(0.07),
      @bridge.value(1.44),
      @bridge.value(0.2),
      @bridge.value(0.052),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(1.19))),
      @bridge.value(1.48),
      @bridge.value(-@bridge.number(@bridge.value(0.51))),
      @bridge.value(0.47),
      @bridge.value(0.29),
      @bridge.value(0.55),
    ])
    |> ignore
    let v_meter : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(1.19))),
      @bridge.value(1.67),
      @bridge.value(-@bridge.number(@bridge.value(0.25))),
    ])
    let v_bars : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(0.11),
        @bridge.value(0.18),
        @bridge.value(0.25),
        @bridge.value(0.17),
      ]),
      "map",
      [
        @bridge.value((v_height : @bridge.V, v_i : @bridge.V) => {
          @bridge.invoke(v_box.val, [
            v_meter,
            v_signal,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) - @bridge.number(@bridge.value(1.5)),
                ),
              ) *
              @bridge.number(@bridge.value(0.08)),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.02))),
            @bridge.value(0),
            @bridge.value(0.048),
            v_height,
            @bridge.value(0.017),
          ])
        }),
      ],
    )
    @bridge.invoke(v_add_details, [
      @bridge.object([("stage", v_stage), ("head", v_head)]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      v_sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      let v_lift : @bridge.V = @bridge.value(
        @bridge.number(@bridge.value(0.146)) *
        @bridge.number(
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
            ) {
            v_t
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(0)
          },
        ),
      )
      let v_shift : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
        ) {
        @bridge.value(
          @bridge.number(@bridge.value(0.12)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
            ),
          ),
        )
      } else {
        @bridge.value(0)
      }
      @bridge.put(
        @bridge.get(v_stage, "position"),
        "y",
        @bridge.add(@bridge.value(1.245), v_lift),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_stage, "position"),
        "z",
        @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          v_shift,
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sample, "position"),
        "y",
        @bridge.add(@bridge.value(1.295), v_lift),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sample, "position"),
        "z",
        @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          v_shift,
        ),
      )
      |> ignore
      @bridge.put(
        v_signal_path,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(2)))
        }),
      )
      |> ignore
      let v_progress : @bridge.V = @bridge.value(
        @bridge.number(v_t) * @bridge.number(@bridge.value(3)),
      )
      let v_segment : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(2),
        @bridge.call(@bridge.global("Math"), "floor", [v_progress]),
      ])
      @bridge.call(
        @bridge.call(@bridge.get(v_pulse, "position"), "copy", [
          @bridge.get(v_signal_nodes, @bridge.text(v_segment)),
        ]),
        "lerp",
        [
          @bridge.get(
            v_signal_nodes,
            @bridge.text(@bridge.add(v_segment, @bridge.value(1))),
          ),
          @bridge.value(@bridge.number(v_progress) - @bridge.number(v_segment)),
        ],
      )
      |> ignore
      @bridge.put(
        v_meter,
        "visible",
        @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
      )
      |> ignore
      @bridge.call(v_bars, "forEach", [
        @bridge.value((v_bar : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(
            @bridge.get(v_bar, "scale"),
            "y",
            @bridge.add(
              @bridge.value(0.1),
              @bridge.value(
                @bridge.number(@bridge.value(0.12)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.call(@bridge.global("Math"), "sin", [
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_t) *
                          @bridge.number(@bridge.value(6.28)),
                        ),
                        v_i,
                      ),
                    ]),
                  ]),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_clean_tool.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    let v_cup : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.62),
      @bridge.value(1.23),
      @bridge.value(-@bridge.number(@bridge.value(0.7))),
    ])
    @bridge.invoke(v_drum.val, [
      v_cup,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.52),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_cup,
      v_polished.val,
      @bridge.value(0),
      @bridge.value(0.095),
      @bridge.value(0),
      @bridge.value(0.46),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_cup,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(0.042),
      @bridge.value(0),
      @bridge.value(0.345),
      @bridge.value(0.05),
    ])
    |> ignore
    let v_details : @bridge.V = @bridge.invoke(v_group_at.val, [v_cup])
    @bridge.invoke(v_drum.val, [
      v_details,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.185))),
      @bridge.value(0),
      @bridge.value(0.154),
      @bridge.value(0.3),
    ])
    |> ignore
    let v_drain : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [
        @bridge.value(0.45),
        @bridge.value(-@bridge.number(@bridge.value(0.035))),
        @bridge.value(0),
      ],
    )
    @bridge.invoke(v_link.val, [
      v_details,
      v_steel.val,
      v_drain,
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
        @bridge.value(0.46),
        @bridge.value(-@bridge.number(@bridge.value(0.29))),
        @bridge.value(0),
      ]),
      @bridge.value(0.041),
    ])
    |> ignore
    @bridge.invoke(v_link.val, [
      v_details,
      v_steel.val,
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
        @bridge.value(0.46),
        @bridge.value(-@bridge.number(@bridge.value(0.29))),
        @bridge.value(0),
      ]),
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Vector3"), [
        @bridge.value(0.63),
        @bridge.value(-@bridge.number(@bridge.value(0.34))),
        @bridge.value(0.16),
      ]),
      @bridge.value(0.041),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_30383 = true
      while true {
        if first_30383 {
          first_30383 = false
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
        @bridge.invoke(v_box.val, [
          v_details,
          v_polished.val,
          @bridge.value(
            @bridge.number(@bridge.value(0.353)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
          ),
          @bridge.value(0.095),
          @bridge.value(
            @bridge.number(@bridge.value(0.353)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
          @bridge.value(0.033),
          @bridge.value(0.039),
          @bridge.value(0.031),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_batch_boxes.val, [v_details]) |> ignore
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(0.66))),
      @bridge.value(1.14),
      @bridge.value(-@bridge.number(@bridge.value(0.7))),
      @bridge.value(0.43),
      @bridge.value(0.12),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_fixed,
      v_polished.val,
      @bridge.value(-@bridge.number(@bridge.value(0.66))),
      @bridge.value(1.24),
      @bridge.value(-@bridge.number(@bridge.value(0.7))),
      @bridge.value(0.41),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(-@bridge.number(@bridge.value(0.66))),
      @bridge.value(1.214),
      @bridge.value(-@bridge.number(@bridge.value(0.7))),
      @bridge.value(0.325),
      @bridge.value(0.072),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(1.14),
      @bridge.value(-@bridge.number(@bridge.value(1.37))),
      @bridge.value(2.5),
      @bridge.value(0.075),
      @bridge.value(0.18),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(1.21),
      @bridge.value(-@bridge.number(@bridge.value(0.39))),
      @bridge.value(1.76),
      @bridge.value(0.07),
      @bridge.value(0.16),
    ])
    |> ignore
    @bridge.invoke(v_load_ports.val, [
      v_fixed,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.77))),
        @bridge.value(0.77),
      ]),
    ])
    |> ignore
    for
      item_30800 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.44))),
          @bridge.value(1.42),
        ]),
      ) {
      let v_x : @bridge.V = item_30800
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_steel.val,
        v_x,
        @bridge.value(1.77),
        @bridge.value(-@bridge.number(@bridge.value(0.99))),
        @bridge.value(0.13),
        @bridge.value(1.41),
        @bridge.value(0.14),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_accent,
      @bridge.value(0),
      @bridge.value(2.45),
      @bridge.value(-@bridge.number(@bridge.value(1.03))),
      @bridge.value(3.1),
      @bridge.value(0.16),
      @bridge.value(0.37),
    ])
    |> ignore
    let v_nozzle : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.62),
      @bridge.value(1.68),
      @bridge.value(-@bridge.number(@bridge.value(1.29))),
    ])
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0.62),
      @bridge.value(1.52),
      @bridge.value(-@bridge.number(@bridge.value(1.29))),
      @bridge.value(0.097),
      @bridge.value(0.32),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_nozzle,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.29),
      @bridge.value(0.07),
      @bridge.value(0.08),
      @bridge.value(0.61),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_nozzle,
      v_polished.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.048))),
      @bridge.value(0.59),
      @bridge.value(0.05),
      @bridge.value(0.11),
    ])
    |> ignore
    let v_stream : @bridge.V = @bridge.invoke(v_drum.val, [
      v_nozzle,
      v_signal,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.215))),
      @bridge.value(0.59),
      @bridge.value(0.014),
      @bridge.value(0.27),
    ])
    let v_spray : @bridge.V = @bridge.invoke(v_ring.val, [
      v_cup,
      v_signal,
      @bridge.value(0),
      @bridge.value(0.091),
      @bridge.value(0),
      @bridge.value(0.43),
    ])
    let v_runoff : @bridge.V = @bridge.invoke(v_group_at.val, [v_cup])
    let v_drops : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(10))]),
      @bridge.value(() => {
        @bridge.invoke(v_box.val, [
          v_runoff,
          v_signal,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.04),
          @bridge.value(0.014),
          @bridge.value(0.021),
        ])
      }),
    ])
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(2.47),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
      @bridge.value(3.35),
      @bridge.value(0.22),
      @bridge.value(1.59),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_slate_blue.val,
      @bridge.value(-@bridge.number(@bridge.value(0.68))),
      @bridge.value(1.83),
      @bridge.value(0.14),
      @bridge.value(1.25),
      @bridge.value(1.03),
      @bridge.value(0.075),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_slate_blue.val,
      @bridge.value(0.68),
      @bridge.value(1.83),
      @bridge.value(0.14),
      @bridge.value(1.25),
      @bridge.value(1.03),
      @bridge.value(0.075),
    ])
    |> ignore
    for
      item_31461 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.65))),
          @bridge.value(0.65),
        ]),
      ) {
      let v_x : @bridge.V = item_31461
      @bridge.invoke(v_box.val, [
        v_cover,
        v_steel.val,
        @bridge.add(v_x, @bridge.value(0.37)),
        @bridge.value(1.82),
        @bridge.value(0.186),
        @bridge.value(0.035),
        @bridge.value(0.31),
        @bridge.value(0.03),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_cover,
      v_accent,
      @bridge.value(0),
      @bridge.value(2.28),
      @bridge.value(0.19),
      @bridge.value(2.86),
      @bridge.value(0.07),
      @bridge.value(0.052),
    ])
    |> ignore
    for
      item_31582 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.52))),
          @bridge.value(1.52),
        ]),
      ) {
      let v_x : @bridge.V = item_31582
      @bridge.invoke(v_box.val, [
        v_cover,
        v_shell.val,
        v_x,
        @bridge.value(1.78),
        @bridge.value(-@bridge.number(@bridge.value(0.63))),
        @bridge.value(0.32),
        @bridge.value(1.5),
        @bridge.value(1.5),
      ])
      |> ignore
    }
    @bridge.invoke(v_add_details, [
      @bridge.object([("cup", v_cup), ("nozzle", v_nozzle)]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      v_sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      @bridge.put(v_details, "visible", v_inspection) |> ignore
      let v_rinsing : @bridge.V = @bridge.and_then(
        @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
        () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.58), "<")),
      )
      let v_wet : @bridge.V = @bridge.alternative(
        @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
        () => v_rinsing,
      )
      @bridge.put(
        @bridge.get(v_nozzle, "rotation"),
        "y",
        if @bridge.truth(v_wet) {
          @bridge.value(
            @bridge.number(@bridge.value(0.29)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_t) *
                      @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                    ),
                  ) *
                  @bridge.number(@bridge.value(2)),
                ),
              ]),
            ),
          )
        } else {
          @bridge.value(0.69)
        },
      )
      |> ignore
      @bridge.put(v_stream, "visible", v_wet) |> ignore
      @bridge.put(v_spray, "visible", v_wet) |> ignore
      @bridge.call(@bridge.get(v_spray, "scale"), "setScalar", [
        @bridge.add(
          @bridge.value(0.28),
          @bridge.value(
            @bridge.number(@bridge.value(0.16)) * @bridge.number(v_t),
          ),
        ),
      ])
      |> ignore
      @bridge.put(
        v_runoff,
        "visible",
        @bridge.and_then(v_inspection, () => v_wet),
      )
      |> ignore
      @bridge.call(v_drops, "forEach", [
        @bridge.value((v_drop : @bridge.V, v_i : @bridge.V) => {
          let v_age : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_t) * @bridge.number(@bridge.value(3)),
                ),
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.21)),
                ),
              ),
            ) %
            @bridge.number(@bridge.value(1)),
          )
          let v_angle : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(2.4)),
            ),
            @bridge.value(
              @bridge.number(v_t) * @bridge.number(@bridge.value(4)),
            ),
          )
          let v_radius : @bridge.V = @bridge.add(
            @bridge.value(0.31),
            @bridge.value(
              @bridge.number(v_age) * @bridge.number(@bridge.value(0.145)),
            ),
          )
          @bridge.call(@bridge.get(v_drop, "position"), "set", [
            @bridge.value(
              @bridge.number(v_radius) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.087)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.053)) * @bridge.number(v_age),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_radius) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
              ),
            ),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_drop, "rotation"),
            "y",
            @bridge.value(-@bridge.number(v_angle)),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_sample, "rotation"),
        "y",
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_step, @bridge.value(0), ">")),
          ) {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_t) *
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
              ),
            ) *
            @bridge.number(@bridge.value(8)),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.missing
    })
  })
  v_track.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    let v_heat : @bridge.V = @bridge.invoke(v_lit.val, [@bridge.value(13269330)])
    let v_pockets : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.78))),
        @bridge.value(-@bridge.number(@bridge.value(0.65))),
      ]),
      @bridge.list([
        @bridge.value(0.3),
        @bridge.value(-@bridge.number(@bridge.value(0.91))),
      ]),
      @bridge.list([
        @bridge.value(0.95),
        @bridge.value(-@bridge.number(@bridge.value(0.65))),
      ]),
    ])
    for item_32421 in @bridge.entries(v_pockets) {
      let group_32431 : @bridge.V = item_32421
      let v_x : @bridge.V = @bridge.get(group_32431, "0")
      let v_z : @bridge.V = @bridge.get(group_32431, "1")
      @bridge.invoke(v_drum.val, [
        v_fixed,
        v_dark.val,
        v_x,
        @bridge.value(1.13),
        v_z,
        @bridge.value(0.45),
        @bridge.value(0.18),
      ])
      |> ignore
      @bridge.invoke(v_ring.val, [
        v_fixed,
        v_steel.val,
        v_x,
        @bridge.value(1.23),
        v_z,
        @bridge.value(0.39),
      ])
      |> ignore
    }
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_heat,
      @bridge.value(0.3),
      @bridge.value(1.25),
      @bridge.value(-@bridge.number(@bridge.value(0.91))),
      @bridge.value(0.35),
      @bridge.value(0.032),
    ])
    |> ignore
    for
      item_32574 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.63))),
          @bridge.value(0.47),
        ]),
      ) {
      let v_x : @bridge.V = item_32574
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_steel.val,
        v_x,
        @bridge.value(1.96),
        @bridge.value(-@bridge.number(@bridge.value(1.24))),
        @bridge.value(1.02),
        @bridge.value(0.88),
        @bridge.value(0.1),
      ])
      |> ignore
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_32654 = true
      while true {
        if first_32654 {
          first_32654 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(4), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_fixed,
          v_steel.val,
          v_x,
          @bridge.add(
            @bridge.value(1.68),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.2)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(1.12))),
          @bridge.value(0.93),
          @bridge.value(0.074),
          @bridge.value(0.47),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_fixed,
          v_dark.val,
          v_x,
          @bridge.add(
            @bridge.value(1.73),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.2)),
            ),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.87))),
          @bridge.value(0.83),
          @bridge.value(0.064),
          @bridge.value(0.028),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_slate_blue.val,
      @bridge.value(1.34),
      @bridge.value(1.44),
      @bridge.value(-@bridge.number(@bridge.value(1.13))),
      @bridge.value(0.17),
      @bridge.value(0.65),
      @bridge.value(0.9),
    ])
    |> ignore
    @bridge.invoke(v_load_ports.val, [
      v_fixed,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.77))),
        @bridge.value(0.77),
      ]),
    ])
    |> ignore
    let v_transfer : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    @bridge.invoke(v_box.val, [
      v_transfer,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(1.1),
      @bridge.value(-@bridge.number(@bridge.value(0.22))),
      @bridge.value(2.63),
      @bridge.value(0.09),
      @bridge.value(0.15),
    ])
    |> ignore
    for
      item_32963 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.277))),
          @bridge.value(-@bridge.number(@bridge.value(0.166))),
        ]),
      ) {
      let v_z : @bridge.V = item_32963
      @bridge.invoke(v_box.val, [
        v_transfer,
        v_polished.val,
        @bridge.value(0),
        @bridge.value(1.155),
        v_z,
        @bridge.value(2.61),
        @bridge.value(0.042),
        @bridge.value(0.034),
      ])
      |> ignore
    }
    let v_shuttle : @bridge.V = @bridge.invoke(v_group_at.val, [v_transfer])
    @bridge.invoke(v_box.val, [
      v_shuttle,
      v_slate_blue.val,
      @bridge.value(0),
      @bridge.value(1.22),
      @bridge.value(-@bridge.number(@bridge.value(0.22))),
      @bridge.value(0.36),
      @bridge.value(0.125),
      @bridge.value(0.23),
    ])
    |> ignore
    for
      item_33129 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.07))),
          @bridge.value(0.07),
        ]),
      ) {
      let v_x : @bridge.V = item_33129
      @bridge.invoke(v_box.val, [
        v_shuttle,
        v_steel.val,
        v_x,
        @bridge.value(1.301),
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
        @bridge.value(0.029),
        @bridge.value(0.026),
        @bridge.value(0.48),
      ])
      |> ignore
    }
    @bridge.invoke(v_batch_boxes.val, [v_shuttle]) |> ignore
    let v_applicator : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    @bridge.invoke(v_box.val, [
      v_applicator,
      v_accent,
      @bridge.value(0),
      @bridge.value(1.59),
      @bridge.value(-@bridge.number(@bridge.value(0.98))),
      @bridge.value(0.095),
      @bridge.value(0.074),
      @bridge.value(0.54),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_applicator,
      v_signal,
      @bridge.value(0),
      @bridge.value(1.42),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
      @bridge.value(0.02),
      @bridge.value(0.25),
    ])
    |> ignore
    let v_film : @bridge.V = @bridge.invoke(v_drum.val, [
      v_fixed,
      v_signal,
      @bridge.value(0),
      @bridge.value(1.313),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
      @bridge.value(0.32),
      @bridge.value(0.014),
    ])
    let v_head : @bridge.V = @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0.3),
      @bridge.value(1.64),
      @bridge.value(-@bridge.number(@bridge.value(0.91))),
      @bridge.value(0.388),
      @bridge.value(0.14),
    ])
    let v_resist : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.95),
      @bridge.value(1.316),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
    ])
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_33517 = true
      while true {
        if first_33517 {
          first_33517 = false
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
        @bridge.invoke(v_box.val, [
          v_resist,
          v_accent,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(2)),
              ),
            ) *
            @bridge.number(@bridge.value(0.097)),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.052),
          @bridge.value(0.015),
          @bridge.value(
            @bridge.number(@bridge.value(0.49)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(v_i) - @bridge.number(@bridge.value(2)),
                    ),
                  ]),
                ) *
                @bridge.number(@bridge.value(0.079)),
              ),
            ),
          ),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_batch_boxes.val, [v_resist]) |> ignore
    let v_rinse_ring : @bridge.V = @bridge.invoke(v_ring.val, [
      v_fixed,
      v_signal,
      @bridge.value(0.95),
      @bridge.value(1.295),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
      @bridge.value(0.4),
    ])
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(2.46),
      @bridge.value(-@bridge.number(@bridge.value(0.7))),
      @bridge.value(3.4),
      @bridge.value(0.28),
      @bridge.value(1.63),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_accent,
      @bridge.value(0),
      @bridge.value(2.25),
      @bridge.value(0.13),
      @bridge.value(3.13),
      @bridge.value(0.085),
      @bridge.value(0.044),
    ])
    |> ignore
    for
      item_33779 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.6))),
          @bridge.value(0.6),
        ]),
      ) {
      let v_x : @bridge.V = item_33779
      @bridge.invoke(v_box.val, [
        v_cover,
        v_shell.val,
        v_x,
        @bridge.value(1.8),
        @bridge.value(0.12),
        @bridge.value(1.11),
        @bridge.value(0.93),
        @bridge.value(0.053),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cover,
        v_slate_blue.val,
        v_x,
        @bridge.value(1.88),
        @bridge.value(0.152),
        @bridge.value(0.91),
        @bridge.value(0.29),
        @bridge.value(0.038),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cover,
        v_steel.val,
        v_x,
        @bridge.value(1.68),
        @bridge.value(0.153),
        @bridge.value(0.48),
        @bridge.value(0.042),
        @bridge.value(0.028),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(1.51))),
      @bridge.value(1.84),
      @bridge.value(-@bridge.number(@bridge.value(0.64))),
      @bridge.value(0.4),
      @bridge.value(1.53),
      @bridge.value(1.54),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(1.51),
      @bridge.value(1.84),
      @bridge.value(-@bridge.number(@bridge.value(0.64))),
      @bridge.value(0.4),
      @bridge.value(1.53),
      @bridge.value(1.54),
    ])
    |> ignore
    @bridge.invoke(v_add_details, [
      @bridge.object([("shuttle", v_shuttle), ("applicator", v_applicator)]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      v_sample : @bridge.V,
      v_inspection : @bridge.V,
      v_operation : @bridge.V,
    ) => {
      let v_process : @bridge.V = if @bridge.truth(v_inspection) {
        v_step
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_operation, @bridge.value("develop"))),
        ) {
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.value(1)
        } else {
          @bridge.value(2)
        }
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
        ) {
        @bridge.value(1)
      } else {
        @bridge.value(0)
      }
      let group_34236 : @bridge.V = @bridge.get(
        v_pockets,
        @bridge.text(v_process),
      )
      let v_x : @bridge.V = @bridge.get(group_34236, "0")
      let v_z : @bridge.V = @bridge.get(group_34236, "1")
      let v_previous : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_process, @bridge.value(0))),
        ) {
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.16))),
          @bridge.value(-@bridge.number(@bridge.value(0.36))),
        ])
      } else {
        @bridge.get(
          v_pockets,
          @bridge.text(
            @bridge.value(
              @bridge.number(v_process) - @bridge.number(@bridge.value(1)),
            ),
          ),
        )
      }
      let v_transfer_end : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_process, @bridge.value(2))),
        ) {
        @bridge.value(0.28)
      } else {
        @bridge.value(0.32)
      }
      let v_travel : @bridge.V = if @bridge.truth(v_inspection) {
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "smoothstep",
          [v_t, @bridge.value(0), v_transfer_end],
        )
      } else {
        @bridge.value(1)
      }
      @bridge.put(
        @bridge.get(v_sample, "position"),
        "x",
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "lerp",
          [
            @bridge.get(v_previous, @bridge.text(@bridge.value(0))),
            v_x,
            v_travel,
          ],
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sample, "position"),
        "z",
        @bridge.call(
          @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
          "lerp",
          [
            @bridge.get(v_previous, @bridge.text(@bridge.value(1))),
            v_z,
            v_travel,
          ],
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sample, "position"),
        "y",
        @bridge.add(
          @bridge.get(@bridge.get(v_sample, "position"), "y"),
          @bridge.value(
            @bridge.number(@bridge.value(0.1)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(v_travel),
                ),
              ]),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sample, "rotation"),
        "y",
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_process, @bridge.value(1))),
          ) {
          @bridge.value(0)
        } else {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(0),
                    @bridge.value(
                      @bridge.number(v_t) - @bridge.number(v_transfer_end),
                    ),
                  ]),
                ) *
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
              ),
            ) *
            @bridge.number(@bridge.value(8)),
          )
        },
      )
      |> ignore
      @bridge.put(@bridge.get(v_film, "position"), "x", v_x) |> ignore
      @bridge.put(@bridge.get(v_film, "position"), "z", v_z) |> ignore
      @bridge.put(
        v_film,
        "visible",
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_process, @bridge.value(0))),
          () => @bridge.value(@bridge.equal(v_travel, @bridge.value(1))),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_film, "scale"),
        "x",
        @bridge.put(
          @bridge.get(v_film, "scale"),
          "z",
          @bridge.add(
            @bridge.value(0.09),
            @bridge.value(
              @bridge.number(@bridge.value(0.26)) *
              @bridge.number(
                @bridge.call(
                  @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                  "smoothstep",
                  [v_t, v_transfer_end, @bridge.value(1)],
                ),
              ),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(@bridge.get(v_applicator, "position"), "x", v_x) |> ignore
      @bridge.put(
        v_applicator,
        "visible",
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_process, @bridge.value(1))),
          () => @bridge.value(@bridge.equal(v_travel, @bridge.value(1))),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_head, "position"),
        "y",
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_process, @bridge.value(1))),
          ) {
          @bridge.value(
            @bridge.number(@bridge.value(1.68)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.27)) *
                @bridge.number(
                  @bridge.call(
                    @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                    "smoothstep",
                    [v_t, @bridge.value(0.32), @bridge.value(0.51)],
                  ),
                ),
              ),
            ),
          )
        } else {
          @bridge.value(1.68)
        },
      )
      |> ignore
      @bridge.put(v_transfer, "visible", v_inspection) |> ignore
      @bridge.put(
        @bridge.get(v_shuttle, "position"),
        "x",
        @bridge.get(@bridge.get(v_sample, "position"), "x"),
      )
      |> ignore
      @bridge.put(
        v_resist,
        "visible",
        @bridge.and_then(
          @bridge.and_then(v_inspection, () => {
            @bridge.value(@bridge.equal(v_process, @bridge.value(2)))
          }),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.4), ">")),
        ),
      )
      |> ignore
      @bridge.put(
        v_rinse_ring,
        "visible",
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(v_inspection, () => {
              @bridge.value(@bridge.equal(v_process, @bridge.value(2)))
            }),
            () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.36), ">")),
          ),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.87), "<")),
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(v_rinse_ring, "scale"), "setScalar", [
        @bridge.add(
          @bridge.value(0.19),
          @bridge.value(
            @bridge.number(@bridge.value(0.28)) * @bridge.number(v_t),
          ),
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_implant.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    let v_beam : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_path : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.3))),
          @bridge.value(1.98),
          @bridge.value(-@bridge.number(@bridge.value(0.91))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.8))),
          @bridge.value(1.98),
          @bridge.value(-@bridge.number(@bridge.value(0.91))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.29))),
          @bridge.value(1.54),
          @bridge.value(-@bridge.number(@bridge.value(0.86))),
        ]),
        @bridge.list([
          @bridge.value(0.23),
          @bridge.value(1.53),
          @bridge.value(-@bridge.number(@bridge.value(0.8))),
        ]),
        @bridge.list([
          @bridge.value(0.81),
          @bridge.value(1.3),
          @bridge.value(-@bridge.number(@bridge.value(0.69))),
        ]),
      ]),
      "map",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_p]),
            ]),
          )
        }),
      ],
    )
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_35482 = true
      while true {
        if first_35482 {
          first_35482 = false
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
              @bridge.compare(v_i, @bridge.get(v_path, "length"), "<"),
            ),
          ) {
          break
        }
        @bridge.invoke(v_link.val, [
          v_fixed,
          v_steel.val,
          @bridge.get(
            v_path,
            @bridge.text(
              @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
          @bridge.get(v_path, @bridge.text(v_i)),
          @bridge.value(0.065),
        ])
        |> ignore
        @bridge.invoke(v_link.val, [
          v_beam,
          v_signal,
          @bridge.call(
            @bridge.call(
              @bridge.get(
                v_path,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                  ),
                ),
              ),
              "clone",
              [],
            ),
            "add",
            [
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                [@bridge.value(0), @bridge.value(0.079), @bridge.value(0)],
              ),
            ],
          ),
          @bridge.call(
            @bridge.call(@bridge.get(v_path, @bridge.text(v_i)), "clone", []),
            "add",
            [
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                [@bridge.value(0), @bridge.value(0.079), @bridge.value(0)],
              ),
            ],
          ),
          @bridge.value(0.017),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(-@bridge.number(@bridge.value(1.36))),
      @bridge.value(1.98),
      @bridge.value(-@bridge.number(@bridge.value(0.91))),
      @bridge.value(0.48),
      @bridge.value(0.51),
      @bridge.value(0.52),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(0.61))),
      @bridge.value(1.74),
      @bridge.value(-@bridge.number(@bridge.value(1.08))),
      @bridge.value(0.77),
      @bridge.value(0.62),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(0.61))),
      @bridge.value(1.74),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
      @bridge.value(0.77),
      @bridge.value(0.62),
      @bridge.value(0.19),
    ])
    |> ignore
    for
      item_35836 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.03))),
          @bridge.value(0.21),
          @bridge.value(0.56),
        ]),
      ) {
      let v_x : @bridge.V = item_35836
      let v_flange : @bridge.V = @bridge.invoke(v_drum.val, [
        v_fixed,
        v_polished.val,
        v_x,
        @bridge.add(
          @bridge.value(1.55),
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  v_x,
                  @bridge.value(-@bridge.number(@bridge.value(1.03))),
                ),
              ),
            ) {
            @bridge.value(0.43)
          } else {
            @bridge.value(0)
          },
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.85))),
        @bridge.value(0.131),
        @bridge.value(0.067),
      ])
      @bridge.put(
        @bridge.get(v_flange, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(1.35))),
      @bridge.value(1.62),
      @bridge.value(-@bridge.number(@bridge.value(0.88))),
      @bridge.value(0.5),
      @bridge.value(0.1),
      @bridge.value(0.54),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0.81),
      @bridge.value(1.17),
      @bridge.value(-@bridge.number(@bridge.value(0.69))),
      @bridge.value(0.4),
      @bridge.value(0.18),
    ])
    |> ignore
    let v_extraction : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_source_point : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [
        @bridge.value(-@bridge.number(@bridge.value(1.34))),
        @bridge.value(2.09),
        @bridge.value(-@bridge.number(@bridge.value(0.88))),
      ],
    )
    let v_extraction_point : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [
        @bridge.value(-@bridge.number(@bridge.value(0.81))),
        @bridge.value(2.09),
        @bridge.value(-@bridge.number(@bridge.value(0.88))),
      ],
    )
    for
      item_36226 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.29))),
          @bridge.value(-@bridge.number(@bridge.value(1.14))),
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
      ) {
      let v_x : @bridge.V = item_36226
      let v_aperture : @bridge.V = @bridge.invoke(v_ring.val, [
        v_extraction,
        v_polished.val,
        v_x,
        @bridge.value(2.09),
        @bridge.value(-@bridge.number(@bridge.value(0.88))),
        @bridge.value(0.073),
      ])
      @bridge.call(@bridge.get(v_aperture, "rotation"), "set", [
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0),
      ])
      |> ignore
    }
    let v_source_pulse : @bridge.V = @bridge.invoke(v_drum.val, [
      v_extraction,
      v_signal,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.041),
      @bridge.value(0.048),
    ])
    @bridge.invoke(v_link.val, [
      v_extraction,
      v_signal,
      v_source_point,
      v_extraction_point,
      @bridge.value(0.012),
    ])
    |> ignore
    let v_separator : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_reject_point : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [
        @bridge.value(-@bridge.number(@bridge.value(0.2))),
        @bridge.value(1.94),
        @bridge.value(-@bridge.number(@bridge.value(0.43))),
      ],
    )
    @bridge.invoke(v_box.val, [
      v_separator,
      v_steel.val,
      @bridge.get(v_reject_point, "x"),
      @bridge.get(v_reject_point, "y"),
      @bridge.get(v_reject_point, "z"),
      @bridge.value(0.13),
      @bridge.value(0.27),
      @bridge.value(0.28),
    ])
    |> ignore
    let v_rejected : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
      [
        @bridge.object([
          ("color", @bridge.value(12745064)),
          ("transparent", @bridge.value(true)),
          ("opacity", @bridge.value(0.53)),
          ("depthWrite", @bridge.value(false)),
        ]),
      ],
    )
    let v_split : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.get(v_path, @bridge.text(@bridge.value(1))),
        "clone",
        [],
      ),
      "add",
      [
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [@bridge.value(0), @bridge.value(0.079), @bridge.value(0)],
        ),
      ],
    )
    @bridge.invoke(v_link.val, [
      v_separator,
      v_rejected,
      v_split,
      v_reject_point,
      @bridge.value(0.014),
    ])
    |> ignore
    let v_stop : @bridge.V = @bridge.invoke(v_drum.val, [
      v_separator,
      v_rejected,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.027),
      @bridge.value(0.051),
    ])
    let v_slit : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.13),
      @bridge.value(1.63),
      @bridge.value(-@bridge.number(@bridge.value(0.8))),
    ])
    for
      item_36982 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.107))),
          @bridge.value(0.107),
        ]),
      ) {
      let v_z : @bridge.V = item_36982
      @bridge.invoke(v_box.val, [
        v_slit,
        v_polished.val,
        @bridge.value(0),
        @bridge.value(0),
        v_z,
        @bridge.value(0.165),
        @bridge.value(0.24),
        @bridge.value(0.075),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_slit,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.125))),
      @bridge.value(0),
      @bridge.value(0.19),
      @bridge.value(0.044),
      @bridge.value(0.31),
    ])
    |> ignore
    for
      item_37094 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.1))),
          @bridge.value(-@bridge.number(@bridge.value(0.61))),
        ]),
      ) {
      let v_z : @bridge.V = item_37094
      @bridge.invoke(v_box.val, [
        v_fixed,
        v_dark.val,
        @bridge.value(0.49),
        @bridge.value(1.4),
        v_z,
        @bridge.value(0.25),
        @bridge.value(0.25),
        @bridge.value(0.16),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(0.83))),
      @bridge.value(2.55),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
      @bridge.value(1.65),
      @bridge.value(0.26),
      @bridge.value(1.73),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(0.83))),
      @bridge.value(1.78),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
      @bridge.value(1.65),
      @bridge.value(1.34),
      @bridge.value(1.7),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0.94),
      @bridge.value(1.77),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
      @bridge.value(1.3),
      @bridge.value(1.22),
      @bridge.value(1.66),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_steel.val,
      @bridge.value(0.015),
      @bridge.value(1.42),
      @bridge.value(-@bridge.number(@bridge.value(0.72))),
      @bridge.value(0.19),
      @bridge.value(0.57),
      @bridge.value(1.22),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_accent,
      @bridge.value(-@bridge.number(@bridge.value(0.84))),
      @bridge.value(2.32),
      @bridge.value(0.163),
      @bridge.value(1.47),
      @bridge.value(0.08),
      @bridge.value(0.03),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_37409 = true
      while true {
        if first_37409 {
          first_37409 = false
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
        @bridge.invoke(v_box.val, [
          v_cover,
          v_slate_blue.val,
          @bridge.value(-@bridge.number(@bridge.value(0.81))),
          @bridge.add(
            @bridge.value(1.37),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.086)),
            ),
          ),
          @bridge.value(0.145),
          @bridge.value(1.31),
          @bridge.value(0.034),
          @bridge.value(0.018),
        ])
        |> ignore
      }
    }
    let v_dot : @bridge.V = @bridge.invoke(v_drum.val, [
      v_beam,
      v_signal,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.033),
      @bridge.value(0.084),
    ])
    @bridge.invoke(v_add_details, [
      @bridge.object([("extraction", v_extraction), ("separator", v_separator)]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      v_sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      let v_index : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(3),
        @bridge.call(@bridge.global("Math"), "floor", [
          @bridge.value(@bridge.number(v_t) * @bridge.number(@bridge.value(4))),
        ]),
      ])
      @bridge.put(v_slit, "visible", v_inspection) |> ignore
      @bridge.put(
        v_separator,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(1)))
        }),
      )
      |> ignore
      @bridge.put(
        v_extraction,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(0)))
        }),
      )
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.get(v_source_pulse, "position"), "copy", [
          v_source_point,
        ]),
        "lerp",
        [
          v_extraction_point,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_t) * @bridge.number(@bridge.value(2)),
              ),
            ) %
            @bridge.number(@bridge.value(1)),
          ),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_source_pulse, "scale"),
        "x",
        @bridge.put(
          @bridge.get(v_source_pulse, "scale"),
          "z",
          @bridge.add(
            @bridge.value(0.021),
            @bridge.value(
              @bridge.number(@bridge.value(0.025)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                    @bridge.number(v_t),
                  ),
                ]),
              ),
            ),
          ),
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.and_then(v_inspection, () => {
            @bridge.value(@bridge.equal(v_step, @bridge.value(0)))
          }),
        ) {
        @bridge.put(v_sample, "visible", @bridge.value(false)) |> ignore
      }
      @bridge.call(
        @bridge.call(@bridge.get(v_stop, "position"), "copy", [v_split]),
        "lerp",
        [
          v_reject_point,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_t) * @bridge.number(@bridge.value(2)),
              ),
            ) %
            @bridge.number(@bridge.value(1)),
          ),
        ],
      )
      |> ignore
      @bridge.put(
        v_beam,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.compare(v_step, @bridge.value(0), ">"))
        }),
      )
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.get(v_dot, "position"), "copy", [
          @bridge.get(v_path, @bridge.text(v_index)),
        ]),
        "lerp",
        [
          @bridge.get(
            v_path,
            @bridge.text(@bridge.add(v_index, @bridge.value(1))),
          ),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_t) * @bridge.number(@bridge.value(4)),
                ),
              ) -
              @bridge.number(v_index),
            ),
          ]),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_dot, "position"),
        "y",
        @bridge.add(
          @bridge.get(@bridge.get(v_dot, "position"), "y"),
          @bridge.value(0.079),
        ),
      )
      |> ignore
      if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(2)))) {
        @bridge.put(
          @bridge.get(v_sample, "position"),
          "x",
          @bridge.add(
            @bridge.get(@bridge.get(v_sample, "position"), "x"),
            @bridge.value(
              @bridge.number(@bridge.value(0.12)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_t) *
                        @bridge.number(
                          @bridge.get(@bridge.global("Math"), "PI"),
                        ),
                      ),
                    ) *
                    @bridge.number(@bridge.value(4)),
                  ),
                ]),
              ),
            ),
          ),
        )
        |> ignore
      }
      @bridge.missing
    })
  })
  v_cmp.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    let v_pad : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.65),
      @bridge.value(1.06),
      @bridge.value(-@bridge.number(@bridge.value(0.66))),
    ])
    @bridge.invoke(v_drum.val, [
      v_pad,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0.04),
      @bridge.value(0),
      @bridge.value(0.64),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_pad,
      v_accent,
      @bridge.value(0),
      @bridge.value(0.16),
      @bridge.value(0),
      @bridge.value(0.601),
      @bridge.value(0.044),
    ])
    |> ignore
    for
      item_38410 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.22),
          @bridge.value(0.35),
          @bridge.value(0.47),
          @bridge.value(0.56),
        ]),
      ) {
      let v_radius : @bridge.V = item_38410
      @bridge.invoke(v_ring.val, [
        v_pad,
        v_dark.val,
        @bridge.value(0),
        @bridge.value(0.186),
        @bridge.value(0),
        v_radius,
      ])
      |> ignore
    }
    let v_sweep : @bridge.V = @bridge.invoke(v_box.val, [
      v_pad,
      v_polished.val,
      @bridge.value(0.23),
      @bridge.value(0.185),
      @bridge.value(0.08),
      @bridge.value(0.44),
      @bridge.value(0.014),
      @bridge.value(0.034),
    ])
    let v_carrier : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.65),
      @bridge.value(1.61),
      @bridge.value(-@bridge.number(@bridge.value(0.66))),
    ])
    @bridge.invoke(v_box.val, [
      v_carrier,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0.12),
      @bridge.value(-@bridge.number(@bridge.value(0.4))),
      @bridge.value(0.39),
      @bridge.value(0.21),
      @bridge.value(0.9),
    ])
    |> ignore
    let v_spindle : @bridge.V = @bridge.invoke(v_group_at.val, [v_carrier])
    @bridge.invoke(v_drum.val, [
      v_spindle,
      v_polished.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.03))),
      @bridge.value(0),
      @bridge.value(0.36),
      @bridge.value(0.16),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_spindle,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.095))),
      @bridge.value(0),
      @bridge.value(0.327),
    ])
    |> ignore
    for
      item_38748 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.21))),
          @bridge.value(0.21),
        ]),
      ) {
      let v_x : @bridge.V = item_38748
      @bridge.invoke(v_box.val, [
        v_spindle,
        v_accent,
        v_x,
        @bridge.value(0.052),
        @bridge.value(0),
        @bridge.value(0.092),
        @bridge.value(0.016),
        @bridge.value(0.061),
      ])
      |> ignore
    }
    let v_conditioner : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(1.32),
      @bridge.value(1.384),
      @bridge.value(-@bridge.number(@bridge.value(0.4))),
    ])
    @bridge.invoke(v_box.val, [
      v_conditioner,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(0.3))),
      @bridge.value(0),
      @bridge.value(0.034),
      @bridge.value(0.62),
      @bridge.value(0.065),
      @bridge.value(0.095),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_conditioner,
      v_polished.val,
      @bridge.value(-@bridge.number(@bridge.value(0.62))),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
      @bridge.value(0.034),
      @bridge.value(0.095),
      @bridge.value(0.13),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(1.29),
      @bridge.value(1.5),
      @bridge.value(-@bridge.number(@bridge.value(1.15))),
      @bridge.value(0.075),
      @bridge.value(0.083),
      @bridge.value(0.65),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(1.29),
      @bridge.value(1.44),
      @bridge.value(-@bridge.number(@bridge.value(0.85))),
      @bridge.value(0.032),
      @bridge.value(0.15),
    ])
    |> ignore
    let v_slurry : @bridge.V = @bridge.invoke(v_drum.val, [
      v_fixed,
      v_signal,
      @bridge.value(1.25),
      @bridge.value(1.345),
      @bridge.value(-@bridge.number(@bridge.value(0.85))),
      @bridge.value(0.016),
      @bridge.value(0.18),
    ])
    let v_rinse : @bridge.V = @bridge.invoke(v_ring.val, [
      v_fixed,
      v_signal,
      @bridge.value(-@bridge.number(@bridge.value(0.8))),
      @bridge.value(1.31),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
      @bridge.value(0.38),
    ])
    @bridge.invoke(v_drum.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(0.8))),
      @bridge.value(1.11),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
      @bridge.value(0.44),
      @bridge.value(0.24),
    ])
    |> ignore
    @bridge.invoke(v_ring.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(0.8))),
      @bridge.value(1.26),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
      @bridge.value(0.43),
    ])
    |> ignore
    let v_cleaner : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(0.8))),
      @bridge.value(1.32),
      @bridge.value(-@bridge.number(@bridge.value(0.67))),
    ])
    let v_brushes : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.083))),
        @bridge.value(0.083),
      ]),
      "map",
      [
        @bridge.value((v_y : @bridge.V) => {
          let v_axle : @bridge.V = @bridge.invoke(v_group_at.val, [
            v_cleaner,
            @bridge.value(0),
            v_y,
            @bridge.value(0),
          ])
          @bridge.put(
            @bridge.get(
              @bridge.invoke(v_drum.val, [
                v_axle,
                v_shell.val,
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0.07),
                @bridge.value(0.57),
              ]),
              "rotation",
            ),
            "x",
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          for
            item_39455 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.24))),
                @bridge.value(-@bridge.number(@bridge.value(0.12))),
                @bridge.value(0),
                @bridge.value(0.12),
                @bridge.value(0.24),
              ]),
            ) {
            let v_z : @bridge.V = item_39455
            @bridge.put(
              @bridge.get(
                @bridge.invoke(v_ring.val, [
                  v_axle,
                  v_slate_blue.val,
                  @bridge.value(0),
                  @bridge.value(0),
                  v_z,
                  @bridge.value(0.068),
                ]),
                "rotation",
              ),
              "x",
              @bridge.value(0),
            )
            |> ignore
          }
          return v_axle
        }),
      ],
    )
    for
      item_39577 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.31))),
          @bridge.value(0.31),
        ]),
      ) {
      let v_z : @bridge.V = item_39577
      @bridge.invoke(v_box.val, [
        v_cleaner,
        v_steel.val,
        @bridge.value(0),
        @bridge.value(0),
        v_z,
        @bridge.value(0.2),
        @bridge.value(0.36),
        @bridge.value(0.069),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(0.11))),
      @bridge.value(1.48),
      @bridge.value(-@bridge.number(@bridge.value(0.74))),
      @bridge.value(0.065),
      @bridge.value(0.5),
      @bridge.value(1.04),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(2.35),
      @bridge.value(-@bridge.number(@bridge.value(0.73))),
      @bridge.value(3.42),
      @bridge.value(0.38),
      @bridge.value(1.71),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(-@bridge.number(@bridge.value(0.81))),
      @bridge.value(1.7),
      @bridge.value(0.13),
      @bridge.value(1.22),
      @bridge.value(1),
      @bridge.value(0.065),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_glass.val,
      @bridge.value(0.76),
      @bridge.value(1.78),
      @bridge.value(0.14),
      @bridge.value(1.26),
      @bridge.value(0.84),
      @bridge.value(0.042),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_dark.val,
      @bridge.value(0.76),
      @bridge.value(1.24),
      @bridge.value(0.15),
      @bridge.value(1.28),
      @bridge.value(0.092),
      @bridge.value(0.05),
    ])
    |> ignore
    for
      item_39881 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.52))),
          @bridge.value(1.52),
        ]),
      ) {
      let v_x : @bridge.V = item_39881
      @bridge.invoke(v_box.val, [
        v_cover,
        v_shell.val,
        v_x,
        @bridge.value(1.71),
        @bridge.value(-@bridge.number(@bridge.value(0.71))),
        @bridge.value(0.3),
        @bridge.value(1.51),
        @bridge.value(1.72),
      ])
      |> ignore
    }
    @bridge.invoke(v_add_details, [
      @bridge.object([
        ("pad", v_pad),
        ("spindle", v_spindle),
        ("cleaner", v_cleaner),
        ("brushes", v_brushes),
        ("conditioner", v_conditioner),
      ]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      v_sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      @bridge.put(
        @bridge.get(v_pad, "rotation"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(1)))) {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_t) *
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
              ),
            ) *
            @bridge.number(@bridge.value(4)),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_spindle, "rotation"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(1)))) {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_t))) *
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
              ),
            ) *
            @bridge.number(@bridge.value(3)),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.put(
        v_sweep,
        "visible",
        @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_conditioner, "rotation"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(1)))) {
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.75))),
            @bridge.value(
              @bridge.number(@bridge.value(0.65)) * @bridge.number(v_t),
            ),
          )
        } else {
          @bridge.value(-@bridge.number(@bridge.value(1.24)))
        },
      )
      |> ignore
      @bridge.put(
        v_slurry,
        "visible",
        @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
      )
      |> ignore
      let v_lower : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "smoothstep",
        [v_t, @bridge.value(0.54), @bridge.value(1)],
      )
      @bridge.put(
        @bridge.get(v_carrier, "position"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.call(
            @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
            "lerp",
            [@bridge.value(1.57), @bridge.value(1.383), v_lower],
          )
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
          ) {
          @bridge.value(1.383)
        } else {
          @bridge.call(
            @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
            "lerp",
            [
              @bridge.value(1.383),
              @bridge.value(1.61),
              @bridge.call(
                @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                "smoothstep",
                [v_t, @bridge.value(0), @bridge.value(0.26)],
              ),
            ],
          )
        },
      )
      |> ignore
      @bridge.put(
        v_rinse,
        "visible",
        @bridge.and_then(
          @bridge.and_then(v_inspection, () => {
            @bridge.value(@bridge.equal(v_step, @bridge.value(2)))
          }),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.65), ">=")),
        ),
      )
      |> ignore
      @bridge.put(v_cleaner, "visible", v_inspection) |> ignore
      @bridge.put(
        @bridge.get(v_cleaner, "position"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(2)))) {
          @bridge.value(
            @bridge.number(@bridge.value(1.61)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.29)) *
                @bridge.number(
                  @bridge.call(
                    @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                    "smoothstep",
                    [v_t, @bridge.value(0.64), @bridge.value(0.79)],
                  ),
                ),
              ),
            ),
          )
        } else {
          @bridge.value(1.61)
        },
      )
      |> ignore
      @bridge.call(v_brushes, "forEach", [
        @bridge.value((v_brush : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(
            @bridge.get(v_brush, "rotation"),
            "z",
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
              ) {
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      if @bridge.truth(
                          @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                        ) {
                        @bridge.value(1)
                      } else {
                        @bridge.value(-@bridge.number(@bridge.value(1)))
                      },
                    ) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "max", [
                        @bridge.value(0),
                        @bridge.value(
                          @bridge.number(v_t) -
                          @bridge.number(@bridge.value(0.7)),
                        ),
                      ]),
                    ),
                  ),
                ) *
                @bridge.number(@bridge.value(36)),
              )
            } else {
              @bridge.value(0)
            },
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      let v_transfer : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "smoothstep",
        [v_t, @bridge.value(0.26), @bridge.value(0.62)],
      )
      let v_release : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "smoothstep",
        [v_t, @bridge.value(0), @bridge.value(0.26)],
      )
      let v_seat : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "smoothstep",
        [v_t, @bridge.value(0.62), @bridge.value(0.78)],
      )
      @bridge.call(@bridge.get(v_sample, "position"), "set", [
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(2)))) {
          @bridge.call(
            @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
            "lerp",
            [
              @bridge.value(0.65),
              @bridge.value(-@bridge.number(@bridge.value(0.8))),
              v_transfer,
            ],
          )
        } else {
          @bridge.value(0.65)
        },
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.call(
            @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
            "lerp",
            [@bridge.value(1.447), @bridge.value(1.254), v_lower],
          )
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
          ) {
          @bridge.value(1.254)
        } else {
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(1.254),
                @bridge.value(
                  @bridge.number(@bridge.value(0.23)) *
                  @bridge.number(v_release),
                ),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.164)) * @bridge.number(v_seat),
              ),
            ),
          )
        },
        @bridge.value(-@bridge.number(@bridge.value(0.66))),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_sample, "rotation"),
        "x",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(1)))) {
          @bridge.get(@bridge.global("Math"), "PI")
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
          ) {
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(
              @bridge.call(
                @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                "smoothstep",
                [v_t, @bridge.value(0), @bridge.value(0.54)],
              ),
            ),
          )
        } else {
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_release),
              ),
            ),
          )
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_sample, "rotation"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(1)))) {
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_t))) *
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
              ),
            ) *
            @bridge.number(@bridge.value(3)),
          )
        } else {
          @bridge.value(0)
        },
      )
      |> ignore
      @bridge.missing
    })
  })
  v_package_tool.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    let v_head : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dicing_table : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(0.7))),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
    ])
    let v_frame : @bridge.V = @bridge.invoke(v_group_at.val, [v_dicing_table])
    @bridge.invoke(v_ring.val, [
      v_frame,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(1.277),
      @bridge.value(0),
      @bridge.value(0.42),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_frame,
      v_slate_blue.val,
      @bridge.value(0),
      @bridge.value(1.274),
      @bridge.value(0),
      @bridge.value(0.393),
      @bridge.value(0.022),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_dicing_table,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(1.19),
      @bridge.value(0),
      @bridge.value(0.44),
      @bridge.value(0.14),
    ])
    |> ignore
    let v_clamps : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_clamp : @bridge.V = @bridge.invoke(v_group_at.val, [
            v_dicing_table,
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.44)),
            ),
            @bridge.value(1.28),
            @bridge.value(0),
          ])
          @bridge.invoke(v_box.val, [
            v_clamp,
            v_steel.val,
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.024)),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.095),
            @bridge.value(0.086),
            @bridge.value(0.2),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_clamp,
            v_polished.val,
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_side))) *
              @bridge.number(@bridge.value(0.032)),
            ),
            @bridge.value(0.045),
            @bridge.value(0),
            @bridge.value(0.11),
            @bridge.value(0.045),
            @bridge.value(0.16),
          ])
          |> ignore
          return v_clamp
        }),
      ],
    )
    let v_saws : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "map",
      [
        @bridge.value((v_side : @bridge.V) => {
          let v_head : @bridge.V = @bridge.invoke(v_group_at.val, [
            v_fixed,
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.7))),
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.128)),
              ),
            ),
            @bridge.value(1.51),
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
          ])
          let v_blade : @bridge.V = @bridge.invoke(v_drum.val, [
            v_head,
            v_polished.val,
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.186),
            @bridge.value(0.023),
          ])
          @bridge.put(
            @bridge.get(v_blade, "rotation"),
            "z",
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.invoke(v_drum.val, [
                v_head,
                v_steel.val,
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.097)),
                ),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0.105),
                @bridge.value(0.176),
              ]),
              "rotation",
            ),
            "z",
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
              @bridge.number(@bridge.value(2)),
            ),
          )
          |> ignore
          @bridge.invoke(v_box.val, [
            v_head,
            v_dark.val,
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.198)),
            ),
            @bridge.value(0.042),
            @bridge.value(-@bridge.number(@bridge.value(0.027))),
            @bridge.value(0.24),
            @bridge.value(0.27),
            @bridge.value(0.28),
          ])
          |> ignore
          let v_coolant : @bridge.V = @bridge.invoke(v_group_at.val, [v_head])
          for
            item_42040 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.083))),
                @bridge.value(0.083),
              ]),
            ) {
            let v_z : @bridge.V = item_42040
            @bridge.invoke(v_box.val, [
              v_head,
              v_steel.val,
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.012))),
              v_z,
              @bridge.value(0.07),
              @bridge.value(0.052),
              @bridge.value(0.042),
            ])
            |> ignore
            @bridge.invoke(v_box.val, [
              v_coolant,
              v_signal,
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.101))),
              v_z,
              @bridge.value(0.013),
              @bridge.value(0.146),
              @bridge.value(0.015),
            ])
            |> ignore
          }
          return @bridge.object([("head", v_head), ("coolant", v_coolant)])
        }),
      ],
    )
    let v_kerfs : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.128))),
        @bridge.value(0.128),
      ]),
      "map",
      [
        @bridge.value((v_x : @bridge.V) => {
          @bridge.invoke(v_box.val, [
            v_dicing_table,
            v_dark.val,
            v_x,
            @bridge.value(1.313),
            @bridge.value(0),
            @bridge.value(0.014),
            @bridge.value(0.007),
            @bridge.value(0.53),
          ])
        }),
      ],
    )
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(2.18),
      @bridge.value(-@bridge.number(@bridge.value(0.95))),
      @bridge.value(2.77),
      @bridge.value(0.17),
      @bridge.value(0.38),
    ])
    |> ignore
    v_head.val = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0.5),
      @bridge.value(1.83),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
    ])
    @bridge.invoke(v_box.val, [
      v_head.val,
      v_accent,
      @bridge.value(0),
      @bridge.value(0.14),
      @bridge.value(-@bridge.number(@bridge.value(0.18))),
      @bridge.value(0.36),
      @bridge.value(0.3),
      @bridge.value(0.5),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_head.val,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.09))),
      @bridge.value(0.01),
      @bridge.value(0.07),
      @bridge.value(0.24),
    ])
    |> ignore
    let v_die : @bridge.V = @bridge.invoke(v_box.val, [
      v_head.val,
      v_signal,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.236))),
      @bridge.value(0.01),
      @bridge.value(0.119),
      @bridge.value(0.023),
      @bridge.value(0.097),
    ])
    let v_eject : @bridge.V = @bridge.invoke(v_drum.val, [
      v_fixed,
      v_polished.val,
      @bridge.value(-@bridge.number(@bridge.value(0.7))),
      @bridge.value(1.244),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
      @bridge.value(0.023),
      @bridge.value(0.108),
    ])
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0.98),
      @bridge.value(1.19),
      @bridge.value(-@bridge.number(@bridge.value(0.65))),
      @bridge.value(0.76),
      @bridge.value(0.16),
      @bridge.value(0.65),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_slate_blue.val,
      @bridge.value(0.93),
      @bridge.value(0.94),
      @bridge.value(-@bridge.number(@bridge.value(1.2))),
      @bridge.value(1.23),
      @bridge.value(0.57),
      @bridge.value(0.51),
    ])
    |> ignore
    for
      item_42678 in @bridge.entries(
        @bridge.list([
          @bridge.value(0.77),
          @bridge.value(1),
          @bridge.value(1.23),
        ]),
      ) {
      let v_x : @bridge.V = item_42678
      for
        item_42715 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.86))),
            @bridge.value(-@bridge.number(@bridge.value(0.65))),
            @bridge.value(-@bridge.number(@bridge.value(0.44))),
          ]),
        ) {
        let v_z : @bridge.V = item_42715
        @bridge.invoke(v_box.val, [
          v_fixed,
          v_accent,
          v_x,
          @bridge.value(1.29),
          v_z,
          @bridge.value(0.136),
          @bridge.value(0.042),
          @bridge.value(0.112),
        ])
        |> ignore
      }
    }
    for
      item_42796 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.84))),
            @bridge.value(2.13),
          ]),
          @bridge.list([@bridge.value(0.88), @bridge.value(2.41)]),
        ]),
      ) {
      let group_42806 : @bridge.V = item_42796
      let v_x : @bridge.V = @bridge.get(group_42806, "0")
      let v_height : @bridge.V = @bridge.get(group_42806, "1")
      @bridge.invoke(v_box.val, [
        v_cover,
        v_shell.val,
        v_x,
        v_height,
        @bridge.value(-@bridge.number(@bridge.value(0.73))),
        @bridge.value(1.62),
        @bridge.value(0.19),
        @bridge.value(1.7),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cover,
        v_slate_blue.val,
        v_x,
        @bridge.value(1.47),
        @bridge.value(0.123),
        @bridge.value(1.51),
        @bridge.value(0.37),
        @bridge.value(0.073),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cover,
        v_glass.val,
        v_x,
        @bridge.value(
          @bridge.number(@bridge.add(v_height, @bridge.value(1.64))) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0.149),
        @bridge.value(1.41),
        @bridge.value(
          @bridge.number(v_height) - @bridge.number(@bridge.value(1.67)),
        ),
        @bridge.value(0.036),
      ])
      |> ignore
      for
        item_43020 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_side : @bridge.V = item_43020
        @bridge.invoke(v_box.val, [
          v_cover,
          v_shell.val,
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.75)),
            ),
          ),
          @bridge.value(
            @bridge.number(@bridge.add(v_height, @bridge.value(1.1))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(0.14),
          @bridge.value(
            @bridge.number(v_height) - @bridge.number(@bridge.value(1.1)),
          ),
          @bridge.value(1.67),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_add_details, [
      @bridge.object([
        ("dicingTable", v_dicing_table),
        ("clamps", v_clamps),
        ("saws", v_saws),
        ("head", v_head.val),
      ]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      v_sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      for item_43209 in @bridge.entries(@bridge.call(v_saws, "entries", [])) {
        let group_43219 : @bridge.V = item_43209
        let v_i : @bridge.V = @bridge.get(group_43219, "0")
        let group_43222 : @bridge.V = @bridge.get(group_43219, "1")
        let v_head : @bridge.V = @bridge.get(group_43222, "head")
        let v_coolant : @bridge.V = @bridge.get(group_43222, "coolant")
        @bridge.put(
          @bridge.get(v_head, "position"),
          "z",
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
            ) {
            @bridge.value(-@bridge.number(@bridge.value(0.65)))
          } else {
            @bridge.add(
              @bridge.value(-@bridge.number(@bridge.value(0.55))),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.13)),
              ),
            )
          },
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_head, "position"),
          "y",
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
            ) {
            @bridge.value(1.476)
          } else {
            @bridge.value(1.82)
          },
        )
        |> ignore
        @bridge.put(
          v_coolant,
          "visible",
          @bridge.and_then(v_inspection, () => {
            @bridge.value(@bridge.equal(v_step, @bridge.value(1)))
          }),
        )
        |> ignore
      }
      for item_43403 in @bridge.entries(v_kerfs) {
        let v_kerf : @bridge.V = item_43403
        @bridge.put(
          v_kerf,
          "visible",
          @bridge.and_then(v_inspection, () => {
            @bridge.value(@bridge.compare(v_step, @bridge.value(0), ">"))
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_kerf, "scale"),
          "z",
          @bridge.value(
            @bridge.number(@bridge.value(0.52)) *
            @bridge.number(
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
                ) {
                v_t
              } else {
                @bridge.value(1)
              },
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_kerf, "position"),
          "z",
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.26))),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.get(v_kerf, "scale"), "z")) *
              @bridge.number(@bridge.value(0.5)),
            ),
          ),
        )
        |> ignore
      }
      let v_travel : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "smoothstep",
        [v_t, @bridge.value(0.18), @bridge.value(0.87)],
      )
      @bridge.put(
        @bridge.get(v_head.val, "position"),
        "x",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(2)))) {
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.7))),
            @bridge.value(
              @bridge.number(@bridge.value(1.68)) * @bridge.number(v_travel),
            ),
          )
        } else {
          @bridge.value(0.98)
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_head.val, "position"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(2)))) {
          @bridge.add(
            @bridge.value(1.55),
            @bridge.value(
              @bridge.number(@bridge.value(0.33)) *
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                    @bridge.number(v_travel),
                  ),
                ]),
              ),
            ),
          )
        } else {
          @bridge.value(1.86)
        },
      )
      |> ignore
      @bridge.put(
        v_eject,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(2)))
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_eject, "position"),
        "y",
        @bridge.add(
          @bridge.value(1.228),
          @bridge.value(
            @bridge.number(@bridge.value(0.086)) *
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(v_t) -
                            @bridge.number(@bridge.value(0.15)),
                          ),
                        ]),
                      ) *
                      @bridge.number(@bridge.value(6)),
                    ),
                  ),
                ),
              ]),
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        v_die,
        "visible",
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
            () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.15), ">=")),
          ),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.93), "<")),
        ),
      )
      |> ignore
      let v_mount : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "smoothstep",
        [v_t, @bridge.value(0.06), @bridge.value(0.67)],
      )
      @bridge.put(
        @bridge.get(v_dicing_table, "position"),
        "z",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.value(-@bridge.number(@bridge.value(0.39)))
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
          ) {
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.39)))) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.52)) * @bridge.number(v_t),
              ),
            ),
          )
        } else {
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(0.91))),
            @bridge.value(
              @bridge.number(@bridge.value(0.26)) *
              @bridge.number(
                @bridge.call(
                  @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                  "smoothstep",
                  [v_t, @bridge.value(0), @bridge.value(0.18)],
                ),
              ),
            ),
          )
        },
      )
      |> ignore
      @bridge.call(@bridge.get(v_frame, "position"), "set", [
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.49)))) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_mount),
              ),
            ),
          )
        } else {
          @bridge.value(0)
        },
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.value(
            @bridge.number(@bridge.value(0.19)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_mount),
              ),
            ),
          )
        } else {
          @bridge.value(0)
        },
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_clamps, "forEach", [
        @bridge.value((v_clamp : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(
            @bridge.get(v_clamp, "position"),
            "x",
            @bridge.value(
              @bridge.number(
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                  ) {
                  @bridge.value(-@bridge.number(@bridge.value(1)))
                } else {
                  @bridge.value(1)
                },
              ) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(0.44),
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
                    ) {
                    @bridge.value(
                      @bridge.number(@bridge.value(0.11)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(1)) -
                          @bridge.number(
                            @bridge.call(
                              @bridge.get(
                                @bridge.get(bindings, "Rend"),
                                "MathUtils",
                              ),
                              "smoothstep",
                              [v_t, @bridge.value(0.67), @bridge.value(0.96)],
                            ),
                          ),
                        ),
                      ),
                    )
                  } else {
                    @bridge.value(0)
                  },
                ),
              ),
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_sample, "position"), "set", [
        @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.get(@bridge.get(v_frame, "position"), "x"),
        ),
        @bridge.add(
          @bridge.value(1.295),
          @bridge.get(@bridge.get(v_frame, "position"), "y"),
        ),
        @bridge.get(@bridge.get(v_dicing_table, "position"), "z"),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_final_test.val = @bridge.value((
    v_fixed : @bridge.V,
    v_cover : @bridge.V,
    v_accent : @bridge.V,
    v_signal : @bridge.V,
    v_add_details : @bridge.V,
  ) => {
    let v_trays : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(0),
      @bridge.value(1.16),
      @bridge.value(-@bridge.number(@bridge.value(0.69))),
    ])
    for
      item_44461 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.1))),
            @bridge.value(0),
            v_accent,
          ]),
          @bridge.list([
            @bridge.value(1.1),
            @bridge.value(-@bridge.number(@bridge.value(0.32))),
            @bridge.get(v_tray_colors.val, @bridge.text(@bridge.value(0))),
          ]),
          @bridge.list([
            @bridge.value(1.1),
            @bridge.value(0.29),
            @bridge.get(v_tray_colors.val, @bridge.text(@bridge.value(1))),
          ]),
        ]),
      ) {
      let group_44471 : @bridge.V = item_44461
      let v_x : @bridge.V = @bridge.get(group_44471, "0")
      let v_z : @bridge.V = @bridge.get(group_44471, "1")
      let v_material : @bridge.V = @bridge.get(group_44471, "2")
      @bridge.invoke(v_box.val, [
        v_trays,
        v_steel.val,
        v_x,
        @bridge.value(0),
        v_z,
        @bridge.value(0.73),
        @bridge.value(0.11),
        @bridge.value(0.52),
      ])
      |> ignore
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_44605 = true
      while true {
        if first_44605 {
          first_44605 = false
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
        if @bridge.truth(@bridge.value(@bridge.equal(v_i, @bridge.value(1)))) {
          continue
        }
        @bridge.invoke(v_box.val, [
          v_trays,
          v_material,
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(3)),
                    ),
                  ) -
                  @bridge.number(@bridge.value(1)),
                ),
              ) *
              @bridge.number(@bridge.value(0.19)),
            ),
          ),
          @bridge.value(0.088),
          @bridge.add(
            v_z,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "floor", [
                      @bridge.value(
                        @bridge.number(v_i) / @bridge.number(@bridge.value(3)),
                      ),
                    ]),
                  ) -
                  @bridge.number(@bridge.value(0.5)),
                ),
              ) *
              @bridge.number(@bridge.value(0.2)),
            ),
          ),
          @bridge.value(0.118),
          @bridge.value(0.042),
          @bridge.value(0.12),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(1.19),
      @bridge.value(-@bridge.number(@bridge.value(0.69))),
      @bridge.value(0.65),
      @bridge.value(0.16),
      @bridge.value(0.61),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_accent,
      @bridge.value(0),
      @bridge.value(1.285),
      @bridge.value(-@bridge.number(@bridge.value(0.69))),
      @bridge.value(0.22),
      @bridge.value(0.075),
      @bridge.value(0.2),
    ])
    |> ignore
    let v_contacts : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    for
      item_44874 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.06))),
          @bridge.value(-@bridge.number(@bridge.value(0.02))),
          @bridge.value(0.02),
          @bridge.value(0.06),
        ]),
      ) {
      let v_x : @bridge.V = item_44874
      for
        item_44909 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.06))),
            @bridge.value(0.06),
          ]),
        ) {
        let v_z : @bridge.V = item_44909
        @bridge.invoke(v_box.val, [
          v_contacts,
          v_carrier_amber.val,
          v_x,
          @bridge.value(1.324),
          @bridge.add(@bridge.value(-@bridge.number(@bridge.value(0.69))), v_z),
          @bridge.value(0.016),
          @bridge.value(0.019),
          @bridge.value(0.022),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_batch_boxes.val, [v_contacts]) |> ignore
    let v_route : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_signal_start : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [
        @bridge.value(0),
        @bridge.value(1.617),
        @bridge.value(-@bridge.number(@bridge.value(1.15))),
      ],
    )
    let v_signal_end : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [
        @bridge.value(0),
        @bridge.value(1.333),
        @bridge.value(-@bridge.number(@bridge.value(0.69))),
      ],
    )
    @bridge.invoke(v_link.val, [
      v_route,
      v_signal,
      v_signal_start,
      v_signal_end,
      @bridge.value(0.011),
    ])
    |> ignore
    let v_pulse : @bridge.V = @bridge.invoke(v_drum.val, [
      v_route,
      v_signal,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.029),
      @bridge.value(0.071),
    ])
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(2.08),
      @bridge.value(-@bridge.number(@bridge.value(0.78))),
      @bridge.value(3.07),
      @bridge.value(0.13),
      @bridge.value(0.44),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(1.1),
      @bridge.value(-@bridge.number(@bridge.value(1.49))),
      @bridge.value(1.39),
      @bridge.value(1.42),
      @bridge.value(0.52),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(1.61),
      @bridge.value(-@bridge.number(@bridge.value(1.2))),
      @bridge.value(1.23),
      @bridge.value(0.28),
      @bridge.value(0.08),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_45389 = true
      while true {
        if first_45389 {
          first_45389 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(7), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_fixed,
          v_polished.val,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(3)),
              ),
            ) *
            @bridge.number(@bridge.value(0.148)),
          ),
          @bridge.value(1.64),
          @bridge.value(-@bridge.number(@bridge.value(1.151))),
          @bridge.value(0.09),
          @bridge.value(0.106),
          @bridge.value(0.031),
        ])
        |> ignore
      }
    }
    for
      item_45469 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.36))),
          @bridge.value(0.36),
        ]),
      ) {
      let v_x : @bridge.V = item_45469
      @bridge.invoke(v_link.val, [
        v_fixed,
        v_slate_blue.val,
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [
            v_x,
            @bridge.value(1.61),
            @bridge.value(-@bridge.number(@bridge.value(1.15))),
          ],
        ),
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [
            @bridge.value(
              @bridge.number(v_x) * @bridge.number(@bridge.value(0.66)),
            ),
            @bridge.value(1.3),
            @bridge.value(-@bridge.number(@bridge.value(0.94))),
          ],
        ),
        @bridge.value(0.022),
      ])
      |> ignore
    }
    let v_arm : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_fixed,
      @bridge.value(-@bridge.number(@bridge.value(1.1))),
      @bridge.value(1.78),
      @bridge.value(-@bridge.number(@bridge.value(0.69))),
    ])
    @bridge.invoke(v_box.val, [
      v_arm,
      v_accent,
      @bridge.value(0),
      @bridge.value(0.16),
      @bridge.value(0),
      @bridge.value(0.29),
      @bridge.value(0.33),
      @bridge.value(0.35),
    ])
    |> ignore
    @bridge.invoke(v_drum.val, [
      v_arm,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.081))),
      @bridge.value(0),
      @bridge.value(0.051),
      @bridge.value(0.25),
    ])
    |> ignore
    let v_package_part : @bridge.V = @bridge.invoke(v_box.val, [
      v_arm,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.23))),
      @bridge.value(0),
      @bridge.value(0.118),
      @bridge.value(0.042),
      @bridge.value(0.12),
    ])
    let v_sorted : @bridge.V = @bridge.invoke(v_group_at.val, [v_fixed])
    let v_pass : @bridge.V = @bridge.invoke(v_box.val, [
      v_sorted,
      @bridge.get(v_tray_colors.val, @bridge.text(@bridge.value(0))),
      @bridge.value(1.1),
      @bridge.value(1.248),
      @bridge.value(-@bridge.number(@bridge.value(1.11))),
      @bridge.value(0.118),
      @bridge.value(0.042),
      @bridge.value(0.12),
    ])
    let v_review : @bridge.V = @bridge.invoke(v_box.val, [
      v_sorted,
      @bridge.get(v_tray_colors.val, @bridge.text(@bridge.value(1))),
      @bridge.value(1.1),
      @bridge.value(1.248),
      @bridge.value(-@bridge.number(@bridge.value(0.5))),
      @bridge.value(0.118),
      @bridge.value(0.042),
      @bridge.value(0.12),
    ])
    let v_waiting : @bridge.V = @bridge.invoke(v_box.val, [
      v_sorted,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(1.347),
      @bridge.value(-@bridge.number(@bridge.value(0.69))),
      @bridge.value(0.118),
      @bridge.value(0.042),
      @bridge.value(0.12),
    ])
    let v_readout : @bridge.V = @bridge.invoke(v_box.val, [
      @bridge.invoke(v_group_at.val, [v_fixed]),
      v_signal,
      @bridge.value(0.54),
      @bridge.value(1.53),
      @bridge.value(0.13),
      @bridge.value(0.31),
      @bridge.value(0.11),
      @bridge.value(0.036),
    ])
    @bridge.invoke(v_box.val, [
      v_cover,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(2.28),
      @bridge.value(-@bridge.number(@bridge.value(0.69))),
      @bridge.value(3.55),
      @bridge.value(0.24),
      @bridge.value(1.61),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_cover,
      v_glass.val,
      @bridge.value(0),
      @bridge.value(1.75),
      @bridge.value(0.147),
      @bridge.value(1.35),
      @bridge.value(0.69),
      @bridge.value(0.046),
    ])
    |> ignore
    for
      item_46175 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.08))),
          @bridge.value(1.08),
        ]),
      ) {
      let v_x : @bridge.V = item_46175
      @bridge.invoke(v_box.val, [
        v_cover,
        v_shell.val,
        v_x,
        @bridge.value(1.83),
        @bridge.value(0.126),
        @bridge.value(0.72),
        @bridge.value(0.61),
        @bridge.value(0.086),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cover,
        v_dark.val,
        v_x,
        @bridge.value(1.45),
        @bridge.value(0.163),
        @bridge.value(0.71),
        @bridge.value(0.2),
        @bridge.value(0.067),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_cover,
      v_accent,
      @bridge.value(0),
      @bridge.value(2.11),
      @bridge.value(0.17),
      @bridge.value(3.26),
      @bridge.value(0.075),
      @bridge.value(0.026),
    ])
    |> ignore
    for
      item_46351 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.53))),
          @bridge.value(1.53),
        ]),
      ) {
      let v_x : @bridge.V = item_46351
      @bridge.invoke(v_box.val, [
        v_cover,
        v_shell.val,
        v_x,
        @bridge.value(1.64),
        @bridge.value(-@bridge.number(@bridge.value(0.65))),
        @bridge.value(0.3),
        @bridge.value(1.42),
        @bridge.value(1.57),
      ])
      |> ignore
    }
    @bridge.invoke(v_add_details, [
      @bridge.object([("trays", v_trays), ("arm", v_arm)]),
    ])
    |> ignore
    return @bridge.value((
      v_step : @bridge.V,
      v_t : @bridge.V,
      _v__sample : @bridge.V,
      v_inspection : @bridge.V,
    ) => {
      let v_move : @bridge.V = @bridge.get(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "smoothstep",
      )
      let v_transfer : @bridge.V = @bridge.invoke(v_move, [
        v_t,
        @bridge.value(0.15),
        @bridge.value(0.7),
      ])
      let v_to_pass : @bridge.V = @bridge.invoke(v_move, [
        v_t,
        @bridge.value(0.03),
        @bridge.value(0.31),
      ])
      let v_back : @bridge.V = @bridge.invoke(v_move, [
        v_t,
        @bridge.value(0.36),
        @bridge.value(0.61),
      ])
      let v_to_review : @bridge.V = @bridge.invoke(v_move, [
        v_t,
        @bridge.value(0.65),
        @bridge.value(0.93),
      ])
      let v_raised : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(v_to_pass),
                ),
              ]),
            ) *
            @bridge.number(@bridge.value(0.27)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "sin", [
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(v_back),
                ),
              ]),
            ) *
            @bridge.number(@bridge.value(0.31)),
          ),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sin", [
              @bridge.value(
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                @bridge.number(v_to_review),
              ),
            ]),
          ) *
          @bridge.number(@bridge.value(0.29)),
        ),
      )
      let v_reach : @bridge.V = @bridge.add(
        @bridge.value(@bridge.number(v_to_pass) - @bridge.number(v_back)),
        v_to_review,
      )
      @bridge.put(
        @bridge.get(v_arm, "position"),
        "x",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(1.1)))) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) - @bridge.number(v_transfer),
              ),
            ),
          )
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
          ) {
          @bridge.value(0)
        } else {
          @bridge.value(
            @bridge.number(@bridge.value(1.1)) * @bridge.number(v_reach),
          )
        },
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_arm, "position"),
        "z",
        @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(0.69))),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
            ) {
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.1)))) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_transfer),
                ),
              ),
            )
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
            ) {
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(0.42))),
                ) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_to_pass) - @bridge.number(v_back),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.19)) *
                @bridge.number(v_to_review),
              ),
            )
          } else {
            @bridge.value(0)
          },
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_arm, "position"),
        "y",
        if @bridge.truth(@bridge.value(@bridge.equal(v_step, @bridge.value(0)))) {
          @bridge.add(
            @bridge.value(1.48),
            @bridge.value(
              @bridge.number(@bridge.value(0.31)) *
              @bridge.number(
                @bridge.invoke(v_move, [
                  v_t,
                  @bridge.value(0.04),
                  @bridge.value(0.28),
                ]),
              ),
            ),
          )
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
          ) {
          @bridge.value(
            @bridge.number(@bridge.value(1.79)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.217)) *
                @bridge.number(
                  @bridge.invoke(v_move, [
                    v_t,
                    @bridge.value(0),
                    @bridge.value(0.45),
                  ]),
                ),
              ),
            ),
          )
        } else {
          @bridge.value(
            @bridge.number(@bridge.add(@bridge.value(1.573), v_raised)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.095)) * @bridge.number(v_reach),
              ),
            ),
          )
        },
      )
      |> ignore
      @bridge.put(
        v_package_part,
        "visible",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
            () => {
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
                () => {
                  @bridge.value(@bridge.compare(v_t, @bridge.value(0.06), ">"))
                },
              )
            },
          ),
          () => {
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_step, @bridge.value(2))),
              () => {
                @bridge.alternative(
                  @bridge.value(@bridge.compare(v_t, @bridge.value(0.34), "<")),
                  () => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(v_t, @bridge.value(0.63), ">="),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(v_t, @bridge.value(0.95), "<"),
                        )
                      },
                    )
                  },
                )
              },
            )
          },
        ),
      )
      |> ignore
      @bridge.put(
        v_sorted,
        "visible",
        @bridge.and_then(v_inspection, () => {
          @bridge.value(@bridge.equal(v_step, @bridge.value(2)))
        }),
      )
      |> ignore
      @bridge.put(
        v_pass,
        "visible",
        @bridge.value(@bridge.compare(v_t, @bridge.value(0.34), ">=")),
      )
      |> ignore
      @bridge.put(
        v_review,
        "visible",
        @bridge.value(@bridge.compare(v_t, @bridge.value(0.95), ">=")),
      )
      |> ignore
      @bridge.put(
        v_waiting,
        "visible",
        @bridge.and_then(
          @bridge.value(@bridge.compare(v_t, @bridge.value(0.44), ">=")),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.63), "<")),
        ),
      )
      |> ignore
      @bridge.put(
        v_route,
        "visible",
        @bridge.and_then(
          @bridge.and_then(v_inspection, () => {
            @bridge.value(@bridge.equal(v_step, @bridge.value(1)))
          }),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.5), ">")),
        ),
      )
      |> ignore
      @bridge.call(
        @bridge.call(@bridge.get(v_pulse, "position"), "copy", [v_signal_start]),
        "lerp",
        [
          v_signal_end,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_t) *
                          @bridge.number(
                            @bridge.get(@bridge.global("Math"), "PI"),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.value(12)),
                    ),
                  ]),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
        ],
      )
      |> ignore
      @bridge.put(
        v_readout,
        "visible",
        @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_readout, "scale"),
        "y",
        @bridge.add(
          @bridge.value(0.077),
          @bridge.value(
            @bridge.number(@bridge.value(0.14)) * @bridge.number(v_t),
          ),
        ),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_machine.val = @bridge.value((
    v_parent : @bridge.V,
    v_s : @bridge.V,
    v_index : @bridge.V,
    v_contact : @bridge.V,
  ) => {
    let v_fixed : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_is_euv : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_assemblies : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_anchors : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_load_assemblies : Ref[@bridge.V] = Ref(@bridge.missing)
    v_load_assemblies.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_assemblies.val, "length"))),
        ) {
        @bridge.call(
          v_assemblies.val,
          "push",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              if @bridge.truth(v_is_euv.val) {
                @bridge.invoke(@bridge.get(bindings, "buildNxeAssemblies"), [
                  v_fixed.val,
                  v_anchors.val,
                ])
              } else {
                @bridge.invoke(
                  @bridge.get(bindings, "buildProcessAssemblies"),
                  [@bridge.get(v_s, "id"), v_fixed.val, v_anchors.val],
                )
              },
            ]),
          ]),
        )
        |> ignore
      }
      return v_assemblies.val
    })
    let v_mount : @bridge.V = @bridge.invoke(v_group_at.val, [
      v_parent,
      @bridge.add(
        @bridge.get(v_s, "x"),
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sign", [@bridge.get(v_s, "x")]),
          ) *
          @bridge.number(@bridge.value(0.9)),
        ),
      ),
      @bridge.value(0),
      @bridge.get(v_s, "z"),
    ])
    @bridge.put(v_mount, "name", @bridge.get(v_s, "id")) |> ignore
    @bridge.put(
      @bridge.get(v_mount, "rotation"),
      "y",
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(@bridge.get(v_s, "x"), @bridge.value(0), "<"),
          ),
        ) {
        @bridge.value(
          @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
          @bridge.number(@bridge.value(2)),
        )
      } else {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        )
      },
    )
    |> ignore
    let v_root : @bridge.V = @bridge.invoke(v_group_at.val, [v_mount])
    v_fixed.val = @bridge.invoke(v_group_at.val, [v_root])
    let v_cover : @bridge.V = @bridge.invoke(v_group_at.val, [v_root])
    v_is_euv.val = @bridge.value(@bridge.equal(v_index, @bridge.value(2)))
    let v_shadow : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "PlaneGeometry"),
          [
            if @bridge.truth(v_is_euv.val) {
              @bridge.value(6.3)
            } else {
              @bridge.value(4.8)
            },
            @bridge.value(3.1),
          ],
        ),
        v_contact,
      ],
    )
    @bridge.put(
      @bridge.get(v_shadow, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.call(@bridge.get(v_shadow, "position"), "set", [
      @bridge.value(0),
      @bridge.value(0.009),
      @bridge.value(-@bridge.number(@bridge.value(0.95))),
    ])
    |> ignore
    @bridge.call(v_root, "add", [v_shadow]) |> ignore
    let v_accent : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("color", @bridge.get(v_s, "color")),
          ("roughness", @bridge.value(0.5)),
        ]),
      ],
    )
    let v_signal : @bridge.V = @bridge.invoke(v_lit.val, [
      @bridge.get(v_s, "color"),
    ])
    let v_lamp : @bridge.V = @bridge.invoke(v_lit.val, [@bridge.value(5610897)])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_is_euv.val))) {
      @bridge.invoke(v_box.val, [
        v_fixed.val,
        v_steel.val,
        @bridge.value(0),
        @bridge.value(0.17),
        @bridge.value(-@bridge.number(@bridge.value(0.72))),
        @bridge.value(3.56),
        @bridge.value(0.34),
        @bridge.value(2.25),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_fixed.val,
        v_shell.val,
        @bridge.value(0),
        @bridge.value(0.6),
        @bridge.value(-@bridge.number(@bridge.value(0.66))),
        @bridge.value(3.4),
        @bridge.value(0.58),
        @bridge.value(1.85),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_fixed.val,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(1.11),
      @bridge.value(0.86),
      @bridge.value(0.77),
      @bridge.value(0.095),
      @bridge.value(0.69),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed.val,
      v_dark.val,
      @bridge.value(1.48),
      @bridge.value(1.35),
      @bridge.value(0.22),
      @bridge.value(0.43),
      @bridge.value(0.57),
      @bridge.value(0.22),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed.val,
      @bridge.invoke(v_lit.val, [@bridge.value(5811392)]),
      @bridge.value(1.48),
      @bridge.value(1.46),
      @bridge.value(0.34),
      @bridge.value(0.35),
      @bridge.value(0.23),
      @bridge.value(0.023),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_48683 = true
      while true {
        if first_48683 {
          first_48683 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_fixed.val,
          v_steel.val,
          @bridge.add(
            @bridge.value(1.36),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.12)),
            ),
          ),
          @bridge.value(1.29),
          @bridge.value(0.34),
          @bridge.value(0.064),
          @bridge.value(0.048),
          @bridge.value(0.021),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_fixed.val,
      v_lamp,
      @bridge.value(1.54),
      @bridge.value(1.75),
      @bridge.value(-@bridge.number(@bridge.value(0.2))),
      @bridge.value(0.14),
      @bridge.value(0.18),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fixed.val,
      v_steel.val,
      @bridge.value(1.54),
      @bridge.value(1.64),
      @bridge.value(-@bridge.number(@bridge.value(0.2))),
      @bridge.value(0.11),
      @bridge.value(0.12),
      @bridge.value(0.11),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_48851 = true
      while true {
        if first_48851 {
          first_48851 = false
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
        @bridge.invoke(v_box.val, [
          v_fixed.val,
          v_steel.val,
          @bridge.add(
            @bridge.value(-@bridge.number(@bridge.value(1.13))),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.13)),
            ),
          ),
          @bridge.value(0.62),
          @bridge.value(0.27),
          @bridge.value(0.08),
          @bridge.value(0.055),
          @bridge.value(0.018),
        ])
        |> ignore
      }
    }
    v_assemblies.val = @bridge.list([])
    v_anchors.val = @bridge.missing
    let v_action : @bridge.V = @bridge.call(
      v_tool_builders.val,
      @bridge.text(v_index),
      [
        v_fixed.val,
        v_cover,
        v_accent,
        v_signal,
        @bridge.value((v_parts : @bridge.V) => {
          ({
            v_anchors.val = v_parts
            v_anchors.val
          })
          |> ignore
          @bridge.missing
        }),
      ],
    )
    @bridge.invoke(v_batch_boxes.val, [v_fixed.val]) |> ignore
    @bridge.invoke(v_batch_boxes.val, [v_cover]) |> ignore
    let v_label : @bridge.V = @bridge.invoke(v_sign.val, [
      v_root,
      @bridge.get(v_s, "name"),
      @bridge.get(v_s, "id"),
      @bridge.add(
        @bridge.value("#"),
        @bridge.call(
          @bridge.call(@bridge.get(v_s, "color"), "toString", [
            @bridge.value(16),
          ]),
          "padStart",
          [@bridge.value(6), @bridge.value("0")],
        ),
      ),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.get(v_sign_heights.val, @bridge.text(v_index)),
      if @bridge.truth(v_is_euv.val) {
        @bridge.value(0.302)
      } else {
        @bridge.value(0.18)
      },
      @bridge.value(1.77),
    ])
    let v_wafer : @bridge.V = @bridge.invoke(v_build_wafer.val, [v_root])
    let v_arm : @bridge.V = @bridge.invoke(v_box.val, [
      v_root,
      v_accent,
      @bridge.value(0),
      @bridge.value(1.24),
      @bridge.value(-@bridge.number(@bridge.value(0.45))),
      @bridge.value(0.6),
      @bridge.value(0.043),
      @bridge.value(0.13),
    ])
    let v_pick : @bridge.V = @bridge.invoke(v_box.val, [
      v_root,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.get(v_sign_heights.val, @bridge.text(v_index))) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(-@bridge.number(@bridge.value(0.47))),
      if @bridge.truth(v_is_euv.val) {
        @bridge.value(5.22)
      } else {
        @bridge.value(3.55)
      },
      @bridge.add(
        @bridge.get(v_sign_heights.val, @bridge.text(v_index)),
        @bridge.value(0.4),
      ),
      @bridge.value(1.95),
    ])
    @bridge.put(v_pick, "visible", @bridge.value(false)) |> ignore
    return @bridge.object([
      ("mount", v_mount),
      ("root", v_root),
      ("cover", v_cover),
      ("label", v_label),
      ("pick", @bridge.list([v_pick])),
      ("wafer", v_wafer),
      ("arm", v_arm),
      ("lamp", v_lamp),
      ("action", v_action),
      ("index", v_index),
      ("assemblies", v_assemblies.val),
      ("loadAssemblies", v_load_assemblies.val),
      ("assemblyFocus", @bridge.value("")),
    ])
  })
  v_pose_tool.val = @bridge.value((
    v_machine : @bridge.V,
    v_step : @bridge.V,
    v_t : @bridge.V,
    v_active : @bridge.V,
    arg_4 : @bridge.V,
    arg_5 : @bridge.V,
  ) => {
    let v_inspection : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(false)
    })
    let v_operation : @bridge.V = @bridge.defaulted(arg_5, () => {
      @bridge.value("")
    })
    let group_49833 : @bridge.V = v_machine
    let v_index : @bridge.V = @bridge.get(group_49833, "index")
    let v_wafer : @bridge.V = @bridge.get(group_49833, "wafer")
    let v_arm : @bridge.V = @bridge.get(group_49833, "arm")
    let v_action : @bridge.V = @bridge.get(group_49833, "action")
    let v_at_process : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
      ) {
      v_t
    } else if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_step, @bridge.value(1))),
          () => {
            @bridge.and_then(v_inspection, () => {
              @bridge.value(!@bridge.equal(v_index, @bridge.value(1)))
            })
          },
        ),
      ) {
      @bridge.value(1)
    } else {
      @bridge.value(@bridge.number(@bridge.value(1)) - @bridge.number(v_t))
    }
    @bridge.put(
      v_wafer,
      "visible",
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_index, @bridge.value(0))),
          () => @bridge.value(!@bridge.equal(v_index, @bridge.value(11))),
        ),
        () => v_active,
      ),
    )
    |> ignore
    @bridge.call(@bridge.get(v_wafer, "position"), "set", [
      @bridge.call(
        @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
        "lerp",
        [
          @bridge.value(-@bridge.number(@bridge.value(0.73))),
          @bridge.get(v_wafer_centers.val, @bridge.text(v_index)),
          v_at_process,
        ],
      ),
      @bridge.value(1.295),
      @bridge.get(v_wafer_depths.val, @bridge.text(v_index)),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_wafer, "rotation"), "set", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_action, [
      if @bridge.truth(v_active) {
        v_step
      } else {
        @bridge.value(0)
      },
      if @bridge.truth(v_active) {
        v_t
      } else {
        @bridge.value(0)
      },
      v_wafer,
      v_inspection,
      v_operation,
    ])
    |> ignore
    if @bridge.truth(v_inspection) {
      @bridge.call(v_machine, "loadAssemblies", []) |> ignore
    }
    for item_50222 in @bridge.entries(@bridge.get(v_machine, "assemblies")) {
      let group_50232 : @bridge.V = item_50222
      let v_id : @bridge.V = @bridge.get(group_50232, "id")
      let v_groups : @bridge.V = @bridge.get(group_50232, "groups")
      let v_visible : @bridge.V = @bridge.and_then(v_inspection, () => {
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_machine, "assemblyFocus"))),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_machine, "assemblyFocus"), v_id),
            )
          },
        )
      })
      for item_50356 in @bridge.entries(v_groups) {
        let v_group : @bridge.V = item_50356
        @bridge.put(v_group, "visible", v_visible) |> ignore
      }
    }
    @bridge.put(
      v_arm,
      "visible",
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(v_active, () => @bridge.get(v_wafer, "visible")),
              () => @bridge.value(!@bridge.equal(v_index, @bridge.value(2))),
            ),
            () => @bridge.value(@bridge.equal(v_step, @bridge.value(0))),
          ),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.05), ">")),
        ),
        () => @bridge.value(@bridge.compare(v_t, @bridge.value(0.87), "<")),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_arm, "position"),
      "x",
      @bridge.value(
        @bridge.number(@bridge.get(@bridge.get(v_wafer, "position"), "x")) -
        @bridge.number(@bridge.value(0.31)),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_arm, "position"),
      "z",
      @bridge.get(@bridge.get(v_wafer, "position"), "z"),
    )
    |> ignore
    @bridge.missing
  })
  v_agent.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
  ) => {
    let v_person : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.call(v_parent, "add", [v_person]) |> ignore
    let v_suit : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [@bridge.object([("color", v_color), ("roughness", @bridge.value(0.7))])],
    )
    let v_body : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [v_rig_geometry.val, v_suit],
    )
    @bridge.put(@bridge.get(v_body, "position"), "y", @bridge.value(1.04))
    |> ignore
    @bridge.call(@bridge.get(v_body, "scale"), "set", [
      @bridge.value(1.55),
      @bridge.value(1.24),
      @bridge.value(1),
    ])
    |> ignore
    @bridge.call(v_person, "add", [v_body]) |> ignore
    let v_head : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [v_rig_geometry.val, v_shell.val],
    )
    @bridge.put(@bridge.get(v_head, "position"), "y", @bridge.value(1.52))
    |> ignore
    @bridge.call(@bridge.get(v_head, "scale"), "set", [
      @bridge.value(1.04),
      @bridge.value(0.69),
      @bridge.value(1),
    ])
    |> ignore
    @bridge.call(v_person, "add", [v_head]) |> ignore
    @bridge.invoke(v_box.val, [
      v_person,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(1.54),
      @bridge.value(0.114),
      @bridge.value(0.166),
      @bridge.value(0.075),
      @bridge.value(0.031),
    ])
    |> ignore
    let v_legs : @bridge.V = @bridge.list([])
    let v_arms : @bridge.V = @bridge.list([])
    for
      item_51007 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_51007
      let v_leg : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
        [],
      )
      @bridge.call(@bridge.get(v_leg, "position"), "set", [
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.1)),
        ),
        @bridge.value(0.79),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_person, "add", [v_leg]) |> ignore
      @bridge.invoke(v_box.val, [
        v_leg,
        v_suit,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.28))),
        @bridge.value(0),
        @bridge.value(0.15),
        @bridge.value(0.55),
        @bridge.value(0.17),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_leg,
        v_steel.val,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.59))),
        @bridge.value(0.048),
        @bridge.value(0.17),
        @bridge.value(0.13),
        @bridge.value(0.25),
      ])
      |> ignore
      @bridge.call(v_legs, "push", [v_leg]) |> ignore
      let v_arm : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
        [],
      )
      @bridge.call(@bridge.get(v_arm, "position"), "set", [
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.207)),
        ),
        @bridge.value(1.21),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_person, "add", [v_arm]) |> ignore
      @bridge.invoke(v_box.val, [
        v_arm,
        v_suit,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.17))),
        @bridge.value(0),
        @bridge.value(0.13),
        @bridge.value(0.37),
        @bridge.value(0.14),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_arm,
        v_shell.val,
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.37))),
        @bridge.value(0),
        @bridge.value(0.1),
        @bridge.value(0.12),
        @bridge.value(0.11),
      ])
      |> ignore
      @bridge.call(v_arms, "push", [v_arm]) |> ignore
    }
    let v_shadow : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
      [
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "CircleGeometry"),
          [@bridge.value(0.4), @bridge.value(18)],
        ),
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
          [
            @bridge.object([
              ("color", @bridge.value(2706259)),
              ("transparent", @bridge.value(true)),
              ("opacity", @bridge.value(0.17)),
              ("depthWrite", @bridge.value(false)),
            ]),
          ],
        ),
      ],
    )
    @bridge.put(
      @bridge.get(v_shadow, "rotation"),
      "x",
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    )
    |> ignore
    @bridge.call(@bridge.get(v_shadow, "scale"), "set", [
      @bridge.value(1),
      @bridge.value(0.62),
      @bridge.value(1),
    ])
    |> ignore
    @bridge.put(@bridge.get(v_shadow, "position"), "y", @bridge.value(0.008))
    |> ignore
    @bridge.call(v_parent, "add", [v_shadow]) |> ignore
    return @bridge.object([
      ("person", v_person),
      ("legs", v_legs),
      ("arms", v_arms),
      ("shadow", v_shadow),
      ("x", v_x),
    ])
  })
  v_pod.val = @bridge.value((v_parent : @bridge.V, v_hue : @bridge.V) => {
    let v_trolley : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.call(v_parent, "add", [v_trolley]) |> ignore
    let v_car : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("color", v_hue),
          ("metalness", @bridge.value(0.16)),
          ("roughness", @bridge.value(0.32)),
        ]),
      ],
    )
    @bridge.invoke(v_box.val, [
      v_trolley,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0.096),
      @bridge.value(0),
      @bridge.value(0.42),
      @bridge.value(0.16),
      @bridge.value(0.52),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_trolley,
      v_shell.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.125))),
      @bridge.value(0),
      @bridge.value(0.73),
      @bridge.value(0.26),
      @bridge.value(0.76),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_trolley,
      v_dark.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.21))),
      @bridge.value(0.01),
      @bridge.value(0.6),
      @bridge.value(0.09),
      @bridge.value(0.59),
    ])
    |> ignore
    for
      item_52000 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
          @bridge.value(0.33),
        ]),
      ) {
      let v_x : @bridge.V = item_52000
      @bridge.invoke(v_box.val, [
        v_trolley,
        v_shell.val,
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.29))),
        @bridge.value(0),
        @bridge.value(0.082),
        @bridge.value(0.26),
        @bridge.value(0.65),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_trolley,
      @bridge.invoke(v_lit.val, [v_hue]),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.15))),
      @bridge.value(0.384),
      @bridge.value(0.19),
      @bridge.value(0.034),
      @bridge.value(0.018),
    ])
    |> ignore
    let v_hoist : @bridge.V = @bridge.invoke(v_group_at.val, [v_trolley])
    for
      item_52153 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.11))),
          @bridge.value(0.11),
        ]),
      ) {
      let v_x : @bridge.V = item_52153
      @bridge.invoke(v_box.val, [
        v_hoist,
        v_steel.val,
        v_x,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.024),
        @bridge.value(1),
        @bridge.value(0.052),
      ])
      |> ignore
    }
    let v_carrier : @bridge.V = @bridge.invoke(v_group_at.val, [v_trolley])
    @bridge.invoke(v_foup.val, [
      v_carrier,
      v_car,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_carrier,
      v_steel.val,
      @bridge.value(0),
      @bridge.value(0.309),
      @bridge.value(0),
      @bridge.value(0.31),
      @bridge.value(0.064),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_batch_boxes.val, [v_trolley]) |> ignore
    @bridge.invoke(v_batch_boxes.val, [v_hoist]) |> ignore
    @bridge.invoke(v_batch_boxes.val, [v_carrier]) |> ignore
    return @bridge.object([
      ("trolley", v_trolley),
      ("hoist", v_hoist),
      ("carrier", v_carrier),
    ])
  })
  v_corridor.val = @bridge.value((v_root : @bridge.V) => {
    let v_floor : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("map", @bridge.invoke(v_grid_texture.val, [])),
          ("roughness", @bridge.value(0.74)),
        ]),
      ],
    )
    let v_wall : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("color", @bridge.value(14412265)),
          ("roughness", @bridge.value(0.7)),
        ]),
      ],
    )
    let v_beam : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("color", @bridge.value(10335418)),
          ("roughness", @bridge.value(0.62)),
        ]),
      ],
    )
    let v_white : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
      [@bridge.object([("color", @bridge.value(15335423))])],
    )
    let v_stripe : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
      [@bridge.object([("color", @bridge.value(6004132))])],
    )
    let v_garden : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("color", @bridge.value(10337184)),
          ("roughness", @bridge.value(1)),
        ]),
      ],
    )
    let v_foliage : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("color", @bridge.value(6527368)),
          ("roughness", @bridge.value(1)),
        ]),
      ],
    )
    let v_trunk : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [@bridge.object([("color", @bridge.value(9269601))])],
    )
    let v_static_bits : @bridge.V = @bridge.invoke(v_group_at.val, [v_root])
    @bridge.put(v_static_bits, "name", @bridge.value("Cleanroom Structure"))
    |> ignore
    let v_yard : @bridge.V = @bridge.invoke(v_group_at.val, [v_root])
    @bridge.put(v_yard, "name", @bridge.value("Campus")) |> ignore
    @bridge.invoke(v_box.val, [
      v_static_bits,
      v_floor,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(0),
      @bridge.value(22),
      @bridge.value(0.28),
      @bridge.value(54),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_static_bits,
      v_beam,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.35))),
      @bridge.value(0),
      @bridge.value(22.4),
      @bridge.value(0.3),
      @bridge.value(54.4),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_yard,
      v_garden,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.54))),
      @bridge.value(0),
      @bridge.value(44),
      @bridge.value(0.08),
      @bridge.value(66),
    ])
    |> ignore
    for
      item_53286 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.55))),
          @bridge.value(2.55),
        ]),
      ) {
      let v_x : @bridge.V = item_53286
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_stripe,
        v_x,
        @bridge.value(0.004),
        @bridge.value(0),
        @bridge.value(0.065),
        @bridge.value(0.008),
        @bridge.value(49.2),
      ])
      |> ignore
    }
    for
      item_53364 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(10.95))),
          @bridge.value(10.95),
        ]),
      ) {
      let v_x : @bridge.V = item_53364
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_wall,
        v_x,
        @bridge.value(0.45),
        @bridge.value(0),
        @bridge.value(0.16),
        @bridge.value(0.9),
        @bridge.value(54),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_wall,
        v_x,
        @bridge.value(4.1),
        @bridge.value(0),
        @bridge.value(0.2),
        @bridge.value(1.05),
        @bridge.value(54),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_glass.val,
        v_x,
        @bridge.value(2.26),
        @bridge.value(0),
        @bridge.value(0.06),
        @bridge.value(2.73),
        @bridge.value(54),
      ])
      |> ignore
      {
        let mut v_z : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(25)),
        )
        let mut first_53539 = true
        while true {
          if first_53539 {
            first_53539 = false
          } else {
            ({
              v_z = @bridge.add(v_z, @bridge.value(5))
              v_z
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_z, @bridge.value(25), "<=")),
            ) {
            break
          }
          @bridge.invoke(v_box.val, [
            v_static_bits,
            v_beam,
            v_x,
            @bridge.value(2.25),
            v_z,
            @bridge.value(0.23),
            @bridge.value(3.5),
            @bridge.value(0.14),
          ])
          |> ignore
        }
      }
      {
        let mut v_z : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(23)),
        )
        let mut first_53611 = true
        while true {
          if first_53611 {
            first_53611 = false
          } else {
            ({
              v_z = @bridge.add(v_z, @bridge.value(4))
              v_z
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_z, @bridge.value(23), "<=")),
            ) {
            break
          }
          @bridge.invoke(v_box.val, [
            v_static_bits,
            v_beam,
            @bridge.value(
              @bridge.number(v_x) * @bridge.number(@bridge.value(0.9)),
            ),
            @bridge.value(0.006),
            v_z,
            @bridge.value(0.74),
            @bridge.value(0.014),
            @bridge.value(1.08),
          ])
          |> ignore
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_53699 = true
          while true {
            if first_53699 {
              first_53699 = false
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
            @bridge.invoke(v_box.val, [
              v_static_bits,
              v_steel.val,
              @bridge.value(
                @bridge.number(v_x) * @bridge.number(@bridge.value(0.9)),
              ),
              @bridge.value(0.016),
              @bridge.add(
                v_z,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) - @bridge.number(@bridge.value(2)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.18)),
                ),
              ),
              @bridge.value(0.6),
              @bridge.value(0.01),
              @bridge.value(0.038),
            ])
            |> ignore
          }
        }
      }
      let mut v_z : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(24)),
      )
      let mut first_53789 = true
      while true {
        if first_53789 {
          first_53789 = false
        } else {
          ({
            v_z = @bridge.add(v_z, @bridge.value(8))
            v_z
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_z, @bridge.value(24), "<=")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_yard,
          v_trunk,
          @bridge.value(
            @bridge.number(v_x) * @bridge.number(@bridge.value(1.31)),
          ),
          @bridge.value(0.67),
          v_z,
          @bridge.value(0.23),
          @bridge.value(2.6),
          @bridge.value(0.23),
        ])
        |> ignore
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_53870 = true
        while true {
          if first_53870 {
            first_53870 = false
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
              @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<")),
            ) {
            break
          }
          let v_crown : @bridge.V = @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
            [v_crown_geometry.val, v_foliage],
          )
          @bridge.call(@bridge.get(v_crown, "position"), "set", [
            @bridge.add(
              @bridge.value(
                @bridge.number(v_x) * @bridge.number(@bridge.value(1.31)),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                  ),
                ) *
                @bridge.number(@bridge.value(0.72)),
              ),
            ),
            @bridge.add(
              @bridge.value(2.36),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                  ),
                ) *
                @bridge.number(@bridge.value(0.35)),
              ),
            ),
            @bridge.add(
              v_z,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                  ),
                ) *
                @bridge.number(@bridge.value(0.31)),
              ),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_crown, "scale"), "set", [
            @bridge.value(1.02),
            @bridge.value(0.92),
            @bridge.value(0.82),
          ])
          |> ignore
          @bridge.call(v_yard, "add", [v_crown]) |> ignore
        }
      }
    }
    for
      item_54098 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(26.92))),
          @bridge.value(26.92),
        ]),
      ) {
      let v_z : @bridge.V = item_54098
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_wall,
        @bridge.value(0),
        @bridge.value(2.3),
        v_z,
        @bridge.value(22),
        @bridge.value(4.6),
        @bridge.value(0.2),
      ])
      |> ignore
      for
        item_54181 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(6.5))),
            @bridge.value(0),
            @bridge.value(6.5),
          ]),
        ) {
        let v_x : @bridge.V = item_54181
        @bridge.invoke(v_box.val, [
          v_static_bits,
          v_beam,
          v_x,
          @bridge.value(1.28),
          @bridge.value(
            @bridge.number(v_z) * @bridge.number(@bridge.value(0.989)),
          ),
          @bridge.value(2.38),
          @bridge.value(2.54),
          @bridge.value(0.09),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_static_bits,
          v_shell.val,
          v_x,
          @bridge.value(1.18),
          @bridge.value(
            @bridge.number(v_z) * @bridge.number(@bridge.value(0.984)),
          ),
          @bridge.value(2.12),
          @bridge.value(2.3),
          @bridge.value(0.065),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_static_bits,
          v_dark.val,
          v_x,
          @bridge.value(1.65),
          @bridge.value(
            @bridge.number(v_z) * @bridge.number(@bridge.value(0.98)),
          ),
          @bridge.value(1.65),
          @bridge.value(0.54),
          @bridge.value(0.055),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_static_bits,
          v_steel.val,
          v_x,
          @bridge.value(1.1),
          @bridge.value(
            @bridge.number(v_z) * @bridge.number(@bridge.value(0.976)),
          ),
          @bridge.value(0.025),
          @bridge.value(2.1),
          @bridge.value(0.044),
        ])
        |> ignore
      }
    }
    let v_ceiling : @bridge.V = @bridge.invoke(v_group_at.val, [v_root])
    @bridge.put(v_ceiling, "name", @bridge.value("Ceiling and Filter Grid"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_ceiling,
      v_wall,
      @bridge.value(0),
      @bridge.value(4.76),
      @bridge.value(0),
      @bridge.value(22),
      @bridge.value(0.12),
      @bridge.value(54),
    ])
    |> ignore
    {
      let mut v_z : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(24)),
      )
      let mut first_54559 = true
      while true {
        if first_54559 {
          first_54559 = false
        } else {
          ({
            v_z = @bridge.add(v_z, @bridge.value(4))
            v_z
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_z, @bridge.value(24), "<=")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_ceiling,
          v_beam,
          @bridge.value(0),
          @bridge.value(4.68),
          v_z,
          @bridge.value(22),
          @bridge.value(0.14),
          @bridge.value(0.16),
        ])
        |> ignore
        for
          item_54633 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(7.8))),
              @bridge.value(0),
              @bridge.value(7.8),
            ]),
          ) {
          let v_x : @bridge.V = item_54633
          @bridge.invoke(v_box.val, [
            v_ceiling,
            v_white,
            v_x,
            @bridge.value(4.58),
            v_z,
            @bridge.value(3.3),
            @bridge.value(0.07),
            @bridge.value(0.35),
          ])
          |> ignore
        }
      }
    }
    for
      item_54708 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(4.2))),
          @bridge.value(4.2),
        ]),
      ) {
      let v_x : @bridge.V = item_54708
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_steel.val,
        v_x,
        @bridge.value(4.28),
        @bridge.value(0),
        @bridge.value(0.21),
        @bridge.value(0.12),
        @bridge.value(40.2),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_beam,
        v_x,
        @bridge.value(4.37),
        @bridge.value(0),
        @bridge.value(0.13),
        @bridge.value(0.06),
        @bridge.value(40.2),
      ])
      |> ignore
      let mut v_z : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(20)),
      )
      let mut first_54837 = true
      while true {
        if first_54837 {
          first_54837 = false
        } else {
          ({
            v_z = @bridge.add(v_z, @bridge.value(4))
            v_z
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_z, @bridge.value(20), "<=")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_static_bits,
          v_steel.val,
          v_x,
          @bridge.value(4.51),
          v_z,
          @bridge.value(0.086),
          @bridge.value(0.3),
          @bridge.value(0.09),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_static_bits,
          v_beam,
          v_x,
          @bridge.value(4.6),
          v_z,
          @bridge.value(0.52),
          @bridge.value(0.08),
          @bridge.value(0.15),
        ])
        |> ignore
      }
    }
    for
      item_54976 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(20))),
          @bridge.value(20),
        ]),
      ) {
      let v_z : @bridge.V = item_54976
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_steel.val,
        @bridge.value(0),
        @bridge.value(4.28),
        v_z,
        @bridge.value(8.5),
        @bridge.value(0.12),
        @bridge.value(0.21),
      ])
      |> ignore
      for
        item_55054 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(2.1))),
            @bridge.value(0),
            @bridge.value(2.1),
          ]),
        ) {
        let v_x : @bridge.V = item_55054
        @bridge.invoke(v_box.val, [
          v_static_bits,
          v_steel.val,
          v_x,
          @bridge.value(4.51),
          v_z,
          @bridge.value(0.09),
          @bridge.value(0.3),
          @bridge.value(0.086),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_static_bits,
      v_steel.val,
      @bridge.value(6.91),
      @bridge.value(1.04),
      @bridge.value(16),
      @bridge.value(0.98),
      @bridge.value(0.23),
      @bridge.value(9.6),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_static_bits,
      v_beam,
      @bridge.value(6.91),
      @bridge.value(1.27),
      @bridge.value(16),
      @bridge.value(1.08),
      @bridge.value(0.11),
      @bridge.value(9.8),
    ])
    |> ignore
    for
      item_55324 in @bridge.entries(
        @bridge.list([@bridge.value(6.43), @bridge.value(7.39)]),
      ) {
      let v_x : @bridge.V = item_55324
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_glass.val,
        v_x,
        @bridge.value(1.51),
        @bridge.value(16),
        @bridge.value(0.037),
        @bridge.value(0.43),
        @bridge.value(9.6),
      ])
      |> ignore
    }
    for
      item_55401 in @bridge.entries(
        @bridge.list([
          @bridge.value(12.3),
          @bridge.value(15),
          @bridge.value(17.5),
          @bridge.value(19.9),
        ]),
      ) {
      let v_z : @bridge.V = item_55401
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_steel.val,
        @bridge.value(6.91),
        @bridge.value(0.54),
        v_z,
        @bridge.value(0.55),
        @bridge.value(0.89),
        @bridge.value(0.26),
      ])
      |> ignore
    }
    let v_tray_line : @bridge.V = @bridge.invoke(v_group_at.val, [v_static_bits])
    @bridge.put(v_tray_line, "name", @bridge.value("Back End Tray Conveyor"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_tray_line,
      v_steel.val,
      @bridge.value(6.91),
      @bridge.value(1.33),
      @bridge.value(16),
      @bridge.value(0.76),
      @bridge.value(0.055),
      @bridge.value(9.4),
    ])
    |> ignore
    for
      item_55610 in @bridge.entries(
        @bridge.list([@bridge.value(2.7), @bridge.value(9)]),
      ) {
      let v_x : @bridge.V = item_55610
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_beam,
        v_x,
        @bridge.value(1.72),
        @bridge.value(8),
        @bridge.value(0.12),
        @bridge.value(3.4),
        @bridge.value(0.13),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_static_bits,
      v_glass.val,
      @bridge.value(5.85),
      @bridge.value(2.37),
      @bridge.value(8),
      @bridge.value(6.2),
      @bridge.value(1.91),
      @bridge.value(0.045),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_static_bits,
      v_stripe,
      @bridge.value(6.4),
      @bridge.value(0.01),
      @bridge.value(8),
      @bridge.value(7.3),
      @bridge.value(0.014),
      @bridge.value(0.13),
    ])
    |> ignore
    for
      item_55866 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(8))),
          @bridge.value(-@bridge.number(@bridge.value(6.65))),
          @bridge.value(-@bridge.number(@bridge.value(5.3))),
        ]),
      ) {
      let v_x : @bridge.V = item_55866
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_wall,
        v_x,
        @bridge.value(1.24),
        @bridge.value(24.6),
        @bridge.value(1.16),
        @bridge.value(2.34),
        @bridge.value(1.17),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_static_bits,
        v_beam,
        @bridge.add(v_x, @bridge.value(0.38)),
        @bridge.value(1.24),
        @bridge.value(23.99),
        @bridge.value(0.045),
        @bridge.value(0.32),
        @bridge.value(0.03),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_static_bits,
      v_steel.val,
      @bridge.value(-@bridge.number(@bridge.value(5.95))),
      @bridge.value(0.53),
      @bridge.value(22.63),
      @bridge.value(3.14),
      @bridge.value(0.13),
      @bridge.value(0.63),
    ])
    |> ignore
    for
      item_56069 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("晶圆制造"),
            @bridge.value("MOONTOWN  /  FAB 01"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(26.77))),
            @bridge.value(0),
            @bridge.value(4),
          ]),
          @bridge.list([
            @bridge.value("更衣入口"),
            @bridge.value("GOWNING"),
            @bridge.value(-@bridge.number(@bridge.value(6.55))),
            @bridge.value(23.99),
            @bridge.get(@bridge.global("Math"), "PI"),
            @bridge.value(2.7),
          ]),
          @bridge.list([
            @bridge.value("封装与终测"),
            @bridge.value("ASSEMBLY & TEST"),
            @bridge.value(6),
            @bridge.value(8.07),
            @bridge.value(0),
            @bridge.value(3.1),
          ]),
        ]),
      ) {
      let group_56079 : @bridge.V = item_56069
      let v_text : @bridge.V = @bridge.get(group_56079, "0")
      let v_sub : @bridge.V = @bridge.get(group_56079, "1")
      let v_x : @bridge.V = @bridge.get(group_56079, "2")
      let v_z : @bridge.V = @bridge.get(group_56079, "3")
      let v_angle : @bridge.V = @bridge.get(group_56079, "4")
      let v_width : @bridge.V = @bridge.get(group_56079, "5")
      let v_group : @bridge.V = @bridge.invoke(v_group_at.val, [
        v_static_bits,
        v_x,
        @bridge.value(0),
        v_z,
      ])
      @bridge.put(@bridge.get(v_group, "rotation"), "y", v_angle) |> ignore
      @bridge.invoke(v_sign.val, [
        v_group,
        v_text,
        v_sub,
        @bridge.value("#80c6ca"),
        @bridge.value(0),
        @bridge.value(3.4),
        @bridge.value(0),
        v_width,
      ])
      |> ignore
    }
    @bridge.invoke(v_batch_boxes.val, [v_static_bits]) |> ignore
    @bridge.invoke(v_batch_boxes.val, [v_ceiling]) |> ignore
    @bridge.invoke(v_batch_boxes.val, [v_yard]) |> ignore
    return @bridge.object([
      ("ceiling", v_ceiling),
      ("yard", v_yard),
      ("structure", v_static_bits),
    ])
  })
  v_batch_boxes.val = @bridge.value((v_group : @bridge.V) => {
    let v_batches : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_56554 in @bridge.entries(@bridge.get(v_group, "children")) {
      let v_mesh : @bridge.V = item_56554
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_mesh, "geometry"),
                v_box_geometry.val,
              ),
            ),
            () => @bridge.get(@bridge.get(v_mesh, "material"), "transparent"),
          ),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_batches, "has", [@bridge.get(v_mesh, "material")]),
            ),
          ),
        ) {
        @bridge.call(v_batches, "set", [
          @bridge.get(v_mesh, "material"),
          @bridge.list([]),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.call(v_batches, "get", [@bridge.get(v_mesh, "material")]),
        "push",
        [v_mesh],
      )
      |> ignore
    }
    for item_56776 in @bridge.entries(v_batches) {
      let group_56786 : @bridge.V = item_56776
      let v_material : @bridge.V = @bridge.get(group_56786, "0")
      let v_meshes : @bridge.V = @bridge.get(group_56786, "1")
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_meshes, "length"),
              @bridge.value(2),
              "<",
            ),
          ),
        ) {
        continue
      }
      let v_batch : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "InstancedMesh"),
        [v_box_geometry.val, v_material, @bridge.get(v_meshes, "length")],
      )
      @bridge.call(v_meshes, "forEach", [
        @bridge.value((v_mesh : @bridge.V, v_i : @bridge.V) => {
          @bridge.call(v_mesh, "updateMatrix", []) |> ignore
          @bridge.call(v_batch, "setMatrixAt", [
            v_i,
            @bridge.get(v_mesh, "matrix"),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(
        v_group,
        "remove",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_meshes]),
        ]),
      )
      |> ignore
      @bridge.call(v_group, "add", [v_batch]) |> ignore
    }
    @bridge.missing
  })
  v_build_fab.val = @bridge.value(() => {
    let v_root : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.put(v_root, "name", @bridge.value("MoonTown Fab")) |> ignore
    let v_hall : @bridge.V = @bridge.invoke(v_group_at.val, [v_root])
    @bridge.put(v_hall, "name", @bridge.value("Cleanroom")) |> ignore
    let group_57211 : @bridge.V = @bridge.invoke(v_corridor.val, [v_hall])
    let v_ceiling : @bridge.V = @bridge.get(group_57211, "ceiling")
    let v_yard : @bridge.V = @bridge.get(group_57211, "yard")
    let v_structure : @bridge.V = @bridge.get(group_57211, "structure")
    let v_facilities : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "buildFacilities"),
      [
        @bridge.object([
          ("box", v_box.val),
          ("drum", v_drum.val),
          ("groupAt", v_group_at.val),
          ("link", v_link.val),
          ("sign", v_sign.val),
          ("batchBoxes", v_batch_boxes.val),
        ]),
      ],
    )
    @bridge.call(v_root, "add", [@bridge.get(v_facilities, "root")]) |> ignore
    let v_shading : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("canvas")],
    )
    @bridge.put(
      v_shading,
      "width",
      @bridge.put(v_shading, "height", @bridge.value(64)),
    )
    |> ignore
    let v_ctx : @bridge.V = @bridge.call(v_shading, "getContext", [
      @bridge.value("2d"),
    ])
    let v_edge : @bridge.V = @bridge.call(v_ctx, "createRadialGradient", [
      @bridge.value(32),
      @bridge.value(32),
      @bridge.value(11),
      @bridge.value(32),
      @bridge.value(32),
      @bridge.value(32),
    ])
    @bridge.call(v_edge, "addColorStop", [
      @bridge.value(0),
      @bridge.value("#234c5990"),
    ])
    |> ignore
    @bridge.call(v_edge, "addColorStop", [
      @bridge.value(1),
      @bridge.value("#234c5900"),
    ])
    |> ignore
    @bridge.put(v_ctx, "fillStyle", v_edge) |> ignore
    @bridge.call(v_ctx, "fillRect", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(64),
      @bridge.value(64),
    ])
    |> ignore
    let v_contact : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
      [
        @bridge.object([
          (
            "map",
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "CanvasTexture"),
              [v_shading],
            ),
          ),
          ("transparent", @bridge.value(true)),
          ("depthWrite", @bridge.value(false)),
        ]),
      ],
    )
    let v_machines : @bridge.V = @bridge.call(v_stations.val, "map", [
      @bridge.value((v_s : @bridge.V, v_index : @bridge.V) => {
        @bridge.invoke(v_machine.val, [v_hall, v_s, v_index, v_contact])
      }),
    ])
    let v_agents : @bridge.V = @bridge.list([
      @bridge.invoke(v_agent.val, [
        v_hall,
        @bridge.value(12245991),
        @bridge.value(-@bridge.number(@bridge.value(1.95))),
      ]),
      @bridge.invoke(v_agent.val, [
        v_hall,
        @bridge.value(14801338),
        @bridge.value(1.95),
      ]),
    ])
    let v_pods : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(1281430),
        @bridge.value(14851900),
        @bridge.value(8156855),
      ]),
      "map",
      [
        @bridge.value((v_hue : @bridge.V) => {
          @bridge.invoke(v_pod.val, [v_hall, v_hue])
        }),
      ],
    )
    let v_trays : @bridge.V = @bridge.call(v_pods, "map", [
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_tray : @bridge.V = @bridge.invoke(v_group_at.val, [
          v_hall,
          @bridge.value(6.91),
          @bridge.value(1.4),
          @bridge.value(12),
        ])
        @bridge.invoke(v_box.val, [
          v_tray,
          v_steel.val,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.61),
          @bridge.value(0.07),
          @bridge.value(0.56),
        ])
        |> ignore
        for
          item_58098 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.16))),
              @bridge.value(0),
              @bridge.value(0.16),
            ]),
          ) {
          let v_x : @bridge.V = item_58098
          for
            item_58126 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.16))),
                @bridge.value(0),
                @bridge.value(0.16),
              ]),
            ) {
            let v_z : @bridge.V = item_58126
            @bridge.invoke(v_box.val, [
              v_tray,
              @bridge.get(v_tray_colors.val, @bridge.text(v_i)),
              v_x,
              @bridge.value(0.061),
              v_z,
              @bridge.value(0.104),
              @bridge.value(0.064),
              @bridge.value(0.105),
            ])
            |> ignore
          }
        }
        @bridge.put(v_tray, "visible", @bridge.value(false)) |> ignore
        return v_tray
      }),
    ])
    let v_blocks : @bridge.V = @bridge.call(v_stations.val, "map", [
      @bridge.value((v_s : @bridge.V, v_i : @bridge.V) => {
        @bridge.object([
          (
            "minX",
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(@bridge.get(v_s, "x"), @bridge.value(0), "<"),
                ),
              ) {
              @bridge.value(-@bridge.number(@bridge.value(7.11)))
            } else {
              @bridge.value(3.93)
            },
          ),
          (
            "maxX",
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(@bridge.get(v_s, "x"), @bridge.value(0), "<"),
                ),
              ) {
              @bridge.value(-@bridge.number(@bridge.value(3.93)))
            } else {
              @bridge.value(7.11)
            },
          ),
          (
            "minZ",
            @bridge.value(
              @bridge.number(@bridge.get(v_s, "z")) -
              @bridge.number(
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_i, @bridge.value(2))),
                  ) {
                  @bridge.value(2.63)
                } else {
                  @bridge.value(2.01)
                },
              ),
            ),
          ),
          (
            "maxZ",
            @bridge.add(
              @bridge.get(v_s, "z"),
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_i, @bridge.value(2))),
                ) {
                @bridge.value(2.63)
              } else {
                @bridge.value(2.01)
              },
            ),
          ),
        ])
      }),
    ])
    @bridge.call(v_blocks, "push", [
      @bridge.object([
        ("minX", @bridge.value(6.37)),
        ("maxX", @bridge.value(7.45)),
        ("minZ", @bridge.value(11.1)),
        ("maxZ", @bridge.value(20.9)),
      ]),
      @bridge.object([
        ("minX", @bridge.value(-@bridge.number(@bridge.value(8.6)))),
        ("maxX", @bridge.value(-@bridge.number(@bridge.value(4.69)))),
        ("minZ", @bridge.value(22.27)),
        ("maxZ", @bridge.value(25.19)),
      ]),
    ])
    |> ignore
    return @bridge.object([
      ("root", v_root),
      ("hall", v_hall),
      ("ceiling", v_ceiling),
      ("yard", v_yard),
      ("structure", v_structure),
      ("facilities", v_facilities),
      ("machines", v_machines),
      ("agents", v_agents),
      ("pods", v_pods),
      ("trays", v_trays),
      ("blocks", v_blocks),
    ])
  })
  v_stations.val = @bridge.list([
    @bridge.object([
      ("id", @bridge.value("ST-01")),
      ("name", @bridge.value("晶圆入库")),
      ("x", @bridge.value(-@bridge.number(@bridge.value(4.2)))),
      ("z", @bridge.value(20)),
      ("color", @bridge.value(3374737)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("接收"),
            @bridge.value(
              "搬运机将密封晶圆盒交给入库台。叉台从下方托起晶圆盒。",
            ),
          ]),
          @bridge.list([
            @bridge.value("提升"),
            @bridge.value("升降台沿双导轨到达目标货位的高度。"),
          ]),
          @bridge.list([
            @bridge.value("暂存"),
            @bridge.value(
              "伸缩叉把晶圆盒送上货架，放下后收回。",
            ),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("DP-02")),
      ("name", @bridge.value("薄膜沉积")),
      ("x", @bridge.value(-@bridge.number(@bridge.value(4.2)))),
      ("z", @bridge.value(4)),
      ("color", @bridge.value(5279408)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("进片"),
            @bridge.value("晶圆经隔离阀进入多工位反应腔。"),
          ]),
          @bridge.list([
            @bridge.value("沉积"),
            @bridge.value(
              "晶圆在共用腔体内逐工位转位，分布板把气体送至承片台上方。",
            ),
          ]),
          @bridge.list([
            @bridge.value("出片"),
            @bridge.value("晶圆通过传片口返回缓冲区。"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("LI-03")),
      ("name", @bridge.value("EUV 光刻")),
      ("x", @bridge.value(-@bridge.number(@bridge.value(4.2)))),
      ("z", @bridge.value(-@bridge.number(@bridge.value(12)))),
      ("color", @bridge.value(6912962)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("锡滴光源"),
            @bridge.value(
              "预脉冲将锡滴压扁，主脉冲产生等离子体。集光镜收集其中的 13.5 nm EUV。",
            ),
          ]),
          @bridge.list([
            @bridge.value("反射光路"),
            @bridge.value(
              "光束经照明镜照到反射式掩模，再由投影镜将图形缩小 4 倍。紫光为真空光路示意。",
            ),
          ]),
          @bridge.list([
            @bridge.value("双台扫描"),
            @bridge.value(
              "一台曝光时，另一台测量并对准下一片晶圆。掩模台与曝光晶圆台反向扫描。",
            ),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("ET-04")),
      ("name", @bridge.value("刻蚀")),
      ("x", @bridge.value(4.2)),
      ("z", @bridge.value(-@bridge.number(@bridge.value(20)))),
      ("color", @bridge.value(9206713)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("定位"),
            @bridge.value(
              "机械手经侧面传片口，把晶圆放到静电吸盘上。",
            ),
          ]),
          @bridge.list([
            @bridge.value("等离子刻蚀"),
            @bridge.value(
              "腔顶耦合能量产生等离子体，衬底偏置有助于离子朝晶圆运动。",
            ),
          ]),
          @bridge.list([
            @bridge.value("图形转移"),
            @bridge.value(
              "剖面放大显示开口处被刻成凹槽，掩膜下的材料保留。",
            ),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("IN-05")),
      ("name", @bridge.value("量测")),
      ("x", @bridge.value(4.2)),
      ("z", @bridge.value(-@bridge.number(@bridge.value(4)))),
      ("color", @bridge.value(3374996)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("对位"),
            @bridge.value(
              "样品台把两层套刻标记移到光学探头下。",
            ),
          ]),
          @bridge.list([
            @bridge.value("采样"),
            @bridge.value(
              "入射光照亮栅格，探头采集不同方向的衍射信号。",
            ),
          ]),
          @bridge.list([
            @bridge.value("读数"),
            @bridge.value(
              "比较衍射信号并结合标定，估算两层图形的套刻偏差。",
            ),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("TE-06")),
      ("name", @bridge.value("电性测试")),
      ("x", @bridge.value(4.2)),
      ("z", @bridge.value(4)),
      ("color", @bridge.value(5734750)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("定位"),
            @bridge.value("承片台对准芯粒上的测试焊盘。"),
          ]),
          @bridge.list([
            @bridge.value("探针接触"),
            @bridge.value("承片台抬升，晶圆焊盘与探针卡接触。"),
          ]),
          @bridge.list([
            @bridge.value("测量"),
            @bridge.value("测试仪通过探针施加信号并读取响应。"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("WC-07")),
      ("name", @bridge.value("单片清洗")),
      ("x", @bridge.value(-@bridge.number(@bridge.value(4.2)))),
      ("z", @bridge.value(12)),
      ("color", @bridge.value(4955799)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("上片"),
            @bridge.value(
              "卡盘托住晶圆边缘，外圈集液杯接住甩出的液体。",
            ),
          ]),
          @bridge.list([
            @bridge.value("喷淋"),
            @bridge.value(
              "摆臂喷嘴扫过旋转晶圆，液体由集液杯排出。",
            ),
          ]),
          @bridge.list([
            @bridge.value("冲洗干燥"),
            @bridge.value("超纯水冲洗结束后，停液并甩干。"),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("CT-08")),
      ("name", @bridge.value("涂胶显影")),
      ("x", @bridge.value(-@bridge.number(@bridge.value(4.2)))),
      ("z", @bridge.value(-@bridge.number(@bridge.value(4)))),
      ("color", @bridge.value(12878933)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("旋涂"),
            @bridge.value("旋转承片台将光刻胶铺成均匀薄膜。"),
          ]),
          @bridge.list([
            @bridge.value("烘烤"),
            @bridge.value(
              "机械手把晶圆移至热板。曝光前后可使用独立烘烤模块。",
            ),
          ]),
          @bridge.list([
            @bridge.value("显影"),
            @bridge.value(
              "曝光后的晶圆返回轨道机，显影液选择性溶解除去部分胶层。",
            ),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("IM-09")),
      ("name", @bridge.value("离子注入")),
      ("x", @bridge.value(-@bridge.number(@bridge.value(4.2)))),
      ("z", @bridge.value(-@bridge.number(@bridge.value(20)))),
      ("color", @bridge.value(13933126)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("产生离子"),
            @bridge.value("离子源形成用于掺杂的束流。"),
          ]),
          @bridge.list([
            @bridge.value("质量筛选"),
            @bridge.value("分析磁铁按质荷比分离所需离子。"),
          ]),
          @bridge.list([
            @bridge.value("束流扫描"),
            @bridge.value(
              "束流照射目标区域，改变硅的电学性质。",
            ),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("CP-10")),
      ("name", @bridge.value("CMP 抛光")),
      ("x", @bridge.value(4.2)),
      ("z", @bridge.value(-@bridge.number(@bridge.value(12)))),
      ("color", @bridge.value(9335384)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("装片"),
            @bridge.value("载头翻转晶圆，将正面压向抛光垫。"),
          ]),
          @bridge.list([
            @bridge.value("抛光"),
            @bridge.value(
              "转盘与载头相对旋转，浆料辅助去除凸起材料，修整盘维护抛光垫。",
            ),
          ]),
          @bridge.list([
            @bridge.value("抛后清洗"),
            @bridge.value(
              "双辊刷清洁两面，后续冲洗去除浆料残留。",
            ),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("PK-11")),
      ("name", @bridge.value("划片贴装")),
      ("x", @bridge.value(4.2)),
      ("z", @bridge.value(12)),
      ("color", @bridge.value(10642780)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("固定晶圆"),
            @bridge.value(
              "环形框架张紧胶膜，将晶圆固定在切割台上。",
            ),
          ]),
          @bridge.list([
            @bridge.value("沿划片道切割"),
            @bridge.value(
              "对置主轴沿划片道切入，胶膜仍托住分开的裸晶。",
            ),
          ]),
          @bridge.list([
            @bridge.value("拾取贴装"),
            @bridge.value(
              "顶针辅助脱膜，吸头举起裸晶并贴到封装基板。",
            ),
          ]),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("FT-12")),
      ("name", @bridge.value("封装终测")),
      ("x", @bridge.value(4.2)),
      ("z", @bridge.value(20)),
      ("color", @bridge.value(7433129)),
      (
        "steps",
        @bridge.list([
          @bridge.list([
            @bridge.value("上料"),
            @bridge.value("取放头从输入托盘拾起一颗封装芯片。"),
          ]),
          @bridge.list([
            @bridge.value("插座测试"),
            @bridge.value(
              "取放头压接测试插座，自动测试设备施加信号并读取响应。",
            ),
          ]),
          @bridge.list([
            @bridge.value("分选回盘"),
            @bridge.value(
              "取放头按测试结果将芯片分别送到合格和复核托盘。",
            ),
          ]),
        ]),
      ),
    ]),
  ])
  let v_tool_references : @bridge.V = @bridge.object([
    (
      "ST-01",
      @bridge.list([
        @bridge.value("Daifuku · 晶圆搬运设备"),
        @bridge.value("https://www.daifuku.com/daifuku-square/article/000999/"),
      ]),
    ),
    (
      "DP-02",
      @bridge.list([
        @bridge.value("Lam Research · VECTOR"),
        @bridge.value(
          "https://www.lamresearch.com/product/vector-product-family/",
        ),
      ]),
    ),
    (
      "LI-03",
      @bridge.list([
        @bridge.value("ASML · TWINSCAN NXE:3400C"),
        @bridge.value(
          "https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe3400c",
        ),
      ]),
    ),
    (
      "ET-04",
      @bridge.list([
        @bridge.value("Lam Research · Kiyo"),
        @bridge.value(
          "https://www.lamresearch.com/product/kiyo-product-family/",
        ),
      ]),
    ),
    (
      "IN-05",
      @bridge.list([
        @bridge.value("ASML · YieldStar 1385"),
        @bridge.value(
          "https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385",
        ),
      ]),
    ),
    (
      "TE-06",
      @bridge.list([
        @bridge.value("TEL · Prexa"),
        @bridge.value("https://www.tel.com/product/prexa.html"),
      ]),
    ),
    (
      "WC-07",
      @bridge.list([
        @bridge.value("TEL · CELLESTA"),
        @bridge.value("https://www.tel.com/product/cellesta.html"),
      ]),
    ),
    (
      "CT-08",
      @bridge.list([
        @bridge.value("TEL · 涂胶显影轨道机"),
        @bridge.value("https://www.tel.com/product/lithius.html"),
      ]),
    ),
    (
      "IM-09",
      @bridge.list([
        @bridge.value("Applied Materials · VIISta"),
        @bridge.value(
          "https://www.appliedmaterials.com/us/en/product-library/viista-900-3d.html",
        ),
      ]),
    ),
    (
      "CP-10",
      @bridge.list([
        @bridge.value("Applied Materials · Opta CMP"),
        @bridge.value(
          "https://www.appliedmaterials.com/us/en/product-library/opta-cmp.html",
        ),
      ]),
    ),
    (
      "PK-11",
      @bridge.list([
        @bridge.value("DISCO · DFD6363"),
        @bridge.value("https://www.disco.co.jp/eg/products/dicer/dfd6363.html"),
      ]),
    ),
    (
      "FT-12",
      @bridge.list([
        @bridge.value("Advantest · V93000"),
        @bridge.value(
          "https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/",
        ),
      ]),
    ),
  ])
  let v_process_references : @bridge.V = @bridge.object([
    (
      "ST-01",
      @bridge.list([
        @bridge.value("Daifuku · 洁净室仓储与搬运"),
        @bridge.value("https://www.daifuku.com/solution/cleanroom/"),
      ]),
    ),
    (
      "DP-02",
      @bridge.list([
        @bridge.value("Lam Research · 多工位沉积"),
        @bridge.value(
          "https://newsroom.lamresearch.com/2007-07-16-Novellus-Systems-Sets-New-Industry-Benchmark-for-PECVD-Throughput-with-VECTOR-Extreme",
        ),
      ]),
    ),
    (
      "LI-03",
      @bridge.list([
        @bridge.value("ASML · 光源原理"),
        @bridge.value(
          "https://www.asml.com/en/technology/lithography-principles/light-and-lasers",
        ),
      ]),
    ),
    (
      "ET-04",
      @bridge.list([
        @bridge.value("Lam Research · 刻蚀原理"),
        @bridge.value(
          "https://www.lamresearch.com/products/our-processes/etch/",
        ),
      ]),
    ),
    (
      "IN-05",
      @bridge.list([
        @bridge.value("ASML · 套刻量测原理"),
        @bridge.value(
          "https://www.asml.com/technology/lithography-principles/measuring-accuracy",
        ),
      ]),
    ),
    (
      "TE-06",
      @bridge.list([
        @bridge.value("Advantest · 晶圆测试原理"),
        @bridge.value(
          "https://www.advantest.com/en/investors/ir-library/glossary/",
        ),
      ]),
    ),
    (
      "WC-07",
      @bridge.list([
        @bridge.value("TEL · 单片清洗技术"),
        @bridge.value("https://www.tel.com/news/product/2019/20190313_001.html"),
      ]),
    ),
    (
      "CT-08",
      @bridge.list([
        @bridge.value("TEL · 涂胶显影技术"),
        @bridge.value("https://www.tel.com/blog/all/20260428_001.html"),
      ]),
    ),
    (
      "IM-09",
      @bridge.list([
        @bridge.value("Applied Materials · 离子注入原理"),
        @bridge.value(
          "https://www.appliedmaterials.com/content/applied-materials/us/en/semiconductor/products/processes/implant",
        ),
      ]),
    ),
    (
      "CP-10",
      @bridge.list([
        @bridge.value("Applied Materials · CMP 原理"),
        @bridge.value(
          "https://www.appliedmaterials.com/in/en/semiconductor/products/shape/cmp.html",
        ),
      ]),
    ),
    (
      "PK-11",
      @bridge.list([
        @bridge.value("DISCO · 划片图解"),
        @bridge.value(
          "https://disco.co.jp/eg/solution/library/dicing/basic.html",
        ),
      ]),
    ),
    (
      "FT-12",
      @bridge.list([
        @bridge.value("Advantest · 测试与分选"),
        @bridge.value(
          "https://www.advantest.com/en/investors/ir-library/glossary/",
        ),
      ]),
    ),
  ])
  let v_floor_limit : @bridge.V = @bridge.object([
    ("x", @bridge.value(10.65)),
    ("z", @bridge.value(26.5)),
  ])
  v_box_geometry.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "BoxGeometry"),
    [],
  )
  v_rig_geometry.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "CapsuleGeometry"),
    [
      @bridge.value(0.12),
      @bridge.value(0.24),
      @bridge.value(4),
      @bridge.value(8),
    ],
  )
  v_wafer_geometry.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "CylinderGeometry"),
    [
      @bridge.value(0.33),
      @bridge.value(0.33),
      @bridge.value(0.026),
      @bridge.value(40),
    ],
  )
  v_crown_geometry.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "IcosahedronGeometry"),
    [@bridge.value(1), @bridge.value(1)],
  )
  v_drum_geometry.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "CylinderGeometry"),
    [@bridge.value(1), @bridge.value(1), @bridge.value(1), @bridge.value(24)],
  )
  v_ring_geometry.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "TorusGeometry"),
    [
      @bridge.value(1),
      @bridge.value(0.065),
      @bridge.value(8),
      @bridge.value(28),
    ],
  )
  v_sphere_geometry.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "SphereGeometry"),
    [@bridge.value(1), @bridge.value(16), @bridge.value(12)],
  )
  v_steel.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(5270392)),
        ("metalness", @bridge.value(0.36)),
        ("roughness", @bridge.value(0.42)),
      ]),
    ],
  )
  v_shell.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(15068655)),
        ("roughness", @bridge.value(0.48)),
      ]),
    ],
  )
  v_dark.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(2177866)),
        ("roughness", @bridge.value(0.55)),
      ]),
    ],
  )
  v_slate_blue.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(4222347)),
        ("roughness", @bridge.value(0.55)),
      ]),
    ],
  )
  v_carrier_amber.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(12548421)),
        ("roughness", @bridge.value(0.52)),
      ]),
    ],
  )
  v_lit.val = @bridge.value((v_color : @bridge.V) => {
    @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
      [
        @bridge.object([
          ("color", v_color),
          ("emissive", v_color),
          ("emissiveIntensity", @bridge.value(0.48)),
          ("roughness", @bridge.value(0.42)),
        ]),
      ],
    )
  })
  v_glass.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(9228501)),
        ("transparent", @bridge.value(true)),
        ("opacity", @bridge.value(0.15)),
        ("depthWrite", @bridge.value(false)),
        ("roughness", @bridge.value(0.2)),
      ]),
    ],
  )
  v_wafer_surface.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(10279149)),
        ("metalness", @bridge.value(0.18)),
        ("roughness", @bridge.value(0.28)),
        ("emissive", @bridge.value(2246758)),
      ]),
    ],
  )
  v_wafer_pattern.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
    [@bridge.object([("color", @bridge.value(7892916))])],
  )
  v_tray_colors.val = @bridge.call(
    @bridge.list([
      @bridge.value(4885647),
      @bridge.value(13411421),
      @bridge.value(8549290),
    ]),
    "map",
    [
      @bridge.value((v_color : @bridge.V) => {
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
          [@bridge.object([("color", v_color)])],
        )
      }),
    ],
  )
  v_euv_purple.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(7883263)),
        ("toneMapped", @bridge.value(false)),
      ]),
    ],
  )
  v_euv_volume.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(9265663)),
        ("transparent", @bridge.value(true)),
        ("opacity", @bridge.value(0.24)),
        ("depthWrite", @bridge.value(false)),
        ("toneMapped", @bridge.value(false)),
      ]),
    ],
  )
  v_laser_orange.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshBasicMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(16744789)),
        ("toneMapped", @bridge.value(false)),
      ]),
    ],
  )
  v_polished.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(12044250)),
        ("metalness", @bridge.value(0.25)),
        ("roughness", @bridge.value(0.19)),
      ]),
    ],
  )
  v_chamber_wall.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
    [
      @bridge.object([
        ("color", @bridge.value(8689316)),
        ("metalness", @bridge.value(0.2)),
        ("roughness", @bridge.value(0.48)),
      ]),
    ],
  )
  v_vertical.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
    [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
  )
  v_scan_axis.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
    [@bridge.value(0), @bridge.value(0), @bridge.value(1)],
  )
  v_euv_exposure.val = @bridge.construct(
    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
    [
      @bridge.value(-@bridge.number(@bridge.value(0.73))),
      @bridge.value(1.308),
      @bridge.value(-@bridge.number(@bridge.value(0.68))),
    ],
  )
  v_tool_builders.val = @bridge.list([
    v_stocker.val,
    v_deposition.val,
    v_lithography.val,
    v_etch.val,
    v_metrology.val,
    v_prober.val,
    v_clean_tool.val,
    v_track.val,
    v_implant.val,
    v_cmp.val,
    v_package_tool.val,
    v_final_test.val,
  ])
  v_sign_heights.val = @bridge.list([
    @bridge.value(2.97),
    @bridge.value(2.17),
    @bridge.value(3.03),
    @bridge.value(2.78),
    @bridge.value(2.53),
    @bridge.value(1.97),
    @bridge.value(2.38),
    @bridge.value(2.35),
    @bridge.value(2.31),
    @bridge.value(2.4),
    @bridge.value(2.36),
    @bridge.value(2.19),
  ])
  v_wafer_centers.val = @bridge.list([
    @bridge.value(-@bridge.number(@bridge.value(0.72))),
    @bridge.value(0.79),
    @bridge.get(v_euv_exposure.val, "x"),
    @bridge.value(0.67),
    @bridge.value(0.67),
    @bridge.value(0.67),
    @bridge.value(0.62),
    @bridge.value(-@bridge.number(@bridge.value(0.78))),
    @bridge.value(0.81),
    @bridge.value(0.65),
    @bridge.value(-@bridge.number(@bridge.value(0.7))),
    @bridge.value(0),
  ])
  v_wafer_depths.val = @bridge.list([
    @bridge.value(-@bridge.number(@bridge.value(0.72))),
    @bridge.value(-@bridge.number(@bridge.value(0.68))),
    @bridge.get(v_euv_exposure.val, "z"),
    @bridge.value(-@bridge.number(@bridge.value(0.71))),
    @bridge.value(-@bridge.number(@bridge.value(0.67))),
    @bridge.value(-@bridge.number(@bridge.value(0.67))),
    @bridge.value(-@bridge.number(@bridge.value(0.7))),
    @bridge.value(-@bridge.number(@bridge.value(0.65))),
    @bridge.value(-@bridge.number(@bridge.value(0.69))),
    @bridge.value(-@bridge.number(@bridge.value(0.66))),
    @bridge.value(-@bridge.number(@bridge.value(0.65))),
    @bridge.value(-@bridge.number(@bridge.value(0.69))),
  ])
  @bridge.object([
    ("stations", v_stations.val),
    ("toolReferences", v_tool_references),
    ("processReferences", v_process_references),
    ("floorLimit", v_floor_limit),
    ("poseTool", v_pose_tool.val),
    ("buildFab", v_build_fab.val),
  ])
}
