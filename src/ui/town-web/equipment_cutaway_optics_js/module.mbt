///|
/// src/ui/landmark-studio/web/equipment-cutaway-optics.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_vector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shapes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_materials : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_group : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mesh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_box : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_disc : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sphere : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_span : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_line : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fasten : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_guide : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_flange : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cabinet : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_platform : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stack_light : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stop_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_display : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shell_load_port : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scanner_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_metrology_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prober_cover : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wafer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stage : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_encoder_scale : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scanner_wafer_diameter : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scanner_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field_outline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_euv_wafer_table : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_collector_mirror : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lithography : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wafer_prealigner : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspection_guide : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspection_isolator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspection_height_stage : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspection_autofocus : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_optics_sleeve : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_metrology : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_foup_load_port : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_probe_cam_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_test_head_dock : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_probing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_cutaway : Ref[@bridge.V] = Ref(@bridge.missing)
  install_optics_parts(
    bindings, v_vector, v_shapes, v_materials, v_group, v_mesh, v_box, v_disc, v_sphere,
    v_span, v_line, v_fasten, v_guide, v_flange, v_cabinet, v_platform, v_panel,
    v_stack_light, v_stop_button, v_display, v_shell_load_port, v_scanner_cover,
    v_metrology_cover, v_prober_cover, v_wafer, v_unit, v_stage, v_encoder_scale,
    v_scanner_wafer_diameter, v_scanner_field, v_field_outline, v_euv_wafer_table,
    v_collector_mirror, v_lithography, v_wafer_prealigner, v_inspection_guide, v_inspection_isolator,
    v_inspection_height_stage, v_inspection_autofocus,
  )
  v_optics_sleeve.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_center : @bridge.V,
    v_axis : @bridge.V,
    v_radius : @bridge.V,
    v_length : @bridge.V,
  ) => {
    let v_barrel : @bridge.V = @bridge.invoke(
      v_group.val,
      @bridge.spread([
        @bridge.list([v_parent]),
        @bridge.call(@bridge.global("Array"), "from", [v_center]),
      ]),
    )
    @bridge.put(v_barrel, "name", v_name) |> ignore
    if @bridge.truth(@bridge.value(@bridge.equal(v_axis, @bridge.value("x")))) {
      @bridge.put(
        @equipment_support.required(v_barrel, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_axis, @bridge.value("z")))) {
      @bridge.put(
        @equipment_support.required(v_barrel, "rotation"),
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
    let v_half : @bridge.V = @bridge.value(
      @bridge.number(v_length) / @bridge.number(@bridge.value(2)),
    )
    let v_profile : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value(
          @bridge.number(v_radius) - @bridge.number(@bridge.value(0.021)),
        ),
        @bridge.value(-@bridge.number(v_half)),
      ]),
      @bridge.list([v_radius, @bridge.value(-@bridge.number(v_half))]),
      @bridge.list([v_radius, v_half]),
      @bridge.list([
        @bridge.value(
          @bridge.number(v_radius) - @bridge.number(@bridge.value(0.021)),
        ),
        v_half,
      ]),
      @bridge.list([
        @bridge.value(
          @bridge.number(v_radius) - @bridge.number(@bridge.value(0.021)),
        ),
        @bridge.value(-@bridge.number(v_half)),
      ]),
    ])
    let v_housing : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          @bridge.call(v_profile, "map", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_59518 : @bridge.V = arg_0
              let v_r : @bridge.V = @equipment_support.required(
                group_59518, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_59518, "1",
              )
              @bridge.construct(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "Vector2",
                ),
                [v_r, v_y],
              )
            }),
          ]),
          @bridge.value(24),
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) *
            @bridge.number(@bridge.value(0.75)),
          ),
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) *
            @bridge.number(@bridge.value(1.23)),
          ),
        ]),
        @equipment_support.required(v_materials.val, "frame"),
      ],
    )
    @bridge.call(v_barrel, "add", [v_housing]) |> ignore
    let v_collar_geometry : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "TorusGeometry",
      ),
      [
        @bridge.value(
          @bridge.number(v_radius) - @bridge.number(@bridge.value(0.011)),
        ),
        @bridge.value(0.019),
        @bridge.value(6),
        @bridge.value(28),
      ],
    )
    for
      item_59693 in @bridge.entries(
        @bridge.list([@bridge.value(-@bridge.number(v_half)), v_half]),
      ) {
      let v_y : @bridge.V = item_59693
      let v_collar : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          v_collar_geometry,
          @equipment_support.required(v_materials.val, "steel"),
        ],
      )
      @bridge.put(
        @equipment_support.required(v_collar, "rotation"),
        "x",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.put(@equipment_support.required(v_collar, "position"), "y", v_y)
      |> ignore
      @bridge.call(v_barrel, "add", [v_collar]) |> ignore
    }
    return v_barrel
  })
  v_metrology.val = @bridge.value(() => {
    let group_59932 : @bridge.V = @bridge.invoke(v_unit.val, [
      @bridge.value(4.9),
      @bridge.value(3.8),
      @bridge.value(4.4),
      v_metrology_cover.val,
      @bridge.value(3.28),
    ])
    let v_root : @bridge.V = @equipment_support.required(group_59932, "root")
    let v_assembly : @bridge.V = @equipment_support.required(
      group_59932, "assembly",
    )
    let v_result : @bridge.V = @equipment_support.required(
      group_59932, "result",
    )
    let mut v_raster_mark : @bridge.V = @bridge.missing
    let mut v_raster_wafer : @bridge.V = @bridge.missing
    let mut v_raster_seat : @bridge.V = @bridge.missing
    let mut v_focus_stage : @bridge.V = @bridge.missing
    let mut v_raster_axes : @bridge.V = @bridge.missing
    let mut v_prealigner : @bridge.V = @bridge.missing
    let mut v_transfer_fork : @bridge.V = @bridge.missing
    let mut v_pick_up : @bridge.V = @bridge.missing
    let mut v_showing_autofocus : @bridge.V = @bridge.value(false)
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("steel"),
      @bridge.value(0.06),
      @bridge.value(0.422),
      @bridge.value(0.34),
      @bridge.value(2.88),
      @bridge.value(0.143),
      @bridge.value(1.98),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("dark"),
      @bridge.value(0.17),
      @bridge.value(1.18),
      @bridge.value(-@bridge.number(@bridge.value(0.8))),
      @bridge.value(2.05),
      @bridge.value(1.08),
      @bridge.value(0.19),
    ])
    |> ignore
    for
      item_60269 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.74))),
          @bridge.value(0.92),
        ]),
      ) {
      let v_x : @bridge.V = item_60269
      @bridge.invoke(v_box.val, [
        v_root,
        @bridge.value("frame"),
        v_x,
        @bridge.value(2.08),
        @bridge.value(-@bridge.number(@bridge.value(0.65))),
        @bridge.value(0.23),
        @bridge.value(2.08),
        @bridge.value(0.23),
      ])
      |> ignore
      @bridge.invoke(v_fasten.val, [
        v_root,
        v_x,
        @bridge.value(1.25),
        @bridge.value(-@bridge.number(@bridge.value(0.68))),
        @bridge.value(0.28),
        @bridge.value(0.35),
      ])
      |> ignore
    }
    @bridge.invoke(v_cabinet.val, [
      v_root,
      @bridge.value(2.1),
      @bridge.value(0.92),
      @bridge.value(0.15),
      @bridge.value(0.66),
      @bridge.value(0.93),
      @bridge.value(0.94),
      @bridge.value("glass"),
    ])
    |> ignore
    @bridge.invoke(v_line.val, [
      v_root,
      @bridge.value("cable"),
      @bridge.list([
        @bridge.list([
          @bridge.value(2.06),
          @bridge.value(1.33),
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
        ]),
        @bridge.list([
          @bridge.value(2.06),
          @bridge.value(2.67),
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
        ]),
        @bridge.list([
          @bridge.value(0.87),
          @bridge.value(2.67),
          @bridge.value(-@bridge.number(@bridge.value(0.33))),
        ]),
        @bridge.list([
          @bridge.value(0.87),
          @bridge.value(2.32),
          @bridge.value(0.18),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_line.val, [
      v_root,
      @bridge.value("copper"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.8))),
          @bridge.value(0.84),
          @bridge.value(-@bridge.number(@bridge.value(0.84))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.8))),
          @bridge.value(0.84),
          @bridge.value(0.63),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
          @bridge.value(0.84),
          @bridge.value(0.63),
        ]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("气动隔振与双轴定位"),
      @bridge.value(
        "滚动膜隔开地基振动。两层直驱滑台逐行移动晶圆，交叉滚子随保持架走半程，读头读取固定标尺。",
      ),
      @bridge.list([
        @bridge.value(0.06),
        @bridge.value(0.92),
        @bridge.value(0.34),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.15))),
        @bridge.value(0.03),
        @bridge.value(0.79),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        @bridge.put(
          v_node,
          "name",
          @bridge.value("Metrology isolated motion assembly"),
        )
        |> ignore
        let v_floor_motion : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.425))),
          @bridge.value(0),
        ])
        @bridge.put(
          v_floor_motion,
          "name",
          @bridge.value("Inspection isolator input"),
        )
        |> ignore
        let v_datum : @bridge.V = @bridge.invoke(v_group.val, [v_node])
        @bridge.put(
          v_datum,
          "name",
          @bridge.value("Inspection isolated platen"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_datum,
          @bridge.value("dark"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(0),
          @bridge.value(2.68),
          @bridge.value(0.138),
          @bridge.value(1.81),
        ])
        |> ignore
        let v_diaphragms : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.04))),
            @bridge.value(1.04),
          ]),
          "flatMap",
          [
            @bridge.value((v_x : @bridge.V) => {
              @bridge.call(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.69))),
                  @bridge.value(0.69),
                ]),
                "map",
                [
                  @bridge.value((v_z : @bridge.V) => {
                    @bridge.invoke(v_inspection_isolator.val, [
                      v_floor_motion, v_datum, v_x, v_z,
                    ])
                  }),
                ],
              )
            }),
          ],
        )
        v_x.val = @bridge.invoke(v_inspection_guide.val, [
          v_datum,
          @bridge.value("X"),
          @bridge.value(2.26),
          @bridge.value(0.51),
        ])
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(
              @equipment_support.required(v_x.val, "carriage"),
              "parent",
            ),
            "position",
          ),
          "y",
          @bridge.value(-@bridge.number(@bridge.value(0.05))),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          @equipment_support.required(v_x.val, "carriage"),
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(0.017),
          @bridge.value(0),
          @bridge.value(1.32),
          @bridge.value(0.12),
          @bridge.value(1.19),
        ])
        |> ignore
        v_z.val = @bridge.invoke(v_inspection_guide.val, [
          @equipment_support.required(v_x.val, "carriage"),
          @bridge.value("Z"),
          @bridge.value(1.35),
          @bridge.value(0.355),
        ])
        ({
          v_raster_axes = @bridge.list([v_x.val, v_z.val])
          v_raster_axes
        })
        |> ignore
        @bridge.invoke(v_box.val, [
          @equipment_support.required(v_z.val, "carriage"),
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0.021),
          @bridge.value(0),
          @bridge.value(1.07),
          @bridge.value(0.076),
          @bridge.value(0.79),
        ])
        |> ignore
        ({
          v_focus_stage = @bridge.invoke(v_inspection_height_stage.val, [
            @equipment_support.required(v_z.val, "carriage"),
          ])
          v_focus_stage
        })
        |> ignore
        let v_sample : @bridge.V = @bridge.invoke(v_wafer.val, [
          @equipment_support.required(v_focus_stage, "lift"),
          @bridge.value(0),
          @bridge.value(0.245),
          @bridge.value(0),
          @bridge.value(0.92),
        ])
        @equipment_shapes.dispatch_attach(
          @equipment_support.required(v_focus_stage, "lift"),
          "attach",
          [
            @equipment_support.required(
              @equipment_support.required(v_sample, "children"),
              @bridge.text(@bridge.value(0)),
            ),
          ],
        )
        |> ignore
        ({
          v_raster_wafer = v_sample
          v_raster_wafer
        })
        |> ignore
        ({
          v_raster_seat = @equipment_support.required(v_sample, "parent")
          v_raster_seat
        })
        |> ignore
        @bridge.put(v_sample, "name", @bridge.value("Inspection raster wafer"))
        |> ignore
        {
          let mut v_i : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.value(2)),
          )
          let mut first_61645 = true
          while true {
            if first_61645 {
              first_61645 = false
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
            let v_mark : @bridge.V = @bridge.invoke(v_box.val, [
              v_sample,
              @bridge.value("purple"),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.041)),
              ),
              @bridge.value(0.063),
              @bridge.value(0),
              @bridge.value(0.016),
              @bridge.value(0.022),
              @bridge.value(0.18),
            ])
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
              ) {
              @bridge.put(
                v_mark,
                "name",
                @bridge.value("Inspection focus datum"),
              )
              |> ignore
              ({
                v_raster_mark = v_mark
                v_raster_mark
              })
              |> ignore
            }
          }
        }
        @bridge.put(
          @equipment_support.required(
            @equipment_support.required(
              @equipment_support.required(v_z.val, "carriage"),
              "parent",
            ),
            "position",
          ),
          "y",
          @bridge.value(0.094),
        )
        |> ignore
        let group_61899 : @bridge.V = @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "MathUtils",
        )
        let v_step : @bridge.V = @equipment_support.required(
          group_61899, "smoothstep",
        )
        let mut v_mounted : @bridge.V = @bridge.value(1)
        return @bridge.object([
          (
            "mount",
            @bridge.value((v_t : @bridge.V) => {
              ({
                v_mounted = v_t
                v_mounted
              })
              |> ignore
              @bridge.put(
                @equipment_support.required(
                  @equipment_support.required(v_x.val, "carriage"),
                  "position",
                ),
                "y",
                @bridge.add(
                  @bridge.value(0.115),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.12)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(
                  @equipment_support.required(v_z.val, "carriage"),
                  "position",
                ),
                "y",
                @bridge.add(
                  @bridge.value(0.115),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.2)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              let v_pulse : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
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
                          @bridge.number(@bridge.value(12)),
                        ),
                      ]),
                    ) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "exp", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(-@bridge.number(@bridge.value(6))),
                          ) *
                          @bridge.number(v_p),
                        ),
                      ]),
                    ),
                  ),
                ) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(
                      @bridge.invoke(v_step, [
                        v_p,
                        @bridge.value(0.41),
                        @bridge.value(0.66),
                      ]),
                    ),
                  ),
                ),
              )
              let v_base : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(0.032)) * @bridge.number(v_pulse),
              )
              let v_payload : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(0.007)) * @bridge.number(v_pulse),
              )
              @bridge.put(
                @equipment_support.required(v_floor_motion, "position"),
                "y",
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(0.425))),
                  v_base,
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_datum, "position"),
                "y",
                @bridge.add(
                  v_payload,
                  @bridge.value(
                    @bridge.number(@bridge.value(0.103)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) -
                        @bridge.number(v_mounted),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              for item_62383 in @bridge.entries(v_diaphragms) {
                let v_flex : @bridge.V = item_62383
                @bridge.invoke(v_flex, [
                  @bridge.value(
                    @bridge.number(v_payload) - @bridge.number(v_base),
                  ),
                ])
                |> ignore
              }
              @bridge.call(v_x.val, "move", [
                @bridge.value(
                  @bridge.number(@bridge.value(0.45)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(
                              @bridge.invoke(v_step, [
                                v_p,
                                @bridge.value(0.05),
                                @bridge.value(0.21),
                              ]),
                            ) -
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.value(2)) *
                                @bridge.number(
                                  @bridge.invoke(v_step, [
                                    v_p,
                                    @bridge.value(0.31),
                                    @bridge.value(0.53),
                                  ]),
                                ),
                              ),
                            ),
                          ),
                          @bridge.value(
                            @bridge.number(@bridge.value(2)) *
                            @bridge.number(
                              @bridge.invoke(v_step, [
                                v_p,
                                @bridge.value(0.63),
                                @bridge.value(0.83),
                              ]),
                            ),
                          ),
                        ),
                      ) -
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          v_p,
                          @bridge.value(0.91),
                          @bridge.value(1),
                        ]),
                      ),
                    ),
                  ),
                ),
              ])
              |> ignore
              @bridge.call(v_z.val, "move", [
                @bridge.value(
                  @bridge.number(@bridge.value(0.24)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.add(
                            @bridge.value(
                              -@bridge.number(
                                @bridge.invoke(v_step, [
                                  v_p,
                                  @bridge.value(0),
                                  @bridge.value(0.05),
                                ]),
                              ),
                            ),
                            @bridge.invoke(v_step, [
                              v_p,
                              @bridge.value(0.21),
                              @bridge.value(0.31),
                            ]),
                          ),
                          @bridge.invoke(v_step, [
                            v_p,
                            @bridge.value(0.53),
                            @bridge.value(0.63),
                          ]),
                        ),
                      ) -
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          v_p,
                          @bridge.value(0.84),
                          @bridge.value(0.91),
                        ]),
                      ),
                    ),
                  ),
                ),
              ])
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.98),
        @bridge.value(1.16),
        @bridge.value(4.9),
      ]),
      @bridge.list([
        @bridge.value(0.06),
        @bridge.value(0.94),
        @bridge.value(0.55),
      ]),
    ])
    |> ignore
    let v_focus_tower : @bridge.V = @bridge.invoke(v_assembly, [
      @bridge.value("斜入射自动对焦"),
      @bridge.value(
        "狭缝光斜射到晶圆。接收器读出反射像的偏移，压电台校正高度，确认对焦后才启动主量测光。",
      ),
      @bridge.list([
        @bridge.value(0.06),
        @bridge.value(2.58),
        @bridge.value(0.34),
      ]),
      @bridge.list([@bridge.value(0), @bridge.value(0.28), @bridge.value(0.38)]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.put(
          v_node,
          "name",
          @bridge.value("Metrology autofocus head assembly"),
        )
        |> ignore
        let v_autofocus : @bridge.V = @bridge.invoke(
          v_inspection_autofocus.val,
          [v_node, v_raster_mark, v_focus_stage],
        )
        return @bridge.object([
          ("run", @equipment_support.required(v_autofocus, "run")),
          (
            "mount",
            @bridge.value((v_mounted : @bridge.V, v_selected : @bridge.V) => {
              ({
                v_showing_autofocus = v_selected
                v_showing_autofocus
              })
              |> ignore
              @bridge.call(v_autofocus, "mount", [v_mounted, v_selected])
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.83),
        @bridge.value(1.52),
        @bridge.value(5.9),
      ]),
      @bridge.list([
        @bridge.value(0.06),
        @bridge.value(2.11),
        @bridge.value(0.39),
      ]),
    ])
    @bridge.invoke(v_assembly, [
      @bridge.value("暗场光阑与接收器"),
      @bridge.value(
        "照明经两组中继镜和物镜到达晶圆。回光分成瞳面监测与成像两支，可拆检滤光筒、相机座和读出电路。",
      ),
      @bridge.list([
        @bridge.value(0.06),
        @bridge.value(1.96),
        @bridge.value(0.34),
      ]),
      @bridge.list([
        @bridge.value(0.12),
        @bridge.value(0.29),
        @bridge.value(1.03),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.put(
          v_node,
          "name",
          @bridge.value("Metrology dark-field optics assembly"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(0.49),
          @bridge.value(-@bridge.number(@bridge.value(0.48))),
          @bridge.value(1.88),
          @bridge.value(0.09),
          @bridge.value(0.63),
        ])
        |> ignore
        let v_mount : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0),
        ])
        @bridge.put(v_mount, "name", @bridge.value("Pupil selector mount"))
        |> ignore
        for
          item_63402 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.49))),
              @bridge.value(0.49),
            ]),
          ) {
          let v_x : @bridge.V = item_63402
          @bridge.invoke(v_box.val, [
            v_mount,
            @bridge.value("steel"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.045))),
            @bridge.value(0),
            @bridge.value(0.115),
            @bridge.value(0.103),
            @bridge.value(0.87),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_mount,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.06))),
          @bridge.value(-@bridge.number(@bridge.value(0.43))),
          @bridge.value(1.05),
          @bridge.value(0.08),
          @bridge.value(0.12),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_mount,
          @bridge.value("steel"),
          @bridge.value(-@bridge.number(@bridge.value(0.5))),
          @bridge.value(-@bridge.number(@bridge.value(0.024))),
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(0.18),
          @bridge.value(0.17),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_mount,
          @bridge.value("dark"),
          @bridge.value(-@bridge.number(@bridge.value(0.5))),
          @bridge.value(0.068),
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(0.155),
          @bridge.value(0.072),
        ])
        |> ignore
        @bridge.invoke(v_line.val, [
          v_mount,
          @bridge.value("cable"),
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.51))),
              @bridge.value(0.08),
              @bridge.value(-@bridge.number(@bridge.value(0.11))),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.65))),
              @bridge.value(0.11),
              @bridge.value(-@bridge.number(@bridge.value(0.32))),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.68))),
              @bridge.value(0.36),
              @bridge.value(-@bridge.number(@bridge.value(0.48))),
            ]),
          ]),
          @bridge.value(0.032),
        ])
        |> ignore
        let v_offset : @bridge.V = @bridge.value(0.259)
        let v_hole_radius : @bridge.V = @bridge.value(0.091)
        let v_selector : @bridge.V = @bridge.invoke(v_group.val, [v_mount])
        @bridge.put(
          v_selector,
          "name",
          @bridge.value("Off-axis pupil selector"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_group.val, [
            v_selector,
            @bridge.value(-@bridge.number(v_offset)),
            @bridge.value(0),
            @bridge.value(0),
          ]),
          "name",
          @bridge.value("Dark-field pupil aperture datum"),
        )
        |> ignore
        let v_mask : @bridge.V = @bridge.call(
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Shape",
            ),
            [],
          ),
          "absarc",
          [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.422),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) *
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(false),
          ],
        )
        @bridge.call(@equipment_support.required(v_mask, "holes"), "push", [
          @bridge.call(
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Path",
              ),
              [],
            ),
            "absarc",
            [
              @bridge.value(-@bridge.number(v_offset)),
              @bridge.value(0),
              v_hole_radius,
              @bridge.value(0),
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ) *
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(true),
            ],
          ),
        ])
        |> ignore
        let v_plate : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @equipment_shapes.extrude(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "ExtrudeGeometry",
              ),
              [
                v_mask,
                @bridge.object([
                  ("depth", @bridge.value(0.032)),
                  ("bevelEnabled", @bridge.value(false)),
                  ("curveSegments", @bridge.value(20)),
                ]),
              ],
            ),
            @equipment_support.required(v_materials.val, "dark"),
          ],
        )
        @bridge.put(v_plate, "name", @bridge.value("Dark-field pupil stop"))
        |> ignore
        @bridge.put(
          @equipment_support.required(v_plate, "rotation"),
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
        @bridge.call(v_selector, "add", [v_plate]) |> ignore
        @bridge.invoke(v_disc.val, [
          v_selector,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0.043),
          @bridge.value(0),
          @bridge.value(0.1),
          @bridge.value(0.028),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_selector,
          @bridge.value("warm"),
          @bridge.value(-@bridge.number(@bridge.value(0.363))),
          @bridge.value(0.039),
          @bridge.value(0),
          @bridge.value(0.043),
          @bridge.value(0.013),
          @bridge.value(0.055),
        ])
        |> ignore
        let v_lens : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(0.16),
          @bridge.value(0),
        ])
        let v_cell : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "TorusGeometry",
              ),
              [
                @bridge.value(0.34),
                @bridge.value(0.035),
                @bridge.value(8),
                @bridge.value(36),
              ],
            ),
            @equipment_support.required(v_materials.val, "steel"),
          ],
        )
        @bridge.put(
          @equipment_support.required(v_cell, "rotation"),
          "x",
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
        @bridge.call(v_lens, "add", [v_cell]) |> ignore
        let v_lens_glass : @bridge.V = @bridge.invoke(v_disc.val, [
          v_lens,
          @bridge.value("glass"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.624),
          @bridge.value(0.042),
        ])
        @bridge.put(
          v_lens_glass,
          "material",
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "MeshStandardMaterial",
            ),
            [
              @bridge.object([
                ("color", @bridge.value(9026764)),
                ("transparent", @bridge.value(true)),
                ("opacity", @bridge.value(0.22)),
                ("depthWrite", @bridge.value(false)),
              ]),
            ],
          ),
        )
        |> ignore
        @bridge.invoke(v_optics_sleeve.val, [
          v_lens,
          @bridge.value("Dark-field relay lens barrel"),
          @bridge.list([
            @bridge.value(0),
            @bridge.value(0.012),
            @bridge.value(0),
          ]),
          @bridge.value("y"),
          @bridge.value(0.357),
          @bridge.value(0.105),
        ])
        |> ignore
        let v_fold : @bridge.V = @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("mirror"),
          @bridge.value(0),
          @bridge.value(0.39),
          @bridge.value(0),
          @bridge.value(0.25),
          @bridge.value(0.036),
          @bridge.value(0.24),
        ])
        @bridge.put(
          @equipment_support.required(v_fold, "rotation"),
          "z",
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) /
            @bridge.number(@bridge.value(4)),
          ),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(0.02),
          @bridge.value(0.5),
          @bridge.value(0),
          @bridge.value(0.31),
          @bridge.value(0.072),
          @bridge.value(0.31),
        ])
        |> ignore
        let v_camera : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0.77),
          @bridge.value(0.39),
          @bridge.value(0),
        ])
        @bridge.put(
          v_camera,
          "name",
          @bridge.value("Dark-field imaging camera cartridge"),
        )
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_camera,
          @bridge.value("steel"),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.23),
          @bridge.value(0.13),
          @bridge.value("x"),
        ])
        |> ignore
        let v_camera_entrance : @bridge.V = @bridge.invoke(v_disc.val, [
          v_camera,
          @bridge.value("black"),
          @bridge.value(-@bridge.number(@bridge.value(0.277))),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.165),
          @bridge.value(0.031),
          @bridge.value("x"),
        ])
        @bridge.put(
          v_camera_entrance,
          "name",
          @bridge.value("Dark-field camera entrance"),
        )
        |> ignore
        let v_seats : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0.82),
          @bridge.value(0.2125),
          @bridge.value(0),
        ])
        @bridge.put(
          v_seats,
          "name",
          @bridge.value("Dark-field camera locating rails"),
        )
        |> ignore
        for
          item_65351 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.135))),
              @bridge.value(0.135),
            ]),
          ) {
          let v_z : @bridge.V = item_65351
          @bridge.invoke(v_box.val, [
            v_seats,
            @bridge.value("frame"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.026))),
            v_z,
            @bridge.value(0.65),
            @bridge.value(0.06),
            @bridge.value(0.061),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_disc.val, [
              v_seats,
              @bridge.value("steel"),
              @bridge.value(0.012),
              @bridge.value(0.008),
              v_z,
              @bridge.value(0.028),
              @bridge.value(0.606),
              @bridge.value("x"),
            ]),
            "name",
            @bridge.value("Dark-field camera fixed guide"),
          )
          |> ignore
          for
            item_65531 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.273))),
                @bridge.value(0.284),
              ]),
            ) {
            let v_x : @bridge.V = item_65531
            @bridge.invoke(v_box.val, [
              v_seats,
              @bridge.value("steel"),
              v_x,
              @bridge.value(-@bridge.number(@bridge.value(0.023))),
              v_z,
              @bridge.value(0.056),
              @bridge.value(0.083),
              @bridge.value(0.067),
            ])
            |> ignore
          }
          @bridge.put(
            @bridge.invoke(v_box.val, [
              v_camera,
              @bridge.value("steel"),
              @bridge.value(0.02),
              @bridge.value(-@bridge.number(@bridge.value(0.142))),
              v_z,
              @bridge.value(0.24),
              @bridge.value(0.027),
              @bridge.value(0.048),
            ]),
            "name",
            @bridge.value("Dark-field camera guide shoe"),
          )
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_camera,
          @bridge.value("dark"),
          @bridge.value(0.014),
          @bridge.value(-@bridge.number(@bridge.value(0.132))),
          @bridge.value(0),
          @bridge.value(0.354),
          @bridge.value(0.047),
          @bridge.value(0.32),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_camera,
          @bridge.value("frame"),
          @bridge.value(0.087),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.147))),
          @bridge.value(0.211),
          @bridge.value(0.26),
          @bridge.value(0.04),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_camera,
          @bridge.value("steel"),
          @bridge.value(0.158),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.06),
          @bridge.value(0.264),
          @bridge.value(0.27),
        ])
        |> ignore
        for
          item_65859 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.116))),
              @bridge.value(0.116),
            ]),
          ) {
          let v_z : @bridge.V = item_65859
          @bridge.invoke(v_box.val, [
            v_camera,
            @bridge.value("steel"),
            @bridge.value(-@bridge.number(@bridge.value(0.078))),
            @bridge.value(0),
            v_z,
            @bridge.value(0.204),
            @bridge.value(0.029),
            @bridge.value(0.045),
          ])
          |> ignore
        }
        let v_sensor : @bridge.V = @bridge.invoke(v_box.val, [
          v_camera,
          @bridge.value("circuit"),
          @bridge.value(0.028),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.046),
          @bridge.value(0.235),
          @bridge.value(0.225),
        ])
        @bridge.put(
          v_sensor,
          "name",
          @bridge.value("Dark-field imaging sensor board"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_box.val, [
            v_camera,
            @bridge.value("chip"),
            @bridge.value(-@bridge.number(@bridge.value(0.001))),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.02),
            @bridge.value(0.104),
            @bridge.value(0.114),
          ]),
          "name",
          @bridge.value("Dark-field imaging sensor active surface"),
        )
        |> ignore
        for
          item_66157 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.077))),
              @bridge.value(0.077),
            ]),
          ) {
          let v_y : @bridge.V = item_66157
          @bridge.invoke(v_box.val, [
            v_camera,
            @bridge.value("copper"),
            @bridge.value(0.003),
            v_y,
            @bridge.value(0.006),
            @bridge.value(0.026),
            @bridge.value(0.025),
            @bridge.value(0.161),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_camera,
          @bridge.value("black"),
          @bridge.value(0.151),
          @bridge.value(0.023),
          @bridge.value(0.113),
          @bridge.value(0.092),
          @bridge.value(0.089),
          @bridge.value(0.067),
        ])
        |> ignore
        @bridge.invoke(v_fasten.val, [
          v_camera,
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.101))),
          @bridge.value(0),
          @bridge.value(0.291),
          @bridge.value(0.24),
          @bridge.value(0.029),
        ])
        |> ignore
        let v_readout : @bridge.V = @bridge.invoke(v_box.val, [
          v_camera,
          @bridge.value("read"),
          @bridge.value(0.02),
          @bridge.value(0.027),
          @bridge.value(0.15),
          @bridge.value(0.085),
          @bridge.value(0.041),
          @bridge.value(0.02),
        ])
        @bridge.put(
          v_readout,
          "name",
          @bridge.value("Dark-field camera exposure"),
        )
        |> ignore
        @bridge.invoke(v_line.val, [
          v_node,
          @bridge.value("cable"),
          @bridge.list([
            @bridge.list([
              @bridge.value(0.92),
              @bridge.value(0.41),
              @bridge.value(0),
            ]),
            @bridge.list([
              @bridge.value(1.08),
              @bridge.value(0.45),
              @bridge.value(-@bridge.number(@bridge.value(0.13))),
            ]),
            @bridge.list([
              @bridge.value(1.08),
              @bridge.value(0.52),
              @bridge.value(-@bridge.number(@bridge.value(0.44))),
            ]),
          ]),
          @bridge.value(0.03),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("circuit"),
          @bridge.value(1),
          @bridge.value(0.51),
          @bridge.value(-@bridge.number(@bridge.value(0.42))),
          @bridge.value(0.37),
          @bridge.value(0.055),
          @bridge.value(0.39),
        ])
        |> ignore
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_66581 = true
          while true {
            if first_66581 {
              first_66581 = false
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
            @bridge.invoke(v_box.val, [
              v_node,
              @bridge.value("copper"),
              @bridge.add(
                @bridge.value(0.87),
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(0.046)),
                ),
              ),
              @bridge.value(0.553),
              @bridge.value(-@bridge.number(@bridge.value(0.41))),
              @bridge.value(0.02),
              @bridge.value(0.018),
              @bridge.value(0.22),
            ])
            |> ignore
          }
        }
        let v_objective : @bridge.V = @bridge.invoke(v_disc.val, [
          v_node,
          @bridge.value("glass"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.313))),
          @bridge.value(0),
          @bridge.value(0.46),
          @bridge.value(0.036),
        ])
        @bridge.put(
          v_objective,
          "name",
          @bridge.value("Dark-field shared objective"),
        )
        |> ignore
        @bridge.put(
          v_objective,
          "material",
          @equipment_support.required(v_lens_glass, "material"),
        )
        |> ignore
        let v_objective_barrel : @bridge.V = @bridge.invoke(
          v_optics_sleeve.val,
          [
            v_node,
            @bridge.value("Dark-field objective retaining collar"),
            @bridge.list([
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.312))),
              @bridge.value(0),
            ]),
            @bridge.value("y"),
            @bridge.value(0.268),
            @bridge.value(0.104),
          ],
        )
        let v_splitter : @bridge.V = @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("glass"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.225))),
          @bridge.value(0),
          @bridge.value(0.22),
          @bridge.value(0.018),
          @bridge.value(0.196),
        ])
        @bridge.put(
          v_splitter,
          "name",
          @bridge.value("Dark-field beam splitter"),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_splitter, "rotation"),
          "z",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                -@bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(4)),
          ),
        )
        |> ignore
        @bridge.put(
          v_splitter,
          "material",
          @equipment_support.required(v_lens_glass, "material"),
        )
        |> ignore
        let v_monitor_y : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(0.266)),
        )
        let v_monitor_splitter : @bridge.V = @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("glass"),
          @bridge.value(0),
          v_monitor_y,
          @bridge.value(0),
          @bridge.value(0.52),
          @bridge.value(0.012),
          @bridge.value(0.108),
        ])
        @bridge.put(
          v_monitor_splitter,
          "name",
          @bridge.value("Pupil image receiver beam splitter"),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_monitor_splitter, "rotation"),
          "x",
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) /
            @bridge.number(@bridge.value(4)),
          ),
        )
        |> ignore
        @bridge.put(
          v_monitor_splitter,
          "material",
          @equipment_support.required(v_lens_glass, "material"),
        )
        |> ignore
        let v_monitor : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          v_monitor_y,
          @bridge.value(0.35),
        ])
        @bridge.put(
          v_monitor,
          "name",
          @bridge.value("Pupil image camera and relay"),
        )
        |> ignore
        let v_receiver_mount : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_monitor_y) - @bridge.number(@bridge.value(0.263)),
          ),
          @bridge.value(0.477),
        ])
        @bridge.put(
          v_receiver_mount,
          "name",
          @bridge.value("Pupil camera locating rail and end stop"),
        )
        |> ignore
        for
          item_67707 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.143))),
              @bridge.value(0.143),
            ]),
          ) {
          let v_x : @bridge.V = item_67707
          @bridge.invoke(v_box.val, [
            v_receiver_mount,
            @bridge.value("frame"),
            v_x,
            @bridge.value(0),
            @bridge.value(0.086),
            @bridge.value(0.046),
            @bridge.value(0.033),
            @bridge.value(0.61),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_disc.val, [
              v_receiver_mount,
              @bridge.value("steel"),
              v_x,
              @bridge.value(0.021),
              @bridge.value(0.086),
              @bridge.value(0.031),
              @bridge.value(0.59),
              @bridge.value("z"),
            ]),
            "name",
            @bridge.value("Pupil camera fixed guide"),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_box.val, [
              v_monitor,
              @bridge.value("steel"),
              v_x,
              @bridge.value(-@bridge.number(@bridge.value(0.2095))),
              @bridge.value(0.16),
              @bridge.value(0.059),
              @bridge.value(0.034),
              @bridge.value(0.192),
            ]),
            "name",
            @bridge.value("Pupil camera guide shoe"),
          )
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v_box.val, [
            v_receiver_mount,
            @bridge.value("dark"),
            @bridge.value(0),
            @bridge.value(0.019),
            @bridge.value(-@bridge.number(@bridge.value(0.0855))),
            @bridge.value(0.335),
            @bridge.value(0.076),
            @bridge.value(0.045),
          ]),
          "name",
          @bridge.value("Pupil camera seated end stop"),
        )
        |> ignore
        @bridge.invoke(v_optics_sleeve.val, [
          v_monitor,
          @bridge.value("Pupil image collection lens barrel"),
          @bridge.list([
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.245))),
          ]),
          @bridge.value("z"),
          @bridge.value(0.29),
          @bridge.value(0.09),
        ])
        |> ignore
        let v_condenser : @bridge.V = @bridge.invoke(v_disc.val, [
          v_monitor,
          @bridge.value("glass"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.245))),
          @bridge.value(0.552),
          @bridge.value(0.027),
          @bridge.value("z"),
        ])
        @bridge.put(
          v_condenser,
          "material",
          @equipment_support.required(v_lens_glass, "material"),
        )
        |> ignore
        @bridge.invoke(v_optics_sleeve.val, [
          v_monitor,
          @bridge.value("Pupil image relay barrel"),
          @bridge.list([
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.035))),
          ]),
          @bridge.value("z"),
          @bridge.value(0.171),
          @bridge.value(0.225),
        ])
        |> ignore
        for
          item_68370 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.115))),
              @bridge.value(0.039),
            ]),
          ) {
          let v_z : @bridge.V = item_68370
          let v_glass : @bridge.V = @bridge.invoke(v_disc.val, [
            v_monitor,
            @bridge.value("glass"),
            @bridge.value(0),
            @bridge.value(0),
            v_z,
            @bridge.value(0.282),
            @bridge.value(0.021),
            @bridge.value("z"),
          ])
          @bridge.put(
            v_glass,
            "material",
            @equipment_support.required(v_lens_glass, "material"),
          )
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_monitor,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.193))),
          @bridge.value(0.156),
          @bridge.value(0.415),
          @bridge.value(0.067),
          @bridge.value(0.449),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_monitor,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.127))),
          @bridge.value(0.156),
          @bridge.value(0.406),
          @bridge.value(0.087),
          @bridge.value(0.118),
        ])
        |> ignore
        let v_monitor_sensor : @bridge.V = @bridge.invoke(v_box.val, [
          v_monitor,
          @bridge.value("circuit"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.256),
          @bridge.value(0.311),
          @bridge.value(0.255),
          @bridge.value(0.043),
        ])
        @bridge.put(
          v_monitor_sensor,
          "name",
          @bridge.value("Pupil image sensor board"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_box.val, [
            v_monitor,
            @bridge.value("chip"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.229),
            @bridge.value(0.164),
            @bridge.value(0.12),
            @bridge.value(0.013),
          ]),
          "name",
          @bridge.value("Pupil image sensor active surface"),
        )
        |> ignore
        for
          item_68845 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.139))),
              @bridge.value(0.139),
            ]),
          ) {
          let v_x : @bridge.V = item_68845
          @bridge.invoke(v_disc.val, [
            v_monitor,
            @bridge.value("steel"),
            v_x,
            @bridge.value(0.094),
            @bridge.value(0.224),
            @bridge.value(0.036),
            @bridge.value(0.045),
            @bridge.value("z"),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_monitor,
          @bridge.value("black"),
          @bridge.value(0.117),
          @bridge.value(-@bridge.number(@bridge.value(0.068))),
          @bridge.value(0.288),
          @bridge.value(0.09),
          @bridge.value(0.071),
          @bridge.value(0.042),
        ])
        |> ignore
        @bridge.invoke(v_line.val, [
          v_monitor,
          @bridge.value("cable"),
          @bridge.list([
            @bridge.list([
              @bridge.value(0.117),
              @bridge.value(-@bridge.number(@bridge.value(0.068))),
              @bridge.value(0.305),
            ]),
            @bridge.list([
              @bridge.value(0.278),
              @bridge.value(-@bridge.number(@bridge.value(0.068))),
              @bridge.value(0.368),
            ]),
            @bridge.list([
              @bridge.value(0.351),
              @bridge.value(-@bridge.number(@bridge.value(0.201))),
              @bridge.value(0.363),
            ]),
          ]),
          @bridge.value(0.035),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("dark"),
          @bridge.value(0.381),
          @bridge.value(
            @bridge.number(v_monitor_y) - @bridge.number(@bridge.value(0.201)),
          ),
          @bridge.value(0.713),
          @bridge.value(0.095),
          @bridge.value(0.093),
          @bridge.value(0.115),
        ])
        |> ignore
        @bridge.invoke(v_line.val, [
          v_node,
          @bridge.value("cable"),
          @bridge.list([
            @bridge.list([
              @bridge.value(0.422),
              @bridge.value(
                @bridge.number(v_monitor_y) -
                @bridge.number(@bridge.value(0.201)),
              ),
              @bridge.value(0.713),
            ]),
            @bridge.list([
              @bridge.value(0.618),
              @bridge.value(
                @bridge.number(v_monitor_y) -
                @bridge.number(@bridge.value(0.201)),
              ),
              @bridge.value(0.713),
            ]),
            @bridge.list([
              @bridge.value(0.618),
              @bridge.value(0.3),
              @bridge.value(0.44),
            ]),
            @bridge.list([
              @bridge.value(1.03),
              @bridge.value(0.51),
              @bridge.value(-@bridge.number(@bridge.value(0.216))),
            ]),
          ]),
          @bridge.value(0.037),
        ])
        |> ignore
        let v_traces : @bridge.V = @bridge.invoke(v_group.val, [v_node])
        let v_target : @bridge.V = @bridge.call(
          @bridge.call(v_node, "worldToLocal", [
            @bridge.call(v_raster_mark, "localToWorld", [
              @bridge.invoke(v_vector.val, [
                @bridge.value(0),
                @bridge.value(0.5),
                @bridge.value(0),
              ]),
            ]),
          ]),
          "toArray",
          [],
        )
        let v_pupil_y : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(0.16)),
        )
        let v_source : @bridge.V = @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.47))),
          @bridge.value(-@bridge.number(@bridge.value(0.225))),
          @bridge.value(0),
        ])
        @bridge.invoke(v_span.val, [
          v_node,
          @bridge.value("steel"),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.6))),
            @bridge.value(-@bridge.number(@bridge.value(0.225))),
            @bridge.value(0),
          ]),
          v_source,
          @bridge.value(0.115),
        ])
        |> ignore
        let v_inlet : @bridge.V = @bridge.invoke(v_group.val, [v_node])
        @bridge.put(
          v_inlet,
          "name",
          @bridge.value("Metrology illumination relay cartridge"),
        )
        |> ignore
        let v_relay_centers : @bridge.V = @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.345))),
          @bridge.value(-@bridge.number(@bridge.value(0.168))),
        ])
        for
          item_69687 in @bridge.entries(
            @bridge.call(v_relay_centers, "entries", []),
          ) {
          let group_69698 : @bridge.V = item_69687
          let v_i : @bridge.V = @equipment_support.required(group_69698, "0")
          let v_x : @bridge.V = @equipment_support.required(group_69698, "1")
          @bridge.invoke(v_optics_sleeve.val, [
            v_inlet,
            @bridge.value(
              "Metrology illumination lens cell " +
              @bridge.text(@bridge.add(v_i, @bridge.value(1))) +
              "",
            ),
            @bridge.list([
              v_x,
              @bridge.value(-@bridge.number(@bridge.value(0.225))),
              @bridge.value(0),
            ]),
            @bridge.value("x"),
            @bridge.value(0.084),
            @bridge.value(0.065),
          ])
          |> ignore
          let v_glass : @bridge.V = @bridge.invoke(v_disc.val, [
            v_inlet,
            @bridge.value("glass"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.225))),
            @bridge.value(0),
            @bridge.value(0.143),
            @bridge.value(0.017),
            @bridge.value("x"),
          ])
          @bridge.put(
            v_glass,
            "name",
            @bridge.value(
              "Metrology illumination relay lens " +
              @bridge.text(@bridge.add(v_i, @bridge.value(1))) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            v_glass,
            "material",
            @equipment_support.required(v_lens_glass, "material"),
          )
          |> ignore
          @bridge.invoke(v_box.val, [
            v_inlet,
            @bridge.value("steel"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.339))),
            @bridge.value(-@bridge.number(@bridge.value(0.022))),
            @bridge.value(0.084),
            @bridge.value(0.087),
            @bridge.value(0.105),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_inlet,
          @bridge.value("frame"),
          @bridge.value(-@bridge.number(@bridge.value(0.25))),
          @bridge.value(-@bridge.number(@bridge.value(0.388))),
          @bridge.value(-@bridge.number(@bridge.value(0.027))),
          @bridge.value(0.31),
          @bridge.value(0.028),
          @bridge.value(0.122),
        ])
        |> ignore
        let v_illumination_rays : @bridge.V = @bridge.invoke(v_group.val, [
          v_traces,
        ])
        @bridge.put(
          v_illumination_rays,
          "name",
          @bridge.value("Metrology illumination through both relay lenses"),
        )
        |> ignore
        @bridge.invoke(v_line.val, [
          v_illumination_rays,
          @bridge.value("laser"),
          @bridge.list(
            @bridge.spread([
              @bridge.list([v_source]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_relay_centers, "map", [
                  @bridge.value((v_x : @bridge.V) => {
                    @bridge.list([
                      v_x,
                      @bridge.value(-@bridge.number(@bridge.value(0.225))),
                      @bridge.value(0),
                    ])
                  }),
                ]),
              ]),
              @bridge.list([
                @bridge.list([
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.225))),
                  @bridge.value(0),
                ]),
              ]),
            ]),
          ),
          @bridge.value(0.022),
        ])
        |> ignore
        @bridge.put(
          @bridge.invoke(v_span.val, [
            v_traces,
            @bridge.value("laser"),
            @bridge.list([
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.225))),
              @bridge.value(0),
            ]),
            v_target,
            @bridge.value(0.022),
          ]),
          "name",
          @bridge.value("Dark-field incident at wafer"),
        )
        |> ignore
        let v_zero_order : @bridge.V = @bridge.invoke(v_span.val, [
          v_traces,
          @bridge.value("light"),
          v_target,
          @bridge.list([@bridge.value(0), v_pupil_y, @bridge.value(0)]),
          @bridge.value(0.027),
        ])
        @bridge.put(
          v_zero_order,
          "name",
          @bridge.value("Zero-order ray to stop"),
        )
        |> ignore
        let v_signals : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
          "map",
          [
            @bridge.value((v_side : @bridge.V) => {
              let v_entrance : @bridge.V = @bridge.list([
                @bridge.value(@bridge.number(v_side) * @bridge.number(v_offset)),
                v_pupil_y,
                @bridge.value(0),
              ])
              let v_incoming : @bridge.V = @bridge.invoke(v_group.val, [
                v_traces,
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
              ])
              @bridge.invoke(v_line.val, [
                v_incoming,
                @bridge.value("light"),
                @bridge.list([
                  v_target,
                  @bridge.list([
                    @bridge.value(
                      @bridge.number(v_side) *
                      @bridge.number(@bridge.value(0.091)),
                    ),
                    @bridge.value(-@bridge.number(@bridge.value(0.313))),
                    @bridge.value(0),
                  ]),
                  v_entrance,
                ]),
                @bridge.value(0.026),
              ])
              |> ignore
              let v_outgoing : @bridge.V = @bridge.invoke(v_group.val, [
                v_traces,
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
              ])
              @bridge.put(
                v_outgoing,
                "name",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_side, @bridge.value(0), "<"),
                    ),
                  ) {
                  @bridge.value("Negative order transmitted")
                } else {
                  @bridge.value("Positive order transmitted")
                },
              )
              |> ignore
              @bridge.invoke(v_line.val, [
                v_outgoing,
                @bridge.value("light"),
                @bridge.list([
                  v_entrance,
                  @bridge.list([
                    @bridge.value(
                      @bridge.number(v_side) *
                      @bridge.number(@bridge.value(0.115)),
                    ),
                    @bridge.value(0.16),
                    @bridge.value(0),
                  ]),
                  @bridge.list([
                    @bridge.value(0),
                    @bridge.value(0.39),
                    @bridge.value(0),
                  ]),
                ]),
                @bridge.value(0.026),
              ])
              |> ignore
              return @bridge.object([
                ("incoming", v_incoming),
                ("outgoing", v_outgoing),
              ])
            }),
          ],
        )
        let v_camera_ray : @bridge.V = @bridge.invoke(v_span.val, [
          v_traces,
          @bridge.value("light"),
          @bridge.list([@bridge.value(0), @bridge.value(0.39), @bridge.value(0)]),
          @bridge.list([
            @bridge.value(0.4775),
            @bridge.value(0.39),
            @bridge.value(0),
          ]),
          @bridge.value(0.03),
        ])
        @bridge.put(
          v_camera_ray,
          "name",
          @bridge.value("Selected beam to camera"),
        )
        |> ignore
        let v_monitor_rays : @bridge.V = @bridge.invoke(v_group.val, [v_traces])
        @bridge.put(
          v_monitor_rays,
          "name",
          @bridge.value("Zero and first orders to pupil image detector"),
        )
        |> ignore
        let v_receive_slope : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_offset) - @bridge.number(@bridge.value(0.091)),
            ),
          ) /
          @bridge.number(@bridge.add(v_pupil_y, @bridge.value(0.313))),
        )
        let v_split_x : @bridge.V = @bridge.add(
          @bridge.value(0.091),
          @bridge.value(
            @bridge.number(@bridge.add(v_monitor_y, @bridge.value(0.313))) *
            @bridge.number(v_receive_slope),
          ),
        )
        for
          item_71346 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(0),
              @bridge.value(1),
            ]),
          ) {
          let v_order : @bridge.V = item_71346
          @bridge.invoke(v_line.val, [
            v_monitor_rays,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_order, @bridge.value(0))),
              ) {
              @bridge.value("read")
            } else {
              @bridge.value("light")
            },
            @bridge.list([
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_order) * @bridge.number(v_split_x),
                ),
                v_monitor_y,
                @bridge.value(0),
              ]),
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_order) *
                  @bridge.number(
                    @bridge.add(
                      v_split_x,
                      @bridge.value(
                        @bridge.number(@bridge.value(0.105)) *
                        @bridge.number(v_receive_slope),
                      ),
                    ),
                  ),
                ),
                v_monitor_y,
                @bridge.value(0.105),
              ]),
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_order) * @bridge.number(@bridge.value(0.113)),
                ),
                v_monitor_y,
                @bridge.value(0.235),
              ]),
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_order) * @bridge.number(@bridge.value(0.078)),
                ),
                v_monitor_y,
                @bridge.value(0.389),
              ]),
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_order) * @bridge.number(@bridge.value(0.048)),
                ),
                v_monitor_y,
                @bridge.value(0.573),
              ]),
            ]),
            @bridge.value(0.017),
          ])
          |> ignore
        }
        return @bridge.object([
          (
            "mount",
            @bridge.value((
              v_mounted : @bridge.V,
              v_selected : @bridge.V,
              v_mode : @bridge.V,
            ) => {
              @bridge.put(
                v_node,
                "visible",
                @bridge.value(!@bridge.truth(v_showing_autofocus)),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.and_then(v_selected, () => {
                    @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                  }),
                ) {
                @bridge.put(
                  @equipment_support.required(v_focus_tower, "position"),
                  "y",
                  @bridge.add(
                    @equipment_support.required(
                      @equipment_support.required(v_focus_tower, "position"),
                      "y",
                    ),
                    @bridge.value(0.47),
                  ),
                )
                |> ignore
              }
              @bridge.put(
                @equipment_support.required(v_camera, "position"),
                "x",
                @bridge.add(
                  @bridge.value(0.77),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.24)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) -
                        @bridge.number(v_mounted),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_monitor, "position"),
                "z",
                @bridge.add(
                  @bridge.value(0.35),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.3)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) -
                        @bridge.number(v_mounted),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_objective_barrel, "position"),
                "y",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.value(0.312))),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.17)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(1)) -
                          @bridge.number(v_mounted),
                        ),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_inlet, "position"),
                "x",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.value(0.13))),
                  ) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(v_mounted),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              let v_illuminated : @bridge.V = @bridge.and_then(
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.12), ">")),
                () => {
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.94), "<"))
                },
              )
              @bridge.put(v_traces, "visible", v_illuminated) |> ignore
              @bridge.put(
                @equipment_support.required(v_selector, "rotation"),
                "y",
                @bridge.value(
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ) *
                  @bridge.number(
                    @bridge.call(
                      @equipment_support.required(
                        @equipment_support.required(bindings, "Rend"),
                        "MathUtils",
                      ),
                      "smoothstep",
                      [v_p, @bridge.value(0.38), @bridge.value(0.65)],
                    ),
                  ),
                ),
              )
              |> ignore
              let v_aperture_x : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_offset))) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [
                    @equipment_support.required(
                      @equipment_support.required(v_selector, "rotation"),
                      "y",
                    ),
                  ]),
                ),
              )
              let v_aperture_z : @bridge.V = @bridge.value(
                @bridge.number(v_offset) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @equipment_support.required(
                      @equipment_support.required(v_selector, "rotation"),
                      "y",
                    ),
                  ]),
                ),
              )
              for
                item_72270 in @bridge.entries(
                  @bridge.call(v_signals, "entries", []),
                ) {
                let group_72281 : @bridge.V = item_72270
                let v_i : @bridge.V = @equipment_support.required(
                  group_72281, "0",
                )
                let group_72284 : @bridge.V = @equipment_support.required(
                  group_72281, "1",
                )
                let v_incoming : @bridge.V = @equipment_support.required(
                  group_72284, "incoming",
                )
                let v_outgoing : @bridge.V = @equipment_support.required(
                  group_72284, "outgoing",
                )
                @bridge.put(v_incoming, "visible", v_illuminated) |> ignore
                let v_order_x : @bridge.V = if @bridge.truth(
                    @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                  ) {
                  @bridge.value(-@bridge.number(v_offset))
                } else {
                  v_offset
                }
                @bridge.put(
                  v_outgoing,
                  "visible",
                  @bridge.and_then(v_illuminated, () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(@bridge.global("Math"), "hypot", [
                          @bridge.value(
                            @bridge.number(v_order_x) -
                            @bridge.number(v_aperture_x),
                          ),
                          v_aperture_z,
                        ]),
                        @bridge.value(
                          @bridge.number(v_hole_radius) -
                          @bridge.number(@bridge.value(0.016)),
                        ),
                        "<",
                      ),
                    )
                  }),
                )
                |> ignore
              }
              @bridge.put(v_zero_order, "visible", v_illuminated) |> ignore
              @bridge.put(
                v_camera_ray,
                "visible",
                @bridge.call(v_signals, "some", [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_72613 : @bridge.V = arg_0
                    let v_outgoing : @bridge.V = @equipment_support.required(
                      group_72613, "outgoing",
                    )
                    @equipment_support.required(v_outgoing, "visible")
                  }),
                ]),
              )
              |> ignore
              @bridge.put(
                v_readout,
                "visible",
                @equipment_support.required(v_camera_ray, "visible"),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(2.8),
        @bridge.value(2.1),
        @bridge.value(5),
      ]),
    ])
    |> ignore
    let v_transfer_arm : @bridge.V = @bridge.invoke(v_assembly, [
      @bridge.value("晶圆传片与定位夹"),
      @bridge.value(
        "转臂托着晶圆摆入，伸叉对准量测台，放片后退出。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1.82))),
        @bridge.value(1.26),
        @bridge.value(0.58),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
        @bridge.value(0.62),
        @bridge.value(1.03),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.put(
          v_node,
          "name",
          @bridge.value("Metrology transfer arm assembly"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("dark"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.41))),
          @bridge.value(0),
          @bridge.value(0.76),
          @bridge.value(0.28),
          @bridge.value(1.13),
        ])
        |> ignore
        @bridge.invoke(v_flange.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0.18),
          @bridge.value(0.43),
          @bridge.value("y"),
        ])
        |> ignore
        @bridge.invoke(v_guide.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.31))),
          @bridge.value(-@bridge.number(@bridge.value(0.35))),
          @bridge.value(0.69),
          @bridge.value(true),
        ])
        |> ignore
        let v_arm : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.11))),
          @bridge.value(0.18),
        ])
        @bridge.invoke(v_disc.val, [
          v_arm,
          @bridge.value("green"),
          @bridge.value(0),
          @bridge.value(0.07),
          @bridge.value(0),
          @bridge.value(0.31),
          @bridge.value(0.23),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_arm,
          @bridge.value("steel"),
          @bridge.value(0.37),
          @bridge.value(0.18),
          @bridge.value(0),
          @bridge.value(0.88),
          @bridge.value(0.1),
          @bridge.value(0.16),
        ])
        |> ignore
        let v_fork : @bridge.V = @bridge.invoke(v_group.val, [
          v_arm,
          @bridge.value(0.82),
          @bridge.value(0.2),
          @bridge.value(0),
        ])
        @bridge.put(v_fork, "name", @bridge.value("Metrology transfer fork"))
        |> ignore
        ({
          v_transfer_fork = v_fork
          v_transfer_fork
        })
        |> ignore
        @bridge.invoke(v_box.val, [
          v_fork,
          @bridge.value("frame"),
          @bridge.value(-@bridge.number(@bridge.value(0.45))),
          @bridge.value(-@bridge.number(@bridge.value(0.025))),
          @bridge.value(0),
          @bridge.value(1.08),
          @bridge.value(0.06),
          @bridge.value(0.14),
        ])
        |> ignore
        for
          item_73296 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.18))),
              @bridge.value(0.18),
            ]),
          ) {
          let v_z : @bridge.V = item_73296
          @bridge.invoke(v_box.val, [
            v_fork,
            @bridge.value("steel"),
            @bridge.value(-@bridge.number(@bridge.value(0.03))),
            @bridge.value(0),
            v_z,
            @bridge.value(0.46),
            @bridge.value(0.067),
            @bridge.value(0.085),
          ])
          |> ignore
        }
        let v_target : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_local_rotation : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Quaternion",
          ),
          [],
        )
        ({
          v_pick_up = @bridge.value((
            v_frame : @bridge.V,
            v_point : @bridge.V,
            v_orientation : @bridge.V,
          ) => {
            let v_local : @bridge.V = @bridge.call(v_node, "worldToLocal", [
              @bridge.call(v_point, "clone", []),
            ])
            @bridge.put(
              @equipment_support.required(v_arm, "position"),
              "y",
              @bridge.value(
                @bridge.number(@equipment_support.required(v_local, "y")) -
                @bridge.number(@bridge.value(0.237)),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_arm, "rotation"),
              "y",
              @bridge.call(@bridge.global("Math"), "atan2", [
                @bridge.value(
                  @bridge.number(@bridge.value(0.18)) -
                  @bridge.number(@equipment_support.required(v_local, "z")),
                ),
                @equipment_support.required(v_local, "x"),
              ]),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_fork, "position"),
              "x",
              @bridge.call(@bridge.global("Math"), "hypot", [
                @equipment_support.required(v_local, "x"),
                @bridge.value(
                  @bridge.number(@equipment_support.required(v_local, "z")) -
                  @bridge.number(@bridge.value(0.18)),
                ),
              ]),
            )
            |> ignore
            if @bridge.truth(@bridge.value(!@bridge.truth(v_frame))) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @equipment_support.required(v_frame, "parent"),
                    v_fork,
                  ),
                ),
              ) {
              @bridge.call(v_fork, "add", [v_frame]) |> ignore
            }
            @bridge.call(
              @equipment_support.required(v_frame, "position"),
              "set",
              [@bridge.value(0), @bridge.value(0.037), @bridge.value(0)],
            )
            |> ignore
            @bridge.call(
              @bridge.call(
                @equipment_support.required(v_frame, "quaternion"),
                "copy",
                [
                  @bridge.call(
                    @equipment_shapes.dispatch_get_world_quaternion(
                      v_fork,
                      "getWorldQuaternion",
                      [v_local_rotation],
                    ),
                    "invert",
                    [],
                  ),
                ],
              ),
              "multiply",
              [v_orientation],
            )
            |> ignore
            @bridge.missing
          })
          v_pick_up
        })
        |> ignore
        return @bridge.object([
          (
            "mount",
            @bridge.value(() => {
              @bridge.call(v_raster_seat, "add", [v_raster_wafer]) |> ignore
              @bridge.call(
                @equipment_support.required(v_raster_wafer, "position"),
                "set",
                [@bridge.value(0), @bridge.value(0.245), @bridge.value(0)],
              )
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              @bridge.call(v_node, "worldToLocal", [
                @bridge.call(v_raster_seat, "localToWorld", [
                  @bridge.call(v_target, "set", [
                    @bridge.value(0),
                    @bridge.value(0.245),
                    @bridge.value(0),
                  ]),
                ]),
              ])
              |> ignore
              let group_74112 : @bridge.V = @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "MathUtils",
              )
              let v_step : @bridge.V = @equipment_support.required(
                group_74112, "smoothstep",
              )
              let v_lerp : @bridge.V = @equipment_support.required(
                group_74112, "lerp",
              )
              let v_angle : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "atan2",
                [
                  @bridge.value(
                    @bridge.number(@bridge.value(0.18)) -
                    @bridge.number(@equipment_support.required(v_target, "z")),
                  ),
                  @equipment_support.required(v_target, "x"),
                ],
              )
              let v_raised : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.05),
                    @bridge.value(0.2),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.65),
                    @bridge.value(0.74),
                  ]),
                ),
              )
              let v_arrived : @bridge.V = @bridge.invoke(v_step, [
                v_p,
                @bridge.value(0.2),
                @bridge.value(0.48),
              ])
              let v_extend : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.48),
                    @bridge.value(0.63),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.81),
                    @bridge.value(0.99),
                  ]),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_arm, "rotation"),
                "y",
                @bridge.invoke(v_lerp, [
                  @bridge.value(
                    @bridge.number(v_angle) - @bridge.number(@bridge.value(1.3)),
                  ),
                  v_angle,
                  v_arrived,
                ]),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_arm, "position"),
                "y",
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.invoke(v_lerp, [
                        @bridge.value(-@bridge.number(@bridge.value(0.11))),
                        @bridge.value(
                          @bridge.number(
                            @equipment_support.required(v_target, "y"),
                          ) -
                          @bridge.number(@bridge.value(0.237)),
                        ),
                        v_arrived,
                      ]),
                      @bridge.value(
                        @bridge.number(@bridge.value(0.12)) *
                        @bridge.number(v_raised),
                      ),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.065)) *
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          v_p,
                          @bridge.value(0.75),
                          @bridge.value(0.81),
                        ]),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_fork, "position"),
                "x",
                @bridge.invoke(v_lerp, [
                  @bridge.value(0.82),
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @equipment_support.required(v_target, "x"),
                    @bridge.value(
                      @bridge.number(@equipment_support.required(v_target, "z")) -
                      @bridge.number(@bridge.value(0.18)),
                    ),
                  ]),
                  v_extend,
                ]),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(@bridge.compare(v_p, @bridge.value(0), ">")),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_p, @bridge.value(0.75), "<"),
                      )
                    },
                  ),
                ) {
                @bridge.call(v_fork, "add", [v_raster_wafer]) |> ignore
                @bridge.call(
                  @equipment_support.required(v_raster_wafer, "position"),
                  "set",
                  [@bridge.value(0), @bridge.value(0.037), @bridge.value(0)],
                )
                |> ignore
              }
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.62),
        @bridge.value(2.13),
        @bridge.value(5.1),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.91))),
        @bridge.value(1.53),
        @bridge.value(0.48),
      ]),
    ])
    @bridge.invoke(v_assembly, [
      @bridge.value("晶圆预对准与缺口检测"),
      @bridge.value(
        "真空卡盘带着晶圆转一圈。边缘遮光量用于计算圆心和缺口，随后转台与两轴滑台对准取片位置。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1.67))),
        @bridge.value(1.06),
        @bridge.value(-@bridge.number(@bridge.value(0.54))),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.53))),
        @bridge.value(0.61),
        @bridge.value(0.61),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.put(
          v_node,
          "name",
          @bridge.value("Metrology wafer prealigner assembly"),
        )
        |> ignore
        ({
          v_prealigner = @bridge.invoke(v_wafer_prealigner.val, [v_node])
          v_prealigner
        })
        |> ignore
        return {
          let object_74966 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_74966, v_prealigner,
          ])
          |> ignore
          @bridge.put(
            object_74966,
            "mount",
            @bridge.value((
              _v__ : @bridge.V,
              v_selected : @bridge.V,
              v_mode : @bridge.V,
            ) => {
              @bridge.put(
                v_transfer_arm,
                "visible",
                @bridge.value(
                  !@bridge.truth(
                    @bridge.and_then(v_selected, () => {
                      @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                    }),
                  ),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          object_74966
        }
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(-@bridge.number(@bridge.value(0.55))),
        @bridge.value(1.86),
        @bridge.value(3.48),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("同片进站与多点套刻核验"),
      @bridge.value(
        "同一缺口参考片经过对准、取片和送台。对每个位置的正负偏置光栅分别读衍射，恢复参考片的套刻偏移。",
      ),
      @bridge.list([
        @bridge.value(0.06),
        @bridge.value(1.52),
        @bridge.value(0.34),
      ]),
      @bridge.list([
        @bridge.value(0.12),
        @bridge.value(0.36),
        @bridge.value(0.32),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        let v_wafer : Ref[@bridge.V] = Ref(@bridge.missing)
        v_wafer.val = @equipment_support.required(v_prealigner, "wafer")
        let v_targets : @bridge.V = @bridge.invoke(v_group.val, [v_wafer.val])
        let v_seat : @bridge.V = @bridge.invoke(v_group.val, [
          v_raster_seat,
          @bridge.value(0),
          @bridge.value(0.245),
          @bridge.value(0),
        ])
        @bridge.put(
          v_seat,
          "name",
          @bridge.value("Metrology post-alignment seating datum"),
        )
        |> ignore
        let v_pitch : @bridge.V = @bridge.value(0.055)
        let v_bias : @bridge.V = @bridge.value(0.0075)
        let v_sites : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.25))),
              @bridge.value(-@bridge.number(@bridge.value(0.24))),
              @bridge.value(0.0028),
            ]),
            @bridge.list([
              @bridge.value(0.247),
              @bridge.value(-@bridge.number(@bridge.value(0.178))),
              @bridge.value(-@bridge.number(@bridge.value(0.0032))),
            ]),
            @bridge.list([
              @bridge.value(0.06),
              @bridge.value(0.3),
              @bridge.value(0.0041),
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_75500 : @bridge.V = arg_0
              let v_x : @bridge.V = @equipment_support.required(
                group_75500, "0",
              )
              let v_y : @bridge.V = @equipment_support.required(
                group_75500, "1",
              )
              let v_certified : @bridge.V = @equipment_support.required(
                group_75500, "2",
              )
              let v_site : @bridge.V = @bridge.invoke(v_group.val, [
                v_targets,
                v_x,
                v_y,
                @bridge.value(0.036),
              ])
              @bridge.put(
                v_site,
                "name",
                @bridge.value(
                  "Metrology reference site " + @bridge.text(v_i) + "",
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_site, "userData"),
                "certified",
                v_certified,
              )
              |> ignore
              @bridge.invoke(v_box.val, [
                v_site,
                @bridge.value("dark"),
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.003))),
                @bridge.value(0.27),
                @bridge.value(0.126),
                @bridge.value(0.006),
              ])
              |> ignore
              let v_cells : @bridge.V = @bridge.call(
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                  @bridge.value(1),
                ]),
                "map",
                [
                  @bridge.value((v_order : @bridge.V, v_k : @bridge.V) => {
                    let v_cell : @bridge.V = @bridge.invoke(v_group.val, [
                      v_site,
                      @bridge.value(
                        @bridge.number(v_order) *
                        @bridge.number(@bridge.value(0.066)),
                      ),
                      @bridge.value(0),
                      @bridge.value(0),
                    ])
                    let v_lower : @bridge.V = @bridge.invoke(v_group.val, [
                      v_cell,
                    ])
                    let v_upper : @bridge.V = @bridge.invoke(v_group.val, [
                      v_cell,
                      @bridge.add(
                        v_certified,
                        @bridge.value(
                          @bridge.number(v_order) * @bridge.number(v_bias),
                        ),
                      ),
                      @bridge.value(0),
                      @bridge.value(0),
                    ])
                    @bridge.put(
                      v_upper,
                      "name",
                      @bridge.value(
                        "Metrology grating " +
                        @bridge.text(v_i) +
                        " " +
                        @bridge.text(v_k) +
                        "",
                      ),
                    )
                    |> ignore
                    for
                      item_75956 in @bridge.entries(
                        @bridge.list([
                          @bridge.value(-@bridge.number(@bridge.value(0.038))),
                          @bridge.value(-@bridge.number(@bridge.value(0.011))),
                          @bridge.value(0.016),
                          @bridge.value(0.043),
                        ]),
                      ) {
                      let v_dx : @bridge.V = item_75956
                      @bridge.invoke(v_box.val, [
                        v_lower,
                        @bridge.value("read"),
                        v_dx,
                        @bridge.value(-@bridge.number(@bridge.value(0.016))),
                        @bridge.value(0.001),
                        @bridge.value(0.008),
                        @bridge.value(0.062),
                        @bridge.value(0.006),
                      ])
                      |> ignore
                      @bridge.invoke(v_box.val, [
                        v_upper,
                        @bridge.value("warm"),
                        v_dx,
                        @bridge.value(0.016),
                        @bridge.value(0.007),
                        @bridge.value(0.009),
                        @bridge.value(0.061),
                        @bridge.value(0.007),
                      ])
                      |> ignore
                    }
                    return @bridge.object([
                      ("lower", v_lower),
                      ("upper", v_upper),
                    ])
                  }),
                ],
              )
              return @bridge.object([("site", v_site), ("cells", v_cells)])
            }),
          ],
        )
        let v_detector : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0.765),
          @bridge.value(0.82),
          @bridge.value(0.055),
        ])
        @bridge.put(
          v_detector,
          "name",
          @bridge.value("Metrology reference grating detector"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_detector,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.28),
          @bridge.value(0.16),
          @bridge.value(0.22),
        ])
        |> ignore
        let v_bars : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
          "map",
          [
            @bridge.value((v_side : @bridge.V) => {
              @bridge.invoke(v_box.val, [
                v_detector,
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_side, @bridge.value(0), "<"),
                    ),
                  ) {
                  @bridge.value("laser")
                } else {
                  @bridge.value("read")
                },
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.058)),
                ),
                @bridge.value(0),
                @bridge.value(0.118),
                @bridge.value(0.043),
                @bridge.value(0.11),
                @bridge.value(0.012),
              ])
            }),
          ],
        )
        let v_illumination : @bridge.V = @bridge.invoke(v_span.val, [
          v_node,
          @bridge.value("light"),
          @bridge.list([@bridge.value(0), @bridge.value(0.5), @bridge.value(0)]),
          @bridge.list([
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.2))),
            @bridge.value(0),
          ]),
          @bridge.value(0.024),
        ])
        let v_objective : @bridge.V = @bridge.call(v_root, "getObjectByName", [
          @bridge.value("Dark-field shared objective"),
        ])
        let v_spot : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.2))),
          @bridge.value(0),
        ])
        @bridge.put(
          v_spot,
          "name",
          @bridge.value("Metrology reference exposure spot"),
        )
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_spot,
          @bridge.value("pulse"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.052),
          @bridge.value(0.01),
        ])
        |> ignore
        let v_start : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_end : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_path : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_park : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_orientation : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Quaternion",
          ),
          [],
        )
        let v_local_rotation : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Quaternion",
          ),
          [],
        )
        let v_matrix_point : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let group_76967 : @bridge.V = @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "MathUtils",
        )
        let v_step : @bridge.V = @equipment_support.required(
          group_76967, "smoothstep",
        )
        let _v_lerp : @bridge.V = @equipment_support.required(
          group_76967, "lerp",
        )
        let mut v_active : @bridge.V = @bridge.missing
        return @bridge.object([
          (
            "mount",
            @bridge.value((
              _v__ : @bridge.V,
              v_selected : @bridge.V,
              v_mode : @bridge.V,
            ) => {
              ({
                v_active = @bridge.and_then(v_selected, () => {
                  @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                })
                v_active
              })
              |> ignore
              @bridge.put(
                v_targets,
                "visible",
                @bridge.put(v_detector, "visible", v_active),
              )
              |> ignore
              @bridge.put(
                v_raster_wafer,
                "visible",
                @bridge.value(!@bridge.truth(v_active)),
              )
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              let v_site : Ref[@bridge.V] = Ref(@bridge.missing)
              @bridge.put(
                v_illumination,
                "visible",
                @bridge.put(v_spot, "visible", @bridge.value(false)),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_illumination, "position"),
                "y",
                @bridge.value(0.15),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_illumination, "scale"),
                "y",
                @bridge.value(0.7),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_spot, "position"),
                "y",
                @bridge.value(-@bridge.number(@bridge.value(0.2))),
              )
              |> ignore
              for item_77395 in @bridge.entries(v_bars) {
                let v_bar : @bridge.V = item_77395
                @bridge.put(
                  @equipment_support.required(v_bar, "scale"),
                  "y",
                  @bridge.value(0.11),
                )
                |> ignore
              }
              @bridge.put(
                @equipment_support.required(v_detector, "userData"),
                "site",
                @bridge.value(-@bridge.number(@bridge.value(1))),
              )
              |> ignore
              if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                return @bridge.missing
              }
              @bridge.call(v_prealigner, "run", [
                @bridge.invoke(v_step, [
                  v_p,
                  @bridge.value(0),
                  @bridge.value(0.32),
                ]),
              ])
              |> ignore
              let v_arriving : @bridge.V = @bridge.value(
                @bridge.compare(v_p, @bridge.value(0.34), ">="),
              )
              let v_seated : @bridge.V = @bridge.value(
                @bridge.compare(v_p, @bridge.value(0.75), ">="),
              )
              let v_height : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(0.24)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.invoke(v_step, [
                        v_p,
                        @bridge.value(0.34),
                        @bridge.value(0.47),
                      ]),
                    ) -
                    @bridge.number(
                      @bridge.invoke(v_step, [
                        v_p,
                        @bridge.value(0.64),
                        @bridge.value(0.75),
                      ]),
                    ),
                  ),
                ),
              )
              @bridge.call(v_wafer.val, "getWorldPosition", [v_start]) |> ignore
              @equipment_shapes.dispatch_get_world_quaternion(
                v_wafer.val,
                "getWorldQuaternion",
                [v_orientation],
              )
              |> ignore
              @bridge.call(v_raster_seat, "localToWorld", [
                @bridge.call(v_end, "set", [
                  @bridge.value(0),
                  @bridge.value(0.245),
                  @bridge.value(0),
                ]),
              ])
              |> ignore
              @bridge.call(v_transfer_fork, "localToWorld", [
                @bridge.call(v_park, "set", [
                  @bridge.value(0),
                  @bridge.value(0.037),
                  @bridge.value(0),
                ]),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.29), ">="),
                    ),
                    () => @bridge.value(!@bridge.truth(v_arriving)),
                  ),
                ) {
                @bridge.call(@bridge.call(v_path, "copy", [v_park]), "lerp", [
                  v_start,
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.29),
                    @bridge.value(0.34),
                  ]),
                ])
                |> ignore
                @bridge.invoke(v_pick_up, [@bridge.null_value, v_path])
                |> ignore
              }
              if @bridge.truth(
                  @bridge.and_then(v_arriving, () => {
                    @bridge.value(!@bridge.truth(v_seated))
                  }),
                ) {
                @bridge.call(@bridge.call(v_path, "copy", [v_start]), "lerp", [
                  v_end,
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.47),
                    @bridge.value(0.64),
                  ]),
                ])
                |> ignore
                @bridge.put(
                  v_path,
                  "y",
                  @bridge.add(
                    @equipment_support.required(v_path, "y"),
                    v_height,
                  ),
                )
                |> ignore
                @bridge.invoke(v_pick_up, [v_wafer.val, v_path, v_orientation])
                |> ignore
              } else if @bridge.truth(v_seated) {
                @bridge.call(v_raster_seat, "add", [v_wafer.val]) |> ignore
                @bridge.call(
                  @equipment_support.required(v_wafer.val, "position"),
                  "set",
                  [@bridge.value(0), @bridge.value(0.245), @bridge.value(0)],
                )
                |> ignore
                @bridge.call(
                  @bridge.call(
                    @equipment_support.required(v_wafer.val, "quaternion"),
                    "copy",
                    [
                      @bridge.call(
                        @equipment_shapes.dispatch_get_world_quaternion(
                          v_raster_seat,
                          "getWorldQuaternion",
                          [v_local_rotation],
                        ),
                        "invert",
                        [],
                      ),
                    ],
                  ),
                  "multiply",
                  [v_orientation],
                )
                |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.79), "<"),
                    ),
                  ) {
                  @bridge.call(@bridge.call(v_path, "copy", [v_end]), "lerp", [
                    v_park,
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.75),
                      @bridge.value(0.79),
                    ]),
                  ])
                  |> ignore
                  @bridge.put(
                    v_path,
                    "y",
                    @bridge.value(
                      @bridge.number(@equipment_support.required(v_path, "y")) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(0.035)) *
                          @bridge.number(
                            @bridge.call(@bridge.global("Math"), "sin", [
                              @bridge.value(
                                @bridge.number(
                                  @equipment_support.required(
                                    @bridge.global("Math"),
                                    "PI",
                                  ),
                                ) *
                                @bridge.number(
                                  @bridge.invoke(v_step, [
                                    v_p,
                                    @bridge.value(0.75),
                                    @bridge.value(0.79),
                                  ]),
                                ),
                              ),
                            ]),
                          ),
                        ),
                      ),
                    ),
                  )
                  |> ignore
                  @bridge.invoke(v_pick_up, [@bridge.null_value, v_path])
                  |> ignore
                }
              }
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.79), "<")),
                ) {
                return @bridge.missing
              }
              let v_scan : @bridge.V = @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "MathUtils",
                ),
                "clamp",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_p) -
                        @bridge.number(@bridge.value(0.79)),
                      ),
                    ) *
                    @bridge.number(@bridge.value(13)),
                  ),
                  @bridge.value(0),
                  @bridge.value(2.5),
                ],
              )
              let v_i : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "min",
                [
                  @bridge.call(@bridge.global("Math"), "floor", [v_scan]),
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(v_sites, "length"),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ],
              )
              let v_next : @bridge.V = @equipment_support.required(
                @equipment_support.required(
                  v_sites,
                  @bridge.text(
                    @bridge.call(@bridge.global("Math"), "min", [
                      @bridge.add(v_i, @bridge.value(1)),
                      @bridge.value(
                        @bridge.number(
                          @equipment_support.required(v_sites, "length"),
                        ) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ]),
                  ),
                ),
                "site",
              )
              let group_78781 : @bridge.V = @equipment_support.required(
                v_sites,
                @bridge.text(v_i),
              )
              v_site.val = @equipment_support.required(group_78781, "site")
              let v_cells : @bridge.V = @equipment_support.required(
                group_78781, "cells",
              )
              @bridge.call(
                @bridge.call(v_path, "copy", [
                  @equipment_support.required(v_site.val, "position"),
                ]),
                "lerp",
                [
                  @equipment_support.required(v_next, "position"),
                  @bridge.invoke(v_step, [
                    @bridge.value(@bridge.number(v_scan) - @bridge.number(v_i)),
                    @bridge.value(0.4),
                    @bridge.value(1),
                  ]),
                ],
              )
              |> ignore
              @bridge.call(v_root, "worldToLocal", [
                @bridge.call(v_wafer.val, "localToWorld", [v_path]),
              ])
              |> ignore
              @bridge.call(
                @equipment_support.required(
                  v_raster_axes,
                  @bridge.text(@bridge.value(0)),
                ),
                "move",
                [
                  @bridge.value(
                    @bridge.number(@bridge.value(0.06)) -
                    @bridge.number(@equipment_support.required(v_path, "x")),
                  ),
                ],
              )
              |> ignore
              @bridge.call(
                @equipment_support.required(
                  v_raster_axes,
                  @bridge.text(@bridge.value(1)),
                ),
                "move",
                [
                  @bridge.value(
                    @bridge.number(@bridge.value(0.34)) -
                    @bridge.number(@equipment_support.required(v_path, "z")),
                  ),
                ],
              )
              |> ignore
              let v_target_y : @bridge.V = @equipment_support.required(
                @bridge.call(v_node, "worldToLocal", [
                  @bridge.call(v_site.val, "getWorldPosition", [v_matrix_point]),
                ]),
                "y",
              )
              let v_emitter_y : @bridge.V = @equipment_support.required(
                @bridge.call(v_node, "worldToLocal", [
                  @bridge.call(v_objective, "localToWorld", [
                    @bridge.call(v_matrix_point, "set", [
                      @bridge.value(0),
                      @bridge.value(-@bridge.number(@bridge.value(0.5))),
                      @bridge.value(0),
                    ]),
                  ]),
                ]),
                "y",
              )
              @bridge.put(
                @equipment_support.required(v_spot, "position"),
                "y",
                v_target_y,
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_illumination, "scale"),
                "y",
                @bridge.value(
                  @bridge.number(v_emitter_y) - @bridge.number(v_target_y),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_illumination, "position"),
                "y",
                @bridge.value(
                  @bridge.number(@bridge.add(v_emitter_y, v_target_y)) /
                  @bridge.number(@bridge.value(2)),
                ),
              )
              |> ignore
              @bridge.put(
                v_spot,
                "visible",
                @bridge.put(
                  v_illumination,
                  "visible",
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(v_scan) - @bridge.number(v_i),
                      ),
                      @bridge.value(0.43),
                      "<",
                    ),
                  ),
                ),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @equipment_support.required(v_spot, "visible"),
                    ),
                  ),
                ) {
                return @bridge.missing
              }
              let v_readings : @bridge.V = @bridge.call(v_cells, "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_79458 : @bridge.V = arg_0
                  let v_lower : @bridge.V = @equipment_support.required(
                    group_79458, "lower",
                  )
                  let v_upper : @bridge.V = @equipment_support.required(
                    group_79458, "upper",
                  )
                  @bridge.value(
                    @bridge.number(@bridge.value(0.65)) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "sin", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.value(
                                      @bridge.number(
                                        @equipment_support.required(
                                          @equipment_support.required(
                                            v_upper, "position",
                                          ),
                                          "x",
                                        ),
                                      ) -
                                      @bridge.number(
                                        @equipment_support.required(
                                          @equipment_support.required(
                                            v_lower, "position",
                                          ),
                                          "x",
                                        ),
                                      ),
                                    ),
                                  ) *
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
                          ) /
                          @bridge.number(v_pitch),
                        ),
                      ]),
                    ),
                  )
                }),
              ])
              for
                item_79550 in @bridge.entries(
                  @bridge.call(v_bars, "entries", []),
                ) {
                let group_79561 : @bridge.V = item_79550
                let v_k : @bridge.V = @equipment_support.required(
                  group_79561, "0",
                )
                let v_bar : @bridge.V = @equipment_support.required(
                  group_79561, "1",
                )
                @bridge.put(
                  @equipment_support.required(v_bar, "scale"),
                  "y",
                  @bridge.value(
                    @bridge.number(@bridge.value(0.11)) *
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(0.55),
                        @bridge.value(
                          @bridge.number(@bridge.value(0.42)) *
                          @bridge.number(
                            @equipment_support.required(
                              v_readings,
                              @bridge.text(v_k),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                )
                |> ignore
              }
              @bridge.call(@bridge.global("Object"), "assign", [
                @equipment_support.required(v_detector, "userData"),
                @bridge.object([
                  ("site", v_i),
                  ("readings", v_readings),
                  ("pitch", v_pitch),
                  ("bias", v_bias),
                ]),
              ])
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(1.7),
        @bridge.value(1.86),
        @bridge.value(5.7),
      ]),
    ])
    |> ignore
    return @bridge.invoke(v_result, [])
  })
  v_foup_load_port.val = @bridge.value((v_node : @bridge.V) => {
    let group_79803 : @bridge.V = @equipment_support.required(
      @equipment_support.required(bindings, "Rend"),
      "MathUtils",
    )
    let v_step : @bridge.V = @equipment_support.required(
      group_79803, "smoothstep",
    )
    let v_lerp : @bridge.V = @equipment_support.required(group_79803, "lerp")
    let v_dock : @bridge.V = @bridge.invoke(v_group.val, [
      v_node,
      @bridge.value(-@bridge.number(@bridge.value(0.32))),
      @bridge.value(-@bridge.number(@bridge.value(0.47))),
      @bridge.value(0),
    ])
    @bridge.put(v_dock, "name", @bridge.value("FOUP docking shuttle")) |> ignore
    @bridge.invoke(v_guide.val, [
      v_node,
      @bridge.value(-@bridge.number(@bridge.value(0.74))),
      @bridge.value(-@bridge.number(@bridge.value(0.59))),
      @bridge.value(0),
      @bridge.value(1.38),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_dock,
      @bridge.value("frame"),
      @bridge.value(-@bridge.number(@bridge.value(0.71))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(1.28),
      @bridge.value(0.115),
      @bridge.value(1.09),
    ])
    |> ignore
    for
      item_80001 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.25))),
            @bridge.value(0),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.94))),
            @bridge.value(-@bridge.number(@bridge.value(0.33))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.94))),
            @bridge.value(0.33),
          ]),
        ]),
      ) {
      let group_80012 : @bridge.V = item_80001
      let v_x : @bridge.V = @equipment_support.required(group_80012, "0")
      let v_z : @bridge.V = @equipment_support.required(group_80012, "1")
      @bridge.invoke(v_disc.val, [
        v_dock,
        @bridge.value("steel"),
        v_x,
        @bridge.value(0.075),
        v_z,
        @bridge.value(0.089),
        @bridge.value(0.051),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_dock,
        @bridge.value("warm"),
        v_x,
        @bridge.value(0.103),
        v_z,
        @bridge.value(0.063),
        @bridge.value(0.021),
      ])
      |> ignore
    }
    let v_pod : @bridge.V = @bridge.invoke(v_group.val, [
      v_dock,
      @bridge.value(0),
      @bridge.value(0.47),
      @bridge.value(0),
    ])
    @bridge.put(v_pod, "name", @bridge.value("Sectioned FOUP carrier"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_pod,
      @bridge.value("green"),
      @bridge.value(-@bridge.number(@bridge.value(0.61))),
      @bridge.value(-@bridge.number(@bridge.value(0.367))),
      @bridge.value(0),
      @bridge.value(1.16),
      @bridge.value(0.068),
      @bridge.value(1.08),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_pod,
      @bridge.value("green"),
      @bridge.value(-@bridge.number(@bridge.value(1.17))),
      @bridge.value(0.125),
      @bridge.value(0),
      @bridge.value(0.082),
      @bridge.value(1.04),
      @bridge.value(1.08),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_pod,
      @bridge.value("green"),
      @bridge.value(-@bridge.number(@bridge.value(0.61))),
      @bridge.value(0.126),
      @bridge.value(-@bridge.number(@bridge.value(0.515))),
      @bridge.value(1.16),
      @bridge.value(1.04),
      @bridge.value(0.084),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_pod,
      @bridge.value("green"),
      @bridge.value(-@bridge.number(@bridge.value(0.61))),
      @bridge.value(0.615),
      @bridge.value(-@bridge.number(@bridge.value(0.16))),
      @bridge.value(1.19),
      @bridge.value(0.058),
      @bridge.value(0.76),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_pod,
      @bridge.value("steel"),
      @bridge.value(-@bridge.number(@bridge.value(0.64))),
      @bridge.value(0.668),
      @bridge.value(-@bridge.number(@bridge.value(0.14))),
      @bridge.value(0.37),
      @bridge.value(0.048),
      @bridge.value(0.34),
    ])
    |> ignore
    for
      item_80467 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.491))),
          @bridge.value(0.491),
        ]),
      ) {
      let v_z : @bridge.V = item_80467
      @bridge.invoke(v_box.val, [
        v_pod,
        @bridge.value("dark"),
        @bridge.value(-@bridge.number(@bridge.value(0.055))),
        @bridge.value(0.132),
        v_z,
        @bridge.value(0.106),
        @bridge.value(0.996),
        @bridge.value(0.089),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_pod,
        @bridge.value("green"),
        @bridge.value(-@bridge.number(@bridge.value(0.63))),
        @bridge.value(-@bridge.number(@bridge.value(0.295))),
        v_z,
        @bridge.value(0.98),
        @bridge.value(0.094),
        @bridge.value(0.052),
      ])
      |> ignore
    }
    let v_slot : @bridge.V = @bridge.value(0.167)
    let v_wafer_diameter : @bridge.V = @bridge.value(0.862)
    let v_wafer_thickness : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_wafer_diameter) *
          @bridge.number(@bridge.value(0.775)),
        ),
      ) /
      @bridge.number(@bridge.value(300)),
    )
    let v_wafer_center : @bridge.V = @bridge.add(
      @bridge.value(-@bridge.number(@bridge.value(0.013))),
      @bridge.value(
        @bridge.number(v_wafer_thickness) / @bridge.number(@bridge.value(2)),
      ),
    )
    for
      item_80749 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.242))),
          @bridge.value(-@bridge.number(@bridge.value(0.106))),
          @bridge.value(0.03),
          v_slot,
          @bridge.value(0.304),
          @bridge.value(0.44),
        ]),
      ) {
      let v_y : @bridge.V = item_80749
      for
        item_80804 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.389))),
            @bridge.value(0.389),
          ]),
        ) {
        let v_z : @bridge.V = item_80804
        @bridge.invoke(v_box.val, [
          v_pod,
          @bridge.value("dark"),
          @bridge.value(-@bridge.number(@bridge.value(0.62))),
          @bridge.value(
            @bridge.number(v_y) - @bridge.number(@bridge.value(0.035)),
          ),
          v_z,
          @bridge.value(0.93),
          @bridge.value(0.044),
          @bridge.value(0.102),
        ])
        |> ignore
      }
      if @bridge.truth(@bridge.value(!@bridge.equal(v_y, v_slot))) {
        @bridge.invoke(v_disc.val, [
          v_pod,
          @bridge.value("wafer"),
          @bridge.value(-@bridge.number(@bridge.value(0.62))),
          @bridge.add(v_y, v_wafer_center),
          @bridge.value(0),
          v_wafer_diameter,
          v_wafer_thickness,
        ])
        |> ignore
      }
    }
    let v_payload : @bridge.V = @bridge.invoke(v_group.val, [
      v_node,
      @bridge.value(-@bridge.number(@bridge.value(0.94))),
      v_slot,
      @bridge.value(0),
    ])
    @bridge.put(v_payload, "name", @bridge.value("Tracked FOUP slot wafer"))
    |> ignore
    @bridge.put(
      @bridge.invoke(v_disc.val, [
        v_payload,
        @bridge.value("wafer"),
        @bridge.value(0),
        v_wafer_center,
        @bridge.value(0),
        v_wafer_diameter,
        v_wafer_thickness,
      ]),
      "name",
      @bridge.value("Prexa 300 mm silicon wafer"),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_payload,
      @bridge.value("chip"),
      @bridge.value(-@bridge.number(@bridge.value(0.27))),
      @bridge.add(
        @bridge.add(
          v_wafer_center,
          @bridge.value(
            @bridge.number(v_wafer_thickness) / @bridge.number(@bridge.value(2)),
          ),
        ),
        @bridge.value(0.004),
      ),
      @bridge.value(0.29),
      @bridge.value(0.047),
      @bridge.value(0.008),
      @bridge.value(0.033),
    ])
    |> ignore
    for
      item_81247 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.578))),
          @bridge.value(0.578),
        ]),
      ) {
      let v_z : @bridge.V = item_81247
      @bridge.invoke(v_box.val, [
        v_node,
        @bridge.value("frame"),
        @bridge.value(0.145),
        @bridge.value(0.141),
        v_z,
        @bridge.value(0.18),
        @bridge.value(1.15),
        @bridge.value(0.115),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_node,
        @bridge.value("dark"),
        @bridge.value(0.149),
        @bridge.value(-@bridge.number(@bridge.value(0.86))),
        v_z,
        @bridge.value(0.195),
        @bridge.value(0.87),
        @bridge.value(0.1),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_node,
        @bridge.value("steel"),
        @bridge.value(0.46),
        @bridge.value(-@bridge.number(@bridge.value(0.6))),
        v_z,
        @bridge.value(0.068),
        @bridge.value(1.01),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_node,
      @bridge.value("steel"),
      @bridge.value(0.145),
      @bridge.value(0.712),
      @bridge.value(0),
      @bridge.value(0.187),
      @bridge.value(0.114),
      @bridge.value(1.24),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_node,
      @bridge.value("frame"),
      @bridge.value(0.145),
      @bridge.value(-@bridge.number(@bridge.value(0.428))),
      @bridge.value(0),
      @bridge.value(0.18),
      @bridge.value(0.094),
      @bridge.value(1.24),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_node,
      @bridge.value("dark"),
      @bridge.value(0.46),
      @bridge.value(-@bridge.number(@bridge.value(1.045))),
      @bridge.value(0),
      @bridge.value(0.38),
      @bridge.value(0.14),
      @bridge.value(1.12),
    ])
    |> ignore
    let v_tool : @bridge.V = @bridge.invoke(v_group.val, [
      v_node,
      @bridge.value(0.095),
      @bridge.value(0.132),
      @bridge.value(0),
    ])
    @bridge.put(v_tool, "name", @bridge.value("FIMS port door carriage"))
    |> ignore
    let v_door_window : @bridge.V = @bridge.invoke(v_box.val, [
      v_tool,
      @bridge.value("glass"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.082),
      @bridge.value(0.928),
      @bridge.value(0.91),
    ])
    @bridge.put(
      v_door_window,
      "material",
      @bridge.call(
        @equipment_support.required(v_materials.val, "glass"),
        "clone",
        [],
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_door_window, "material"),
      "transparent",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_door_window, "material"),
      "opacity",
      @bridge.value(0.24),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_door_window, "material"),
      "depthWrite",
      @bridge.value(false),
    )
    |> ignore
    for
      item_81879 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.423))),
          @bridge.value(0.423),
        ]),
      ) {
      let v_y : @bridge.V = item_81879
      @bridge.invoke(v_box.val, [
        v_tool,
        @bridge.value("frame"),
        @bridge.value(0),
        v_y,
        @bridge.value(0),
        @bridge.value(0.084),
        @bridge.value(0.085),
        @bridge.value(0.91),
      ])
      |> ignore
    }
    for
      item_81950 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.422))),
          @bridge.value(0),
          @bridge.value(0.422),
        ]),
      ) {
      let v_z : @bridge.V = item_81950
      @bridge.invoke(v_box.val, [
        v_tool,
        @bridge.value("frame"),
        @bridge.value(0),
        @bridge.value(0),
        v_z,
        @bridge.value(0.083),
        @bridge.value(0.76),
        @bridge.value(0.065),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_tool,
      @bridge.value("dark"),
      @bridge.value(0.075),
      @bridge.value(-@bridge.number(@bridge.value(0.36))),
      @bridge.value(0),
      @bridge.value(0.128),
      @bridge.value(0.163),
      @bridge.value(0.79),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_tool,
      @bridge.value("steel"),
      @bridge.value(0.16),
      @bridge.value(-@bridge.number(@bridge.value(0.36))),
      @bridge.value(0),
      @bridge.value(0.17),
      @bridge.value(0.092),
      @bridge.value(0.545),
    ])
    |> ignore
    let v_door : @bridge.V = @bridge.invoke(v_group.val, [
      v_node,
      @bridge.value(-@bridge.number(@bridge.value(0.32))),
      @bridge.value(0.132),
      @bridge.value(0),
    ])
    @bridge.put(v_door, "name", @bridge.value("Removable FOUP door")) |> ignore
    @bridge.invoke(v_box.val, [
      v_door,
      @bridge.value("green"),
      @bridge.value(-@bridge.number(@bridge.value(0.03))),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.068),
      @bridge.value(0.922),
      @bridge.value(0.905),
    ])
    |> ignore
    for
      item_82237 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.449))),
          @bridge.value(0.449),
        ]),
      ) {
      let v_z : @bridge.V = item_82237
      @bridge.invoke(v_box.val, [
        v_door,
        @bridge.value("dark"),
        @bridge.value(0.015),
        @bridge.value(0),
        v_z,
        @bridge.value(0.04),
        @bridge.value(0.897),
        @bridge.value(0.033),
      ])
      |> ignore
    }
    for
      item_82311 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.449))),
          @bridge.value(0.449),
        ]),
      ) {
      let v_y : @bridge.V = item_82311
      @bridge.invoke(v_box.val, [
        v_door,
        @bridge.value("dark"),
        @bridge.value(0.015),
        v_y,
        @bridge.value(0),
        @bridge.value(0.04),
        @bridge.value(0.033),
        @bridge.value(0.89),
      ])
      |> ignore
    }
    let v_keys : @bridge.V = @bridge.list([])
    let v_cams : @bridge.V = @bridge.list([])
    let v_bolts : @bridge.V = @bridge.list([])
    for
      item_82426 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.255))),
          @bridge.value(0.255),
        ]),
      ) {
      let v_z : @bridge.V = item_82426
      let v_key : @bridge.V = @bridge.invoke(v_group.val, [
        v_tool,
        @bridge.value(-@bridge.number(@bridge.value(0.054))),
        @bridge.value(0),
        v_z,
      ])
      @bridge.put(v_key, "name", @bridge.value("FIMS latch key")) |> ignore
      @bridge.invoke(v_disc.val, [
        v_key,
        @bridge.value("steel"),
        @bridge.value(0.007),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.09),
        @bridge.value(0.056),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_key,
        @bridge.value("warm"),
        @bridge.value(-@bridge.number(@bridge.value(0.033))),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.033),
        @bridge.value(0.125),
        @bridge.value(0.044),
      ])
      |> ignore
      @bridge.call(v_keys, "push", [v_key]) |> ignore
      let v_cam : @bridge.V = @bridge.invoke(v_group.val, [
        v_door,
        @bridge.value(0.022),
        @bridge.value(0),
        v_z,
      ])
      @bridge.put(v_cam, "name", @bridge.value("FOUP door latch cam")) |> ignore
      @bridge.invoke(v_disc.val, [
        v_cam,
        @bridge.value("warm"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.17),
        @bridge.value(0.036),
        @bridge.value("x"),
      ])
      |> ignore
      for
        item_82763 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.065))),
            @bridge.value(0.065),
          ]),
        ) {
        let v_y : @bridge.V = item_82763
        @bridge.invoke(v_disc.val, [
          v_cam,
          @bridge.value("steel"),
          @bridge.value(0.022),
          v_y,
          @bridge.value(0),
          @bridge.value(0.042),
          @bridge.value(0.024),
          @bridge.value("x"),
        ])
        |> ignore
      }
      @bridge.call(v_cams, "push", [v_cam]) |> ignore
      for
        item_82859 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_sign : @bridge.V = item_82859
        @bridge.invoke(v_box.val, [
          v_door,
          @bridge.value("frame"),
          @bridge.value(0.022),
          @bridge.value(
            @bridge.number(v_sign) * @bridge.number(@bridge.value(0.27)),
          ),
          v_z,
          @bridge.value(0.061),
          @bridge.value(0.08),
          @bridge.value(0.102),
        ])
        |> ignore
        let v_bolt : @bridge.V = @bridge.invoke(v_group.val, [
          v_door,
          @bridge.value(0.031),
          @bridge.value(0),
          v_z,
        ])
        @bridge.put(v_bolt, "name", @bridge.value("FOUP sliding latch bolt"))
        |> ignore
        @bridge.invoke(v_box.val, [
          v_bolt,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_sign) * @bridge.number(@bridge.value(0.244)),
          ),
          @bridge.value(0),
          @bridge.value(0.052),
          @bridge.value(0.404),
          @bridge.value(0.042),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_bolt,
          @bridge.value("warm"),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_sign) * @bridge.number(@bridge.value(0.457)),
          ),
          @bridge.value(0),
          @bridge.value(0.053),
          @bridge.value(0.1),
          @bridge.value(0.08),
        ])
        |> ignore
        @bridge.call(v_bolts, "push", [
          @bridge.object([("bolt", v_bolt), ("sign", v_sign)]),
        ])
        |> ignore
      }
    }
    for
      item_83177 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(0.31),
            @bridge.value(-@bridge.number(@bridge.value(0.32))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.31))),
            @bridge.value(0.32),
          ]),
        ]),
      ) {
      let group_83188 : @bridge.V = item_83177
      let v_y : @bridge.V = @equipment_support.required(group_83188, "0")
      let v_z : @bridge.V = @equipment_support.required(group_83188, "1")
      @bridge.invoke(v_disc.val, [
        v_tool,
        @bridge.value("black"),
        @bridge.value(-@bridge.number(@bridge.value(0.056))),
        v_y,
        v_z,
        @bridge.value(0.104),
        @bridge.value(0.045),
        @bridge.value("x"),
      ])
      |> ignore
    }
    let v_fork_home_x : @bridge.V = @bridge.value(1.08)
    let v_fork : @bridge.V = @bridge.invoke(v_group.val, [
      v_node,
      v_fork_home_x,
      @bridge.value(
        @bridge.number(v_slot) - @bridge.number(@bridge.value(0.091)),
      ),
      @bridge.value(0),
    ])
    @bridge.put(v_fork, "name", @bridge.value("Prober wafer transfer fork"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_fork,
      @bridge.value("frame"),
      @bridge.value(0.47),
      @bridge.value(-@bridge.number(@bridge.value(0.018))),
      @bridge.value(0),
      @bridge.value(0.26),
      @bridge.value(0.11),
      @bridge.value(0.34),
    ])
    |> ignore
    for
      item_83433 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.218))),
          @bridge.value(0.218),
        ]),
      ) {
      let v_z : @bridge.V = item_83433
      @bridge.invoke(v_box.val, [
        v_fork,
        @bridge.value("steel"),
        @bridge.value(0.02),
        @bridge.value(-@bridge.number(@bridge.value(0.023))),
        v_z,
        @bridge.value(0.91),
        @bridge.value(0.046),
        @bridge.value(0.082),
      ])
      |> ignore
      for
        item_83518 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.21))),
            @bridge.value(0.27),
          ]),
        ) {
        let v_x : @bridge.V = item_83518
        @bridge.invoke(v_disc.val, [
          v_fork,
          @bridge.value("warm"),
          v_x,
          @bridge.value(0),
          v_z,
          @bridge.value(0.041),
          @bridge.value(0.013),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_disc.val, [
      v_fork,
      @bridge.value("dark"),
      @bridge.value(0.64),
      @bridge.value(-@bridge.number(@bridge.value(0.05))),
      @bridge.value(0),
      @bridge.value(0.235),
      @bridge.value(0.17),
    ])
    |> ignore
    return @bridge.object([
      ("fork", v_fork),
      ("payload", v_payload),
      (
        "run",
        @bridge.value((v_p : @bridge.V) => {
          let v_docked : @bridge.V = @bridge.invoke(v_step, [
            v_p,
            @bridge.value(0.028),
            @bridge.value(0.19),
          ])
          let v_unlocked : @bridge.V = @bridge.invoke(v_step, [
            v_p,
            @bridge.value(0.22),
            @bridge.value(0.35),
          ])
          let v_retract : @bridge.V = @bridge.invoke(v_step, [
            v_p,
            @bridge.value(0.37),
            @bridge.value(0.47),
          ])
          let v_lower : @bridge.V = @bridge.invoke(v_step, [
            v_p,
            @bridge.value(0.49),
            @bridge.value(0.64),
          ])
          let v_extend : @bridge.V = @bridge.invoke(v_step, [
            v_p,
            @bridge.value(0.65),
            @bridge.value(0.775),
          ])
          let v_raised : @bridge.V = @bridge.invoke(v_step, [
            v_p,
            @bridge.value(0.778),
            @bridge.value(0.834),
          ])
          let v_withdraw : @bridge.V = @bridge.invoke(v_step, [
            v_p,
            @bridge.value(0.84),
            @bridge.value(0.927),
          ])
          @bridge.put(
            @equipment_support.required(v_dock, "position"),
            "x",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.32))),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_docked),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.call(v_keys, "forEach", [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.put(
                @equipment_support.required(v_key, "rotation"),
                "x",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @equipment_support.required(
                          @bridge.global("Math"),
                          "PI",
                        ),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ) *
                  @bridge.number(v_unlocked),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_cams, "forEach", [
            @bridge.value((v_cam : @bridge.V) => {
              @bridge.put(
                @equipment_support.required(v_cam, "rotation"),
                "x",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @equipment_support.required(
                          @bridge.global("Math"),
                          "PI",
                        ),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ) *
                  @bridge.number(v_unlocked),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          let v_stroke : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.092)) *
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @equipment_support.required(
                              @bridge.global("Math"),
                              "PI",
                            ),
                          ) /
                          @bridge.number(@bridge.value(2)),
                        ),
                      ) *
                      @bridge.number(v_unlocked),
                    ),
                  ]),
                ),
              ),
            ),
          )
          @bridge.call(v_bolts, "forEach", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_84162 : @bridge.V = arg_0
              let v_bolt : @bridge.V = @equipment_support.required(
                group_84162, "bolt",
              )
              let v_sign : @bridge.V = @equipment_support.required(
                group_84162, "sign",
              )
              @bridge.put(
                @equipment_support.required(v_bolt, "position"),
                "y",
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_sign))) *
                  @bridge.number(v_stroke),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(@equipment_support.required(v_tool, "position"), "set", [
            @bridge.add(
              @bridge.value(0.095),
              @bridge.value(
                @bridge.number(@bridge.value(0.34)) * @bridge.number(v_retract),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(0.132)) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1.11)) * @bridge.number(v_lower),
                ),
              ),
            ),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(@equipment_support.required(v_door, "position"), "set", [
            @bridge.add(
              @equipment_support.required(
                @equipment_support.required(v_dock, "position"),
                "x",
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.34)) * @bridge.number(v_retract),
              ),
            ),
            @equipment_support.required(
              @equipment_support.required(v_tool, "position"),
              "y",
            ),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(@equipment_support.required(v_fork, "position"), "set", [
            @bridge.invoke(v_lerp, [
              v_fork_home_x,
              @bridge.value(-@bridge.number(@bridge.value(0.62))),
              @bridge.value(
                @bridge.number(v_extend) - @bridge.number(v_withdraw),
              ),
            ]),
            @bridge.add(
              @bridge.value(
                @bridge.number(v_slot) - @bridge.number(@bridge.value(0.091)),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(0.139)) * @bridge.number(v_raised),
              ),
            ),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(
            @equipment_support.required(v_payload, "position"),
            "set",
            [
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.778), "<")),
                ) {
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(0.62))),
                  @equipment_support.required(
                    @equipment_support.required(v_dock, "position"),
                    "x",
                  ),
                )
              } else {
                @equipment_support.required(
                  @equipment_support.required(v_fork, "position"),
                  "x",
                )
              },
              @bridge.call(@bridge.global("Math"), "max", [
                v_slot,
                @bridge.add(
                  @equipment_support.required(
                    @equipment_support.required(v_fork, "position"),
                    "y",
                  ),
                  @bridge.value(0.0195),
                ),
              ]),
              @bridge.value(0),
            ],
          )
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_probe_cam_geometry.val = @bridge.value((
    v_radius : @bridge.V,
    v_travel : @bridge.V,
    v_turn : @bridge.V,
  ) => {
    let v_plate_radius : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_clip : Ref[@bridge.V] = Ref(@bridge.missing)
    v_clip.val = @bridge.value((v_edge : @bridge.V) => {
      let v_inside : @bridge.V = @bridge.call(v_edge, "findIndex", [
        @bridge.value((v_vertex : @bridge.V) => {
          @bridge.value(
            @bridge.compare(
              @equipment_shapes.dispatch_length(v_vertex, "length", []),
              v_plate_radius.val,
              "<=",
            ),
          )
        }),
      ])
      let v_a : @bridge.V = @equipment_support.required(
        v_edge,
        @bridge.text(
          @bridge.value(
            @bridge.number(v_inside) - @bridge.number(@bridge.value(1)),
          ),
        ),
      )
      let v_b : @bridge.V = @equipment_support.required(
        v_edge,
        @bridge.text(v_inside),
      )
      let v_point : @bridge.V = @bridge.call(v_a, "clone", [])
      let mut v_lower : @bridge.V = @bridge.value(0)
      let mut v_upper : @bridge.V = @bridge.value(1)
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_85327 = true
        while true {
          if first_85327 {
            first_85327 = false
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
              @bridge.value(@bridge.compare(v_i, @bridge.value(20), "<")),
            ) {
            break
          }
          let v_mid : @bridge.V = @bridge.value(
            @bridge.number(@bridge.add(v_lower, v_upper)) /
            @bridge.number(@bridge.value(2)),
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @equipment_shapes.dispatch_length(
                    @equipment_shapes.dispatch_add(v_point, "lerpVectors", [
                      v_a, v_b, v_mid,
                    ]),
                    "length",
                    [],
                  ),
                  v_plate_radius.val,
                  ">",
                ),
              ),
            ) {
            ({
              v_lower = v_mid
              v_lower
            })
            |> ignore
          } else {
            ({
              v_upper = v_mid
              v_upper
            })
            |> ignore
          }
        }
      }
      return @bridge.list(
        @bridge.spread([
          @bridge.list([
            @equipment_shapes.dispatch_add(v_point, "lerpVectors", [
              v_a,
              v_b,
              @bridge.value(
                @bridge.number(@bridge.add(v_lower, v_upper)) /
                @bridge.number(@bridge.value(2)),
              ),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_edge, "slice", [v_inside]),
          ]),
        ]),
      )
    })
    let v_slot : @bridge.V = @bridge.list([])
    let v_width : @bridge.V = @bridge.value(0.035)
    v_plate_radius.val = @bridge.value(0.164)
    let v_slope : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(-@bridge.number(v_travel))) /
      @bridge.number(v_turn),
    )
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_84705 = true
      while true {
        if first_84705 {
          first_84705 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(30), "<=")),
          ) {
          break
        }
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_turn) * @bridge.number(v_i)),
          ) /
          @bridge.number(@bridge.value(30)),
        )
        let v_r : @bridge.V = @bridge.value(
          @bridge.number(v_radius) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_travel) * @bridge.number(v_i)),
              ) /
              @bridge.number(@bridge.value(30)),
            ),
          ),
        )
        let v_center : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Vector2",
          ),
          [
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_r))) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_r))) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
          ],
        )
        let v_nx : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_slope) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_r) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            ),
          ),
        )
        let v_ny : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_slope))) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_r) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
          ),
        )
        let v_normal : @bridge.V = @equipment_shapes.dispatch_normalize(
          @equipment_shapes.dispatch_normalize(
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Vector2",
              ),
              [v_nx, v_ny],
            ),
            "normalize",
            [],
          ),
          "multiplyScalar",
          [v_width],
        )
        @bridge.call(v_slot, "push", [
          @bridge.list([
            @equipment_shapes.dispatch_add(
              @bridge.call(v_center, "clone", []),
              "add",
              [v_normal],
            ),
            @equipment_shapes.dispatch_add(
              @bridge.call(v_center, "clone", []),
              "sub",
              [v_normal],
            ),
          ]),
        ])
        |> ignore
      }
    }
    let v_left_edge : @bridge.V = @bridge.invoke(v_clip.val, [
      @bridge.call(v_slot, "map", [
        @bridge.value((v_pair : @bridge.V) => {
          @equipment_support.required(v_pair, @bridge.text(@bridge.value(0)))
        }),
      ]),
    ])
    let v_right_edge : @bridge.V = @bridge.invoke(v_clip.val, [
      @bridge.call(v_slot, "map", [
        @bridge.value((v_pair : @bridge.V) => {
          @equipment_support.required(v_pair, @bridge.text(@bridge.value(1)))
        }),
      ]),
    ])
    let v_first : @bridge.V = @bridge.call(@bridge.global("Math"), "atan2", [
      @equipment_support.required(
        @equipment_support.required(
          v_right_edge,
          @bridge.text(@bridge.value(0)),
        ),
        "y",
      ),
      @equipment_support.required(
        @equipment_support.required(
          v_right_edge,
          @bridge.text(@bridge.value(0)),
        ),
        "x",
      ),
    ])
    let v_last : @bridge.V = @bridge.add(
      @bridge.call(@bridge.global("Math"), "atan2", [
        @equipment_support.required(
          @equipment_support.required(
            v_left_edge,
            @bridge.text(@bridge.value(0)),
          ),
          "y",
        ),
        @equipment_support.required(
          @equipment_support.required(
            v_left_edge,
            @bridge.text(@bridge.value(0)),
          ),
          "x",
        ),
      ]),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(2)),
      ),
    )
    let v_perimeter : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(59))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          let v_a : @bridge.V = @equipment_shapes.dispatch_add(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "MathUtils",
            ),
            "lerp",
            [
              v_first,
              v_last,
              @bridge.value(
                @bridge.number(v_i) / @bridge.number(@bridge.value(58)),
              ),
            ],
          )
          return @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector2",
            ),
            [
              @bridge.value(
                @bridge.number(v_plate_radius.val) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                ),
              ),
              @bridge.value(
                @bridge.number(v_plate_radius.val) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                ),
              ),
            ],
          )
        }),
      ],
    )
    let group_85990 : @bridge.V = @bridge.call(v_slot, "at", [
      @bridge.value(-@bridge.number(@bridge.value(1))),
    ])
    let v_left : @bridge.V = @equipment_support.required(group_85990, "0")
    let v_right : @bridge.V = @equipment_support.required(group_85990, "1")
    let v_end : @bridge.V = @equipment_shapes.dispatch_add(
      @bridge.call(v_left, "clone", []),
      "lerp",
      [v_right, @bridge.value(0.5)],
    )
    let v_perpendicular : @bridge.V = @equipment_shapes.dispatch_add(
      @bridge.call(v_left, "clone", []),
      "sub",
      [v_end],
    )
    let v_tangent : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Vector2",
      ),
      [
        @equipment_support.required(v_perpendicular, "y"),
        @bridge.value(
          -@bridge.number(@equipment_support.required(v_perpendicular, "x")),
        ),
      ],
    )
    let v_round_end : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", @bridge.value(8))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          let v_a : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.add(v_i, @bridge.value(1))) *
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ),
              ),
            ) /
            @bridge.number(@bridge.value(9)),
          )
          return @equipment_shapes.dispatch_add(
            @equipment_shapes.dispatch_add(
              @bridge.call(v_end, "clone", []),
              "addScaledVector",
              [
                v_perpendicular,
                @bridge.call(@bridge.global("Math"), "cos", [v_a]),
              ],
            ),
            "addScaledVector",
            [v_tangent, @bridge.call(@bridge.global("Math"), "sin", [v_a])],
          )
        }),
      ],
    )
    let v_opening : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [v_perimeter]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_left_edge, "slice", [@bridge.value(1)]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [v_round_end]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(@bridge.call(v_right_edge, "reverse", []), "slice", [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
        ]),
      ]),
    )
    return @equipment_shapes.extrude(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "ExtrudeGeometry",
      ),
      [
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Shape",
          ),
          [v_opening],
        ),
        @bridge.object([
          ("depth", @bridge.value(0.043)),
          ("bevelEnabled", @bridge.value(false)),
        ]),
      ],
    )
  })
  v_test_head_dock.val = @bridge.value((
    v_node : @bridge.V,
    v_pogo_sites : @bridge.V,
    v_pad_top : @bridge.V,
    v_tip_at_wafer : @bridge.V,
    v_park_probes : @bridge.V,
    v_card_gap : @bridge.V,
    v_inspect : @bridge.V,
  ) => {
    @bridge.put(v_node, "name", @bridge.value("Prober ATE docking assembly"))
    |> ignore
    let v_step : @bridge.V = @equipment_support.required(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MathUtils",
      ),
      "smoothstep",
    )
    let v_pad_plane : @bridge.V = @equipment_support.required(
      @bridge.call(v_node, "worldToLocal", [
        @bridge.call(v_pad_top, "localToWorld", [
          @bridge.invoke(v_vector.val, [
            @bridge.value(0),
            @bridge.value(0.5),
            @bridge.value(0),
          ]),
        ]),
      ]),
      "y",
    )
    let v_dolly : @bridge.V = @bridge.invoke(v_group.val, [v_node])
    @bridge.put(v_dolly, "name", @bridge.value("Movable wafer test head"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_dolly,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.432),
      @bridge.value(-@bridge.number(@bridge.value(0.075))),
      @bridge.value(1.66),
      @bridge.value(0.1),
      @bridge.value(1.02),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_dolly,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.21),
      @bridge.value(-@bridge.number(@bridge.value(0.42))),
      @bridge.value(1.59),
      @bridge.value(0.36),
      @bridge.value(0.16),
    ])
    |> ignore
    for
      item_86982 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.76))),
          @bridge.value(0.76),
        ]),
      ) {
      let v_x : @bridge.V = item_86982
      @bridge.invoke(v_box.val, [
        v_dolly,
        @bridge.value("frame"),
        v_x,
        @bridge.value(0.2),
        @bridge.value(0),
        @bridge.value(0.12),
        @bridge.value(0.4),
        @bridge.value(0.91),
      ])
      |> ignore
    }
    let v_electronics : @bridge.V = @bridge.invoke(v_group.val, [v_dolly])
    @bridge.put(
      v_electronics,
      "name",
      @bridge.value("Pin electronics and load board"),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_electronics,
      @bridge.value("circuit"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.024))),
      @bridge.value(0),
      @bridge.value(1.35),
      @bridge.value(0.067),
      @bridge.value(0.85),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_87197 = true
      while true {
        if first_87197 {
          first_87197 = false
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
        let v_x : @bridge.V = @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(0.535))),
          @bridge.value(
            @bridge.number(v_i) * @bridge.number(@bridge.value(0.214)),
          ),
        )
        @bridge.invoke(v_box.val, [
          v_electronics,
          @bridge.value("circuit"),
          v_x,
          @bridge.value(0.147),
          @bridge.value(-@bridge.number(@bridge.value(0.075))),
          @bridge.value(0.074),
          @bridge.value(0.276),
          @bridge.value(0.62),
        ])
        |> ignore
        for
          item_87312 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.24))),
              @bridge.value(-@bridge.number(@bridge.value(0.075))),
              @bridge.value(0.094),
            ]),
          ) {
          let v_z : @bridge.V = item_87312
          @bridge.invoke(v_box.val, [
            v_electronics,
            @bridge.value("black"),
            @bridge.add(v_x, @bridge.value(0.042)),
            @bridge.value(0.174),
            v_z,
            @bridge.value(0.033),
            @bridge.value(0.123),
            @bridge.value(0.109),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_electronics,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0.274),
          @bridge.value(0.199),
          @bridge.value(0.092),
          @bridge.value(0.042),
          @bridge.value(0.141),
        ])
        |> ignore
      }
    }
    let v_tower : @bridge.V = @bridge.invoke(v_group.val, [v_dolly])
    @bridge.put(v_tower, "name", @bridge.value("Spring contact tower"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_tower,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.127))),
      @bridge.value(0),
      @bridge.value(1.05),
      @bridge.value(0.091),
      @bridge.value(0.69),
    ])
    |> ignore
    let v_card_foot : @bridge.V = @bridge.value(0.044)
    let v_free_tip : @bridge.V = @bridge.value(
      @bridge.number(@bridge.add(v_pad_plane, @bridge.value(0.013))) -
      @bridge.number(v_card_foot),
    )
    let v_contacts : @bridge.V = @bridge.list([])
    let v_springs : @bridge.V = @bridge.list([])
    let v_coil : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "CatmullRomCurve3",
      ),
      [
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(37))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            let v_a : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) *
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(3)),
            )
            return @bridge.invoke(v_vector.val, [
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                ) *
                @bridge.number(@bridge.value(0.019)),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(-@bridge.number(@bridge.value(0.161))),
                    ) *
                    @bridge.number(v_i),
                  ),
                ) /
                @bridge.number(@bridge.value(36)),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                ) *
                @bridge.number(@bridge.value(0.019)),
              ),
            ])
          }),
        ]),
      ],
    )
    let v_spiral : @bridge.V = @equipment_shapes.tube(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "TubeGeometry",
      ),
      [
        v_coil,
        @bridge.value(48),
        @bridge.value(0.0036),
        @bridge.value(5),
        @bridge.value(false),
      ],
    )
    for item_87926 in @bridge.entries(@bridge.call(v_pogo_sites, "entries", [])) {
      let group_87937 : @bridge.V = item_87926
      let v_index : @bridge.V = @equipment_support.required(group_87937, "0")
      let group_87944 : @bridge.V = @equipment_support.required(
        group_87937, "1",
      )
      let v_x : @bridge.V = @equipment_support.required(group_87944, "0")
      let v_z : @bridge.V = @equipment_support.required(group_87944, "1")
      @bridge.invoke(v_disc.val, [
        v_tower,
        @bridge.value("steel"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.209))),
        v_z,
        @bridge.value(0.054),
        @bridge.value(0.081),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_z, @bridge.value(0.1), ">")),
        ) {
        let v_spring : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [v_spiral, @equipment_support.required(v_materials.val, "copper")],
        )
        @bridge.call(@equipment_support.required(v_spring, "position"), "set", [
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.247))),
          v_z,
        ])
        |> ignore
        @bridge.put(v_spring, "name", @bridge.value("Docking witness spring"))
        |> ignore
        @bridge.call(v_tower, "add", [v_spring]) |> ignore
        @bridge.call(v_springs, "push", [v_spring]) |> ignore
      } else {
        @bridge.invoke(v_disc.val, [
          v_tower,
          @bridge.value("frame"),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.308))),
          v_z,
          @bridge.value(0.049),
          @bridge.value(0.157),
        ])
        |> ignore
      }
      let v_tip : @bridge.V = @bridge.invoke(v_group.val, [
        v_tower, v_x, v_free_tip, v_z,
      ])
      @bridge.put(
        v_tip,
        "name",
        @bridge.add(@bridge.value("Docking contact "), v_index),
      )
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_tip,
        @bridge.value("warm"),
        @bridge.value(0),
        @bridge.value(0.062),
        @bridge.value(0),
        @bridge.value(0.03),
        @bridge.value(0.13),
      ])
      |> ignore
      @bridge.invoke(v_sphere.val, [
        v_tip,
        @bridge.value("warm"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.026),
      ])
      |> ignore
      @bridge.call(v_contacts, "push", [v_tip]) |> ignore
    }
    let v_radius : @bridge.V = @bridge.value(0.202)
    let v_draw : @bridge.V = @bridge.value(0.112)
    let v_turn : @bridge.V = @bridge.value(1.17)
    let v_follower_y : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.436)),
    )
    let v_cam_solid : @bridge.V = @bridge.invoke(v_probe_cam_geometry.val, [
      v_radius, v_draw, v_turn,
    ])
    let v_cams : @bridge.V = @bridge.list([])
    for
      item_88643 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_88643
      let v_x : @bridge.V = @bridge.value(
        @bridge.number(v_side) * @bridge.number(@bridge.value(0.74)),
      )
      let v_rail : @bridge.V = @bridge.invoke(v_group.val, [
        v_node,
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.489))),
        @bridge.value(0),
      ])
      @bridge.put(v_rail, "name", @bridge.value("Fixed tester docking bar"))
      |> ignore
      let v_form : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.construct(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "Shape",
                  ),
                  [],
                ),
                "moveTo",
                [
                  @bridge.value(-@bridge.number(@bridge.value(0.117))),
                  @bridge.value(-@bridge.number(@bridge.value(0.409))),
                ],
              ),
              "lineTo",
              [
                @bridge.value(0.117),
                @bridge.value(-@bridge.number(@bridge.value(0.409))),
              ],
            ),
            "lineTo",
            [@bridge.value(0.117), @bridge.value(0.409)],
          ),
          "lineTo",
          [
            @bridge.value(-@bridge.number(@bridge.value(0.117))),
            @bridge.value(0.409),
          ],
        ),
        "closePath",
        [],
      )
      for
        item_88915 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.23))),
            @bridge.value(0.23),
          ]),
        ) {
        let v_z : @bridge.V = item_88915
        @bridge.call(@equipment_support.required(v_form, "holes"), "push", [
          @bridge.call(
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Path",
              ),
              [],
            ),
            "absarc",
            [
              @bridge.value(0),
              @bridge.value(-@bridge.number(v_z)),
              @bridge.value(0.05),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ) *
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(true),
            ],
          ),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_dolly,
          @bridge.value("steel"),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.441))),
          v_z,
          @bridge.value(0.079),
          @bridge.value(0.267),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_dolly,
          @bridge.value("frame"),
          v_x,
          @bridge.value(-@bridge.number(@bridge.value(0.29))),
          v_z,
          @bridge.value(0.121),
          @bridge.value(0.071),
        ])
        |> ignore
      }
      let v_bar : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @equipment_shapes.extrude(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "ExtrudeGeometry",
            ),
            [
              v_form,
              @bridge.object([
                ("depth", @bridge.value(0.103)),
                ("bevelEnabled", @bridge.value(false)),
                ("curveSegments", @bridge.value(12)),
              ]),
            ],
          ),
          @equipment_support.required(v_materials.val, "frame"),
        ],
      )
      @bridge.put(
        @equipment_support.required(v_bar, "rotation"),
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
      @bridge.put(v_bar, "name", @bridge.value("Bored tester docking bar"))
      |> ignore
      @bridge.call(v_rail, "add", [v_bar]) |> ignore
      @bridge.invoke(v_box.val, [
        v_rail,
        @bridge.value("dark"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.067)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.082))),
        @bridge.value(-@bridge.number(@bridge.value(0.24))),
        @bridge.value(0.19),
        @bridge.value(0.155),
        @bridge.value(0.22),
      ])
      |> ignore
      let v_pedestal : @bridge.V = @bridge.invoke(v_group.val, [
        v_node,
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.923)),
        ),
        v_follower_y,
        @bridge.value(0.275),
      ])
      @bridge.put(
        v_pedestal,
        "name",
        @bridge.add(@bridge.value("Stationary cam follower "), v_side),
      )
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_pedestal,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.054),
        @bridge.value(0.082),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_node,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.84)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
        @bridge.value(0.28),
        @bridge.value(0.14),
        @bridge.value(0.119),
        @bridge.value(0.108),
      ])
      |> ignore
      let v_cam : @bridge.V = @bridge.invoke(v_group.val, [
        v_dolly,
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.923)),
        ),
        @bridge.value(
          @bridge.number(@bridge.add(v_follower_y, v_radius)) -
          @bridge.number(v_draw),
        ),
        @bridge.value(0.275),
      ])
      @bridge.put(
        v_cam,
        "name",
        @bridge.add(@bridge.value("Rotary docking cam "), v_side),
      )
      |> ignore
      @bridge.call(v_cams, "push", [v_cam]) |> ignore
      let v_profile : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [v_cam_solid, @equipment_support.required(v_materials.val, "warm")],
      )
      @bridge.put(v_profile, "name", @bridge.value("Cam slotted plate"))
      |> ignore
      @bridge.put(
        @equipment_support.required(v_profile, "rotation"),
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
        @equipment_support.required(v_profile, "position"),
        "x",
        @bridge.value(-@bridge.number(@bridge.value(0.0215))),
      )
      |> ignore
      @bridge.call(v_cam, "add", [v_profile]) |> ignore
      @bridge.invoke(v_disc.val, [
        v_cam,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0.07),
        @bridge.value(0.073),
        @bridge.value("x"),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_dolly,
        @bridge.value("dark"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.96)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.096))),
        @bridge.value(0.27),
        @bridge.value(0.15),
        @bridge.value(0.19),
        @bridge.value(0.18),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_dolly,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(1.006)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.238))),
        @bridge.value(0.275),
        @bridge.value(0.068),
        @bridge.value(0.241),
        @bridge.value(0.141),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_dolly,
        @bridge.value("steel"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.975)),
        ),
        @bridge.value(
          @bridge.number(@bridge.add(v_follower_y, v_radius)) -
          @bridge.number(v_draw),
        ),
        @bridge.value(0.275),
        @bridge.value(0.103),
        @bridge.value(0.09),
        @bridge.value("x"),
      ])
      |> ignore
    }
    let v_dot : @bridge.V = @bridge.invoke(v_sphere.val, [
      v_node,
      @bridge.value("pulse"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.055),
    ])
    @bridge.put(v_dot, "name", @bridge.value("Docked probe test signal"))
    |> ignore
    let v_signal_x : @bridge.V = @equipment_support.required(
      @equipment_support.required(v_pogo_sites, @bridge.text(@bridge.value(7))),
      @bridge.text(@bridge.value(0)),
    )
    let v_signal_z : @bridge.V = @equipment_support.required(
      @equipment_support.required(v_pogo_sites, @bridge.text(@bridge.value(7))),
      @bridge.text(@bridge.value(1)),
    )
    let v_route : @bridge.V = @bridge.list([
      @bridge.invoke(v_vector.val, [
        v_signal_x,
        @bridge.value(0.079),
        v_signal_z,
      ]),
      @bridge.invoke(v_vector.val, [
        v_signal_x,
        @bridge.value(-@bridge.number(@bridge.value(0.127))),
        v_signal_z,
      ]),
      @bridge.invoke(v_vector.val, [v_signal_x, v_pad_plane, v_signal_z]),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.046),
        @bridge.value(-@bridge.number(@bridge.value(0.76))),
        @bridge.value(0),
      ]),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ]),
    ])
    let mut v_operating : @bridge.V = @bridge.value(false)
    let mut v_mounted : @bridge.V = @bridge.value(1)
    return @bridge.object([
      (
        "mount",
        @bridge.value((
          v_p : @bridge.V,
          v_selected : @bridge.V,
          v_mode : @bridge.V,
        ) => {
          ({
            v_operating = @bridge.and_then(v_selected, () => {
              @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
            })
            v_operating
          })
          |> ignore
          ({
            v_mounted = v_p
            v_mounted
          })
          |> ignore
          @bridge.invoke(v_inspect, [
            @bridge.and_then(v_selected, () => {
              @bridge.value(!@bridge.equal(v_mode, @bridge.value("shell")))
            }),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "run",
        @bridge.value((v_p : @bridge.V) => {
          let v_approach : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(v_step, [
                v_p,
                @bridge.value(0.03),
                @bridge.value(0.24),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_step, [
                v_p,
                @bridge.value(0.88),
                @bridge.value(0.985),
              ]),
            ),
          )
          let v_lock : @bridge.V = if @bridge.truth(v_operating) {
            @bridge.value(
              @bridge.number(
                @bridge.invoke(v_step, [
                  v_p,
                  @bridge.value(0.24),
                  @bridge.value(0.445),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(v_step, [
                  v_p,
                  @bridge.value(0.746),
                  @bridge.value(0.88),
                ]),
              ),
            )
          } else {
            @bridge.value(1)
          }
          let v_clearance : @bridge.V = if @bridge.truth(v_operating) {
            @bridge.value(
              @bridge.number(@bridge.value(0.34)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_approach),
                ),
              ),
            )
          } else {
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(0.48)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_mounted),
                  ),
                ),
              ),
              @bridge.invoke(v_card_gap, []),
            )
          }
          @bridge.put(
            @equipment_support.required(v_dolly, "position"),
            "y",
            @bridge.add(
              v_clearance,
              @bridge.value(
                @bridge.number(v_draw) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_lock),
                  ),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_electronics, "position"),
            "y",
            @bridge.value(
              @bridge.number(@bridge.value(0.08)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_mounted),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_tower, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(-@bridge.number(@bridge.value(0.12))),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_mounted),
                ),
              ),
            ),
          )
          |> ignore
          for item_91040 in @bridge.entries(v_cams) {
            let v_cam : @bridge.V = item_91040
            @bridge.put(
              @equipment_support.required(v_cam, "rotation"),
              "x",
              @bridge.value(@bridge.number(v_turn) * @bridge.number(v_lock)),
            )
            |> ignore
          }
          let v_compression : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_card_foot) -
                @bridge.number(
                  @equipment_support.required(
                    @equipment_support.required(v_dolly, "position"),
                    "y",
                  ),
                ),
              ),
            ],
          )
          for item_91163 in @bridge.entries(v_contacts) {
            let v_tip : @bridge.V = item_91163
            @bridge.put(
              @equipment_support.required(v_tip, "position"),
              "y",
              @bridge.add(v_free_tip, v_compression),
            )
            |> ignore
          }
          for item_91235 in @bridge.entries(v_springs) {
            let v_spring : @bridge.V = item_91235
            @bridge.put(
              @equipment_support.required(v_spring, "scale"),
              "y",
              @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_compression) /
                    @bridge.number(@bridge.value(0.161)),
                  ),
                ),
              ),
            )
            |> ignore
          }
          if @bridge.truth(v_operating) {
            @bridge.invoke(v_park_probes, [v_p]) |> ignore
          }
          @bridge.put(
            v_dot,
            "visible",
            @bridge.and_then(
              @bridge.and_then(v_operating, () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.582), ">"))
              }),
              () => {
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.674), "<"))
              },
            ),
          )
          |> ignore
          if @bridge.truth(@equipment_support.required(v_dot, "visible")) {
            @bridge.call(v_node, "worldToLocal", [
              @bridge.invoke(v_tip_at_wafer, [
                @bridge.call(v_route, "at", [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
              ]),
            ])
            |> ignore
            let v_transit : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_p) - @bridge.number(@bridge.value(0.582)),
                ),
              ) /
              @bridge.number(@bridge.value(0.092)),
            )
            @bridge.put(
              v_dot,
              "material",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_transit, @bridge.value(0.5), "<"),
                  ),
                ) {
                @equipment_support.required(v_materials.val, "pulse")
              } else {
                @equipment_support.required(v_materials.val, "read")
              },
            )
            |> ignore
            let v_progress : @bridge.V = @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(2)) *
                        @bridge.number(v_transit),
                      ),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ]),
              ),
            )
            let v_i : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(
                @bridge.number(@equipment_support.required(v_route, "length")) -
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.call(@bridge.global("Math"), "floor", [
                @bridge.value(
                  @bridge.number(v_progress) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @equipment_support.required(v_route, "length"),
                      ) -
                      @bridge.number(@bridge.value(1)),
                    ),
                  ),
                ),
              ]),
            ])
            @bridge.call(
              @equipment_support.required(v_dot, "position"),
              "lerpVectors",
              [
                @equipment_support.required(v_route, @bridge.text(v_i)),
                @equipment_support.required(
                  v_route,
                  @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_progress) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @equipment_support.required(v_route, "length"),
                          ) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                  ) -
                  @bridge.number(v_i),
                ),
              ],
            )
            |> ignore
          } else {
            @bridge.call(
              @equipment_support.required(v_dot, "position"),
              "set",
              [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
            )
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_probing.val = @bridge.value(() => {
    let group_91897 : @bridge.V = @bridge.invoke(v_unit.val, [
      @bridge.value(6.15),
      @bridge.value(4.05),
      @bridge.value(3.68),
      v_prober_cover.val,
      @bridge.value(2.77),
    ])
    let v_root : @bridge.V = @equipment_support.required(group_91897, "root")
    let v_assembly : @bridge.V = @equipment_support.required(
      group_91897, "assembly",
    )
    let v_result : @bridge.V = @equipment_support.required(
      group_91897, "result",
    )
    let mut v_x_slide : @bridge.V = @bridge.missing
    let mut v_y_slide : @bridge.V = @bridge.missing
    let mut v_z_slide : @bridge.V = @bridge.missing
    let mut v_flex_probes : @bridge.V = @bridge.missing
    let mut v_card_contact : @bridge.V = @bridge.missing
    let mut v_wafer_contact : @bridge.V = @bridge.missing
    let mut v_calibration_tip : @bridge.V = @bridge.missing
    let mut v_height_rig : @bridge.V = @bridge.missing
    let mut v_test_die : @bridge.V = @bridge.missing
    let mut v_feed_port : @bridge.V = @bridge.missing
    let v_lift_screws : @bridge.V = @bridge.list([])
    let v_lift_pitch : @bridge.V = @bridge.value(0.08)
    let mut v_settle_cooling : @bridge.V = @bridge.missing
    let mut v_card_gap : @bridge.V = @bridge.value(0)
    let mut v_showing_dock : @bridge.V = @bridge.value(false)
    let v_xs : @bridge.V = @bridge.list([
      @bridge.value(-@bridge.number(@bridge.value(0.138))),
      @bridge.value(-@bridge.number(@bridge.value(0.046))),
      @bridge.value(0.046),
      @bridge.value(0.138),
    ])
    let v_zs : @bridge.V = @bridge.list([
      @bridge.value(-@bridge.number(@bridge.value(0.108))),
      @bridge.value(0),
      @bridge.value(0.108),
    ])
    let v_locations : @bridge.V = @bridge.call(v_xs, "flatMap", [
      @bridge.value((v_x : @bridge.V) => {
        @bridge.call(v_zs, "map", [
          @bridge.value((v_z : @bridge.V) => @bridge.list([v_x, v_z])),
        ])
      }),
    ])
    let v_tips : @bridge.V = @bridge.list([])
    let v_pogo_sites : @bridge.V = @bridge.call(v_locations, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_92416 : @bridge.V = arg_0
        let v_x : @bridge.V = @equipment_support.required(group_92416, "0")
        let v_z : @bridge.V = @equipment_support.required(group_92416, "1")
        @bridge.list([
          @bridge.value(
            @bridge.number(v_x) * @bridge.number(@bridge.value(2.7)),
          ),
          @bridge.value(
            @bridge.number(v_z) * @bridge.number(@bridge.value(2.14)),
          ),
        ])
      }),
    ])
    let v_tip_y : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.37)),
    )
    let v_pad_y : @bridge.V = @bridge.value(0.372)
    let v_first_contact : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.add(@bridge.value(1.91), v_tip_y)) -
          @bridge.number(@bridge.value(0.89)),
        ),
      ) -
      @bridge.number(v_pad_y),
    )
    let v_step : @bridge.V = @equipment_support.required(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MathUtils",
      ),
      "smoothstep",
    )
    let v_z_contact : @bridge.V = @bridge.value((v_p : @bridge.V) => {
      @bridge.add(
        @bridge.add(
          @bridge.value(0.19),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_first_contact) -
                @bridge.number(@bridge.value(0.19)),
              ),
            ) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.18),
                    @bridge.value(0.43),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.81),
                    @bridge.value(0.98),
                  ]),
                ),
              ),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(0.055)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.invoke(v_step, [
                  v_p,
                  @bridge.value(0.47),
                  @bridge.value(0.62),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(v_step, [
                  v_p,
                  @bridge.value(0.66),
                  @bridge.value(0.81),
                ]),
              ),
            ),
          ),
        ),
      )
    })
    @bridge.invoke(v_cabinet.val, [
      v_root,
      @bridge.value(2.24),
      @bridge.value(0.96),
      @bridge.value(-@bridge.number(@bridge.value(0.61))),
      @bridge.value(0.96),
      @bridge.value(1.13),
      @bridge.value(1.06),
      @bridge.value("green"),
    ])
    |> ignore
    @bridge.invoke(v_cabinet.val, [
      v_root,
      @bridge.value(-@bridge.number(@bridge.value(2.18))),
      @bridge.value(0.91),
      @bridge.value(-@bridge.number(@bridge.value(0.57))),
      @bridge.value(0.97),
      @bridge.value(1.03),
      @bridge.value(0.71),
      @bridge.value("frame"),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("frame"),
      @bridge.value(0.23),
      @bridge.value(1.66),
      @bridge.value(-@bridge.number(@bridge.value(0.81))),
      @bridge.value(2.28),
      @bridge.value(0.13),
      @bridge.value(0.26),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("dark"),
      @bridge.value(0.25),
      @bridge.value(1.17),
      @bridge.value(-@bridge.number(@bridge.value(0.83))),
      @bridge.value(1.81),
      @bridge.value(0.91),
      @bridge.value(0.18),
    ])
    |> ignore
    for
      item_92931 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.81))),
          @bridge.value(1.28),
        ]),
      ) {
      let v_x : @bridge.V = item_92931
      @bridge.invoke(v_box.val, [
        v_root,
        @bridge.value("frame"),
        v_x,
        @bridge.value(1.37),
        @bridge.value(-@bridge.number(@bridge.value(0.63))),
        @bridge.value(0.16),
        @bridge.value(1.93),
        @bridge.value(0.19),
      ])
      |> ignore
      @bridge.invoke(v_fasten.val, [
        v_root,
        v_x,
        @bridge.value(0.49),
        @bridge.value(-@bridge.number(@bridge.value(0.63))),
        @bridge.value(0.26),
        @bridge.value(0.41),
      ])
      |> ignore
    }
    @bridge.invoke(v_assembly, [
      @bridge.value("对位滑台与 Z 轴吸盘"),
      @bridge.value(
        "两层正交导轨各有固定标尺和随动读头。滑台先对准芯粒，随后从三个支点抬升温控吸盘。",
      ),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(0.89),
        @bridge.value(0.43),
      ]),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(0.21),
        @bridge.value(1.03),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.put(
          v_node,
          "name",
          @bridge.value("Prober positioning table assembly"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("dark"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.34))),
          @bridge.value(0),
          @bridge.value(2.57),
          @bridge.value(0.18),
          @bridge.value(1.62),
        ])
        |> ignore
        @bridge.invoke(v_guide.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
          @bridge.value(0),
          @bridge.value(2.32),
        ])
        |> ignore
        ({
          v_x_slide = @bridge.invoke(v_group.val, [v_node])
          v_x_slide
        })
        |> ignore
        @bridge.put(v_x_slide, "name", @bridge.value("Probe X carriage"))
        |> ignore
        @bridge.invoke(v_box.val, [
          v_x_slide,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.025))),
          @bridge.value(0),
          @bridge.value(1.14),
          @bridge.value(0.2),
          @bridge.value(1.1),
        ])
        |> ignore
        @bridge.invoke(v_guide.val, [
          v_x_slide,
          @bridge.value(0),
          @bridge.value(0.1),
          @bridge.value(0),
          @bridge.value(0.93),
          @bridge.value(true),
        ])
        |> ignore
        ({
          v_y_slide = @bridge.invoke(v_group.val, [v_x_slide])
          v_y_slide
        })
        |> ignore
        @bridge.put(v_y_slide, "name", @bridge.value("Probe Y carriage"))
        |> ignore
        @bridge.invoke(v_box.val, [
          v_y_slide,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(0.07),
          @bridge.value(0.015),
          @bridge.value(1.52),
          @bridge.value(0.062),
          @bridge.value(1.56),
        ])
        |> ignore
        for
          item_93649 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("X"),
                v_node,
                v_x_slide,
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.121))),
                @bridge.value(-@bridge.number(@bridge.value(0.46))),
                @bridge.value(2.14),
                @bridge.value(false),
              ]),
              @bridge.list([
                @bridge.value("Y"),
                v_x_slide,
                v_y_slide,
                @bridge.value(0.45),
                @bridge.value(0.126),
                @bridge.value(0),
                @bridge.value(0.92),
                @bridge.value(true),
              ]),
            ]),
          ) {
          let group_93660 : @bridge.V = item_93649
          let v_axis : @bridge.V = @equipment_support.required(group_93660, "0")
          let v_base : @bridge.V = @equipment_support.required(group_93660, "1")
          let v_slide : @bridge.V = @equipment_support.required(
            group_93660, "2",
          )
          let v_x : @bridge.V = @equipment_support.required(group_93660, "3")
          let v_y : @bridge.V = @equipment_support.required(group_93660, "4")
          let v_z : @bridge.V = @equipment_support.required(group_93660, "5")
          let v_length : @bridge.V = @equipment_support.required(
            group_93660, "6",
          )
          let v_cross : @bridge.V = @equipment_support.required(
            group_93660, "7",
          )
          let v_scale : @bridge.V = @bridge.invoke(v_group.val, [
            v_base, v_x, v_y, v_z,
          ])
          @bridge.put(
            v_scale,
            "name",
            @bridge.value(
              "Probe " + @bridge.text(v_axis) + " fixed linear scale",
            ),
          )
          |> ignore
          if @bridge.truth(v_cross) {
            @bridge.put(
              @equipment_support.required(v_scale, "rotation"),
              "y",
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
          @bridge.invoke(v_encoder_scale.val, [
            v_scale,
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            v_length,
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_box.val, [
              v_slide,
              @bridge.value("steel"),
              v_x,
              @bridge.add(v_y, @bridge.value(0.029)),
              v_z,
              @bridge.value(0.112),
              @bridge.value(0.026),
              @bridge.value(0.085),
            ]),
            "name",
            @bridge.value(
              "Probe " + @bridge.text(v_axis) + " travelling encoder head",
            ),
          )
          |> ignore
        }
        ({
          v_z_slide = @bridge.invoke(v_group.val, [
            v_y_slide,
            @bridge.value(0),
            @bridge.value(0.19),
            @bridge.value(0),
          ])
          v_z_slide
        })
        |> ignore
        @bridge.put(v_z_slide, "name", @bridge.value("Probe wafer Z carriage"))
        |> ignore
        let v_shape : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.call(
                  @bridge.construct(
                    @equipment_support.required(
                      @equipment_support.required(bindings, "Rend"),
                      "Shape",
                    ),
                    [],
                  ),
                  "moveTo",
                  [
                    @bridge.value(-@bridge.number(@bridge.value(0.66))),
                    @bridge.value(0.43),
                  ],
                ),
                "lineTo",
                [@bridge.value(0.66), @bridge.value(0.43)],
              ),
              "lineTo",
              [
                @bridge.value(0.104),
                @bridge.value(-@bridge.number(@bridge.value(0.68))),
              ],
            ),
            "lineTo",
            [
              @bridge.value(-@bridge.number(@bridge.value(0.104))),
              @bridge.value(-@bridge.number(@bridge.value(0.68))),
            ],
          ),
          "closePath",
          [],
        )
        @bridge.call(@equipment_support.required(v_shape, "holes"), "push", [
          @bridge.call(
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Path",
              ),
              [],
            ),
            "absarc",
            [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.246),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(@bridge.value(2)) *
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ),
              ),
              @bridge.value(true),
            ],
          ),
        ])
        |> ignore
        let v_triangle : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @equipment_shapes.extrude(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "ExtrudeGeometry",
              ),
              [
                v_shape,
                @bridge.object([
                  ("depth", @bridge.value(0.048)),
                  ("bevelEnabled", @bridge.value(false)),
                ]),
              ],
            ),
            @equipment_support.required(v_materials.val, "frame"),
          ],
        )
        @bridge.put(
          v_triangle,
          "name",
          @bridge.value("Probe three-point lift plate"),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_triangle, "rotation"),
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
        @bridge.put(
          @equipment_support.required(v_triangle, "position"),
          "y",
          @bridge.value(0.104),
        )
        |> ignore
        @bridge.call(v_z_slide, "add", [v_triangle]) |> ignore
        let v_winding : @bridge.V = @bridge.call(
          @bridge.global("Array"),
          "from",
          [
            @bridge.object([("length", @bridge.value(49))]),
            @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
              let v_angle : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) *
                    @bridge.number(
                      @equipment_support.required(@bridge.global("Math"), "PI"),
                    ),
                  ),
                ) /
                @bridge.number(@bridge.value(8)),
              )
              return @bridge.invoke(v_vector.val, [
                @bridge.value(
                  @bridge.number(@bridge.value(0.022)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_lift_pitch) * @bridge.number(v_i),
                    ),
                  ) /
                  @bridge.number(@bridge.value(16)),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(0.022)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                  ),
                ),
              ])
            }),
          ],
        )
        let v_thread : @bridge.V = @equipment_shapes.tube(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "TubeGeometry",
          ),
          [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "CatmullRomCurve3",
              ),
              [v_winding],
            ),
            @bridge.value(48),
            @bridge.value(0.005),
            @bridge.value(5),
            @bridge.value(false),
          ],
        )
        let v_sleeve : @bridge.V = @bridge.call(
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Shape",
            ),
            [],
          ),
          "absarc",
          [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.064),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) *
              @bridge.number(@bridge.value(2)),
            ),
          ],
        )
        @bridge.call(@equipment_support.required(v_sleeve, "holes"), "push", [
          @bridge.call(
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Path",
              ),
              [],
            ),
            "absarc",
            [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(0.036),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ) *
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(true),
            ],
          ),
        ])
        |> ignore
        let v_sleeve_geometry : @bridge.V = @equipment_shapes.extrude(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "ExtrudeGeometry",
          ),
          [
            v_sleeve,
            @bridge.object([
              ("depth", @bridge.value(0.108)),
              ("bevelEnabled", @bridge.value(false)),
              ("curveSegments", @bridge.value(18)),
            ]),
          ],
        )
        for
          item_95240 in @bridge.entries(
            @bridge.call(
              @bridge.list([
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.53))),
                  @bridge.value(-@bridge.number(@bridge.value(0.318))),
                ]),
                @bridge.list([
                  @bridge.value(0.53),
                  @bridge.value(-@bridge.number(@bridge.value(0.318))),
                ]),
                @bridge.list([@bridge.value(0), @bridge.value(0.53)]),
              ]),
              "entries",
              [],
            ),
          ) {
          let group_95251 : @bridge.V = item_95240
          let v_index : @bridge.V = @equipment_support.required(
            group_95251, "0",
          )
          let group_95258 : @bridge.V = @equipment_support.required(
            group_95251, "1",
          )
          let v_x : @bridge.V = @equipment_support.required(group_95258, "0")
          let v_z : @bridge.V = @equipment_support.required(group_95258, "1")
          let v_shaft : @bridge.V = @bridge.invoke(v_disc.val, [
            v_z_slide,
            @bridge.value("steel"),
            v_x,
            @bridge.value(0.01),
            v_z,
            @bridge.value(0.068),
            @bridge.value(0.188),
          ])
          @bridge.put(
            v_shaft,
            "name",
            @bridge.add(@bridge.value("Probe support shaft "), v_index),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_disc.val, [
              v_z_slide,
              @bridge.value("warm"),
              v_x,
              @bridge.value(0.117),
              v_z,
              @bridge.value(0.109),
              @bridge.value(0.025),
            ]),
            "name",
            @bridge.add(@bridge.value("Probe point load washer "), v_index),
          )
          |> ignore
          let v_guide : @bridge.V = @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Mesh",
            ),
            [
              v_sleeve_geometry,
              @equipment_support.required(v_materials.val, "dark"),
            ],
          )
          @bridge.put(
            v_guide,
            "name",
            @bridge.add(@bridge.value("Probe support shaft guide "), v_index),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_guide, "position"),
            "set",
            [v_x, @bridge.value(0.18), v_z],
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_guide, "rotation"),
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
          @bridge.call(v_y_slide, "add", [v_guide]) |> ignore
          let v_offset_x : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_x, @bridge.value(0))),
            ) {
            @bridge.value(0.121)
          } else {
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sign", [v_x]),
              ) *
              @bridge.number(@bridge.value(0.116)),
            )
          }
          let v_screw : @bridge.V = @bridge.invoke(v_group.val, [
            v_y_slide,
            @bridge.add(v_x, v_offset_x),
            @bridge.value(0.154),
            v_z,
          ])
          @bridge.put(
            v_screw,
            "name",
            @bridge.add(@bridge.value("Probe rotating lift screw "), v_index),
          )
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_screw,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0.12),
            @bridge.value(0),
            @bridge.value(0.035),
            @bridge.value(0.24),
          ])
          |> ignore
          @bridge.call(v_screw, "add", [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Mesh",
              ),
              [v_thread, @equipment_support.required(v_materials.val, "copper")],
            ),
          ])
          |> ignore
          @bridge.call(v_lift_screws, "push", [v_screw]) |> ignore
          @bridge.invoke(v_disc.val, [
            v_y_slide,
            @bridge.value("dark"),
            @bridge.add(v_x, v_offset_x),
            @bridge.value(0.122),
            v_z,
            @bridge.value(0.124),
            @bridge.value(0.069),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_disc.val, [
              v_z_slide,
              @bridge.value("frame"),
              @bridge.add(v_x, v_offset_x),
              @bridge.value(0.035),
              v_z,
              @bridge.value(0.083),
              @bridge.value(0.052),
            ]),
            "name",
            @bridge.add(@bridge.value("Probe travelling lift nut "), v_index),
          )
          |> ignore
          @bridge.invoke(v_box.val, [
            v_z_slide,
            @bridge.value("steel"),
            @bridge.add(
              v_x,
              @bridge.value(
                @bridge.number(v_offset_x) / @bridge.number(@bridge.value(2)),
              ),
            ),
            @bridge.value(0.036),
            v_z,
            @bridge.value(0.164),
            @bridge.value(0.048),
            @bridge.value(0.058),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_y_slide,
            @bridge.value("dark"),
            v_x,
            @bridge.value(0.205),
            @bridge.value(
              @bridge.number(v_z) - @bridge.number(@bridge.value(0.089)),
            ),
            @bridge.value(0.044),
            @bridge.value(0.2),
            @bridge.value(0.018),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_box.val, [
              v_z_slide,
              @bridge.value("green"),
              v_x,
              @bridge.value(0.026),
              @bridge.value(
                @bridge.number(v_z) - @bridge.number(@bridge.value(0.089)),
              ),
              @bridge.value(0.042),
              @bridge.value(0.048),
              @bridge.value(0.022),
            ]),
            "name",
            @bridge.add(@bridge.value("Probe lift readhead "), v_index),
          )
          |> ignore
        }
        @bridge.invoke(v_disc.val, [
          v_z_slide,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(0.09),
          @bridge.value(0),
          @bridge.value(0.48),
          @bridge.value(0.22),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_z_slide,
          @bridge.value("dark"),
          @bridge.value(0),
          @bridge.value(0.24),
          @bridge.value(0),
          @bridge.value(0.73),
          @bridge.value(0.09),
        ])
        |> ignore
        @bridge.put(
          @bridge.invoke(v_disc.val, [
            v_z_slide,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0.298),
            @bridge.value(0),
            @bridge.value(0.84),
            @bridge.value(0.026),
          ]),
          "name",
          @bridge.value("Prober ceramic chuck"),
        )
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_z_slide,
          @bridge.value("copper"),
          @bridge.value(0),
          @bridge.value(0.185),
          @bridge.value(0),
          @bridge.value(0.69),
          @bridge.value(0.04),
        ])
        |> ignore
        let v_cooling : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
          "map",
          [
            @bridge.value((v_side : @bridge.V) => {
              let v_color : @bridge.V = if @bridge.truth(
                  @bridge.value(@bridge.compare(v_side, @bridge.value(0), "<")),
                ) {
                @bridge.value("glass")
              } else {
                @bridge.value("copper")
              }
              @bridge.invoke(v_line.val, [
                v_z_slide,
                v_color,
                @bridge.list([
                  @bridge.list([
                    @bridge.value(
                      @bridge.number(v_side) *
                      @bridge.number(@bridge.value(0.25)),
                    ),
                    @bridge.value(0.19),
                    @bridge.value(0.19),
                  ]),
                  @bridge.list([
                    @bridge.value(
                      @bridge.number(v_side) *
                      @bridge.number(@bridge.value(0.32)),
                    ),
                    @bridge.value(0.18),
                    @bridge.value(0.25),
                  ]),
                  @bridge.list([
                    @bridge.value(
                      @bridge.number(v_side) *
                      @bridge.number(@bridge.value(0.34)),
                    ),
                    @bridge.value(0.065),
                    @bridge.value(0.34),
                  ]),
                ]),
                @bridge.value(0.046),
              ])
              |> ignore
              let v_coupler : @bridge.V = @bridge.invoke(v_disc.val, [
                v_z_slide,
                @bridge.value("steel"),
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.34)),
                ),
                @bridge.value(0.065),
                @bridge.value(0.34),
                @bridge.value(0.097),
                @bridge.value(0.052),
                @bridge.value("z"),
              ])
              @bridge.put(
                v_coupler,
                "name",
                @bridge.add(
                  @bridge.value("Probe moving coolant fitting "),
                  v_side,
                ),
              )
              |> ignore
              let v_start : @bridge.V = @bridge.invoke(v_vector.val, [
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
              ])
              let v_end : @bridge.V = @bridge.invoke(v_vector.val, [
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.27)),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.138))),
                @bridge.value(0.98),
              ])
              let v_end_fitting : @bridge.V = @bridge.invoke(v_disc.val, [
                v_node,
                @bridge.value("steel"),
                @equipment_support.required(v_end, "x"),
                @equipment_support.required(v_end, "y"),
                @bridge.add(
                  @equipment_support.required(v_end, "z"),
                  @bridge.value(0.026),
                ),
                @bridge.value(0.095),
                @bridge.value(0.052),
                @bridge.value("z"),
              ])
              @bridge.put(
                v_end_fitting,
                "name",
                @bridge.add(
                  @bridge.value("Probe fixed coolant fitting "),
                  v_side,
                ),
              )
              |> ignore
              @bridge.invoke(v_box.val, [
                v_node,
                @bridge.value("frame"),
                @equipment_support.required(v_end, "x"),
                @equipment_support.required(v_end, "y"),
                @bridge.value(0.958),
                @bridge.value(0.155),
                @bridge.value(0.128),
                @bridge.value(0.111),
              ])
              |> ignore
              let v_bends : @bridge.V = @bridge.list([
                @bridge.invoke(v_vector.val, [
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0),
                ]),
                @bridge.invoke(v_vector.val, [
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0),
                ]),
                @bridge.invoke(v_vector.val, [
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0),
                ]),
              ])
              let v_segments : @bridge.V = @bridge.call(
                @bridge.global("Array"),
                "from",
                [
                  @bridge.object([("length", @bridge.value(4))]),
                  @bridge.value(() => {
                    @bridge.invoke(v_span.val, [
                      v_node,
                      v_color,
                      @bridge.list([
                        @bridge.value(0),
                        @bridge.value(0),
                        @bridge.value(0),
                      ]),
                      @bridge.list([
                        @bridge.value(0),
                        @bridge.value(1),
                        @bridge.value(0),
                      ]),
                      @bridge.value(0.038),
                    ])
                  }),
                ],
              )
              @bridge.put(
                @equipment_support.required(
                  v_segments,
                  @bridge.text(@bridge.value(0)),
                ),
                "name",
                @bridge.add(@bridge.value("Probe coolant hose inlet "), v_side),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(
                  v_segments,
                  @bridge.text(@bridge.value(3)),
                ),
                "name",
                @bridge.add(@bridge.value("Probe coolant hose outlet "), v_side),
              )
              |> ignore
              return @bridge.object([
                ("coupler", v_coupler),
                ("start", v_start),
                ("end", v_end),
                ("bends", v_bends),
                ("segments", v_segments),
              ])
            }),
          ],
        )
        let v_tangent : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_up : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
        ])
        ({
          v_settle_cooling = @bridge.value(() => {
            for item_97675 in @bridge.entries(v_cooling) {
              let group_97686 : @bridge.V = item_97675
              let v_coupler : @bridge.V = @equipment_support.required(
                group_97686, "coupler",
              )
              let v_start : @bridge.V = @equipment_support.required(
                group_97686, "start",
              )
              let v_end : @bridge.V = @equipment_support.required(
                group_97686, "end",
              )
              let v_bends : @bridge.V = @equipment_support.required(
                group_97686, "bends",
              )
              let v_segments : @bridge.V = @equipment_support.required(
                group_97686, "segments",
              )
              @bridge.call(v_node, "worldToLocal", [
                @bridge.call(v_coupler, "localToWorld", [
                  @bridge.call(v_start, "set", [
                    @bridge.value(0),
                    @bridge.value(0.5),
                    @bridge.value(0),
                  ]),
                ]),
              ])
              |> ignore
              @bridge.put(
                @bridge.call(
                  @equipment_support.required(
                    v_bends,
                    @bridge.text(@bridge.value(0)),
                  ),
                  "copy",
                  [v_start],
                ),
                "z",
                @bridge.add(
                  @equipment_support.required(
                    @bridge.call(
                      @equipment_support.required(
                        v_bends,
                        @bridge.text(@bridge.value(0)),
                      ),
                      "copy",
                      [v_start],
                    ),
                    "z",
                  ),
                  @bridge.value(0.115),
                ),
              )
              |> ignore
              @bridge.call(
                @equipment_support.required(
                  v_bends,
                  @bridge.text(@bridge.value(1)),
                ),
                "set",
                [
                  @equipment_support.required(v_start, "x"),
                  @bridge.value(0.114),
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(0.86),
                    @bridge.add(
                      @equipment_support.required(
                        @equipment_support.required(
                          v_bends,
                          @bridge.text(@bridge.value(0)),
                        ),
                        "z",
                      ),
                      @bridge.value(0.065),
                    ),
                  ]),
                ],
              )
              |> ignore
              @bridge.call(
                @equipment_support.required(
                  v_bends,
                  @bridge.text(@bridge.value(2)),
                ),
                "set",
                [
                  @equipment_support.required(v_end, "x"),
                  @bridge.value(0.004),
                  @bridge.value(1.052),
                ],
              )
              |> ignore
              let v_route : @bridge.V = @bridge.list(
                @bridge.spread([
                  @bridge.list([v_start]),
                  @bridge.call(@bridge.global("Array"), "from", [v_bends]),
                  @bridge.list([v_end]),
                ]),
              )
              for
                item_98001 in @bridge.entries(
                  @bridge.call(v_segments, "entries", []),
                ) {
                let group_98012 : @bridge.V = item_98001
                let v_i : @bridge.V = @equipment_support.required(
                  group_98012, "0",
                )
                let v_segment : @bridge.V = @equipment_support.required(
                  group_98012, "1",
                )
                @bridge.call(v_tangent, "subVectors", [
                  @equipment_support.required(
                    v_route,
                    @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                  ),
                  @equipment_support.required(v_route, @bridge.text(v_i)),
                ])
                |> ignore
                @bridge.call(
                  @bridge.call(
                    @equipment_support.required(v_segment, "position"),
                    "copy",
                    [@equipment_support.required(v_route, @bridge.text(v_i))],
                  ),
                  "lerp",
                  [
                    @equipment_support.required(
                      v_route,
                      @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                    ),
                    @bridge.value(0.5),
                  ],
                )
                |> ignore
                @bridge.put(
                  @equipment_support.required(v_segment, "scale"),
                  "y",
                  @bridge.call(v_tangent, "length", []),
                )
                |> ignore
                @bridge.call(
                  @equipment_support.required(v_segment, "quaternion"),
                  "setFromUnitVectors",
                  [
                    v_up,
                    @equipment_shapes.dispatch_normalize(
                      v_tangent,
                      "normalize",
                      [],
                    ),
                  ],
                )
                |> ignore
              }
            }
            @bridge.missing
          })
          v_settle_cooling
        })
        |> ignore
        ({
          v_test_die = @bridge.invoke(v_group.val, [v_z_slide])
          v_test_die
        })
        |> ignore
        let v_die : @bridge.V = @bridge.invoke(v_box.val, [
          v_test_die,
          @bridge.value("circuit"),
          @bridge.value(0),
          @bridge.value(0.358),
          @bridge.value(0),
          @bridge.value(0.37),
          @bridge.value(0.018),
          @bridge.value(0.32),
        ])
        @bridge.put(v_die, "name", @bridge.value("Aligned probe die")) |> ignore
        for
          item_98438 in @bridge.entries(
            @bridge.call(v_locations, "entries", []),
          ) {
          let group_98449 : @bridge.V = item_98438
          let v_index : @bridge.V = @equipment_support.required(
            group_98449, "0",
          )
          let group_98456 : @bridge.V = @equipment_support.required(
            group_98449, "1",
          )
          let v_x : @bridge.V = @equipment_support.required(group_98456, "0")
          let v_z : @bridge.V = @equipment_support.required(group_98456, "1")
          let v_pad : @bridge.V = @bridge.invoke(v_box.val, [
            v_test_die,
            @bridge.value("warm"),
            v_x,
            @bridge.value(
              @bridge.number(v_pad_y) - @bridge.number(@bridge.value(0.004)),
            ),
            v_z,
            @bridge.value(0.049),
            @bridge.value(0.008),
            @bridge.value(0.052),
          ])
          @bridge.put(v_pad, "name", @bridge.value("Aligned wafer contact pad"))
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_index, @bridge.value(7))),
            ) {
            ({
              v_wafer_contact = v_pad
              v_wafer_contact
            })
            |> ignore
          }
        }
        return @bridge.object([
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              @bridge.put(
                @equipment_support.required(v_x_slide, "position"),
                "x",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.value(0.27))),
                  ) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          v_p,
                          @bridge.value(0.008),
                          @bridge.value(0.055),
                        ]),
                      ) -
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          v_p,
                          @bridge.value(0.09),
                          @bridge.value(0.144),
                        ]),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_y_slide, "position"),
                "z",
                @bridge.value(
                  @bridge.number(@bridge.value(0.23)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          v_p,
                          @bridge.value(0.045),
                          @bridge.value(0.1),
                        ]),
                      ) -
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          v_p,
                          @bridge.value(0.1),
                          @bridge.value(0.175),
                        ]),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_z_slide, "position"),
                "y",
                @bridge.invoke(v_z_contact, [v_p]),
              )
              |> ignore
              @bridge.invoke_if(v_flex_probes, [
                @equipment_support.required(
                  @equipment_support.required(v_z_slide, "position"),
                  "y",
                ),
              ])
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("竖直探针卡与双导板"),
      @bridge.value(
        "吸盘先抬升到针尖刚接触焊盘，再继续微抬。导板固定，针身在两板之间弯曲，针尖始终贴住焊盘。",
      ),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(1.91),
        @bridge.value(0.43),
      ]),
      @bridge.list([@bridge.value(0), @bridge.value(0.61), @bridge.value(1.06)]),
      @bridge.value((v_node : @bridge.V) => {
        let v_holder : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_guide_plate : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_from : Ref[@bridge.V] = Ref(@bridge.missing)
        v_guide_plate.val = @bridge.value((
          v_y : @bridge.V,
          v_offset : @bridge.V,
          v_name : @bridge.V,
        ) => {
          let v_plate : @bridge.V = @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.call(
                  @bridge.call(
                    @bridge.construct(
                      @equipment_support.required(
                        @equipment_support.required(bindings, "Rend"),
                        "Shape",
                      ),
                      [],
                    ),
                    "moveTo",
                    [
                      @bridge.value(-@bridge.number(@bridge.value(0.264))),
                      @bridge.value(-@bridge.number(@bridge.value(0.2))),
                    ],
                  ),
                  "lineTo",
                  [
                    @bridge.value(0.264),
                    @bridge.value(-@bridge.number(@bridge.value(0.2))),
                  ],
                ),
                "lineTo",
                [@bridge.value(0.264), @bridge.value(0.2)],
              ),
              "lineTo",
              [
                @bridge.value(-@bridge.number(@bridge.value(0.264))),
                @bridge.value(0.2),
              ],
            ),
            "lineTo",
            [
              @bridge.value(-@bridge.number(@bridge.value(0.264))),
              @bridge.value(-@bridge.number(@bridge.value(0.2))),
            ],
          )
          for item_99852 in @bridge.entries(v_locations) {
            let group_99863 : @bridge.V = item_99852
            let v_x : @bridge.V = @equipment_support.required(group_99863, "0")
            let v_z : @bridge.V = @equipment_support.required(group_99863, "1")
            @bridge.call(
              @equipment_support.required(v_plate, "holes"),
              "push",
              [
                @bridge.call(
                  @bridge.construct(
                    @equipment_support.required(
                      @equipment_support.required(bindings, "Rend"),
                      "Path",
                    ),
                    [],
                  ),
                  "absarc",
                  [
                    @bridge.add(v_x, v_offset),
                    @bridge.value(-@bridge.number(v_z)),
                    @bridge.value(0.017),
                    @bridge.value(0),
                    @bridge.value(
                      @bridge.number(
                        @equipment_support.required(
                          @bridge.global("Math"),
                          "PI",
                        ),
                      ) *
                      @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(true),
                  ],
                ),
              ],
            )
            |> ignore
          }
          let v_model : @bridge.V = @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Mesh",
            ),
            [
              @equipment_shapes.extrude(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "ExtrudeGeometry",
                ),
                [
                  v_plate,
                  @bridge.object([
                    ("depth", @bridge.value(0.027)),
                    ("bevelEnabled", @bridge.value(false)),
                    ("curveSegments", @bridge.value(5)),
                  ]),
                ],
              ),
              @equipment_support.required(v_materials.val, "steel"),
            ],
          )
          @bridge.put(
            @equipment_support.required(v_model, "rotation"),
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
          @bridge.put(
            @equipment_support.required(v_model, "position"),
            "y",
            v_y,
          )
          |> ignore
          @bridge.put(v_model, "name", v_name) |> ignore
          @bridge.call(v_holder.val, "add", [v_model]) |> ignore
          @bridge.missing
        })
        @bridge.put(
          v_node,
          "name",
          @bridge.value("Prober guided probe card assembly"),
        )
        |> ignore
        v_holder.val = @bridge.invoke(v_group.val, [v_node])
        @bridge.invoke(v_box.val, [
          v_holder.val,
          @bridge.value("circuit"),
          @bridge.value(0),
          @bridge.value(0.245),
          @bridge.value(0),
          @bridge.value(1.06),
          @bridge.value(0.035),
          @bridge.value(0.6),
        ])
        |> ignore
        for
          item_99153 in @bridge.entries(
            @bridge.call(v_pogo_sites, "entries", []),
          ) {
          let group_99164 : @bridge.V = item_99153
          let v_i : @bridge.V = @equipment_support.required(group_99164, "0")
          let group_99167 : @bridge.V = @equipment_support.required(
            group_99164, "1",
          )
          let v_x : @bridge.V = @equipment_support.required(group_99167, "0")
          let v_z : @bridge.V = @equipment_support.required(group_99167, "1")
          let v_contact_pad : @bridge.V = @bridge.invoke(v_box.val, [
            v_holder.val,
            @bridge.value("warm"),
            v_x,
            @bridge.value(0.26),
            v_z,
            @bridge.value(0.087),
            @bridge.value(0.02),
            @bridge.value(0.088),
          ])
          @bridge.put(
            v_contact_pad,
            "name",
            @bridge.add(@bridge.value("Probe card docking pad "), v_i),
          )
          |> ignore
          if @bridge.truth(@bridge.value(@bridge.equal(v_i, @bridge.value(7)))) {
            ({
              v_card_contact = v_contact_pad
              v_card_contact
            })
            |> ignore
          }
        }
        @bridge.invoke(v_box.val, [
          v_holder.val,
          @bridge.value("dark"),
          @bridge.value(0),
          @bridge.value(0.18),
          @bridge.value(0),
          @bridge.value(1.08),
          @bridge.value(0.12),
          @bridge.value(0.98),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_holder.val,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0.07),
          @bridge.value(0),
          @bridge.value(0.94),
          @bridge.value(0.16),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_holder.val,
          @bridge.value("circuit"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.046))),
          @bridge.value(0),
          @bridge.value(0.76),
          @bridge.value(0.078),
        ])
        |> ignore
        for
          item_99511 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.44))),
              @bridge.value(0.44),
            ]),
          ) {
          let v_x : @bridge.V = item_99511
          for
            item_99539 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.37))),
                @bridge.value(0.37),
              ]),
            ) {
            let v_z : @bridge.V = item_99539
            @bridge.invoke(v_disc.val, [
              v_holder.val,
              @bridge.value("steel"),
              v_x,
              @bridge.value(0.2),
              v_z,
              @bridge.value(0.105),
              @bridge.value(0.17),
            ])
            |> ignore
            @bridge.invoke(v_disc.val, [
              v_holder.val,
              @bridge.value("dark"),
              v_x,
              @bridge.value(0.28),
              v_z,
              @bridge.value(0.145),
              @bridge.value(0.055),
            ])
            |> ignore
          }
        }
        @bridge.invoke(v_guide_plate.val, [
          @bridge.value(-@bridge.number(@bridge.value(0.129))),
          @bridge.value(0.008),
          @bridge.value("Upper probe guide plate"),
        ])
        |> ignore
        @bridge.invoke(v_guide_plate.val, [
          @bridge.value(-@bridge.number(@bridge.value(0.276))),
          @bridge.value(0),
          @bridge.value("Lower probe guide plate"),
        ])
        |> ignore
        for
          item_100322 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.219))),
              @bridge.value(0.219),
            ]),
          ) {
          let v_x : @bridge.V = item_100322
          for
            item_100352 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.16))),
                @bridge.value(0.16),
              ]),
            ) {
            let v_z : @bridge.V = item_100352
            @bridge.invoke(v_disc.val, [
              v_holder.val,
              @bridge.value("dark"),
              v_x,
              @bridge.value(-@bridge.number(@bridge.value(0.192))),
              v_z,
              @bridge.value(0.057),
              @bridge.value(0.164),
            ])
            |> ignore
          }
        }
        let v_probes : @bridge.V = @bridge.call(v_locations, "map", [
          @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
            let group_100455 : @bridge.V = arg_0
            let v_x : @bridge.V = @equipment_support.required(group_100455, "0")
            let v_z : @bridge.V = @equipment_support.required(group_100455, "1")
            @bridge.invoke(v_disc.val, [
              v_holder.val,
              @bridge.value("copper"),
              @bridge.add(v_x, @bridge.value(0.008)),
              @bridge.value(-@bridge.number(@bridge.value(0.093))),
              v_z,
              @bridge.value(0.016),
              @bridge.value(0.038),
            ])
            |> ignore
            let v_tip : @bridge.V = @bridge.invoke(v_sphere.val, [
              v_holder.val,
              @bridge.value("steel"),
              v_x,
              @bridge.add(v_tip_y, @bridge.value(0.009)),
              v_z,
              @bridge.value(0.018),
            ])
            @bridge.put(
              v_tip,
              "name",
              @bridge.add(@bridge.value("Vertical probe tip "), v_index),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_tip, "userData"),
              "heightError",
              @bridge.value(0),
            )
            |> ignore
            @bridge.put(v_tips, @bridge.text(v_index), v_tip) |> ignore
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_index, @bridge.value(7))),
              ) {
              ({
                v_calibration_tip = v_tip
                v_calibration_tip
              })
              |> ignore
            }
            let v_segments : @bridge.V = @bridge.call(
              @bridge.global("Array"),
              "from",
              [
                @bridge.object([("length", @bridge.value(4))]),
                @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                  let v_segment : @bridge.V = @bridge.invoke(v_disc.val, [
                    v_holder.val,
                    @bridge.value("copper"),
                    v_x,
                    @bridge.value(-@bridge.number(@bridge.value(0.17))),
                    v_z,
                    @bridge.value(0.017),
                    @bridge.value(0.1),
                  ])
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_i, @bridge.value(1))),
                    ) {
                    @bridge.put(
                      v_segment,
                      "name",
                      @bridge.add(@bridge.value("Probe flex segment "), v_index),
                    )
                    |> ignore
                  }
                  return v_segment
                }),
              ],
            )
            return @bridge.object([
              ("x", v_x),
              ("z", v_z),
              ("tip", v_tip),
              ("segments", v_segments),
            ])
          }),
        ])
        let v_contact : @bridge.V = @bridge.invoke(v_box.val, [
          v_holder.val,
          @bridge.value("read"),
          @bridge.value(0.33),
          @bridge.value(-@bridge.number(@bridge.value(0.031))),
          @bridge.value(0.21),
          @bridge.value(0.067),
          @bridge.value(0.031),
          @bridge.value(0.065),
        ])
        v_from.val = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_to : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_axis : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
        ])
        ({
          v_flex_probes = @bridge.value((v_height : @bridge.V) => {
            let v_overdrive : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "max",
              [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(v_height) - @bridge.number(v_first_contact),
                ),
              ],
            )
            let v_bow : @bridge.V = @bridge.add(
              @bridge.value(0.01),
              @bridge.value(
                @bridge.number(@bridge.value(0.66)) *
                @bridge.number(v_overdrive),
              ),
            )
            for item_101293 in @bridge.entries(v_probes) {
              let group_101304 : @bridge.V = item_101293
              let v_x : @bridge.V = @equipment_support.required(
                group_101304, "x",
              )
              let v_z : @bridge.V = @equipment_support.required(
                group_101304, "z",
              )
              let v_tip : @bridge.V = @equipment_support.required(
                group_101304, "tip",
              )
              let v_segments : @bridge.V = @equipment_support.required(
                group_101304, "segments",
              )
              @bridge.put(
                @equipment_support.required(v_tip, "position"),
                "y",
                @bridge.add(
                  @bridge.add(
                    @bridge.add(v_tip_y, @bridge.value(0.009)),
                    v_overdrive,
                  ),
                  @equipment_support.required(
                    @equipment_support.required(v_tip, "userData"),
                    "heightError",
                  ),
                ),
              )
              |> ignore
              @bridge.call(v_from.val, "set", [
                @bridge.add(v_x, @bridge.value(0.008)),
                @bridge.value(-@bridge.number(@bridge.value(0.111))),
                v_z,
              ])
              |> ignore
              for
                item_101449 in @bridge.entries(
                  @bridge.call(v_segments, "entries", []),
                ) {
                let group_101460 : @bridge.V = item_101449
                let v_i : @bridge.V = @equipment_support.required(
                  group_101460, "0",
                )
                let v_segment : @bridge.V = @equipment_support.required(
                  group_101460, "1",
                )
                if @bridge.truth(
                    @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<")),
                  ) {
                  let v_fraction : @bridge.V = @bridge.value(
                    @bridge.number(@bridge.add(v_i, @bridge.value(1))) /
                    @bridge.number(@bridge.value(3)),
                  )
                  @bridge.call(v_to, "set", [
                    @bridge.add(
                      @bridge.add(
                        v_x,
                        @bridge.value(
                          @bridge.number(@bridge.value(0.008)) *
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.value(1)) -
                              @bridge.number(v_fraction),
                            ),
                          ),
                        ),
                      ),
                      @bridge.value(
                        @bridge.number(v_bow) *
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "sin", [
                            @bridge.value(
                              @bridge.number(
                                @equipment_support.required(
                                  @bridge.global("Math"),
                                  "PI",
                                ),
                              ) *
                              @bridge.number(v_fraction),
                            ),
                          ]),
                        ),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(-@bridge.number(@bridge.value(0.111))),
                      ) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(0.146)) *
                          @bridge.number(v_fraction),
                        ),
                      ),
                    ),
                    v_z,
                  ])
                  |> ignore
                } else {
                  @bridge.call(v_to, "set", [
                    v_x,
                    @equipment_support.required(
                      @equipment_support.required(v_tip, "position"),
                      "y",
                    ),
                    v_z,
                  ])
                  |> ignore
                }
                @bridge.call(
                  @bridge.call(
                    @equipment_support.required(v_segment, "position"),
                    "copy",
                    [v_from.val],
                  ),
                  "lerp",
                  [v_to, @bridge.value(0.5)],
                )
                |> ignore
                @bridge.call(v_from.val, "sub", [v_to]) |> ignore
                @bridge.put(
                  @equipment_support.required(v_segment, "scale"),
                  "y",
                  @bridge.add(
                    @bridge.call(v_from.val, "length", []),
                    @bridge.value(0.004),
                  ),
                )
                |> ignore
                @bridge.call(
                  @equipment_support.required(v_segment, "quaternion"),
                  "setFromUnitVectors",
                  [
                    v_axis,
                    @equipment_shapes.dispatch_normalize(
                      v_from.val,
                      "normalize",
                      [],
                    ),
                  ],
                )
                |> ignore
                @bridge.call(v_from.val, "copy", [v_to]) |> ignore
              }
            }
            @bridge.put(
              v_contact,
              "visible",
              @bridge.value(@bridge.compare(v_height, v_first_contact, ">=")),
            )
            |> ignore
            @bridge.missing
          })
          v_flex_probes
        })
        |> ignore
        return @bridge.object([
          (
            "mount",
            @bridge.value((v_p : @bridge.V) => {
              @bridge.put(
                @equipment_support.required(v_holder.val, "position"),
                "y",
                @bridge.value(
                  @bridge.number(@bridge.value(0.3)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                    ),
                  ),
                ),
              )
              |> ignore
              ({
                v_card_gap = @bridge.value(
                  @bridge.number(@bridge.value(0.42)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                    ),
                  ),
                )
                v_card_gap
              })
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              @bridge.put(
                @equipment_support.required(v_z_slide, "position"),
                "y",
                @bridge.invoke(v_z_contact, [v_p]),
              )
              |> ignore
              @bridge.invoke(v_flex_probes, [
                @equipment_support.required(
                  @equipment_support.required(v_z_slide, "position"),
                  "y",
                ),
              ])
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(1.01),
        @bridge.value(0.16),
        @bridge.value(2.71),
      ]),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(1.57),
        @bridge.value(0.52),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("测试头对接与弹簧触点"),
      @bridge.value(
        "导向销先入孔，旋转凸轮拉紧测试头。弹簧触点接上探针卡，晶圆抬升接触后才发出测试信号。",
      ),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(2.61),
        @bridge.value(0.43),
      ]),
      @bridge.list([
        @bridge.value(0.08),
        @bridge.value(0.19),
        @bridge.value(0.28),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.invoke(v_test_head_dock.val, [
          v_node,
          v_pogo_sites,
          v_card_contact,
          @bridge.value((v_out : @bridge.V) => {
            @bridge.call(v_wafer_contact, "localToWorld", [
              @bridge.call(v_out, "set", [
                @bridge.value(0),
                @bridge.value(0.5),
                @bridge.value(0),
              ]),
            ])
          }),
          @bridge.value((v_p : @bridge.V) => {
            let v_approach : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.invoke(v_step, [
                  v_p,
                  @bridge.value(0.447),
                  @bridge.value(0.554),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(v_step, [
                  v_p,
                  @bridge.value(0.683),
                  @bridge.value(0.744),
                ]),
              ),
            )
            let v_overdrive : @bridge.V = @bridge.value(
              @bridge.number(@bridge.value(0.037)) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.554),
                      @bridge.value(0.581),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.676),
                      @bridge.value(0.683),
                    ]),
                  ),
                ),
              ),
            )
            @bridge.put(
              @equipment_support.required(v_z_slide, "position"),
              "y",
              @bridge.add(
                @bridge.add(
                  @bridge.value(0.19),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_first_contact) -
                        @bridge.number(@bridge.value(0.19)),
                      ),
                    ) *
                    @bridge.number(v_approach),
                  ),
                ),
                v_overdrive,
              ),
            )
            |> ignore
            @bridge.invoke(v_flex_probes, [
              @equipment_support.required(
                @equipment_support.required(v_z_slide, "position"),
                "y",
              ),
            ])
            |> ignore
            @bridge.missing
          }),
          @bridge.value(() => { return v_card_gap }),
          @bridge.value((v_selected : @bridge.V) => {
            ({
              v_showing_dock = v_selected
              v_showing_dock
            })
            |> ignore
            @bridge.missing
          }),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(1.16),
        @bridge.value(0.98),
        @bridge.value(4.95),
      ]),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(2.4),
        @bridge.value(0.54),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("晶圆盒开门与取片"),
      @bridge.value(
        "双钥匙打开盒门。载门板后退再下沉，托叉从货位取片，并把同一片晶圆放到探针吸盘。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1.57))),
        @bridge.value(1.82),
        @bridge.value(0.98),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
        @bridge.value(0.24),
        @bridge.value(1.01),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        let v_port : @bridge.V = {
          v_feed_port = @bridge.invoke(v_foup_load_port.val, [v_node])
          v_feed_port
        }
        let group_102980 : @bridge.V = v_port
        let v_fork : @bridge.V = @equipment_support.required(
          group_102980, "fork",
        )
        let v_payload : @bridge.V = @equipment_support.required(
          group_102980, "payload",
        )
        let v_pickup : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(1.08),
          @bridge.value(0.215),
          @bridge.value(0),
        ])
        let v_target : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let mut v_inspecting_port : @bridge.V = @bridge.value(false)
        let v_park_wafer : @bridge.V = @bridge.value(() => {
          @bridge.call(v_z_slide, "add", [v_payload]) |> ignore
          @bridge.call(
            @equipment_support.required(v_payload, "position"),
            "set",
            [@bridge.value(0), @bridge.value(0.324), @bridge.value(0)],
          )
          |> ignore
          @bridge.missing
        })
        return @bridge.object([
          (
            "mount",
            @bridge.value((_v__ : @bridge.V, v_selected : @bridge.V) => {
              ({
                v_inspecting_port = v_selected
                v_inspecting_port
              })
              |> ignore
              @bridge.put(
                v_fork,
                "visible",
                @bridge.value(!@bridge.truth(v_showing_dock)),
              )
              |> ignore
              @bridge.call(
                if @bridge.truth(v_selected) {
                  v_node
                } else {
                  v_z_slide
                },
                "add",
                [v_payload],
              )
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              @bridge.call(v_port, "run", [v_p]) |> ignore
              if @bridge.truth(@bridge.value(!@bridge.truth(v_inspecting_port))) {
                @bridge.invoke(v_park_wafer, []) |> ignore
                return @bridge.missing
              }
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.927), "<")),
                ) {
                return @bridge.missing
              }
              @bridge.call(v_node, "worldToLocal", [
                @bridge.call(v_z_slide, "localToWorld", [
                  @bridge.call(v_target, "set", [
                    @bridge.value(0),
                    @bridge.value(0.324),
                    @bridge.value(0),
                  ]),
                ]),
              ])
              |> ignore
              let v_travel : @bridge.V = @bridge.invoke(v_step, [
                v_p,
                @bridge.value(0.927),
                @bridge.value(0.962),
              ])
              @bridge.call(
                @equipment_support.required(v_fork, "position"),
                "set",
                [
                  @bridge.call(
                    @equipment_support.required(
                      @equipment_support.required(bindings, "Rend"),
                      "MathUtils",
                    ),
                    "lerp",
                    [
                      @equipment_support.required(v_pickup, "x"),
                      @equipment_support.required(v_target, "x"),
                      v_travel,
                    ],
                  ),
                  @bridge.add(
                    @equipment_support.required(v_pickup, "y"),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @equipment_support.required(v_target, "y"),
                              ) -
                              @bridge.number(@bridge.value(0.0195)),
                            ),
                          ) -
                          @bridge.number(
                            @equipment_support.required(v_pickup, "y"),
                          ),
                        ),
                      ) *
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          v_p,
                          @bridge.value(0.961),
                          @bridge.value(0.978),
                        ]),
                      ),
                    ),
                  ),
                  @bridge.call(
                    @equipment_support.required(
                      @equipment_support.required(bindings, "Rend"),
                      "MathUtils",
                    ),
                    "lerp",
                    [
                      @equipment_support.required(v_pickup, "z"),
                      @equipment_support.required(v_target, "z"),
                      v_travel,
                    ],
                  ),
                ],
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.978), "<")),
                ) {
                @bridge.call(
                  @bridge.call(
                    @equipment_support.required(v_payload, "position"),
                    "copy",
                    [@equipment_support.required(v_fork, "position")],
                  ),
                  "add",
                  [
                    @bridge.invoke(v_vector.val, [
                      @bridge.value(0),
                      @bridge.value(0.0195),
                      @bridge.value(0),
                    ]),
                  ],
                )
                |> ignore
              } else {
                @bridge.invoke(v_park_wafer, []) |> ignore
                let v_back : @bridge.V = @bridge.invoke(v_step, [
                  v_p,
                  @bridge.value(0.984),
                  @bridge.value(1),
                ])
                @bridge.put(
                  @equipment_support.required(v_fork, "position"),
                  "x",
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(
                        @equipment_support.required(v_fork, "position"),
                        "x",
                      ),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(0.37)) *
                        @bridge.number(v_back),
                      ),
                    ),
                  ),
                )
                |> ignore
                @bridge.put(
                  @equipment_support.required(v_fork, "position"),
                  "y",
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(
                        @equipment_support.required(v_fork, "position"),
                        "y",
                      ),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(0.075)) *
                        @bridge.number(v_back),
                      ),
                    ),
                  ),
                )
                |> ignore
                @bridge.put(
                  @equipment_support.required(v_fork, "position"),
                  "z",
                  @bridge.add(
                    @equipment_support.required(
                      @equipment_support.required(v_fork, "position"),
                      "z",
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.55)) *
                      @bridge.number(v_back),
                    ),
                  ),
                )
                |> ignore
              }
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(1.91),
        @bridge.value(1.68),
        @bridge.value(5.15),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.96))),
        @bridge.value(1.64),
        @bridge.value(0.7),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("针尖高度规与上视相机"),
      @bridge.value(
        "先将独立测力台升到参考针尖，再切换上视相机，按测得的针高匹配工作距离并校准平面坐标。",
      ),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(1.51),
        @bridge.value(0.43),
      ]),
      @bridge.list([@bridge.value(0), @bridge.value(0), @bridge.value(0.38)]),
      @bridge.value(() => {
        let v_fixture : @bridge.V = @bridge.invoke(v_group.val, [
          v_z_slide,
          @bridge.value(0.58),
          @bridge.value(0.12),
          @bridge.value(0),
        ])
        @bridge.put(
          v_fixture,
          "name",
          @bridge.value("Prober calibration fixture"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_fixture,
          @bridge.value("frame"),
          @bridge.value(-@bridge.number(@bridge.value(0.185))),
          @bridge.value(-@bridge.number(@bridge.value(0.042))),
          @bridge.value(0),
          @bridge.value(0.69),
          @bridge.value(0.083),
          @bridge.value(0.63),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_fixture,
          @bridge.value("circuit"),
          @bridge.value(0),
          @bridge.value(0.013),
          @bridge.value(0),
          @bridge.value(0.227),
          @bridge.value(0.062),
          @bridge.value(0.55),
        ])
        |> ignore
        for
          item_104478 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.236))),
              @bridge.value(0.236),
            ]),
          ) {
          let v_z : @bridge.V = item_104478
          @bridge.invoke(v_disc.val, [
            v_fixture,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(0.041),
            v_z,
            @bridge.value(0.079),
            @bridge.value(0.05),
          ])
          |> ignore
        }
        let v_load_cell : @bridge.V = @bridge.invoke(v_group.val, [
          v_fixture,
          @bridge.value(0),
          @bridge.value(0.072),
          @bridge.value(0.17),
        ])
        @bridge.invoke(v_disc.val, [
          v_load_cell,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0.021),
          @bridge.value(0),
          @bridge.value(0.2),
          @bridge.value(0.083),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_load_cell,
          @bridge.value("warm"),
          @bridge.value(0),
          @bridge.value(0.082),
          @bridge.value(0),
          @bridge.value(0.147),
          @bridge.value(0.049),
        ])
        |> ignore
        let v_sensor_plate : @bridge.V = @bridge.invoke(v_disc.val, [
          v_load_cell,
          @bridge.value("mirror"),
          @bridge.value(0),
          @bridge.value(0.168),
          @bridge.value(0),
          @bridge.value(0.127),
          @bridge.value(0.024),
        ])
        @bridge.put(
          v_sensor_plate,
          "name",
          @bridge.value("Probe height force sensor"),
        )
        |> ignore
        let v_contact_lamp : @bridge.V = @bridge.invoke(v_box.val, [
          v_load_cell,
          @bridge.value("read"),
          @bridge.value(0.084),
          @bridge.value(0.091),
          @bridge.value(0.04),
          @bridge.value(0.029),
          @bridge.value(0.024),
          @bridge.value(0.038),
        ])
        ({
          v_height_rig = @bridge.object([
            ("fixture", v_fixture),
            ("lamp", v_contact_lamp),
            ("sensor", v_sensor_plate),
          ])
          v_height_rig
        })
        |> ignore
        let v_camera : @bridge.V = @bridge.invoke(v_group.val, [
          v_fixture,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.17))),
        ])
        @bridge.invoke(v_box.val, [
          v_camera,
          @bridge.value("dark"),
          @bridge.value(0),
          @bridge.value(0.02),
          @bridge.value(0),
          @bridge.value(0.193),
          @bridge.value(0.127),
          @bridge.value(0.196),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_camera,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0.071),
          @bridge.value(0),
          @bridge.value(0.152),
          @bridge.value(0.052),
        ])
        |> ignore
        let v_lens : @bridge.V = @bridge.invoke(v_disc.val, [
          v_camera,
          @bridge.value("glass"),
          @bridge.value(0),
          @bridge.value(0.08),
          @bridge.value(0),
          @bridge.value(0.107),
          @bridge.value(0.02),
        ])
        @bridge.put(v_lens, "name", @bridge.value("Probe upward camera lens"))
        |> ignore
        let v_sight : @bridge.V = @bridge.invoke(v_span.val, [
          v_camera,
          @bridge.value("read"),
          @bridge.list([@bridge.value(0), @bridge.value(0.09), @bridge.value(0)]),
          @bridge.list([
            @bridge.value(0),
            @bridge.value(0.252),
            @bridge.value(0),
          ]),
          @bridge.value(0.016),
        ])
        let v_focal : @bridge.V = @bridge.invoke(v_group.val, [
          v_camera,
          @bridge.value(0),
          @bridge.value(0.252),
          @bridge.value(0),
        ])
        @bridge.put(
          v_focal,
          "name",
          @bridge.value("Probe upward camera focal reference"),
        )
        |> ignore
        for
          item_105352 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_105352
          @bridge.invoke(v_box.val, [
            v_focal,
            @bridge.value("warm"),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.051)),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.014),
            @bridge.value(0.012),
            @bridge.value(0.06),
          ])
          |> ignore
        }
        let v_point : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_tip : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let mut v_active : @bridge.V = @bridge.missing
        return @bridge.object([
          (
            "mount",
            @bridge.value((_v__ : @bridge.V, v_selected : @bridge.V) => {
              @bridge.put(
                v_fixture,
                "visible",
                {
                  v_active = v_selected
                  v_active
                },
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_feed_port, "payload"),
                "visible",
                @bridge.put(
                  v_test_die,
                  "visible",
                  @bridge.value(!@bridge.truth(v_selected)),
                ),
              )
              |> ignore
              if @bridge.truth(v_selected) {
                @bridge.put(
                  @equipment_support.required(v_feed_port, "fork"),
                  "visible",
                  @bridge.value(false),
                )
                |> ignore
              }
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              @bridge.put(
                v_contact_lamp,
                "visible",
                @bridge.put(
                  v_sight,
                  "visible",
                  @bridge.put(v_focal, "visible", @bridge.value(false)),
                ),
              )
              |> ignore
              if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                return @bridge.missing
              }
              let v_enter : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.02),
                    @bridge.value(0.22),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.92),
                    @bridge.value(1),
                  ]),
                ),
              )
              let v_change : @bridge.V = @bridge.invoke(v_step, [
                v_p,
                @bridge.value(0.5),
                @bridge.value(0.67),
              ])
              let v_measure_height : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.23),
                    @bridge.value(0.35),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.405),
                    @bridge.value(0.5),
                  ]),
                ),
              )
              let v_focus : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.68),
                    @bridge.value(0.81),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.89),
                    @bridge.value(0.94),
                  ]),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_x_slide, "position"),
                "x",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.046)) -
                      @bridge.number(@bridge.value(0.58)),
                    ),
                  ) *
                  @bridge.number(v_enter),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_y_slide, "position"),
                "z",
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(0.34)) *
                          @bridge.number(v_change),
                        ),
                      ) -
                      @bridge.number(@bridge.value(0.17)),
                    ),
                  ) *
                  @bridge.number(v_enter),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_z_slide, "position"),
                "y",
                @bridge.add(
                  @bridge.value(0.19),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_first_contact) -
                        @bridge.number(@bridge.value(0.19)),
                      ),
                    ) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "max", [
                        v_measure_height, v_focus,
                      ]),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.call(v_calibration_tip, "localToWorld", [
                @bridge.call(v_tip, "set", [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.5))),
                  @bridge.value(0),
                ]),
              ])
              |> ignore
              @bridge.call(v_sensor_plate, "localToWorld", [
                @bridge.call(v_point, "set", [
                  @bridge.value(0),
                  @bridge.value(0.5),
                  @bridge.value(0),
                ]),
              ])
              |> ignore
              @bridge.put(
                v_contact_lamp,
                "visible",
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(v_measure_height, @bridge.value(0.99), ">"),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(v_point, "distanceTo", [v_tip]),
                        @bridge.value(0.005),
                        "<",
                      ),
                    )
                  },
                ),
              )
              |> ignore
              @bridge.put(
                v_sight,
                "visible",
                @bridge.put(
                  v_focal,
                  "visible",
                  @bridge.value(
                    @bridge.compare(v_focus, @bridge.value(0.95), ">"),
                  ),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(1.2),
        @bridge.value(1.63),
        @bridge.value(4.28),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("多针共面度与测力台扫描"),
      @bridge.value(
        "测力台逐一经过针卡四角，换点时先降下，比较各针尖相对同一块计量面的高度。",
      ),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(1.51),
        @bridge.value(0.43),
      ]),
      @bridge.list([@bridge.value(0), @bridge.value(0), @bridge.value(0.38)]),
      @bridge.value(() => {
        let v_points : @bridge.V = @bridge.list([
          @bridge.value(0),
          @bridge.value(2),
          @bridge.value(9),
          @bridge.value(11),
        ])
        let group_106636 : @bridge.V = v_height_rig
        let v_fixture : @bridge.V = @equipment_support.required(
          group_106636, "fixture",
        )
        let v_lamp : @bridge.V = @equipment_support.required(
          group_106636, "lamp",
        )
        let v_sensor : @bridge.V = @equipment_support.required(
          group_106636, "sensor",
        )
        let v_measured : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_datum : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let mut v_active : @bridge.V = @bridge.missing
        return @bridge.object([
          (
            "mount",
            @bridge.value((
              _v__ : @bridge.V,
              v_selected : @bridge.V,
              v_mode : @bridge.V,
            ) => {
              ({
                v_active = @bridge.and_then(v_selected, () => {
                  @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                })
                v_active
              })
              |> ignore
              if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                return @bridge.missing
              }
              @bridge.put(v_fixture, "visible", @bridge.value(true)) |> ignore
              @bridge.put(
                @equipment_support.required(v_feed_port, "payload"),
                "visible",
                @bridge.put(
                  @equipment_support.required(v_feed_port, "fork"),
                  "visible",
                  @bridge.put(v_test_die, "visible", @bridge.value(false)),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                return @bridge.missing
              }
              let v_traverse : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "min",
                [
                  @bridge.value(
                    @bridge.number(v_p) * @bridge.number(@bridge.value(5)),
                  ),
                  @bridge.value(3.99),
                ],
              )
              let v_i : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "floor",
                [v_traverse],
              )
              let v_sub : @bridge.V = @bridge.value(
                @bridge.number(v_traverse) - @bridge.number(v_i),
              )
              let group_107148 : @bridge.V = @equipment_support.required(
                v_locations,
                @bridge.text(
                  @equipment_support.required(v_points, @bridge.text(v_i)),
                ),
              )
              let v_x : @bridge.V = @equipment_support.required(
                group_107148, "0",
              )
              let v_z : @bridge.V = @equipment_support.required(
                group_107148, "1",
              )
              let group_107192 : @bridge.V = if @bridge.truth(
                  @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                ) {
                @bridge.list([@bridge.value(0.58), @bridge.value(0.17)])
              } else {
                @equipment_support.required(
                  v_locations,
                  @bridge.text(
                    @equipment_support.required(
                      v_points,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                  ),
                )
              }
              let v_px : @bridge.V = @equipment_support.required(
                group_107192, "0",
              )
              let v_pz : @bridge.V = @equipment_support.required(
                group_107192, "1",
              )
              let v_move : @bridge.V = @bridge.invoke(v_step, [
                v_sub,
                @bridge.value(0),
                @bridge.value(0.34),
              ])
              let v_up : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_sub,
                    @bridge.value(0.35),
                    @bridge.value(0.54),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_sub,
                    @bridge.value(0.74),
                    @bridge.value(0.99),
                  ]),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_x_slide, "position"),
                "x",
                @bridge.value(
                  @bridge.number(
                    @bridge.call(
                      @equipment_support.required(
                        @equipment_support.required(bindings, "Rend"),
                        "MathUtils",
                      ),
                      "lerp",
                      [v_px, v_x, v_move],
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.58)),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_y_slide, "position"),
                "z",
                @bridge.value(
                  @bridge.number(
                    @bridge.call(
                      @equipment_support.required(
                        @equipment_support.required(bindings, "Rend"),
                        "MathUtils",
                      ),
                      "lerp",
                      [v_pz, v_z, v_move],
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.17)),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_z_slide, "position"),
                "y",
                @bridge.call(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "MathUtils",
                  ),
                  "lerp",
                  [@bridge.value(0.19), v_first_contact, v_up],
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_sensor, "userData"),
                "activeTip",
                @equipment_support.required(v_points, @bridge.text(v_i)),
              )
              |> ignore
              @bridge.put(
                v_lamp,
                "visible",
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_up, @bridge.value(0.99), ">")),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(
                          @bridge.call(
                            @equipment_support.required(
                              v_tips,
                              @bridge.text(
                                @equipment_support.required(
                                  v_points,
                                  @bridge.text(v_i),
                                ),
                              ),
                            ),
                            "localToWorld",
                            [
                              @bridge.call(v_measured, "set", [
                                @bridge.value(0),
                                @bridge.value(
                                  -@bridge.number(@bridge.value(0.5)),
                                ),
                                @bridge.value(0),
                              ]),
                            ],
                          ),
                          "distanceTo",
                          [
                            @bridge.call(v_sensor, "localToWorld", [
                              @bridge.call(v_datum, "set", [
                                @bridge.value(0),
                                @bridge.value(0.5),
                                @bridge.value(0),
                              ]),
                            ]),
                          ],
                        ),
                        @bridge.value(0.007),
                        "<",
                      ),
                    )
                  },
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(1.09),
        @bridge.value(1.54),
        @bridge.value(4.58),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("四线接触电阻见证片"),
      @bridge.value(
        "给参考载片接入两根供电针和两根测压针，在两个电流档测量接触损耗。读数按模型电路计算。",
      ),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(1.54),
        @bridge.value(0.43),
      ]),
      @bridge.list([
        @bridge.value(0.15),
        @bridge.value(0.31),
        @bridge.value(0.2),
      ]),
      @bridge.value(() => {
        let v_coupon : @bridge.V = @bridge.invoke(v_group.val, [v_z_slide])
        @bridge.put(
          v_coupon,
          "name",
          @bridge.value("Prober Kelvin witness coupon"),
        )
        |> ignore
        @bridge.put(
          v_coupon,
          "userData",
          @bridge.object([
            ("referenceOhms", @bridge.value(0.184)),
            ("leadOhms", @bridge.value(0.021)),
          ]),
        )
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_coupon,
          @bridge.value("wafer"),
          @bridge.value(0),
          @bridge.value(0.323),
          @bridge.value(0),
          @bridge.value(0.84),
          @bridge.value(0.024),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_coupon,
          @bridge.value("circuit"),
          @bridge.value(0),
          @bridge.value(0.348),
          @bridge.value(0),
          @bridge.value(0.44),
          @bridge.value(0.019),
          @bridge.value(0.35),
        ])
        |> ignore
        let v_terminals : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.value(0),
            @bridge.value(2),
            @bridge.value(9),
            @bridge.value(11),
          ]),
          "map",
          [
            @bridge.value((v_index : @bridge.V, v_i : @bridge.V) => {
              let group_108190 : @bridge.V = @equipment_support.required(
                v_locations,
                @bridge.text(v_index),
              )
              let v_x : @bridge.V = @equipment_support.required(
                group_108190, "0",
              )
              let v_z : @bridge.V = @equipment_support.required(
                group_108190, "1",
              )
              let v_force : @bridge.V = @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.value(0),
                ),
              )
              let v_pad : @bridge.V = @bridge.invoke(v_box.val, [
                v_coupon,
                if @bridge.truth(v_force) {
                  @bridge.value("warm")
                } else {
                  @bridge.value("read")
                },
                v_x,
                @bridge.value(
                  @bridge.number(v_pad_y) - @bridge.number(@bridge.value(0.004)),
                ),
                v_z,
                @bridge.value(0.049),
                @bridge.value(0.008),
                @bridge.value(0.052),
              ])
              @bridge.put(
                v_pad,
                "name",
                @bridge.value(
                  "Prober Kelvin landing pad " + @bridge.text(v_index) + "",
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_pad, "userData"),
                "oxideOhms",
                @bridge.value(0),
              )
              |> ignore
              @bridge.invoke(v_line.val, [
                v_coupon,
                if @bridge.truth(v_force) {
                  @bridge.value("copper")
                } else {
                  @bridge.value("green")
                },
                @bridge.list([
                  @bridge.list([v_x, @bridge.value(0.364), v_z]),
                  @bridge.list([
                    @bridge.value(
                      @bridge.number(v_x) * @bridge.number(@bridge.value(0.62)),
                    ),
                    @bridge.value(0.364),
                    v_z,
                  ]),
                  @bridge.list([
                    @bridge.value(
                      @bridge.number(v_x) * @bridge.number(@bridge.value(0.62)),
                    ),
                    @bridge.value(0.364),
                    @bridge.value(0),
                  ]),
                ]),
                @bridge.value(0.014),
              ])
              |> ignore
              return @bridge.object([
                ("index", v_index),
                ("pad", v_pad),
                ("force", v_force),
              ])
            }),
          ],
        )
        @bridge.invoke(v_box.val, [
          v_coupon,
          @bridge.value("dark"),
          @bridge.value(0),
          @bridge.value(0.376),
          @bridge.value(0),
          @bridge.value(0.175),
          @bridge.value(0.023),
          @bridge.value(0.098),
        ])
        |> ignore
        for
          item_108597 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.078))),
              @bridge.value(0.078),
            ]),
          ) {
          let v_x : @bridge.V = item_108597
          @bridge.invoke(v_box.val, [
            v_coupon,
            @bridge.value("warm"),
            v_x,
            @bridge.value(0.391),
            @bridge.value(0),
            @bridge.value(0.014),
            @bridge.value(0.012),
            @bridge.value(0.081),
          ])
          |> ignore
        }
        let v_center : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_target : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let mut v_active : @bridge.V = @bridge.missing
        return @bridge.object([
          (
            "mount",
            @bridge.value((
              _v__ : @bridge.V,
              v_selected : @bridge.V,
              v_mode : @bridge.V,
            ) => {
              @bridge.put(
                v_coupon,
                "visible",
                {
                  v_active = @bridge.and_then(v_selected, () => {
                    @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                  })
                  v_active
                },
              )
              |> ignore
              if @bridge.truth(v_active) {
                @bridge.put(
                  @equipment_support.required(v_feed_port, "payload"),
                  "visible",
                  @bridge.put(
                    @equipment_support.required(v_feed_port, "fork"),
                    "visible",
                    @bridge.put(v_test_die, "visible", @bridge.value(false)),
                  ),
                )
                |> ignore
              }
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              let v_current : Ref[@bridge.V] = Ref(@bridge.missing)
              @bridge.put(
                @equipment_support.required(v_coupon, "userData"),
                "current",
                @bridge.value(0),
              )
              |> ignore
              if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                return @bridge.missing
              }
              let v_press : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.2),
                    @bridge.value(0.53),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.82),
                    @bridge.value(0.98),
                  ]),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_z_slide, "position"),
                "y",
                @bridge.call(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "MathUtils",
                  ),
                  "lerp",
                  [
                    @bridge.value(0.19),
                    @bridge.add(v_first_contact, @bridge.value(0.042)),
                    v_press,
                  ],
                ),
              )
              |> ignore
              @bridge.invoke(v_flex_probes, [
                @equipment_support.required(
                  @equipment_support.required(v_z_slide, "position"),
                  "y",
                ),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.55), "<"),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_p, @bridge.value(0.82), ">"),
                      )
                    },
                  ),
                ) {
                return @bridge.missing
              }
              let v_r : @bridge.V = @equipment_support.required(
                v_coupon, "userData",
              )
              v_current.val = if @bridge.truth(
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.68), "<")),
                ) {
                @bridge.value(0.024)
              } else {
                @bridge.value(0.038)
              }
              let mut v_contact_ohms : @bridge.V = @bridge.value(0)
              for item_109354 in @bridge.entries(v_terminals) {
                let group_109365 : @bridge.V = item_109354
                let v_index : @bridge.V = @equipment_support.required(
                  group_109365, "index",
                )
                let v_pad : @bridge.V = @equipment_support.required(
                  group_109365, "pad",
                )
                let v_force : @bridge.V = @equipment_support.required(
                  group_109365, "force",
                )
                let v_actual : @bridge.V = @bridge.call(
                  @equipment_support.required(v_tips, @bridge.text(v_index)),
                  "localToWorld",
                  [
                    @bridge.call(v_center, "set", [
                      @bridge.value(0),
                      @bridge.value(-@bridge.number(@bridge.value(0.5))),
                      @bridge.value(0),
                    ]),
                  ],
                )
                let v_landing : @bridge.V = @bridge.call(
                  v_pad,
                  "localToWorld",
                  [
                    @bridge.call(v_target, "set", [
                      @bridge.value(0),
                      @bridge.value(0.5),
                      @bridge.value(0),
                    ]),
                  ],
                )
                let v_gap : @bridge.V = @bridge.call(v_actual, "distanceTo", [
                  v_landing,
                ])
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_gap, @bridge.value(0.025), ">"),
                    ),
                  ) {
                  return @bridge.missing
                }
                if @bridge.truth(v_force) {
                  ({
                    v_contact_ohms = @bridge.add(
                      v_contact_ohms,
                      @bridge.add(
                        @bridge.add(
                          @bridge.value(0.007),
                          @equipment_support.required(
                            @equipment_support.required(v_pad, "userData"),
                            "oxideOhms",
                          ),
                        ),
                        @bridge.value(
                          @bridge.number(v_gap) *
                          @bridge.number(@bridge.value(3.5)),
                        ),
                      ),
                    )
                    v_contact_ohms
                  })
                  |> ignore
                }
              }
              @bridge.call(@bridge.global("Object"), "assign", [
                v_r,
                @bridge.object([
                  ("current", v_current.val),
                  (
                    "senseVolts",
                    @bridge.value(
                      @bridge.number(v_current.val) *
                      @bridge.number(
                        @equipment_support.required(v_r, "referenceOhms"),
                      ),
                    ),
                  ),
                  (
                    "sourceVolts",
                    @bridge.value(
                      @bridge.number(v_current.val) *
                      @bridge.number(
                        @bridge.add(
                          @bridge.add(
                            @equipment_support.required(v_r, "referenceOhms"),
                            @equipment_support.required(v_r, "leadOhms"),
                          ),
                          v_contact_ohms,
                        ),
                      ),
                    ),
                  ),
                ]),
              ])
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.76),
        @bridge.value(1.09),
        @bridge.value(4.34),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("独立测温片与恒温核验"),
      @bridge.value(
        "在温控吸盘落座见证片，分别比较中心和周边的电阻式温度传感器。恒温段取两个时刻，读数为模拟热响应。",
      ),
      @bridge.list([
        @bridge.value(0.23),
        @bridge.value(1.51),
        @bridge.value(0.43),
      ]),
      @bridge.list([@bridge.value(0), @bridge.value(0.25), @bridge.value(0.34)]),
      @bridge.value(() => {
        let v_wafer : @bridge.V = @bridge.invoke(v_group.val, [
          v_z_slide,
          @bridge.value(0),
          @bridge.value(0.324),
          @bridge.value(0),
        ])
        @bridge.put(
          v_wafer,
          "name",
          @bridge.value("Prober thermal witness wafer"),
        )
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_wafer,
          @bridge.value("copper"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.86),
          @bridge.value(0.026),
        ])
        |> ignore
        let v_setpoint : @bridge.V = @bridge.value(46)
        let v_thermistors : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.list([@bridge.value(0), @bridge.value(0)]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.25))),
              @bridge.value(0),
            ]),
            @bridge.list([@bridge.value(0.25), @bridge.value(0)]),
            @bridge.list([
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.25))),
            ]),
            @bridge.list([@bridge.value(0), @bridge.value(0.25)]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_110229 : @bridge.V = arg_0
              let v_x : @bridge.V = @equipment_support.required(
                group_110229, "0",
              )
              let v_z : @bridge.V = @equipment_support.required(
                group_110229, "1",
              )
              let v_probe : @bridge.V = @bridge.invoke(v_box.val, [
                v_wafer,
                @bridge.value("read"),
                v_x,
                @bridge.value(0.024),
                v_z,
                @bridge.value(0.062),
                @bridge.value(0.02),
                @bridge.value(0.062),
              ])
              @bridge.put(
                v_probe,
                "name",
                @bridge.value(
                  "Prober witness temperature sensor " + @bridge.text(v_i) + "",
                ),
              )
              |> ignore
              @bridge.put(
                v_probe,
                "material",
                @bridge.call(
                  @equipment_support.required(v_probe, "material"),
                  "clone",
                  [],
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_probe, "userData"),
                "sensorBias",
                @bridge.value(0),
              )
              |> ignore
              @bridge.invoke(v_line.val, [
                v_wafer,
                @bridge.value("steel"),
                @bridge.list([
                  @bridge.list([v_x, @bridge.value(0.016), v_z]),
                  @bridge.list([v_x, @bridge.value(0.019), @bridge.value(0.32)]),
                  @bridge.list([
                    @bridge.value(0.2),
                    @bridge.value(0.024),
                    @bridge.value(0.36),
                  ]),
                ]),
                @bridge.value(0.012),
              ])
              |> ignore
              return v_probe
            }),
          ],
        )
        let v_puck : @bridge.V = @bridge.invoke(v_box.val, [
          v_wafer,
          @bridge.value("circuit"),
          @bridge.value(0.2),
          @bridge.value(0.034),
          @bridge.value(0.35),
          @bridge.value(0.095),
          @bridge.value(0.035),
          @bridge.value(0.079),
        ])
        @bridge.put(
          v_puck,
          "name",
          @bridge.value("Prober thermal witness logger"),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_puck, "userData"),
          "setpoint",
          v_setpoint,
        )
        |> ignore
        let v_chuck : @bridge.V = @bridge.call(v_z_slide, "getObjectByName", [
          @bridge.value("Prober ceramic chuck"),
        ])
        let v_point : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let v_face : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let mut v_active : @bridge.V = @bridge.missing
        return @bridge.object([
          (
            "mount",
            @bridge.value((
              _v__ : @bridge.V,
              v_selected : @bridge.V,
              v_mode : @bridge.V,
            ) => {
              @bridge.put(
                v_wafer,
                "visible",
                {
                  v_active = @bridge.and_then(v_selected, () => {
                    @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                  })
                  v_active
                },
              )
              |> ignore
              if @bridge.truth(v_active) {
                @bridge.put(
                  @equipment_support.required(v_feed_port, "payload"),
                  "visible",
                  @bridge.put(
                    @equipment_support.required(v_feed_port, "fork"),
                    "visible",
                    @bridge.put(v_test_die, "visible", @bridge.value(false)),
                  ),
                )
                |> ignore
              }
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                return @bridge.missing
              }
              @bridge.put(
                @equipment_support.required(v_wafer, "position"),
                "y",
                @bridge.add(
                  @bridge.value(0.324),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.14)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) -
                        @bridge.number(
                          @bridge.invoke(v_step, [
                            v_p,
                            @bridge.value(0.09),
                            @bridge.value(0.3),
                          ]),
                        ),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              let v_warming : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "exp", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(-@bridge.number(@bridge.value(8))),
                      ) *
                      @bridge.number(
                        @bridge.invoke(v_step, [
                          v_p,
                          @bridge.value(0.3),
                          @bridge.value(0.82),
                        ]),
                      ),
                    ),
                  ]),
                ),
              )
              let v_separation : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.call(
                    @bridge.call(v_wafer, "getWorldPosition", [v_point]),
                    "distanceTo",
                    [
                      @bridge.call(v_chuck, "localToWorld", [
                        @bridge.call(v_face, "set", [
                          @bridge.value(0),
                          @bridge.value(0.5),
                          @bridge.value(0),
                        ]),
                      ]),
                    ],
                  ),
                ) -
                @bridge.number(@bridge.value(0.013)),
              )
              let v_coupled : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "max",
                [
                  @bridge.value(0),
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(8)) *
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "abs", [
                            v_separation,
                          ]),
                        ),
                      ),
                    ),
                  ),
                ],
              )
              for item_111389 in @bridge.entries(v_thermistors) {
                let v_probe : @bridge.V = item_111389
                let v_radial : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "hypot",
                  [
                    @equipment_support.required(
                      @equipment_support.required(v_probe, "position"),
                      "x",
                    ),
                    @equipment_support.required(
                      @equipment_support.required(v_probe, "position"),
                      "z",
                    ),
                  ],
                )
                @bridge.put(
                  @equipment_support.required(v_probe, "userData"),
                  "temperature",
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.value(23),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.value(
                                    @bridge.number(v_setpoint) -
                                    @bridge.number(@bridge.value(23)),
                                  ),
                                ) *
                                @bridge.number(v_warming),
                              ),
                            ) *
                            @bridge.number(v_coupled),
                          ),
                        ),
                      ) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(0.9)) *
                          @bridge.number(v_radial),
                        ),
                      ),
                    ),
                    @equipment_support.required(
                      @equipment_support.required(v_probe, "userData"),
                      "sensorBias",
                    ),
                  ),
                )
                |> ignore
                @bridge.call(
                  @bridge.call(
                    @equipment_support.required(
                      @equipment_support.required(v_probe, "material"),
                      "color",
                    ),
                    "set",
                    [@bridge.value(9882581)],
                  ),
                  "lerp",
                  [
                    @equipment_support.required(
                      @equipment_support.required(v_materials.val, "laser"),
                      "color",
                    ),
                    @bridge.value(
                      @bridge.number(v_warming) * @bridge.number(v_coupled),
                    ),
                  ],
                )
                |> ignore
              }
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.91),
        @bridge.value(1.78),
        @bridge.value(4.92),
      ]),
    ])
    |> ignore
    return @bridge.invoke(v_result, [
      @bridge.value(() => {
        let v_turns : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @equipment_support.required(
                          @equipment_support.required(v_z_slide, "position"),
                          "y",
                        ),
                      ) -
                      @bridge.number(@bridge.value(0.19)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ) /
          @bridge.number(v_lift_pitch),
        )
        for item_111840 in @bridge.entries(v_lift_screws) {
          let v_screw : @bridge.V = item_111840
          @bridge.put(
            @equipment_support.required(v_screw, "rotation"),
            "y",
            v_turns,
          )
          |> ignore
        }
        @bridge.invoke(v_settle_cooling, []) |> ignore
        @bridge.missing
      }),
    ])
  })
  v_build_cutaway.val = @bridge.value((v_id : @bridge.V) => {
    let v_models : @bridge.V = @bridge.object([
      ("LI-03", v_lithography.val),
      ("IN-05", v_metrology.val),
      ("TE-06", v_probing.val),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @equipment_support.required(v_models, @bridge.text(v_id)),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("RangeError"), [
          @bridge.add(@bridge.value("Unknown optics cutaway: "), v_id),
        ]),
      )
    }
    return @bridge.call(v_models, @bridge.text(v_id), [])
  })
  v_vector.val = @bridge.value((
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
          @bridge.value(24),
        ],
      ),
    ),
    (
      "sphere",
      @equipment_shapes.sphere(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "SphereGeometry",
        ),
        [@bridge.value(0.5), @bridge.value(12), @bridge.value(8)],
      ),
    ),
  ])
  let v_colors : @bridge.V = @bridge.object([
    ("shell", @bridge.value(15395036)),
    ("floor", @bridge.value(8360596)),
    ("frame", @bridge.value(8755615)),
    ("dark", @bridge.value(3229520)),
    ("steel", @bridge.value(11978959)),
    ("warm", @bridge.value(13012304)),
    ("copper", @bridge.value(11762504)),
    ("cable", @bridge.value(3492179)),
    ("green", @bridge.value(5735291)),
    ("purple", @bridge.value(7034260)),
    ("mirror", @bridge.value(11706825)),
    ("glass", @bridge.value(6001566)),
    ("wafer", @bridge.value(8308688)),
    ("chip", @bridge.value(11589843)),
    ("black", @bridge.value(2372669)),
    ("circuit", @bridge.value(3626831)),
  ])
  v_materials.val = @bridge.call(@bridge.global("Object"), "fromEntries", [
    @bridge.call(
      @bridge.call(@bridge.global("Object"), "entries", [v_colors]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_623 : @bridge.V = arg_0
          let v_name : @bridge.V = @equipment_support.required(group_623, "0")
          let v_color : @bridge.V = @equipment_support.required(group_623, "1")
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
                    "metalness",
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_name, @bridge.value("mirror")),
                        ),
                      ) {
                      @bridge.value(0.48)
                    } else {
                      @bridge.value(0.12)
                    },
                  ),
                  ("roughness", @bridge.value(0.68)),
                ]),
              ],
            ),
          ])
        }),
      ],
    ),
  ])
  @bridge.put(
    v_materials.val,
    "light",
    @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MeshBasicMaterial",
      ),
      [
        @bridge.object([
          ("color", @bridge.value(11696371)),
          ("transparent", @bridge.value(true)),
          ("opacity", @bridge.value(0.65)),
          ("depthWrite", @bridge.value(false)),
        ]),
      ],
    ),
  )
  |> ignore
  @bridge.put(
    v_materials.val,
    "laser",
    @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MeshBasicMaterial",
      ),
      [@bridge.object([("color", @bridge.value(16755810))])],
    ),
  )
  |> ignore
  @bridge.put(
    v_materials.val,
    "read",
    @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MeshBasicMaterial",
      ),
      [@bridge.object([("color", @bridge.value(10218955))])],
    ),
  )
  |> ignore
  @bridge.put(
    v_materials.val,
    "pulse",
    @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "MeshBasicMaterial",
      ),
      [@bridge.object([("color", @bridge.value(16571793))])],
    ),
  )
  |> ignore
  v_scanner_wafer_diameter.val = @bridge.value(0.725)
  v_scanner_field.val = @bridge.call(
    @bridge.list([@bridge.value(33), @bridge.value(26)]),
    "map",
    [
      @bridge.value((v_mm : @bridge.V) => {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_scanner_wafer_diameter.val) *
              @bridge.number(v_mm),
            ),
          ) /
          @bridge.number(@bridge.value(300)),
        )
      }),
    ],
  )
  @bridge.object([("buildCutaway", v_build_cutaway.val)])
}

///|
fn install_optics_parts(
  bindings : @bridge.V,
  v_vector : Ref[@bridge.V],
  v_shapes : Ref[@bridge.V],
  v_materials : Ref[@bridge.V],
  v_group : Ref[@bridge.V],
  v_mesh : Ref[@bridge.V],
  v_box : Ref[@bridge.V],
  v_disc : Ref[@bridge.V],
  v_sphere : Ref[@bridge.V],
  v_span : Ref[@bridge.V],
  v_line : Ref[@bridge.V],
  v_fasten : Ref[@bridge.V],
  v_guide : Ref[@bridge.V],
  v_flange : Ref[@bridge.V],
  v_cabinet : Ref[@bridge.V],
  v_platform : Ref[@bridge.V],
  v_panel : Ref[@bridge.V],
  v_stack_light : Ref[@bridge.V],
  v_stop_button : Ref[@bridge.V],
  v_display : Ref[@bridge.V],
  v_shell_load_port : Ref[@bridge.V],
  v_scanner_cover : Ref[@bridge.V],
  v_metrology_cover : Ref[@bridge.V],
  v_prober_cover : Ref[@bridge.V],
  v_wafer : Ref[@bridge.V],
  v_unit : Ref[@bridge.V],
  v_stage : Ref[@bridge.V],
  v_encoder_scale : Ref[@bridge.V],
  v_scanner_wafer_diameter : Ref[@bridge.V],
  v_scanner_field : Ref[@bridge.V],
  v_field_outline : Ref[@bridge.V],
  v_euv_wafer_table : Ref[@bridge.V],
  v_collector_mirror : Ref[@bridge.V],
  v_lithography : Ref[@bridge.V],
  v_wafer_prealigner : Ref[@bridge.V],
  v_inspection_guide : Ref[@bridge.V],
  v_inspection_isolator : Ref[@bridge.V],
  v_inspection_height_stage : Ref[@bridge.V],
  v_inspection_autofocus : Ref[@bridge.V],
) -> Unit {
  v_group.val = @bridge.value((
    v_parent : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_x : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(0))
    let v_y : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
    let v_z : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(0))
    let v_result : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Group",
      ),
      [],
    )
    @bridge.call(@equipment_support.required(v_result, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_result]) |> ignore
    return v_result
  })
  v_mesh.val = @bridge.value((
    v_parent : @bridge.V,
    v_shape : @bridge.V,
    v_paint : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_d : @bridge.V,
  ) => {
    let v_item : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @equipment_support.required(v_shapes.val, @bridge.text(v_shape)),
        @equipment_support.required(v_materials.val, @bridge.text(v_paint)),
      ],
    )
    @bridge.call(@equipment_support.required(v_item, "position"), "set", [
      v_x, v_y, v_z,
    ])
    |> ignore
    @bridge.call(@equipment_support.required(v_item, "scale"), "set", [
      v_w, v_h, v_d,
    ])
    |> ignore
    @bridge.call(v_parent, "add", [v_item]) |> ignore
    return v_item
  })
  v_box.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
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
      v_color,
      v_x,
      v_y,
      v_z,
      v_w,
      v_h,
      v_d,
    ])
  })
  v_disc.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
    v_height : @bridge.V,
    arg_7 : @bridge.V,
  ) => {
    let v_axis : @bridge.V = @bridge.defaulted(arg_7, () => @bridge.value("y"))
    let v_item : @bridge.V = @bridge.invoke(v_mesh.val, [
      v_parent,
      @bridge.value("cylinder"),
      v_color,
      v_x,
      v_y,
      v_z,
      v_diameter,
      v_height,
      v_diameter,
    ])
    if @bridge.truth(@bridge.value(@bridge.equal(v_axis, @bridge.value("x")))) {
      @bridge.put(
        @equipment_support.required(v_item, "rotation"),
        "z",
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_axis, @bridge.value("z")))) {
      @bridge.put(
        @equipment_support.required(v_item, "rotation"),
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
    return v_item
  })
  v_sphere.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
  ) => {
    return @bridge.invoke(v_mesh.val, [
      v_parent,
      @bridge.value("sphere"),
      v_color,
      v_x,
      v_y,
      v_z,
      v_diameter,
      v_diameter,
      v_diameter,
    ])
  })
  v_span.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_from : @bridge.V,
    v_to : @bridge.V,
    v_diameter : @bridge.V,
  ) => {
    let v_start : @bridge.V = @bridge.invoke(
      v_vector.val,
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_from])]),
    )
    let v_end : @bridge.V = @bridge.invoke(
      v_vector.val,
      @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_to])]),
    )
    let v_direction : @bridge.V = @bridge.call(
      @bridge.call(v_end, "clone", []),
      "sub",
      [v_start],
    )
    let v_center : @bridge.V = @bridge.call(
      @bridge.call(v_start, "clone", []),
      "lerp",
      [v_end, @bridge.value(0.5)],
    )
    let v_rod : @bridge.V = @bridge.invoke(v_disc.val, [
      v_parent,
      v_color,
      @equipment_support.required(v_center, "x"),
      @equipment_support.required(v_center, "y"),
      @equipment_support.required(v_center, "z"),
      v_diameter,
      @bridge.call(v_direction, "length", []),
    ])
    @bridge.call(
      @equipment_support.required(v_rod, "quaternion"),
      "setFromUnitVectors",
      [
        @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
        ]),
        @equipment_shapes.dispatch_normalize(v_direction, "normalize", []),
      ],
    )
    |> ignore
    return v_rod
  })
  v_line.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_corners : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_diameter : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(0.047)
    })
    {
      let mut v_i : @bridge.V = @bridge.value(1)
      let mut first_2411 = true
      while true {
        if first_2411 {
          first_2411 = false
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
                @equipment_support.required(v_corners, "length"),
                "<",
              ),
            ),
          ) {
          break
        }
        @bridge.invoke(v_span.val, [
          v_parent,
          v_color,
          @equipment_support.required(
            v_corners,
            @bridge.text(
              @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
          @equipment_support.required(v_corners, @bridge.text(v_i)),
          v_diameter,
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_fasten.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_depth : @bridge.V,
    arg_6 : @bridge.V,
  ) => {
    let v_size : @bridge.V = @bridge.defaulted(arg_6, () => @bridge.value(0.085))
    for
      item_2578 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_2578
      for
        item_2612 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_face : @bridge.V = item_2612
        @bridge.invoke(v_disc.val, [
          v_parent,
          @bridge.value("steel"),
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_side) * @bridge.number(v_width)),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
          v_y,
          @bridge.add(
            v_z,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_face) * @bridge.number(v_depth)),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
          v_size,
          @bridge.value(0.065),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_guide.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_length : @bridge.V,
    arg_5 : @bridge.V,
  ) => {
    let v_cross : @bridge.V = @bridge.defaulted(arg_5, () => {
      @bridge.value(false)
    })
    for
      item_2788 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_2788
      let v_px : @bridge.V = @bridge.add(
        v_x,
        if @bridge.truth(v_cross) {
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.26)),
          )
        } else {
          @bridge.value(0)
        },
      )
      let v_pz : @bridge.V = @bridge.add(
        v_z,
        if @bridge.truth(v_cross) {
          @bridge.value(0)
        } else {
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.26)),
          )
        },
      )
      @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("dark"),
        v_px,
        v_y,
        v_pz,
        if @bridge.truth(v_cross) {
          @bridge.value(0.17)
        } else {
          v_length
        },
        @bridge.value(0.1),
        if @bridge.truth(v_cross) {
          v_length
        } else {
          @bridge.value(0.17)
        },
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("steel"),
        v_px,
        @bridge.add(v_y, @bridge.value(0.067)),
        v_pz,
        if @bridge.truth(v_cross) {
          @bridge.value(0.11)
        } else {
          v_length
        },
        @bridge.value(0.048),
        if @bridge.truth(v_cross) {
          v_length
        } else {
          @bridge.value(0.11)
        },
      ])
      |> ignore
      let mut v_i : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(0.4)),
      )
      let mut first_3091 = true
      while true {
        if first_3091 {
          first_3091 = false
        } else {
          ({
            v_i = @bridge.add(v_i, @bridge.value(0.2))
            v_i
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_i, @bridge.value(0.41), "<=")),
          ) {
          break
        }
        @bridge.invoke(v_disc.val, [
          v_parent,
          @bridge.value("frame"),
          @bridge.add(
            v_px,
            if @bridge.truth(v_cross) {
              @bridge.value(0)
            } else {
              @bridge.value(@bridge.number(v_i) * @bridge.number(v_length))
            },
          ),
          @bridge.add(v_y, @bridge.value(0.102)),
          @bridge.add(
            v_pz,
            if @bridge.truth(v_cross) {
              @bridge.value(@bridge.number(v_i) * @bridge.number(v_length))
            } else {
              @bridge.value(0)
            },
          ),
          @bridge.value(0.055),
          @bridge.value(0.033),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_flange.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
    v_axis : @bridge.V,
  ) => {
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("dark"),
      v_x,
      v_y,
      v_z,
      v_diameter,
      @bridge.value(0.12),
      v_axis,
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("steel"),
      v_x,
      v_y,
      @bridge.add(
        v_z,
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_axis, @bridge.value("z"))),
          ) {
          @bridge.value(0.08)
        } else {
          @bridge.value(0)
        },
      ),
      @bridge.value(
        @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.83)),
      ),
      @bridge.value(0.13),
      v_axis,
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_3451 = true
      while true {
        if first_3451 {
          first_3451 = false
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
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_i) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(4)),
        )
        let v_r : @bridge.V = @bridge.value(
          @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.42)),
        )
        @bridge.invoke(v_disc.val, [
          v_parent,
          @bridge.value("frame"),
          @bridge.add(
            v_x,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_axis, @bridge.value("x"))),
              ) {
              @bridge.value(0.08)
            } else {
              @bridge.value(
                @bridge.number(v_r) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                ),
              )
            },
          ),
          @bridge.add(
            v_y,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_axis, @bridge.value("y"))),
              ) {
              @bridge.value(0.08)
            } else {
              @bridge.value(
                @bridge.number(v_r) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                ),
              )
            },
          ),
          @bridge.add(
            v_z,
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_axis, @bridge.value("z"))),
              ) {
              @bridge.value(0.08)
            } else if @bridge.truth(
                @bridge.value(@bridge.equal(v_axis, @bridge.value("y"))),
              ) {
              @bridge.value(
                @bridge.number(v_r) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_a]),
                ),
              )
            } else {
              @bridge.value(
                @bridge.number(v_r) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_a]),
                ),
              )
            },
          ),
          @bridge.value(0.068),
          @bridge.value(0.076),
          v_axis,
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_cabinet.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
    v_d : @bridge.V,
    v_hue : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("dark"),
      v_x,
      v_y,
      v_z,
      v_w,
      v_h,
      v_d,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("frame"),
      v_x,
      @bridge.add(
        v_y,
        @bridge.value(@bridge.number(v_h) * @bridge.number(@bridge.value(0.48))),
      ),
      v_z,
      @bridge.add(v_w, @bridge.value(0.03)),
      @bridge.value(0.08),
      @bridge.add(v_d, @bridge.value(0.03)),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_3936 = true
      while true {
        if first_3936 {
          first_3936 = false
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
          v_parent,
          v_hue,
          v_x,
          @bridge.add(
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_h) * @bridge.number(@bridge.value(0.31)),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_h) * @bridge.number(@bridge.value(0.2)),
                ),
              ) *
              @bridge.number(v_i),
            ),
          ),
          @bridge.add(
            v_z,
            @bridge.value(
              @bridge.number(v_d) * @bridge.number(@bridge.value(0.51)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_w) * @bridge.number(@bridge.value(0.81)),
          ),
          @bridge.value(
            @bridge.number(v_h) * @bridge.number(@bridge.value(0.13)),
          ),
          @bridge.value(0.05),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_parent,
          @bridge.value("read"),
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_w) * @bridge.number(@bridge.value(0.26)),
            ),
          ),
          @bridge.add(
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_h) * @bridge.number(@bridge.value(0.31)),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_h) * @bridge.number(@bridge.value(0.2)),
                ),
              ) *
              @bridge.number(v_i),
            ),
          ),
          @bridge.add(
            v_z,
            @bridge.value(
              @bridge.number(v_d) * @bridge.number(@bridge.value(0.55)),
            ),
          ),
          @bridge.value(0.035),
          @bridge.value(0.028),
          @bridge.value(0.025),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_platform.val = @bridge.value((
    v_root : @bridge.V,
    v_width : @bridge.V,
    v_depth : @bridge.V,
    v_height : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.15),
      @bridge.value(0),
      v_width,
      @bridge.value(0.25),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("floor"),
      @bridge.value(0),
      @bridge.value(0.3),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_width) - @bridge.number(@bridge.value(0.09)),
      ),
      @bridge.value(0.13),
      @bridge.value(
        @bridge.number(v_depth) - @bridge.number(@bridge.value(0.09)),
      ),
    ])
    |> ignore
    for
      item_4321 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_width))) *
            @bridge.number(@bridge.value(0.46)),
          ),
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.46)),
          ),
        ]),
      ) {
      let v_x : @bridge.V = item_4321
      for
        item_4372 in @bridge.entries(
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
              @bridge.number(@bridge.value(0.41)),
            ),
            @bridge.value(
              @bridge.number(v_depth) * @bridge.number(@bridge.value(0.41)),
            ),
          ]),
        ) {
        let v_z : @bridge.V = item_4372
        @bridge.invoke(v_disc.val, [
          v_root,
          @bridge.value("dark"),
          v_x,
          @bridge.value(0.075),
          v_z,
          @bridge.value(0.32),
          @bridge.value(0.11),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_root,
          @bridge.value("steel"),
          v_x,
          @bridge.value(0.15),
          v_z,
          @bridge.value(0.14),
          @bridge.value(0.15),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_root,
          @bridge.value("frame"),
          v_x,
          @bridge.value(
            @bridge.number(@bridge.add(v_height, @bridge.value(0.4))) /
            @bridge.number(@bridge.value(2)),
          ),
          v_z,
          @bridge.value(0.14),
          @bridge.value(
            @bridge.number(v_height) - @bridge.number(@bridge.value(0.4)),
          ),
          @bridge.value(0.14),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("frame"),
      @bridge.value(0),
      v_height,
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
        @bridge.number(@bridge.value(0.41)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.95)),
      ),
      @bridge.value(0.14),
      @bridge.value(0.15),
    ])
    |> ignore
    @bridge.missing
  })
  v_panel.val = @bridge.value((
    v_parent : @bridge.V,
    v_color : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_low : @bridge.V,
    v_high : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_parent,
      v_color,
      v_x,
      @bridge.value(
        @bridge.number(@bridge.add(v_low, v_high)) /
        @bridge.number(@bridge.value(2)),
      ),
      v_z,
      v_width,
      @bridge.value(@bridge.number(v_high) - @bridge.number(v_low)),
      @bridge.value(0.092),
    ])
    |> ignore
    @bridge.missing
  })
  v_stack_light.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("steel"),
      v_x,
      @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(0.026))),
      v_z,
      @bridge.value(0.1),
      @bridge.value(0.08),
      @bridge.value(0.09),
    ])
    |> ignore
    for
      item_4876 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.value("green"),
            @bridge.value("warm"),
            @bridge.value("copper"),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_4887 : @bridge.V = item_4876
      let v_i : @bridge.V = @equipment_support.required(group_4887, "0")
      let v_color : @bridge.V = @equipment_support.required(group_4887, "1")
      @bridge.invoke(v_disc.val, [
        v_parent,
        v_color,
        v_x,
        @bridge.add(
          @bridge.add(v_y, @bridge.value(0.036)),
          @bridge.value(
            @bridge.number(v_i) * @bridge.number(@bridge.value(0.074)),
          ),
        ),
        v_z,
        @bridge.value(0.086),
        @bridge.value(0.068),
      ])
      |> ignore
    }
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("frame"),
      v_x,
      @bridge.add(v_y, @bridge.value(0.262)),
      v_z,
      @bridge.value(0.085),
      @bridge.value(0.04),
    ])
    |> ignore
    @bridge.missing
  })
  v_stop_button.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
  ) => {
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("warm"),
      v_x,
      v_y,
      v_z,
      @bridge.value(0.153),
      @bridge.value(0.042),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_parent,
      @bridge.value("copper"),
      v_x,
      v_y,
      @bridge.add(v_z, @bridge.value(0.027)),
      @bridge.value(0.087),
      @bridge.value(0.035),
      @bridge.value("z"),
    ])
    |> ignore
    @bridge.missing
  })
  v_display.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_width : @bridge.V,
    v_height : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("steel"),
      v_x,
      v_y,
      v_z,
      v_width,
      v_height,
      @bridge.value(0.075),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("black"),
      v_x,
      v_y,
      @bridge.add(v_z, @bridge.value(0.041)),
      @bridge.value(
        @bridge.number(v_width) - @bridge.number(@bridge.value(0.045)),
      ),
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.044)),
      ),
      @bridge.value(0.018),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("glass"),
      v_x,
      v_y,
      @bridge.add(v_z, @bridge.value(0.053)),
      @bridge.value(
        @bridge.number(v_width) - @bridge.number(@bridge.value(0.096)),
      ),
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.088)),
      ),
      @bridge.value(0.011),
    ])
    |> ignore
    @bridge.missing
  })
  v_shell_load_port.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_occupied : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(false)
    })
    let v_port : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent, v_x, v_y, v_z,
    ])
    @bridge.put(v_port, "name", @bridge.value("Wafer pod docking plate"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.43),
      @bridge.value(-@bridge.number(@bridge.value(0.025))),
      @bridge.value(0.78),
      @bridge.value(0.88),
      @bridge.value(0.095),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("black"),
      @bridge.value(0),
      @bridge.value(0.794),
      @bridge.value(0.032),
      @bridge.value(0.69),
      @bridge.value(0.155),
      @bridge.value(0.039),
    ])
    |> ignore
    for
      item_5635 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_5635
      @bridge.invoke(v_box.val, [
        v_port,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.153)),
        ),
        @bridge.value(0.43),
        @bridge.value(0.038),
        @bridge.value(0.066),
        @bridge.value(0.132),
        @bridge.value(0.037),
      ])
      |> ignore
      for
        item_5725 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.026))),
            @bridge.value(0.026),
          ]),
        ) {
        let v_dy : @bridge.V = item_5725
        @bridge.invoke(v_box.val, [
          v_port,
          @bridge.value("warm"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.139)),
          ),
          @bridge.add(@bridge.value(0.8), v_dy),
          @bridge.value(0.054),
          @bridge.value(0.029),
          @bridge.value(0.017),
          @bridge.value(0.012),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_port,
          @bridge.value("read"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.052)),
          ),
          @bridge.add(@bridge.value(0.8), v_dy),
          @bridge.value(0.054),
          @bridge.value(0.028),
          @bridge.value(0.017),
          @bridge.value(0.012),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_port,
      @bridge.value("black"),
      @bridge.value(0),
      @bridge.value(0.036),
      @bridge.value(0.54),
      @bridge.value(1.102),
      @bridge.value(0.105),
      @bridge.value(1.03),
    ])
    |> ignore
    for
      item_5938 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.22))),
            @bridge.value(0.13),
          ]),
          @bridge.list([@bridge.value(0.22), @bridge.value(0.13)]),
          @bridge.list([@bridge.value(0), @bridge.value(0.48)]),
        ]),
      ) {
      let group_5949 : @bridge.V = item_5938
      let v_px : @bridge.V = @equipment_support.required(group_5949, "0")
      let v_pz : @bridge.V = @equipment_support.required(group_5949, "1")
      @bridge.put(
        @bridge.invoke(v_disc.val, [
          v_port,
          @bridge.value("steel"),
          v_px,
          @bridge.value(0.113),
          v_pz,
          @bridge.value(0.074),
          @bridge.value(0.067),
        ]),
        "name",
        @bridge.value("YieldStar pod seating pin"),
      )
      |> ignore
    }
    if @bridge.truth(v_occupied) {
      let group_6192 : @bridge.V = @bridge.call(
        @bridge.list([
          @bridge.value(416),
          @bridge.value(333),
          @bridge.value(335),
        ]),
        "map",
        [
          @bridge.value((v_mm : @bridge.V) => {
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(0.92)) * @bridge.number(v_mm),
                ),
              ) /
              @bridge.number(@bridge.value(300)),
            )
          }),
        ],
      )
      let v_width : @bridge.V = @equipment_support.required(group_6192, "0")
      let v_depth : @bridge.V = @equipment_support.required(group_6192, "1")
      let v_height : @bridge.V = @equipment_support.required(group_6192, "2")
      let v_pod : @bridge.V = @bridge.invoke(v_group.val, [
        v_port,
        @bridge.value(0),
        @bridge.value(0.1465),
        @bridge.value(0.535),
      ])
      @bridge.put(
        v_pod,
        "name",
        @bridge.value("YieldStar compatible dimensioned FOUP"),
      )
      |> ignore
      @bridge.invoke(v_box.val, [
        v_pod,
        @bridge.value("warm"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_height) * @bridge.number(@bridge.value(0.49)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.02))),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.95)),
        ),
        @bridge.value(
          @bridge.number(v_height) * @bridge.number(@bridge.value(0.83)),
        ),
        @bridge.value(
          @bridge.number(v_depth) - @bridge.number(@bridge.value(0.04)),
        ),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_pod,
        @bridge.value("black"),
        @bridge.value(0),
        @bridge.value(0.041),
        @bridge.value(0),
        v_width,
        @bridge.value(0.082),
        v_depth,
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_pod,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_height) - @bridge.number(@bridge.value(0.033)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.155))),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.41)),
        ),
        @bridge.value(0.066),
        @bridge.value(0.28),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_pod,
        @bridge.value("warm"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_height) * @bridge.number(@bridge.value(0.49)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(@bridge.value(0.035)),
        ),
        @bridge.value(
          @bridge.number(v_width) * @bridge.number(@bridge.value(0.88)),
        ),
        @bridge.value(
          @bridge.number(v_height) * @bridge.number(@bridge.value(0.76)),
        ),
        @bridge.value(0.047),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_pod,
        @bridge.value("dark"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_height) * @bridge.number(@bridge.value(0.49)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(@bridge.value(0.015)),
        ),
        @bridge.value(0.215),
        @bridge.value(0.018),
        @bridge.value("z"),
      ])
      |> ignore
      let v_handle : @bridge.V = @bridge.invoke(v_box.val, [
        v_pod,
        @bridge.value("warm"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_height) * @bridge.number(@bridge.value(0.49)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(@bridge.value(0.006)),
        ),
        @bridge.value(0.13),
        @bridge.value(0.048),
        @bridge.value(0.01),
      ])
      @bridge.put(
        @equipment_support.required(v_handle, "rotation"),
        "z",
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_scanner_cover.val = @bridge.value((
    v_root : @bridge.V,
    v_width : @bridge.V,
    v_depth : @bridge.V,
    v_height : @bridge.V,
  ) => {
    let v_shell : @bridge.V = @bridge.invoke(v_group.val, [v_root])
    @bridge.put(v_shell, "name", @bridge.value("NXE-style segmented enclosure"))
    |> ignore
    @bridge.put(
      @equipment_support.required(v_shell, "rotation"),
      "y",
      @equipment_support.required(@bridge.global("Math"), "PI"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_shell, "userData"),
      "inspectionDirection",
      @bridge.list([
        @bridge.value(0.38),
        @bridge.value(0.22),
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ]),
    )
    |> ignore
    let v_front : @bridge.V = @bridge.value(
      @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
    )
    let v_edges : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.5))),
        @bridge.value(-@bridge.number(@bridge.value(0.402))),
        @bridge.value(-@bridge.number(@bridge.value(0.223))),
        @bridge.value(-@bridge.number(@bridge.value(0.157))),
        @bridge.value(-@bridge.number(@bridge.value(0.089))),
        @bridge.value(0.021),
        @bridge.value(0.115),
        @bridge.value(0.207),
        @bridge.value(0.295),
        @bridge.value(0.383),
        @bridge.value(0.5),
      ]),
      "map",
      [
        @bridge.value((v_x : @bridge.V) => {
          @bridge.value(@bridge.number(v_x) * @bridge.number(v_width))
        }),
      ],
    )
    let v_seam : @bridge.V = @bridge.value(1.99)
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("shell"),
      @bridge.value(
        @bridge.number(
          @bridge.add(
            @equipment_support.required(v_edges, @bridge.text(@bridge.value(2))),
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
      v_height,
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
          ),
        ) -
        @bridge.number(
          @equipment_support.required(v_edges, @bridge.text(@bridge.value(2))),
        ),
      ),
      @bridge.value(0.14),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("shell"),
      @bridge.value(
        @bridge.number(
          @bridge.add(
            @equipment_support.required(v_edges, @bridge.text(@bridge.value(0))),
            @equipment_support.required(v_edges, @bridge.text(@bridge.value(1))),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
      v_height,
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(v_edges, @bridge.text(@bridge.value(1))),
        ) -
        @bridge.number(
          @equipment_support.required(v_edges, @bridge.text(@bridge.value(0))),
        ),
      ),
      @bridge.value(0.14),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("shell"),
      @bridge.value(
        @bridge.number(
          @bridge.add(
            @equipment_support.required(v_edges, @bridge.text(@bridge.value(1))),
            @equipment_support.required(v_edges, @bridge.text(@bridge.value(2))),
          ),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.045)),
      ),
      @bridge.value(-@bridge.number(@bridge.value(0.23))),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(v_edges, @bridge.text(@bridge.value(2))),
        ) -
        @bridge.number(
          @equipment_support.required(v_edges, @bridge.text(@bridge.value(1))),
        ),
      ),
      @bridge.value(0.14),
      @bridge.value(
        @bridge.number(v_depth) - @bridge.number(@bridge.value(0.46)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.add(v_height, @bridge.value(0.35))) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.add(@bridge.value(-@bridge.number(v_front)), @bridge.value(0.03)),
      @bridge.value(
        @bridge.number(v_width) - @bridge.number(@bridge.value(0.15)),
      ),
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.35)),
      ),
      @bridge.value(0.1),
    ])
    |> ignore
    for
      item_7626 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_7626
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("shell"),
        @bridge.value(
          @bridge.number(v_side) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
                ),
              ) -
              @bridge.number(@bridge.value(0.036)),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.add(v_height, v_seam)) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0),
        @bridge.value(0.094),
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_height) - @bridge.number(v_seam)),
          ) -
          @bridge.number(@bridge.value(0.025)),
        ),
        v_depth,
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("shell"),
        @bridge.value(
          @bridge.number(v_side) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
                ),
              ) -
              @bridge.number(@bridge.value(0.036)),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.add(v_seam, @bridge.value(0.35))) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0),
        @bridge.value(0.094),
        @bridge.value(
          @bridge.number(v_seam) - @bridge.number(@bridge.value(0.39)),
        ),
        v_depth,
      ])
      |> ignore
    }
    let v_front_seam : @bridge.V = @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("black"),
      @bridge.value(0),
      v_seam,
      @bridge.value(
        @bridge.number(v_front) - @bridge.number(@bridge.value(0.019)),
      ),
      v_width,
      @bridge.value(0.041),
      @bridge.value(0.036),
    ])
    @bridge.put(
      v_front_seam,
      "name",
      @bridge.value("Scanner continuous horizontal service seam"),
    )
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_7969 = true
      while true {
        if first_7969 {
          first_7969 = false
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
                  @bridge.number(@equipment_support.required(v_edges, "length")) -
                  @bridge.number(@bridge.value(1)),
                ),
                "<",
              ),
            ),
          ) {
          break
        }
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              @equipment_support.required(v_edges, @bridge.text(v_i)),
              @equipment_support.required(
                v_edges,
                @bridge.text(@bridge.add(v_i, @bridge.value(1))),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        )
        let v_w : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  v_edges,
                  @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                ),
              ) -
              @bridge.number(
                @equipment_support.required(v_edges, @bridge.text(v_i)),
              ),
            ),
          ) -
          @bridge.number(@bridge.value(0.024)),
        )
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                v_i,
                @bridge.value(
                  @bridge.number(@equipment_support.required(v_edges, "length")) -
                  @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
          ) {
          @bridge.invoke(v_panel.val, [
            v_shell,
            @bridge.value("shell"),
            v_x,
            v_front,
            v_w,
            @bridge.value(2.955),
            @bridge.value(
              @bridge.number(v_height) - @bridge.number(@bridge.value(0.025)),
            ),
          ])
          |> ignore
          @bridge.invoke(v_panel.val, [
            v_shell,
            @bridge.value("shell"),
            v_x,
            v_front,
            v_w,
            @bridge.add(v_seam, @bridge.value(0.017)),
            @bridge.value(2.925),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.value(!@bridge.equal(v_i, @bridge.value(1))),
          ) {
          @bridge.invoke(v_panel.val, [
            v_shell,
            @bridge.value("shell"),
            v_x,
            v_front,
            v_w,
            @bridge.add(v_seam, @bridge.value(0.017)),
            @bridge.value(
              @bridge.number(v_height) - @bridge.number(@bridge.value(0.025)),
            ),
          ])
          |> ignore
        }
        if @bridge.truth(@bridge.value(@bridge.equal(v_i, @bridge.value(4)))) {
          @bridge.invoke(v_panel.val, [
            v_shell,
            @bridge.value("shell"),
            v_x,
            v_front,
            v_w,
            @bridge.value(0.35),
            @bridge.value(1.39),
          ])
          |> ignore
          @bridge.invoke(v_panel.val, [
            v_shell,
            @bridge.value("shell"),
            v_x,
            v_front,
            v_w,
            @bridge.value(1.84),
            @bridge.value(
              @bridge.number(v_seam) - @bridge.number(@bridge.value(0.014)),
            ),
          ])
          |> ignore
          @bridge.invoke(v_panel.val, [
            v_shell,
            @bridge.value("steel"),
            v_x,
            v_front,
            v_w,
            @bridge.value(1.415),
            @bridge.value(1.818),
          ])
          |> ignore
          @bridge.invoke(v_display.val, [
            v_shell,
            v_x,
            @bridge.value(1.62),
            @bridge.add(v_front, @bridge.value(0.06)),
            @bridge.value(
              @bridge.number(v_w) * @bridge.number(@bridge.value(0.71)),
            ),
            @bridge.value(0.31),
          ])
          |> ignore
        } else {
          @bridge.invoke(v_panel.val, [
            v_shell,
            @bridge.value("shell"),
            v_x,
            v_front,
            v_w,
            @bridge.value(0.35),
            @bridge.value(
              @bridge.number(v_seam) - @bridge.number(@bridge.value(0.014)),
            ),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_shell,
            @bridge.value("frame"),
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  v_edges,
                  @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                ),
              ) -
              @bridge.number(@bridge.value(0.084)),
            ),
            @bridge.value(1.31),
            @bridge.add(v_front, @bridge.value(0.056)),
            @bridge.value(0.035),
            @bridge.value(0.058),
            @bridge.value(0.016),
          ])
          |> ignore
        }
      }
    }
    for
      item_8681 in @bridge.entries(
        @bridge.call(v_edges, "slice", [
          @bridge.value(1),
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
      ) {
      let v_x : @bridge.V = item_8681
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("dark"),
        v_x,
        @bridge.value(
          @bridge.number(@bridge.add(v_height, @bridge.value(0.35))) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(v_front) - @bridge.number(@bridge.value(0.024)),
        ),
        @bridge.value(0.025),
        @bridge.value(
          @bridge.number(v_height) - @bridge.number(@bridge.value(0.35)),
        ),
        @bridge.value(0.035),
      ])
      |> ignore
    }
    let v_loader_x : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.add(
          @equipment_support.required(v_edges, @bridge.text(@bridge.value(1))),
          @equipment_support.required(v_edges, @bridge.text(@bridge.value(2))),
        ),
      ) /
      @bridge.number(@bridge.value(2)),
    )
    let v_loader : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      v_loader_x,
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(
      v_loader,
      "name",
      @bridge.value("Scanner recessed dual wafer load shelves"),
    )
    |> ignore
    let v_recess_width : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @equipment_support.required(v_edges, @bridge.text(@bridge.value(2))),
          ) -
          @bridge.number(
            @equipment_support.required(v_edges, @bridge.text(@bridge.value(1))),
          ),
        ),
      ) -
      @bridge.number(@bridge.value(0.04)),
    )
    @bridge.invoke(v_panel.val, [
      v_loader,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_front) - @bridge.number(@bridge.value(0.36)),
      ),
      v_recess_width,
      @bridge.add(v_seam, @bridge.value(0.09)),
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.06)),
      ),
    ])
    |> ignore
    for
      item_9042 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_recess_width))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(
            @bridge.number(v_recess_width) / @bridge.number(@bridge.value(2)),
          ),
        ]),
      ) {
      let v_x : @bridge.V = item_9042
      @bridge.invoke(v_box.val, [
        v_loader,
        @bridge.value("steel"),
        v_x,
        @bridge.value(
          @bridge.number(@bridge.add(v_seam, v_height)) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(v_front) - @bridge.number(@bridge.value(0.18)),
        ),
        @bridge.value(0.043),
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_height) - @bridge.number(v_seam)),
          ) -
          @bridge.number(@bridge.value(0.08)),
        ),
        @bridge.value(0.39),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_loader,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.155)),
      ),
      @bridge.value(
        @bridge.number(v_front) - @bridge.number(@bridge.value(0.18)),
      ),
      v_recess_width,
      @bridge.value(0.21),
      @bridge.value(0.44),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_loader,
      @bridge.value("black"),
      @bridge.value(0),
      @bridge.add(v_seam, @bridge.value(0.055)),
      @bridge.value(
        @bridge.number(v_front) - @bridge.number(@bridge.value(0.155)),
      ),
      v_recess_width,
      @bridge.value(0.11),
      @bridge.value(0.45),
    ])
    |> ignore
    for
      item_9309 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_9309
      let v_x : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_side) * @bridge.number(v_recess_width)),
        ) *
        @bridge.number(@bridge.value(0.237)),
      )
      @bridge.invoke(v_box.val, [
        v_loader,
        @bridge.value("steel"),
        v_x,
        @bridge.add(v_seam, @bridge.value(0.111)),
        @bridge.value(
          @bridge.number(v_front) - @bridge.number(@bridge.value(0.134)),
        ),
        @bridge.value(0.37),
        @bridge.value(0.072),
        @bridge.value(0.39),
      ])
      |> ignore
      @bridge.invoke(v_disc.val, [
        v_loader,
        @bridge.value("frame"),
        v_x,
        @bridge.add(v_seam, @bridge.value(0.161)),
        @bridge.value(
          @bridge.number(v_front) - @bridge.number(@bridge.value(0.102)),
        ),
        @bridge.value(0.21),
        @bridge.value(0.052),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_loader,
        @bridge.value("frame"),
        v_x,
        @bridge.value(
          @bridge.number(v_seam) - @bridge.number(@bridge.value(0.073)),
        ),
        @bridge.add(v_front, @bridge.value(0.059)),
        @bridge.value(0.33),
        @bridge.value(0.086),
        @bridge.value(0.027),
      ])
      |> ignore
      let mut v_j : @bridge.V = @bridge.value(0)
      let mut first_9560 = true
      while true {
        if first_9560 {
          first_9560 = false
        } else {
          ({
            let prior = v_j
            ({
              v_j = @bridge.add(v_j, @bridge.value(1))
              v_j
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_j, @bridge.value(3), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_loader,
          if @bridge.truth(@bridge.value(@bridge.equal(v_j, @bridge.value(1)))) {
            @bridge.value("warm")
          } else {
            @bridge.value("read")
          },
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_j) - @bridge.number(@bridge.value(1)),
                ),
              ) *
              @bridge.number(@bridge.value(0.083)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_seam) - @bridge.number(@bridge.value(0.073)),
          ),
          @bridge.add(v_front, @bridge.value(0.08)),
          @bridge.value(0.028),
          @bridge.value(0.024),
          @bridge.value(0.014),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_stack_light.val, [
      v_shell,
      @bridge.value(
        @bridge.number(@bridge.value(0.035)) * @bridge.number(v_width),
      ),
      @bridge.value(
        @bridge.number(v_height) - @bridge.number(@bridge.value(0.61)),
      ),
      @bridge.add(v_front, @bridge.value(0.1)),
    ])
    |> ignore
    @bridge.invoke(v_stop_button.val, [
      v_shell,
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(@bridge.value(0.122)))) *
        @bridge.number(v_width),
      ),
      @bridge.value(1.726),
      @bridge.add(v_front, @bridge.value(0.069)),
    ])
    |> ignore
    @bridge.invoke(v_stop_button.val, [
      v_shell,
      @bridge.value(
        @bridge.number(@bridge.value(0.323)) * @bridge.number(v_width),
      ),
      @bridge.value(1.726),
      @bridge.add(v_front, @bridge.value(0.069)),
    ])
    |> ignore
    for
      item_9821 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_depth))) *
            @bridge.number(@bridge.value(0.26)),
          ),
          @bridge.value(
            @bridge.number(v_depth) * @bridge.number(@bridge.value(0.07)),
          ),
        ]),
      ) {
      let v_z : @bridge.V = item_9821
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("black"),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_width))) /
              @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(@bridge.value(0.025)),
        ),
        @bridge.value(1.26),
        v_z,
        @bridge.value(0.063),
        @bridge.value(0.96),
        @bridge.value(0.58),
      ])
      |> ignore
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_9925 = true
      while true {
        if first_9925 {
          first_9925 = false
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
          v_shell,
          @bridge.value("frame"),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_width))) /
                @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(@bridge.value(0.062)),
          ),
          @bridge.add(
            @bridge.value(0.92),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.171)),
            ),
          ),
          v_z,
          @bridge.value(0.013),
          @bridge.value(0.059),
          @bridge.value(0.48),
        ])
        |> ignore
      }
    }
    return v_shell
  })
  v_metrology_cover.val = @bridge.value((
    v_root : @bridge.V,
    v_width : @bridge.V,
    v_depth : @bridge.V,
    v_height : @bridge.V,
  ) => {
    let v_shell : @bridge.V = @bridge.invoke(v_group.val, [v_root])
    @bridge.put(
      v_shell,
      "name",
      @bridge.value("YieldStar-style housing and three-port alcove"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_shell, "userData"),
      "inspectionDirection",
      @bridge.list([@bridge.value(0.4), @bridge.value(0.22), @bridge.value(1)]),
    )
    |> ignore
    let v_front : @bridge.V = @bridge.value(
      @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
    )
    let v_header : @bridge.V = @bridge.value(
      @bridge.number(v_height) - @bridge.number(@bridge.value(0.85)),
    )
    let v_bay : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value(0),
      @bridge.value(0),
      v_front,
    ])
    @bridge.put(
      v_bay,
      "name",
      @bridge.value("Three independently seated wafer load ports"),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.add(v_header, @bridge.value(0.02)),
      @bridge.value(-@bridge.number(@bridge.value(0.1))),
      v_width,
      @bridge.value(0.087),
      @bridge.value(
        @bridge.number(v_depth) - @bridge.number(@bridge.value(0.01)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.add(v_header, @bridge.value(0.37))) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.add(@bridge.value(-@bridge.number(v_front)), @bridge.value(0.04)),
      @bridge.value(
        @bridge.number(v_width) - @bridge.number(@bridge.value(0.13)),
      ),
      @bridge.value(
        @bridge.number(v_header) - @bridge.number(@bridge.value(0.37)),
      ),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.4),
      @bridge.add(v_front, @bridge.value(0.145)),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.86)),
      ),
      @bridge.value(0.13),
      @bridge.value(0.65),
    ])
    |> ignore
    @bridge.invoke(v_panel.val, [
      v_shell,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.add(v_front, @bridge.value(0.47)),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.86)),
      ),
      @bridge.value(0.505),
      @bridge.value(1.275),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(1.29),
      @bridge.add(v_front, @bridge.value(0.37)),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.867)),
      ),
      @bridge.value(0.087),
      @bridge.value(1.06),
    ])
    |> ignore
    @bridge.invoke(v_panel.val, [
      v_shell,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_front) - @bridge.number(@bridge.value(0.145)),
      ),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.87)),
      ),
      @bridge.value(1.33),
      @bridge.value(
        @bridge.number(v_header) - @bridge.number(@bridge.value(0.22)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_panel.val, [
      v_shell,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.add(v_front, @bridge.value(0.013)),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.98)),
      ),
      @bridge.value(
        @bridge.number(v_header) - @bridge.number(@bridge.value(0.26)),
      ),
      @bridge.add(v_header, @bridge.value(0.03)),
    ])
    |> ignore
    for
      item_10908 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_10908
      let v_x : @bridge.V = @bridge.value(
        @bridge.number(v_side) *
        @bridge.number(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(@bridge.value(0.19)),
          ),
        ),
      )
      @bridge.invoke(v_panel.val, [
        v_shell,
        @bridge.value("shell"),
        v_x,
        @bridge.add(v_front, @bridge.value(0.022)),
        @bridge.value(0.38),
        @bridge.value(0.4),
        @bridge.value(
          @bridge.number(v_header) - @bridge.number(@bridge.value(0.247)),
        ),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("shell"),
        @bridge.value(
          @bridge.number(v_side) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
                ),
              ) -
              @bridge.number(@bridge.value(0.045)),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.add(v_header, @bridge.value(0.36))) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.055))),
        @bridge.value(0.104),
        @bridge.value(
          @bridge.number(v_header) - @bridge.number(@bridge.value(0.36)),
        ),
        @bridge.value(
          @bridge.number(v_depth) - @bridge.number(@bridge.value(0.1)),
        ),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(v_side) *
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(0.012),
            ),
          ),
        ),
        @bridge.value(1.74),
        @bridge.value(-@bridge.number(@bridge.value(0.38))),
        @bridge.value(0.064),
        @bridge.value(0.152),
        @bridge.value(0.11),
      ])
      |> ignore
    }
    for
      item_11195 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.3))),
          @bridge.value(0),
          @bridge.value(1.3),
        ]),
      ) {
      let v_x : @bridge.V = item_11195
      @bridge.invoke(v_shell_load_port.val, [
        v_bay,
        v_x,
        @bridge.value(1.35),
        @bridge.value(-@bridge.number(@bridge.value(0.091))),
        @bridge.value(@bridge.compare(v_x, @bridge.value(0.5), "<")),
      ])
      |> ignore
    }
    let v_tower : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      @bridge.value(0.08),
      @bridge.value(-@bridge.number(@bridge.value(0.005))),
      @bridge.value(-@bridge.number(@bridge.value(0.53))),
    ])
    @bridge.put(
      v_tower,
      "name",
      @bridge.value("Three-piece raised rear shroud"),
    )
    |> ignore
    let v_pitch : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_width) - @bridge.number(@bridge.value(0.42)),
        ),
      ) /
      @bridge.number(@bridge.value(3)),
    )
    for
      item_11400 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(v_pitch)),
          @bridge.value(0),
          v_pitch,
        ]),
      ) {
      let v_x : @bridge.V = item_11400
      @bridge.invoke(v_box.val, [
        v_tower,
        @bridge.value("shell"),
        v_x,
        @bridge.value(
          @bridge.number(@bridge.add(v_height, v_header)) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_pitch) - @bridge.number(@bridge.value(0.024)),
        ),
        @bridge.value(@bridge.number(v_height) - @bridge.number(v_header)),
        @bridge.value(
          @bridge.number(v_depth) * @bridge.number(@bridge.value(0.63)),
        ),
      ])
      |> ignore
    }
    @bridge.invoke(v_stack_light.val, [
      v_shell,
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_width))) *
        @bridge.number(@bridge.value(0.445)),
      ),
      @bridge.value(
        @bridge.number(v_header) - @bridge.number(@bridge.value(0.43)),
      ),
      @bridge.add(v_front, @bridge.value(0.116)),
    ])
    |> ignore
    @bridge.invoke(v_stop_button.val, [
      v_shell,
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_width))) *
        @bridge.number(@bridge.value(0.445)),
      ),
      @bridge.value(
        @bridge.number(v_header) - @bridge.number(@bridge.value(0.86)),
      ),
      @bridge.add(v_front, @bridge.value(0.101)),
    ])
    |> ignore
    return v_shell
  })
  v_prober_cover.val = @bridge.value((
    v_root : @bridge.V,
    v_width : @bridge.V,
    v_depth : @bridge.V,
    v_height : @bridge.V,
  ) => {
    let v_shell : @bridge.V = @bridge.invoke(v_group.val, [v_root])
    @bridge.put(
      v_shell,
      "name",
      @bridge.value("Prexa-style split prober and loader housing"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_shell, "rotation"),
      "y",
      @equipment_support.required(@bridge.global("Math"), "PI"),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_shell, "userData"),
      "inspectionDirection",
      @bridge.list([
        @bridge.value(0.38),
        @bridge.value(0.22),
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ]),
    )
    |> ignore
    let v_z : @bridge.V = @bridge.value(
      @bridge.number(v_depth) / @bridge.number(@bridge.value(2)),
    )
    let v_body_height : @bridge.V = @bridge.value(
      @bridge.number(v_height) - @bridge.number(@bridge.value(0.9)),
    )
    let v_loader_x : @bridge.V = @bridge.value(
      @bridge.number(v_width) * @bridge.number(@bridge.value(0.326)),
    )
    let v_main_x : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(-@bridge.number(v_width))) *
      @bridge.number(@bridge.value(0.172)),
    )
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("shell"),
      v_main_x,
      v_body_height,
      @bridge.value(-@bridge.number(@bridge.value(0.013))),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.65)),
      ),
      @bridge.value(0.115),
      v_depth,
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("shell"),
      v_main_x,
      @bridge.value(
        @bridge.number(@bridge.add(v_body_height, @bridge.value(0.35))) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.add(@bridge.value(-@bridge.number(v_z)), @bridge.value(0.03)),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.65)),
      ),
      @bridge.value(
        @bridge.number(v_body_height) - @bridge.number(@bridge.value(0.35)),
      ),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("dark"),
      v_loader_x,
      @bridge.value(
        @bridge.number(@bridge.add(v_body_height, @bridge.value(0.35))) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.add(@bridge.value(-@bridge.number(v_z)), @bridge.value(0.03)),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.326)),
      ),
      @bridge.value(
        @bridge.number(v_body_height) - @bridge.number(@bridge.value(0.35)),
      ),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.put(
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("dark"),
        @bridge.value(-@bridge.number(@bridge.value(0.23))),
        @bridge.add(v_body_height, @bridge.value(0.18)),
        @bridge.value(-@bridge.number(@bridge.value(0.37))),
        @bridge.value(2.27),
        @bridge.value(0.36),
        @bridge.value(1.19),
      ]),
      "name",
      @bridge.value("Test-head service guard"),
    )
    |> ignore
    for
      item_12412 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(2.557))),
            @bridge.value(1.01),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.533))),
            @bridge.value(2.98),
          ]),
        ]),
      ) {
      let group_12423 : @bridge.V = item_12412
      let v_x : @bridge.V = @equipment_support.required(group_12423, "0")
      let v_w : @bridge.V = @equipment_support.required(group_12423, "1")
      @bridge.invoke(v_panel.val, [
        v_shell,
        @bridge.value("shell"),
        v_x,
        v_z,
        v_w,
        @bridge.value(0.35),
        @bridge.add(v_body_height, @bridge.value(0.04)),
      ])
      |> ignore
    }
    for
      item_12521 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.041))),
          @bridge.value(0.978),
        ]),
      ) {
      let v_x : @bridge.V = item_12521
      @bridge.invoke(v_panel.val, [
        v_shell,
        @bridge.value("frame"),
        v_x,
        @bridge.value(
          @bridge.number(v_z) - @bridge.number(@bridge.value(0.033)),
        ),
        @bridge.value(0.06),
        @bridge.value(0.35),
        @bridge.add(v_body_height, @bridge.value(0.025)),
      ])
      |> ignore
    }
    for
      item_12610 in @bridge.entries(
        @bridge.list([@bridge.value(1.03), @bridge.value(2.19)]),
      ) {
      let v_y : @bridge.V = item_12610
      @bridge.invoke(v_box.val, [
        v_shell,
        @bridge.value("steel"),
        @bridge.value(-@bridge.number(@bridge.value(2.033))),
        v_y,
        @bridge.add(v_z, @bridge.value(0.072)),
        @bridge.value(0.094),
        @bridge.value(0.29),
        @bridge.value(0.08),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("black"),
      @bridge.value(0.83),
      @bridge.value(1.78),
      @bridge.add(v_z, @bridge.value(0.078)),
      @bridge.value(0.29),
      @bridge.value(0.097),
      @bridge.value(0.061),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("steel"),
      @bridge.value(0.83),
      @bridge.value(1.8),
      @bridge.add(v_z, @bridge.value(0.111)),
      @bridge.value(0.2),
      @bridge.value(0.036),
      @bridge.value(0.019),
    ])
    |> ignore
    @bridge.invoke(v_panel.val, [
      v_shell,
      @bridge.value("black"),
      v_loader_x,
      v_z,
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.326)),
      ),
      @bridge.value(0.35),
      @bridge.add(v_body_height, @bridge.value(0.035)),
    ])
    |> ignore
    @bridge.invoke(v_panel.val, [
      v_shell,
      @bridge.value("frame"),
      v_loader_x,
      @bridge.add(v_z, @bridge.value(0.055)),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.286)),
      ),
      @bridge.value(
        @bridge.number(v_body_height) - @bridge.number(@bridge.value(0.5)),
      ),
      @bridge.value(
        @bridge.number(v_body_height) - @bridge.number(@bridge.value(0.25)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_shell,
      @bridge.value("black"),
      @bridge.add(v_loader_x, @bridge.value(0.29)),
      @bridge.value(
        @bridge.number(v_body_height) - @bridge.number(@bridge.value(0.383)),
      ),
      @bridge.add(v_z, @bridge.value(0.082)),
      @bridge.value(0.286),
      @bridge.value(0.079),
      @bridge.value(0.031),
    ])
    |> ignore
    let v_loader : @bridge.V = @bridge.invoke(v_group.val, [
      v_shell,
      v_loader_x,
      @bridge.value(0),
      @bridge.value(0),
    ])
    @bridge.put(
      v_loader,
      "name",
      @bridge.value("Raised prober wafer loader and docking face"),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_loader,
      @bridge.value("shell"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.add(v_body_height, v_height)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(-@bridge.number(@bridge.value(0.4))),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.32)),
      ),
      @bridge.value(@bridge.number(v_height) - @bridge.number(v_body_height)),
      @bridge.value(
        @bridge.number(v_depth) - @bridge.number(@bridge.value(0.89)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_loader,
      @bridge.value("black"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.add(v_body_height, v_height)) /
        @bridge.number(@bridge.value(2)),
      ),
      @bridge.value(@bridge.number(v_z) - @bridge.number(@bridge.value(0.43))),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.3)),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_height) - @bridge.number(v_body_height),
          ),
        ) -
        @bridge.number(@bridge.value(0.034)),
      ),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_loader,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.add(v_body_height, @bridge.value(0.344)),
      @bridge.value(@bridge.number(v_z) - @bridge.number(@bridge.value(0.335))),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.24)),
      ),
      @bridge.value(0.653),
      @bridge.value(0.123),
    ])
    |> ignore
    for
      item_13365 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_13365
      for
        item_13392 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.19))),
            @bridge.value(0.19),
          ]),
        ) {
        let v_dy : @bridge.V = item_13392
        @bridge.invoke(v_disc.val, [
          v_loader,
          @bridge.value("frame"),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.43)),
          ),
          @bridge.add(@bridge.add(v_body_height, @bridge.value(0.344)), v_dy),
          @bridge.value(
            @bridge.number(v_z) - @bridge.number(@bridge.value(0.258)),
          ),
          @bridge.value(0.104),
          @bridge.value(0.058),
          @bridge.value("z"),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_box.val, [
      v_loader,
      @bridge.value("black"),
      @bridge.value(0),
      @bridge.add(v_body_height, @bridge.value(0.061)),
      @bridge.value(@bridge.number(v_z) - @bridge.number(@bridge.value(0.08))),
      @bridge.value(
        @bridge.number(v_width) * @bridge.number(@bridge.value(0.27)),
      ),
      @bridge.value(0.126),
      @bridge.value(0.65),
    ])
    |> ignore
    for
      item_13570 in @bridge.entries(
        @bridge.list([
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_width))) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(0.046),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(@bridge.value(0.046)),
          ),
        ]),
      ) {
      let v_x : @bridge.V = item_13570
      let v_h : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.compare(v_x, @bridge.value(0), "<")),
        ) {
        v_body_height
      } else {
        v_height
      }
      @bridge.invoke(v_box.val, [
        v_shell,
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_x, @bridge.value(0), "<")),
          ) {
          @bridge.value("shell")
        } else {
          @bridge.value("dark")
        },
        v_x,
        @bridge.value(
          @bridge.number(@bridge.add(v_h, @bridge.value(0.35))) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0),
        @bridge.value(0.1),
        @bridge.value(@bridge.number(v_h) - @bridge.number(@bridge.value(0.35))),
        @bridge.value(
          @bridge.number(v_depth) - @bridge.number(@bridge.value(0.04)),
        ),
      ])
      |> ignore
    }
    let v_display_x : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(-@bridge.number(v_width))) *
      @bridge.number(@bridge.value(0.408)),
    )
    @bridge.invoke(v_line.val, [
      v_shell,
      @bridge.value("steel"),
      @bridge.list([
        @bridge.list([
          v_display_x,
          v_body_height,
          @bridge.value(
            @bridge.number(v_z) - @bridge.number(@bridge.value(0.39)),
          ),
        ]),
        @bridge.list([
          v_display_x,
          @bridge.add(v_body_height, @bridge.value(0.34)),
          @bridge.value(
            @bridge.number(v_z) - @bridge.number(@bridge.value(0.39)),
          ),
        ]),
        @bridge.list([
          @bridge.value(
            @bridge.number(v_display_x) - @bridge.number(@bridge.value(0.08)),
          ),
          @bridge.add(v_body_height, @bridge.value(0.52)),
          @bridge.value(
            @bridge.number(v_z) - @bridge.number(@bridge.value(0.05)),
          ),
        ]),
      ]),
      @bridge.value(0.101),
    ])
    |> ignore
    @bridge.invoke(v_display.val, [
      v_shell,
      @bridge.value(
        @bridge.number(v_display_x) - @bridge.number(@bridge.value(0.08)),
      ),
      @bridge.add(v_body_height, @bridge.value(0.77)),
      @bridge.add(v_z, @bridge.value(0.004)),
      @bridge.value(1.06),
      @bridge.value(0.55),
    ])
    |> ignore
    @bridge.invoke(v_stop_button.val, [
      v_shell,
      @bridge.value(
        @bridge.number(v_display_x) - @bridge.number(@bridge.value(0.26)),
      ),
      @bridge.value(
        @bridge.number(v_body_height) - @bridge.number(@bridge.value(0.246)),
      ),
      @bridge.add(v_z, @bridge.value(0.072)),
    ])
    |> ignore
    @bridge.invoke(v_panel.val, [
      v_shell,
      @bridge.value("black"),
      @bridge.add(v_display_x, @bridge.value(0.029)),
      @bridge.add(v_z, @bridge.value(0.061)),
      @bridge.value(0.13),
      @bridge.value(
        @bridge.number(v_body_height) - @bridge.number(@bridge.value(0.76)),
      ),
      @bridge.value(
        @bridge.number(v_body_height) - @bridge.number(@bridge.value(0.16)),
      ),
    ])
    |> ignore
    {
      let mut v_row : @bridge.V = @bridge.value(0)
      let mut first_14088 = true
      while true {
        if first_14088 {
          first_14088 = false
        } else {
          ({
            let prior = v_row
            ({
              v_row = @bridge.add(v_row, @bridge.value(1))
              v_row
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_row, @bridge.value(4), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_shell,
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_row, @bridge.value(0))),
            ) {
            @bridge.value("read")
          } else {
            @bridge.value("steel")
          },
          @bridge.add(v_display_x, @bridge.value(0.029)),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_body_height) -
                @bridge.number(@bridge.value(0.27)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_row) * @bridge.number(@bridge.value(0.12)),
              ),
            ),
          ),
          @bridge.add(v_z, @bridge.value(0.091)),
          @bridge.value(0.062),
          @bridge.value(0.057),
          @bridge.value(0.018),
        ])
        |> ignore
      }
    }
    for
      item_14212 in @bridge.entries(
        @bridge.list([@bridge.value(0.72), @bridge.value(1.06)]),
      ) {
      let v_y : @bridge.V = item_14212
      @bridge.invoke(v_disc.val, [
        v_shell,
        @bridge.value("dark"),
        @bridge.value(
          @bridge.number(v_display_x) - @bridge.number(@bridge.value(0.24)),
        ),
        v_y,
        @bridge.add(v_z, @bridge.value(0.053)),
        @bridge.value(0.14),
        @bridge.value(0.04),
        @bridge.value("z"),
      ])
      |> ignore
    }
    return v_shell
  })
  v_wafer.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_diameter : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(0.72)
    })
    let v_plate : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent, v_x, v_y, v_z,
    ])
    @bridge.invoke(v_disc.val, [
      v_plate,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.045))),
      @bridge.value(0),
      @bridge.add(v_diameter, @bridge.value(0.1)),
      @bridge.value(0.084),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_plate,
      @bridge.value("wafer"),
      @bridge.value(0),
      @bridge.value(0.018),
      @bridge.value(0),
      v_diameter,
      @bridge.value(0.043),
    ])
    |> ignore
    for
      item_14514 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.15))),
          @bridge.value(-@bridge.number(@bridge.value(0.05))),
          @bridge.value(0.05),
          @bridge.value(0.15),
        ]),
      ) {
      let v_dx : @bridge.V = item_14514
      for
        item_14561 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.15))),
            @bridge.value(-@bridge.number(@bridge.value(0.05))),
            @bridge.value(0.05),
            @bridge.value(0.15),
          ]),
        ) {
        let v_dz : @bridge.V = item_14561
        @bridge.invoke(v_box.val, [
          v_plate,
          @bridge.value("chip"),
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_dx) * @bridge.number(v_diameter)),
            ) /
            @bridge.number(@bridge.value(0.72)),
          ),
          @bridge.value(0.046),
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_dz) * @bridge.number(v_diameter)),
            ) /
            @bridge.number(@bridge.value(0.72)),
          ),
          @bridge.value(0.073),
          @bridge.value(0.012),
          @bridge.value(0.073),
        ])
        |> ignore
      }
    }
    return v_plate
  })
  v_unit.val = @bridge.value((
    v_width : @bridge.V,
    v_depth : @bridge.V,
    v_height : @bridge.V,
    v_build_cover : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_frame_height : @bridge.V = @bridge.defaulted(arg_4, () => v_height)
    let v_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_motions : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_shell : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_assembly : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_result : Ref[@bridge.V] = Ref(@bridge.missing)
    v_assembly.val = @bridge.value((
      v_name : @bridge.V,
      v_detail : @bridge.V,
      v_center : @bridge.V,
      v_offset : @bridge.V,
      v_build : @bridge.V,
      v_view : @bridge.V,
      arg_6 : @bridge.V,
    ) => {
      let v_focus : @bridge.V = @bridge.defaulted(arg_6, () => v_center)
      let v_node : @bridge.V = @bridge.invoke(
        v_group.val,
        @bridge.spread([
          @bridge.list([v_root.val]),
          @bridge.call(@bridge.global("Array"), "from", [v_center]),
        ]),
      )
      let group_15071 : @bridge.V = @bridge.or_else(
        @bridge.invoke(v_build, [v_node]),
        () => @bridge.object([]),
      )
      let v_run : @bridge.V = @equipment_support.required(group_15071, "run")
      let v_mount : @bridge.V = @equipment_support.required(
        group_15071, "mount",
      )
      @bridge.call(v_motions.val, "push", [
        @bridge.object([
          ("name", v_name),
          ("detail", v_detail),
          (
            "target",
            @bridge.invoke(
              v_vector.val,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_center]),
              ]),
            ),
          ),
          (
            "focus",
            @bridge.invoke(
              v_vector.val,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_focus]),
              ]),
            ),
          ),
          ("node", v_node),
          (
            "offset",
            @bridge.invoke(
              v_vector.val,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_offset]),
              ]),
            ),
          ),
          ("run", v_run),
          ("mount", v_mount),
          ("view", v_view),
        ]),
      ])
      |> ignore
      return v_node
    })
    v_result.val = @bridge.value((v_settle_pose : @bridge.V) => {
      let v_assemblies : @bridge.V = @bridge.call(v_motions.val, "map", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_15335 : @bridge.V = arg_0
          let v_name : @bridge.V = @equipment_support.required(
            group_15335, "name",
          )
          let v_detail : @bridge.V = @equipment_support.required(
            group_15335, "detail",
          )
          let v_focus : @bridge.V = @equipment_support.required(
            group_15335, "focus",
          )
          let v_view : @bridge.V = @equipment_support.required(
            group_15335, "view",
          )
          @bridge.object([
            ("name", v_name),
            ("detail", v_detail),
            ("target", v_focus),
            ("view", v_view),
          ])
        }),
      ])
      return @bridge.object([
        ("root", v_root.val),
        ("shell", v_shell.val),
        ("assemblies", v_assemblies),
        (
          "animate",
          @bridge.value((
            v_index : @bridge.V,
            v_mode : @bridge.V,
            v_phase : @bridge.V,
          ) => {
            let v_p : @bridge.V = @bridge.call(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "MathUtils",
              ),
              "clamp",
              [v_phase, @bridge.value(0), @bridge.value(1)],
            )
            for
              item_15552 in @bridge.entries(
                @bridge.call(v_motions.val, "entries", []),
              ) {
              let group_15563 : @bridge.V = item_15552
              let v_current : @bridge.V = @equipment_support.required(
                group_15563, "0",
              )
              let v_motion : @bridge.V = @equipment_support.required(
                group_15563, "1",
              )
              let v_active : @bridge.V = @bridge.value(
                @bridge.equal(v_current, v_index),
              )
              let v_mounted : @bridge.V = if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(v_mode, @bridge.value("assemble")),
                    ),
                    () => v_active,
                  ),
                ) {
                v_p
              } else {
                @bridge.value(1)
              }
              @bridge.call(
                @bridge.call(
                  @equipment_support.required(
                    @equipment_support.required(v_motion, "node"),
                    "position",
                  ),
                  "copy",
                  [@equipment_support.required(v_motion, "target")],
                ),
                "addScaledVector",
                [
                  @equipment_support.required(v_motion, "offset"),
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_mounted),
                  ),
                ],
              )
              |> ignore
              @bridge.method_if(v_motion, "mount", [v_mounted, v_active, v_mode])
              |> ignore
              @bridge.method_if(v_motion, "run", [@bridge.value(0)]) |> ignore
            }
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_mode, @bridge.value("run"))),
              ) {
              @bridge.method_if(
                @equipment_support.required(
                  v_motions.val,
                  @bridge.text(v_index),
                ),
                "run",
                [v_p],
              )
              |> ignore
            }
            @bridge.invoke_if(v_settle_pose, []) |> ignore
            @bridge.missing
          }),
        ),
      ])
    })
    v_root.val = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Group",
      ),
      [],
    )
    v_motions.val = @bridge.list([])
    @bridge.invoke(v_platform.val, [
      v_root.val,
      v_width,
      v_depth,
      v_frame_height,
    ])
    |> ignore
    v_shell.val = @bridge.invoke(v_build_cover, [
      v_root.val,
      v_width,
      v_depth,
      v_height,
    ])
    return @bridge.object([
      ("root", v_root.val),
      ("assembly", v_assembly.val),
      ("result", v_result.val),
    ])
  })
  v_stage.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_diameter : @bridge.V,
  ) => {
    let v_mount : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent, v_x, v_y, v_z,
    ])
    @bridge.invoke(v_box.val, [
      v_mount,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.01))),
      @bridge.value(0),
      @bridge.add(v_diameter, @bridge.value(0.23)),
      @bridge.value(0.25),
      @bridge.add(v_diameter, @bridge.value(0.23)),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_mount,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.14),
      @bridge.value(0),
      @bridge.add(v_diameter, @bridge.value(0.11)),
      @bridge.value(0.09),
      @bridge.add(v_diameter, @bridge.value(0.1)),
    ])
    |> ignore
    @bridge.invoke(v_fasten.val, [
      v_mount,
      @bridge.value(0),
      @bridge.value(0.21),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.87)),
      ),
      @bridge.value(
        @bridge.number(v_diameter) * @bridge.number(@bridge.value(0.87)),
      ),
      @bridge.value(0.067),
    ])
    |> ignore
    @bridge.invoke(v_wafer.val, [
      v_mount,
      @bridge.value(0),
      @bridge.value(0.245),
      @bridge.value(0),
      v_diameter,
    ])
    |> ignore
    return v_mount
  })
  v_encoder_scale.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_y : @bridge.V,
    v_z : @bridge.V,
    v_length : @bridge.V,
  ) => {
    @bridge.invoke(v_box.val, [
      v_parent,
      @bridge.value("dark"),
      v_x,
      v_y,
      v_z,
      v_length,
      @bridge.value(0.012),
      @bridge.value(0.067),
    ])
    |> ignore
    let v_marks : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        @equipment_support.required(v_shapes.val, "box"),
        @equipment_support.required(v_materials.val, "steel"),
        @bridge.value(41),
      ],
    )
    let v_pose : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Object3D",
      ),
      [],
    )
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_16581 = true
      while true {
        if first_16581 {
          first_16581 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(41), "<")),
          ) {
          break
        }
        @bridge.call(@equipment_support.required(v_pose, "position"), "set", [
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) / @bridge.number(@bridge.value(40)),
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.5)),
                ),
              ) *
              @bridge.number(v_length),
            ),
          ),
          @bridge.add(v_y, @bridge.value(0.01)),
          v_z,
        ])
        |> ignore
        @bridge.call(@equipment_support.required(v_pose, "scale"), "set", [
          @bridge.value(0.012),
          @bridge.value(0.008),
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.number(v_i) % @bridge.number(@bridge.value(5)),
                  ),
                  @bridge.value(0),
                ),
              ),
            ) {
            @bridge.value(0.056)
          } else {
            @bridge.value(0.033)
          },
        ])
        |> ignore
        @bridge.call(v_pose, "updateMatrix", []) |> ignore
        @bridge.call(v_marks, "setMatrixAt", [
          v_i,
          @equipment_support.required(v_pose, "matrix"),
        ])
        |> ignore
      }
    }
    @bridge.call(v_parent, "add", [v_marks]) |> ignore
    @bridge.missing
  })
  v_field_outline.val = @bridge.value((
    v_parent : @bridge.V,
    v_name : @bridge.V,
    v_color : @bridge.V,
    v_size : @bridge.V,
    v_y : @bridge.V,
    v_gauge : @bridge.V,
  ) => {
    let v_frame : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      @bridge.value(0),
      v_y,
      @bridge.value(0),
    ])
    @bridge.put(v_frame, "name", v_name) |> ignore
    let group_17110 : @bridge.V = v_size
    let v_width : @bridge.V = @equipment_support.required(group_17110, "0")
    let v_depth : @bridge.V = @equipment_support.required(group_17110, "1")
    for
      item_17134 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_17134
      @bridge.invoke(v_box.val, [
        v_frame,
        v_color,
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_side) *
              @bridge.number(
                @bridge.value(@bridge.number(v_width) - @bridge.number(v_gauge)),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(0),
        @bridge.value(0),
        v_gauge,
        v_gauge,
        v_depth,
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_frame,
        v_color,
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_side) *
              @bridge.number(
                @bridge.value(@bridge.number(v_depth) - @bridge.number(v_gauge)),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(v_width) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_gauge),
            ),
          ),
        ),
        v_gauge,
        v_gauge,
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_euv_wafer_table.val = @bridge.value((
    v_parent : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
    v_name : @bridge.V,
  ) => {
    let v_carrier : @bridge.V = @bridge.invoke(v_group.val, [
      v_parent,
      v_x,
      @bridge.value(0.08),
      v_z,
    ])
    @bridge.put(v_carrier, "name", v_name) |> ignore
    @bridge.invoke(v_box.val, [
      v_carrier,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.01),
      @bridge.value(0),
      @bridge.value(0.97),
      @bridge.value(0.12),
      @bridge.value(0.84),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_carrier,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.056))),
      @bridge.value(0),
      @bridge.value(0.59),
      @bridge.value(0.022),
      @bridge.value(0.152),
    ])
    |> ignore
    let v_fine : @bridge.V = @bridge.invoke(v_group.val, [
      v_carrier,
      @bridge.value(0),
      @bridge.value(0.17),
      @bridge.value(0),
    ])
    @bridge.put(
      v_fine,
      "name",
      @bridge.add(v_name, @bridge.value(" short stroke")),
    )
    |> ignore
    for
      item_17583 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_17583
      @bridge.invoke(v_box.val, [
        v_carrier,
        @bridge.value("warm"),
        @bridge.value(0),
        @bridge.value(0.082),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.347)),
        ),
        @bridge.value(0.63),
        @bridge.value(0.054),
        @bridge.value(0.114),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_fine,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.023))),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.347)),
        ),
        @bridge.value(0.68),
        @bridge.value(0.029),
        @bridge.value(0.13),
      ])
      |> ignore
      for
        item_17727 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value(1),
          ]),
        ) {
        let v_end : @bridge.V = item_17727
        @bridge.invoke(v_box.val, [
          v_fine,
          @bridge.value("purple"),
          @bridge.value(
            @bridge.number(v_end) * @bridge.number(@bridge.value(0.216)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.047))),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.347)),
          ),
          @bridge.value(0.155),
          @bridge.value(0.018),
          @bridge.value(0.102),
        ])
        |> ignore
      }
      @bridge.invoke(v_box.val, [
        v_fine,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.339)),
        ),
        @bridge.value(-@bridge.number(@bridge.value(0.008))),
        @bridge.value(0),
        @bridge.value(0.11),
        @bridge.value(0.09),
        @bridge.value(0.81),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_carrier,
      @bridge.value("warm"),
      @bridge.value(0.1),
      @bridge.value(0.014),
      @bridge.value(0.476),
      @bridge.value(0.16),
      @bridge.value(0.064),
      @bridge.value(0.086),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_carrier,
      @bridge.value("glass"),
      @bridge.value(0.1),
      @bridge.value(-@bridge.number(@bridge.value(0.027))),
      @bridge.value(0.476),
      @bridge.value(0.037),
      @bridge.value(0.012),
      @bridge.value(0.033),
    ])
    |> ignore
    let v_seat : @bridge.V = @bridge.value(0.095)
    let v_body : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Shape",
      ),
      [],
    )
    @bridge.call(v_body, "absarc", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.385),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    let v_pins : @bridge.V = @bridge.list([])
    for
      item_18087 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.21))),
          @bridge.value(0),
          @bridge.value(0.21),
        ]),
      ) {
      let v_px : @bridge.V = item_18087
      for
        item_18124 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.107))),
            @bridge.value(0.107),
          ]),
        ) {
        let v_pz : @bridge.V = item_18124
        let v_hole : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Path",
          ),
          [],
        )
        @bridge.call(v_hole, "absarc", [
          v_px,
          @bridge.value(-@bridge.number(v_pz)),
          @bridge.value(0.029),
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
        @bridge.call(@equipment_support.required(v_body, "holes"), "push", [
          v_hole,
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_fine,
          @bridge.value("frame"),
          v_px,
          @bridge.value(-@bridge.number(@bridge.value(0.026))),
          v_pz,
          @bridge.value(0.075),
          @bridge.value(0.13),
        ])
        |> ignore
        let v_pin : @bridge.V = @bridge.invoke(v_disc.val, [
          v_fine,
          @bridge.value("steel"),
          v_px,
          @bridge.value(
            @bridge.number(v_seat) - @bridge.number(@bridge.value(0.118)),
          ),
          v_pz,
          @bridge.value(0.04),
          @bridge.value(0.204),
        ])
        @bridge.put(
          v_pin,
          "name",
          @bridge.add(
            @bridge.add(v_name, @bridge.value(" lift pin ")),
            @equipment_support.required(v_pins, "length"),
          ),
        )
        |> ignore
        @bridge.call(v_pins, "push", [v_pin]) |> ignore
      }
    }
    let v_support_sites : @bridge.V = @bridge.list([])
    {
      let mut v_i : @bridge.V = @bridge.value(-@bridge.number(@bridge.value(4)))
      let mut first_18579 = true
      while true {
        if first_18579 {
          first_18579 = false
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
        let mut v_j : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(4)),
        )
        let mut first_18603 = true
        while true {
          if first_18603 {
            first_18603 = false
          } else {
            ({
              let prior = v_j
              ({
                v_j = @bridge.add(v_j, @bridge.value(1))
                v_j
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_j, @bridge.value(4), "<=")),
            ) {
            break
          }
          let v_x : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.073)) * @bridge.number(v_i),
          )
          let v_z : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(0.073)) * @bridge.number(v_j),
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "hypot", [v_x, v_z]),
                    @bridge.value(0.341),
                    "<",
                  ),
                ),
                () => {
                  @bridge.call(v_pins, "every", [
                    @bridge.value((v_pin : @bridge.V) => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "hypot", [
                            @bridge.value(
                              @bridge.number(v_x) -
                              @bridge.number(
                                @equipment_support.required(
                                  @equipment_support.required(v_pin, "position"),
                                  "x",
                                ),
                              ),
                            ),
                            @bridge.value(
                              @bridge.number(v_z) -
                              @bridge.number(
                                @equipment_support.required(
                                  @equipment_support.required(v_pin, "position"),
                                  "z",
                                ),
                              ),
                            ),
                          ]),
                          @bridge.value(0.048),
                          ">",
                        ),
                      )
                    }),
                  ])
                },
              ),
            ) {
            @bridge.call(v_support_sites, "push", [@bridge.list([v_x, v_z])])
            |> ignore
          }
        }
      }
    }
    let v_burls : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        @equipment_support.required(v_shapes.val, "cylinder"),
        @equipment_support.required(v_materials.val, "steel"),
        @equipment_support.required(v_support_sites, "length"),
      ],
    )
    @bridge.put(
      v_burls,
      "name",
      @bridge.add(v_name, @bridge.value(" wafer support burls")),
    )
    |> ignore
    let v_burl : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Object3D",
      ),
      [],
    )
    @bridge.call(@equipment_support.required(v_burl, "scale"), "set", [
      @bridge.value(0.032),
      @bridge.value(0.012),
      @bridge.value(0.032),
    ])
    |> ignore
    for
      item_19019 in @bridge.entries(
        @bridge.call(v_support_sites, "entries", []),
      ) {
      let group_19030 : @bridge.V = item_19019
      let v_i : @bridge.V = @equipment_support.required(group_19030, "0")
      let group_19033 : @bridge.V = @equipment_support.required(
        group_19030, "1",
      )
      let v_x : @bridge.V = @equipment_support.required(group_19033, "0")
      let v_z : @bridge.V = @equipment_support.required(group_19033, "1")
      @bridge.call(@equipment_support.required(v_burl, "position"), "set", [
        v_x,
        @bridge.value(
          @bridge.number(v_seat) - @bridge.number(@bridge.value(0.006)),
        ),
        v_z,
      ])
      |> ignore
      @bridge.call(v_burl, "updateMatrix", []) |> ignore
      @bridge.call(v_burls, "setMatrixAt", [
        v_i,
        @equipment_support.required(v_burl, "matrix"),
      ])
      |> ignore
    }
    @bridge.call(v_fine, "add", [v_burls]) |> ignore
    let v_chuck : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @equipment_shapes.extrude(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "ExtrudeGeometry",
          ),
          [
            v_body,
            @bridge.object([
              ("depth", @bridge.value(0.042)),
              ("bevelEnabled", @bridge.value(false)),
              ("curveSegments", @bridge.value(24)),
            ]),
          ],
        ),
        @equipment_support.required(v_materials.val, "shell"),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_chuck, "position"),
      "y",
      @bridge.value(
        @bridge.number(v_seat) - @bridge.number(@bridge.value(0.054)),
      ),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_chuck, "rotation"),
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
    @bridge.put(
      v_chuck,
      "name",
      @bridge.add(v_name, @bridge.value(" ceramic chuck")),
    )
    |> ignore
    @bridge.call(v_fine, "add", [v_chuck]) |> ignore
    let v_clamp : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "RingGeometry",
          ),
          [@bridge.value(0.366), @bridge.value(0.378), @bridge.value(48)],
        ),
        @equipment_support.required(v_materials.val, "read"),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_clamp, "position"),
      "y",
      @bridge.add(v_seat, @bridge.value(0.001)),
    )
    |> ignore
    @bridge.put(
      @equipment_support.required(v_clamp, "rotation"),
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
    @bridge.put(
      v_clamp,
      "name",
      @bridge.add(v_name, @bridge.value(" clamp indicator")),
    )
    |> ignore
    @bridge.call(v_fine, "add", [v_clamp]) |> ignore
    let v_sample : @bridge.V = @bridge.invoke(v_group.val, [
      v_fine,
      @bridge.value(0),
      v_seat,
      @bridge.value(0),
    ])
    @bridge.put(v_sample, "name", @bridge.add(v_name, @bridge.value(" wafer")))
    |> ignore
    @bridge.put(
      @bridge.invoke(v_disc.val, [
        v_sample,
        @bridge.value("wafer"),
        @bridge.value(0),
        @bridge.value(0.01),
        @bridge.value(0),
        v_scanner_wafer_diameter.val,
        @bridge.value(0.02),
      ]),
      "name",
      @bridge.value("Scanner 300 mm wafer surface"),
    )
    |> ignore
    for
      item_19828 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.15))),
          @bridge.value(-@bridge.number(@bridge.value(0.05))),
          @bridge.value(0.05),
          @bridge.value(0.15),
        ]),
      ) {
      let v_dx : @bridge.V = item_19828
      for
        item_19872 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.15))),
            @bridge.value(-@bridge.number(@bridge.value(0.05))),
            @bridge.value(0.05),
            @bridge.value(0.15),
          ]),
        ) {
        let v_dz : @bridge.V = item_19872
        @bridge.invoke(v_box.val, [
          v_sample,
          @bridge.value("chip"),
          v_dx,
          @bridge.value(0.022),
          v_dz,
          @bridge.value(0.071),
          @bridge.value(0.004),
          @bridge.value(0.071),
        ])
        |> ignore
      }
    }
    return @bridge.object([
      ("carrier", v_carrier),
      ("fine", v_fine),
      ("seat", v_seat),
      ("sample", v_sample),
      ("clamp", v_clamp),
      (
        "setPinTop",
        @bridge.value((v_height : @bridge.V) => {
          for item_20025 in @bridge.entries(v_pins) {
            let v_pin : @bridge.V = item_20025
            @bridge.put(
              @equipment_support.required(v_pin, "position"),
              "y",
              @bridge.value(
                @bridge.number(@bridge.add(v_seat, v_height)) -
                @bridge.number(@bridge.value(0.102)),
              ),
            )
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_collector_mirror.val = @bridge.value((
    v_parent : @bridge.V,
    v_major : @bridge.V,
    v_minor : @bridge.V,
  ) => {
    let v_mirror : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_axial_point : @bridge.V = @bridge.value((v_r : @bridge.V) => {
      @bridge.value(
        @bridge.number(@bridge.value(-@bridge.number(v_major))) *
        @bridge.number(
          @bridge.call(@bridge.global("Math"), "sqrt", [
            @bridge.value(
              @bridge.number(@bridge.value(1)) -
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "pow", [
                  @bridge.value(@bridge.number(v_r) / @bridge.number(v_minor)),
                  @bridge.value(2),
                ]),
              ),
            ),
          ]),
        ),
      )
    })
    let v_profile : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(20))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_radius : @bridge.V = @bridge.add(
          @bridge.value(0.081),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(0.419)) * @bridge.number(v_i),
              ),
            ) /
            @bridge.number(@bridge.value(19)),
          ),
        )
        return @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Vector2",
          ),
          [v_radius, @bridge.invoke(v_axial_point, [v_radius])],
        )
      }),
    ])
    for
      item_20368 in @bridge.entries(
        @bridge.call(@bridge.call(v_profile, "slice", []), "reverse", []),
      ) {
      let v_point : @bridge.V = item_20368
      @bridge.call(v_profile, "push", [
        @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Vector2",
          ),
          [
            @equipment_support.required(v_point, "x"),
            @bridge.value(
              @bridge.number(@equipment_support.required(v_point, "y")) -
              @bridge.number(@bridge.value(0.023)),
            ),
          ],
        ),
      ])
      |> ignore
    }
    @bridge.call(v_profile, "push", [
      @equipment_support.required(v_profile, @bridge.text(@bridge.value(0))),
    ])
    |> ignore
    v_mirror.val = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
          @equipment_support.required(bindings, "Rend"),
          v_profile,
          @bridge.value(36),
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) *
            @bridge.number(@bridge.value(0.44)),
          ),
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) *
            @bridge.number(@bridge.value(1.12)),
          ),
        ]),
        @equipment_support.required(v_materials.val, "mirror"),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_mirror.val, "rotation"),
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
    @bridge.call(v_parent, "add", [v_mirror.val]) |> ignore
    let v_material : @bridge.V = @bridge.call(
      @equipment_support.required(v_materials.val, "mirror"),
      "clone",
      [],
    )
    @bridge.put(
      v_material,
      "side",
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "DoubleSide",
      ),
    )
    |> ignore
    @bridge.put(v_mirror.val, "material", v_material) |> ignore
    @bridge.put(
      v_mirror.val,
      "name",
      @bridge.value("EUV ellipsoidal collector"),
    )
    |> ignore
    let v_rim_geometry : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "TorusGeometry",
      ),
      [
        @bridge.value(0.521),
        @bridge.value(0.035),
        @bridge.value(8),
        @bridge.value(32),
        @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) *
          @bridge.number(@bridge.value(1.12)),
        ),
      ],
    )
    @bridge.call(v_rim_geometry, "rotateZ", [
      @bridge.value(
        @bridge.number(
          @bridge.value(
            -@bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ),
          ),
        ) *
        @bridge.number(@bridge.value(0.56)),
      ),
    ])
    |> ignore
    let v_rim : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [v_rim_geometry, @equipment_support.required(v_materials.val, "steel")],
    )
    @bridge.put(
      @equipment_support.required(v_rim, "rotation"),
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
      @equipment_support.required(v_rim, "position"),
      "x",
      @bridge.invoke(v_axial_point, [@bridge.value(0.5)]),
    )
    |> ignore
    @bridge.call(v_parent, "add", [v_rim]) |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_21069 = true
      while true {
        if first_21069 {
          first_21069 = false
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
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ) *
          @bridge.number(
            @bridge.add(
              @bridge.value(0.53),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.235)),
              ),
            ),
          ),
        )
        @bridge.invoke(v_disc.val, [
          v_parent,
          @bridge.value("frame"),
          @bridge.add(
            @equipment_support.required(
              @equipment_support.required(v_rim, "position"),
              "x",
            ),
            @bridge.value(0.036),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.54)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(0.54)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
          @bridge.value(0.062),
          @bridge.value(0.045),
          @bridge.value("x"),
        ])
        |> ignore
      }
    }
    for
      item_21231 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_21231
      @bridge.invoke(v_box.val, [
        v_parent,
        @bridge.value("frame"),
        @bridge.value(-@bridge.number(@bridge.value(0.7))),
        @bridge.value(-@bridge.number(@bridge.value(0.34))),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.37)),
        ),
        @bridge.value(0.76),
        @bridge.value(0.115),
        @bridge.value(0.105),
      ])
      |> ignore
      @bridge.invoke(v_span.val, [
        v_parent,
        @bridge.value("copper"),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.39))),
          @bridge.value(-@bridge.number(@bridge.value(0.3))),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.38)),
          ),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.7))),
          @bridge.value(-@bridge.number(@bridge.value(0.49))),
          @bridge.value(
            @bridge.number(v_side) * @bridge.number(@bridge.value(0.5)),
          ),
        ]),
        @bridge.value(0.037),
      ])
      |> ignore
    }
    return v_axial_point
  })
  v_lithography.val = @bridge.value(() => {
    let group_21453 : @bridge.V = @bridge.invoke(v_unit.val, [
      @bridge.value(7.1),
      @bridge.value(4.1),
      @bridge.value(3.92),
      v_scanner_cover.val,
    ])
    let v_root : @bridge.V = @equipment_support.required(group_21453, "root")
    let v_assembly : @bridge.V = @equipment_support.required(
      group_21453, "assembly",
    )
    let v_result : @bridge.V = @equipment_support.required(
      group_21453, "result",
    )
    let mut v_exposure_table : @bridge.V = @bridge.missing
    let mut v_exposure_sample : @bridge.V = @bridge.missing
    let mut v_measure_table : @bridge.V = @bridge.missing
    let mut v_fire_source : @bridge.V = @bridge.missing
    let mut v_image_sensor : @bridge.V = @bridge.missing
    let mut v_projection : @bridge.V = @bridge.missing
    let v_exposure_home : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.64)),
    )
    @bridge.invoke(v_cabinet.val, [
      v_root,
      @bridge.value(-@bridge.number(@bridge.value(2.78))),
      @bridge.value(1.01),
      @bridge.value(-@bridge.number(@bridge.value(0.91))),
      @bridge.value(0.78),
      @bridge.value(1.17),
      @bridge.value(0.72),
      @bridge.value("green"),
    ])
    |> ignore
    @bridge.invoke(v_cabinet.val, [
      v_root,
      @bridge.value(2.89),
      @bridge.value(1.02),
      @bridge.value(-@bridge.number(@bridge.value(0.89))),
      @bridge.value(0.64),
      @bridge.value(1.16),
      @bridge.value(0.7),
      @bridge.value("purple"),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_root,
      @bridge.value("steel"),
      @bridge.value(0.38),
      @bridge.value(1.38),
      @bridge.value(-@bridge.number(@bridge.value(1.37))),
      @bridge.value(3.48),
      @bridge.value(0.16),
      @bridge.value(0.35),
    ])
    |> ignore
    @bridge.invoke(v_line.val, [
      v_root,
      @bridge.value("cable"),
      @bridge.list([
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.9))),
          @bridge.value(0.49),
          @bridge.value(-@bridge.number(@bridge.value(1.2))),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(2.9))),
          @bridge.value(0.49),
          @bridge.value(0.6),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.21))),
          @bridge.value(0.49),
          @bridge.value(0.6),
        ]),
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1.21))),
          @bridge.value(1.22),
          @bridge.value(0.6),
        ]),
      ]),
    ])
    |> ignore
    let v_source_center : @bridge.V = @bridge.list([
      @bridge.value(-@bridge.number(@bridge.value(2.22))),
      @bridge.value(2.18),
      @bridge.value(-@bridge.number(@bridge.value(0.55))),
    ])
    let v_collector_center : @bridge.V = @bridge.list([
      @bridge.value(0.51),
      @bridge.value(-@bridge.number(@bridge.value(0.12))),
      @bridge.value(0.36),
    ])
    let group_21993 : @bridge.V = @bridge.list([
      @bridge.value(1.04),
      @bridge.value(0.6),
    ])
    let v_major : @bridge.V = @equipment_support.required(group_21993, "0")
    let v_minor : @bridge.V = @equipment_support.required(group_21993, "1")
    let v_focal_distance : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "sqrt",
      [
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_major) * @bridge.number(v_major)),
          ) -
          @bridge.number(
            @bridge.value(@bridge.number(v_minor) * @bridge.number(v_minor)),
          ),
        ),
      ],
    )
    let v_projection_center : @bridge.V = @bridge.list([
      @bridge.value(0.22),
      @bridge.value(2.54),
      @bridge.value(-@bridge.number(@bridge.value(0.23))),
    ])
    @bridge.invoke(v_assembly, [
      @bridge.value("锡滴光源与集光镜"),
      @bridge.value(
        "预脉冲把锡滴打扁，主脉冲产生等离子体。椭球镜把 EUV 汇到中间焦点，未击中的锡滴落入下方捕集器。",
      ),
      v_source_center,
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.7))),
        @bridge.value(0.4),
        @bridge.value(0.85),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.put(v_node, "name", @bridge.value("EUV source module assembly"))
        |> ignore
        let group_22297 : @bridge.V = v_collector_center
        let v_cx : @bridge.V = @equipment_support.required(group_22297, "0")
        let v_cy : @bridge.V = @equipment_support.required(group_22297, "1")
        let v_cz : @bridge.V = @equipment_support.required(group_22297, "2")
        let v_primary : @bridge.V = @bridge.list([
          @bridge.value(@bridge.number(v_cx) - @bridge.number(v_focal_distance)),
          v_cy,
          v_cz,
        ])
        let v_intermediate : @bridge.V = @bridge.list([
          @bridge.add(v_cx, v_focal_distance),
          v_cy,
          v_cz,
        ])
        let group_22434 : @bridge.V = v_primary
        let v_px : @bridge.V = @equipment_support.required(group_22434, "0")
        let v_py : @bridge.V = @equipment_support.required(group_22434, "1")
        let v_pz : @bridge.V = @equipment_support.required(group_22434, "2")
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("dark"),
          @bridge.value(0.03),
          @bridge.value(-@bridge.number(@bridge.value(0.72))),
          @bridge.value(0.21),
          @bridge.value(2.65),
          @bridge.value(0.17),
          @bridge.value(1.33),
        ])
        |> ignore
        @bridge.invoke(v_fasten.val, [
          v_node,
          @bridge.value(0.03),
          @bridge.value(-@bridge.number(@bridge.value(0.62))),
          @bridge.value(0.21),
          @bridge.value(2.44),
          @bridge.value(1.1),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(0.12),
          @bridge.value(-@bridge.number(@bridge.value(0.32))),
          @bridge.value(-@bridge.number(@bridge.value(0.42))),
          @bridge.value(2.22),
          @bridge.value(0.69),
          @bridge.value(0.1),
        ])
        |> ignore
        let v_collector : @bridge.V = @bridge.invoke(v_group.val, [
          v_node, v_cx, v_cy, v_cz,
        ])
        let v_reflect_at : @bridge.V = @bridge.invoke(v_collector_mirror.val, [
          v_collector, v_major, v_minor,
        ])
        @bridge.invoke(v_disc.val, [
          v_node,
          @bridge.value("steel"),
          v_px,
          @bridge.value(0.58),
          v_pz,
          @bridge.value(0.26),
          @bridge.value(0.23),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_node,
          @bridge.value("copper"),
          v_px,
          @bridge.value(0.412),
          v_pz,
          @bridge.value(0.158),
          @bridge.value(0.19),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_node,
          @bridge.value("dark"),
          v_px,
          @bridge.value(0.302),
          v_pz,
          @bridge.value(0.075),
          @bridge.value(0.057),
        ])
        |> ignore
        @bridge.invoke(v_line.val, [
          v_node,
          @bridge.value("copper"),
          @bridge.list([
            @bridge.list([v_px, @bridge.value(0.69), v_pz]),
            @bridge.list([v_px, @bridge.value(0.77), @bridge.value(0.14)]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_px) - @bridge.number(@bridge.value(0.53)),
              ),
              @bridge.value(0.77),
              @bridge.value(-@bridge.number(@bridge.value(0.23))),
            ]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_px) - @bridge.number(@bridge.value(0.53)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.44))),
              @bridge.value(-@bridge.number(@bridge.value(0.23))),
            ]),
          ]),
        ])
        |> ignore
        let v_catcher : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          v_px,
          @bridge.value(-@bridge.number(@bridge.value(0.54))),
          v_pz,
        ])
        @bridge.put(v_catcher, "name", @bridge.value("Tin droplet catcher"))
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_catcher,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.08))),
          @bridge.value(0),
          @bridge.value(0.28),
          @bridge.value(0.095),
        ])
        |> ignore
        let v_cup : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "CylinderGeometry",
              ),
              [
                @bridge.value(0.112),
                @bridge.value(0.105),
                @bridge.value(0.1),
                @bridge.value(28),
                @bridge.value(1),
                @bridge.value(true),
              ],
            ),
            @bridge.call(
              @equipment_support.required(v_materials.val, "steel"),
              "clone",
              [],
            ),
          ],
        )
        @bridge.put(
          @equipment_support.required(v_cup, "material"),
          "side",
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "DoubleSide",
          ),
        )
        |> ignore
        @bridge.call(v_catcher, "add", [v_cup]) |> ignore
        @bridge.invoke(v_line.val, [
          v_node,
          @bridge.value("cable"),
          @bridge.list([
            @bridge.list([
              v_px,
              @bridge.value(-@bridge.number(@bridge.value(0.59))),
              v_pz,
            ]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_px) - @bridge.number(@bridge.value(0.19)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.64))),
              @bridge.value(0.16),
            ]),
            @bridge.list([
              @bridge.value(
                @bridge.number(v_px) - @bridge.number(@bridge.value(0.32)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.62))),
              @bridge.value(-@bridge.number(@bridge.value(0.43))),
            ]),
          ]),
          @bridge.value(0.052),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(-@bridge.number(@bridge.value(1.04))),
          v_py,
          v_pz,
          @bridge.value(0.27),
          @bridge.value(0.35),
          @bridge.value("x"),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_node,
          @bridge.value("glass"),
          @bridge.value(-@bridge.number(@bridge.value(0.857))),
          v_py,
          v_pz,
          @bridge.value(0.14),
          @bridge.value(0.035),
          @bridge.value("x"),
        ])
        |> ignore
        let v_output : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "TorusGeometry",
              ),
              [
                @bridge.value(0.135),
                @bridge.value(0.033),
                @bridge.value(8),
                @bridge.value(30),
              ],
            ),
            @equipment_support.required(v_materials.val, "steel"),
          ],
        )
        @bridge.put(
          @equipment_support.required(v_output, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
        @bridge.call(
          @equipment_support.required(v_output, "position"),
          "set",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_intermediate]),
          ]),
        )
        |> ignore
        @bridge.put(
          v_output,
          "name",
          @bridge.value("EUV intermediate focus port"),
        )
        |> ignore
        @bridge.call(v_node, "add", [v_output]) |> ignore
        for
          item_23656 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_23656
          @bridge.invoke(v_box.val, [
            v_node,
            @bridge.value("steel"),
            @equipment_support.required(
              v_intermediate,
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value(
              @bridge.number(v_py) - @bridge.number(@bridge.value(0.16)),
            ),
            @bridge.add(
              v_pz,
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.17)),
              ),
            ),
            @bridge.value(0.13),
            @bridge.value(0.29),
            @bridge.value(0.056),
          ])
          |> ignore
        }
        let v_droplet : @bridge.V = @bridge.invoke(v_sphere.val, [
          v_node,
          @bridge.value("steel"),
          v_px,
          @bridge.value(0.28),
          v_pz,
          @bridge.value(0.086),
        ])
        @bridge.put(
          v_droplet,
          "name",
          @bridge.value("Tracked target tin droplet"),
        )
        |> ignore
        let v_bypass : @bridge.V = @bridge.invoke(v_sphere.val, [
          v_node,
          @bridge.value("steel"),
          v_px,
          @bridge.value(0.28),
          v_pz,
          @bridge.value(0.064),
        ])
        @bridge.put(v_bypass, "name", @bridge.value("Unstruck tin droplet"))
        |> ignore
        let v_plasma : @bridge.V = @bridge.invoke(
          v_sphere.val,
          @bridge.spread([
            @bridge.list([v_node]),
            @bridge.list([@bridge.value("pulse")]),
            @bridge.call(@bridge.global("Array"), "from", [v_primary]),
            @bridge.list([@bridge.value(0.119)]),
          ]),
        )
        @bridge.put(
          v_plasma,
          "name",
          @bridge.value("EUV plasma at primary focus"),
        )
        |> ignore
        let v_prepulse : @bridge.V = @bridge.invoke(v_span.val, [
          v_node,
          @bridge.value("laser"),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.845))),
            @bridge.add(v_py, @bridge.value(0.017)),
            v_pz,
          ]),
          @bridge.list([v_px, @bridge.add(v_py, @bridge.value(0.052)), v_pz]),
          @bridge.value(0.022),
        ])
        @bridge.put(v_prepulse, "name", @bridge.value("Tin shaping pre-pulse"))
        |> ignore
        let v_main_pulse : @bridge.V = @bridge.invoke(v_span.val, [
          v_node,
          @bridge.value("laser"),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.845))),
            v_py,
            v_pz,
          ]),
          v_primary,
          @bridge.value(0.039),
        ])
        @bridge.put(
          v_main_pulse,
          "name",
          @bridge.value("Tin exciting main pulse"),
        )
        |> ignore
        let v_rays : @bridge.V = @bridge.invoke(v_group.val, [v_node])
        @bridge.put(
          v_rays,
          "name",
          @bridge.value("Collector rays to intermediate focus"),
        )
        |> ignore
        for
          item_24393 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value(0.224),
                @bridge.value(-@bridge.number(@bridge.value(2.78))),
              ]),
              @bridge.list([
                @bridge.value(0.36),
                @bridge.value(-@bridge.number(@bridge.value(2.15))),
              ]),
              @bridge.list([
                @bridge.value(0.46),
                @bridge.value(-@bridge.number(@bridge.value(1.55))),
              ]),
              @bridge.list([
                @bridge.value(0.375),
                @bridge.value(-@bridge.number(@bridge.value(0.92))),
              ]),
              @bridge.list([
                @bridge.value(0.28),
                @bridge.value(-@bridge.number(@bridge.value(0.31))),
              ]),
            ]),
          ) {
          let group_24404 : @bridge.V = item_24393
          let v_radius : @bridge.V = @equipment_support.required(
            group_24404, "0",
          )
          let v_angle : @bridge.V = @equipment_support.required(
            group_24404, "1",
          )
          let v_reflection : @bridge.V = @bridge.list([
            @bridge.add(v_cx, @bridge.invoke(v_reflect_at, [v_radius])),
            @bridge.add(
              v_cy,
              @bridge.value(
                @bridge.number(v_radius) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                ),
              ),
            ),
            @bridge.add(
              v_cz,
              @bridge.value(
                @bridge.number(v_radius) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                ),
              ),
            ),
          ])
          @bridge.invoke(v_line.val, [
            v_rays,
            @bridge.value("light"),
            @bridge.list([v_primary, v_reflection, v_intermediate]),
            @bridge.value(0.021),
          ])
          |> ignore
        }
        let v_focus_glow : @bridge.V = @bridge.invoke(
          v_sphere.val,
          @bridge.spread([
            @bridge.list([v_rays]),
            @bridge.list([@bridge.value("pulse")]),
            @bridge.call(@bridge.global("Array"), "from", [v_intermediate]),
            @bridge.list([@bridge.value(0.066)]),
          ]),
        )
        @bridge.put(
          v_focus_glow,
          "name",
          @bridge.value("EUV at intermediate focus"),
        )
        |> ignore
        ({
          v_fire_source = @bridge.value((v_p : @bridge.V) => {
            let v_step : @bridge.V = @equipment_support.required(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "MathUtils",
              ),
              "smoothstep",
            )
            let v_flattened : @bridge.V = @bridge.invoke(v_step, [
              v_p,
              @bridge.value(0.29),
              @bridge.value(0.45),
            ])
            let v_drop_y : @bridge.V = @bridge.call(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "MathUtils",
              ),
              "lerp",
              [
                @bridge.value(0.275),
                @bridge.add(v_py, @bridge.value(0.052)),
                @bridge.call(@bridge.global("Math"), "min", [
                  @bridge.value(1),
                  @bridge.value(
                    @bridge.number(v_p) / @bridge.number(@bridge.value(0.31)),
                  ),
                ]),
              ],
            )
            @bridge.put(
              @equipment_support.required(v_droplet, "position"),
              "y",
              @bridge.value(
                @bridge.number(v_drop_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(0.052)) *
                    @bridge.number(
                      @bridge.invoke(v_step, [
                        v_p,
                        @bridge.value(0.31),
                        @bridge.value(0.54),
                      ]),
                    ),
                  ),
                ),
              ),
            )
            |> ignore
            @bridge.call(
              @equipment_support.required(v_droplet, "scale"),
              "set",
              [
                @bridge.value(
                  @bridge.number(@bridge.value(0.086)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(0.052)) *
                      @bridge.number(v_flattened),
                    ),
                  ),
                ),
                @bridge.add(
                  @bridge.value(0.086),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.096)) *
                    @bridge.number(v_flattened),
                  ),
                ),
                @bridge.add(
                  @bridge.value(0.086),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.096)) *
                    @bridge.number(v_flattened),
                  ),
                ),
              ],
            )
            |> ignore
            @bridge.put(
              v_droplet,
              "visible",
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.56), "<")),
            )
            |> ignore
            @bridge.put(
              v_prepulse,
              "visible",
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.29), ">=")),
                () => {
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.36), "<"))
                },
              ),
            )
            |> ignore
            @bridge.put(
              v_main_pulse,
              "visible",
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.53), ">=")),
                () => {
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.61), "<"))
                },
              ),
            )
            |> ignore
            @bridge.put(
              v_plasma,
              "visible",
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.56), ">=")),
                () => {
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.73), "<"))
                },
              ),
            )
            |> ignore
            @bridge.put(
              v_rays,
              "visible",
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.57), ">=")),
                () => {
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.71), "<"))
                },
              ),
            )
            |> ignore
            @bridge.call(
              @equipment_support.required(v_plasma, "scale"),
              "setScalar",
              [
                @bridge.add(
                  @bridge.value(0.105),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.14)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.invoke(v_step, [
                            v_p,
                            @bridge.value(0.56),
                            @bridge.value(0.63),
                          ]),
                        ) -
                        @bridge.number(
                          @bridge.invoke(v_step, [
                            v_p,
                            @bridge.value(0.66),
                            @bridge.value(0.73),
                          ]),
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            )
            |> ignore
            @bridge.put(
              v_bypass,
              "visible",
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_p, @bridge.value(0.74), ">=")),
                () => @bridge.value(@bridge.compare(v_p, @bridge.value(1), "<")),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_bypass, "position"),
              "y",
              @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "MathUtils",
                ),
                "lerp",
                [
                  @bridge.value(0.275),
                  @bridge.value(-@bridge.number(@bridge.value(0.57))),
                  @bridge.call(
                    @equipment_support.required(
                      @equipment_support.required(bindings, "Rend"),
                      "MathUtils",
                    ),
                    "clamp",
                    [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_p) -
                            @bridge.number(@bridge.value(0.74)),
                          ),
                        ) /
                        @bridge.number(@bridge.value(0.26)),
                      ),
                      @bridge.value(0),
                      @bridge.value(1),
                    ],
                  ),
                ],
              ),
            )
            |> ignore
            @bridge.missing
          })
          v_fire_source
        })
        |> ignore
        return @bridge.object([("run", v_fire_source)])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.68),
        @bridge.value(1.13),
        @bridge.value(5.53),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("反射掩模与六镜投影"),
      @bridge.value(
        "中间焦点经照明中继到反射掩模，再经六面镜投到晶圆。两台反向扫描，位移比为 4∶1。",
      ),
      v_projection_center,
      @bridge.list([
        @bridge.value(0.18),
        @bridge.value(0.69),
        @bridge.value(0.9),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        let v_relay : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_slit : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_beam : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_light_beam : Ref[@bridge.V] = Ref(@bridge.missing)
        v_light_beam.val = @bridge.value((v_enabled : @bridge.V) => {
          @bridge.put(
            v_beam.val,
            "visible",
            @bridge.put(
              v_relay.val,
              "visible",
              @bridge.put(v_slit.val, "visible", v_enabled),
            ),
          )
          |> ignore
          if @bridge.truth(v_enabled) {
            @bridge.invoke(v_fire_source, [@bridge.value(0.62)]) |> ignore
          }
          @bridge.missing
        })
        @bridge.put(
          v_node,
          "name",
          @bridge.value("EUV projection optics assembly"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("dark"),
          @bridge.value(-@bridge.number(@bridge.value(0.04))),
          @bridge.value(-@bridge.number(@bridge.value(0.25))),
          @bridge.value(-@bridge.number(@bridge.value(0.64))),
          @bridge.value(2.64),
          @bridge.value(2.07),
          @bridge.value(0.1),
        ])
        |> ignore
        for
          item_25808 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1.28))),
              @bridge.value(1.13),
            ]),
          ) {
          let v_x : @bridge.V = item_25808
          @bridge.invoke(v_box.val, [
            v_node,
            @bridge.value("frame"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.28))),
            @bridge.value(-@bridge.number(@bridge.value(0.59))),
            @bridge.value(0.106),
            @bridge.value(2.13),
            @bridge.value(0.13),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0.91),
          @bridge.value(-@bridge.number(@bridge.value(0.54))),
          @bridge.value(2.42),
          @bridge.value(0.105),
          @bridge.value(0.46),
        ])
        |> ignore
        let v_plane_z : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(0.19)),
        )
        let v_mask : @bridge.V = @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.6))),
          @bridge.value(0.73),
          v_plane_z,
        ])
        let v_mirrors : @bridge.V = @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1.06))),
            @bridge.value(-@bridge.number(@bridge.value(0.64))),
            @bridge.value(0.253),
            @bridge.value(1),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.59))),
            @bridge.value(0.015),
            @bridge.value(0.175),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          @bridge.list([
            @bridge.value(0.04),
            @bridge.value(-@bridge.number(@bridge.value(0.35))),
            @bridge.value(0.185),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          @bridge.list([
            @bridge.value(0.85),
            @bridge.value(-@bridge.number(@bridge.value(0.02))),
            @bridge.value(0.245),
            @bridge.value(1),
          ]),
          @bridge.list([
            @bridge.value(0.5),
            @bridge.value(-@bridge.number(@bridge.value(1.06))),
            @bridge.value(0.162),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.02))),
            @bridge.value(-@bridge.number(@bridge.value(0.69))),
            @bridge.value(0.225),
            @bridge.value(1),
          ]),
        ])
        let v_entrance : @bridge.V = @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.42))),
          @bridge.value(0.31),
          v_plane_z,
        ])
        let v_image : @bridge.V = @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.27))),
          @bridge.value(-@bridge.number(@bridge.value(1.192))),
          v_plane_z,
        ])
        let v_stops : @bridge.V = @bridge.list(
          @bridge.spread([
            @bridge.list([v_entrance]),
            @bridge.list([v_mask]),
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_mirrors, "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_26311 : @bridge.V = arg_0
                  let v_x : @bridge.V = @equipment_support.required(
                    group_26311, "0",
                  )
                  let v_y : @bridge.V = @equipment_support.required(
                    group_26311, "1",
                  )
                  @bridge.list([v_x, v_y, v_plane_z])
                }),
              ]),
            ]),
            @bridge.list([v_image]),
          ]),
        )
        let v_normal : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
        ])
        for
          item_26381 in @bridge.entries(@bridge.call(v_mirrors, "entries", [])) {
          let group_26392 : @bridge.V = item_26381
          let v_index : @bridge.V = @equipment_support.required(
            group_26392, "0",
          )
          let group_26399 : @bridge.V = @equipment_support.required(
            group_26392, "1",
          )
          let v_x : @bridge.V = @equipment_support.required(group_26399, "0")
          let v_y : @bridge.V = @equipment_support.required(group_26399, "1")
          let v_radius : @bridge.V = @equipment_support.required(
            group_26399, "2",
          )
          let v_curvature : @bridge.V = @equipment_support.required(
            group_26399, "3",
          )
          let v_vertex : @bridge.V = @bridge.invoke(v_vector.val, [
            v_x, v_y, v_plane_z,
          ])
          let v_incoming : @bridge.V = @equipment_shapes.dispatch_normalize(
            @bridge.call(@bridge.call(v_vertex, "clone", []), "sub", [
              @bridge.invoke(
                v_vector.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @equipment_support.required(
                      v_stops,
                      @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                    ),
                  ]),
                ]),
              ),
            ]),
            "normalize",
            [],
          )
          let v_outgoing : @bridge.V = @equipment_shapes.dispatch_normalize(
            @bridge.call(
              @bridge.invoke(
                v_vector.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @equipment_support.required(
                      v_stops,
                      @bridge.text(@bridge.add(v_index, @bridge.value(3))),
                    ),
                  ]),
                ]),
              ),
              "sub",
              [v_vertex],
            ),
            "normalize",
            [],
          )
          let v_mount : @bridge.V = @bridge.invoke(v_group.val, [
            v_node, v_x, v_y, v_plane_z,
          ])
          @bridge.put(
            v_mount,
            "name",
            @bridge.add(
              @bridge.value("Projection mirror M"),
              @bridge.add(v_index, @bridge.value(1)),
            ),
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_mount, "quaternion"),
            "setFromUnitVectors",
            [
              v_normal,
              @equipment_shapes.dispatch_normalize(
                @bridge.call(v_outgoing, "sub", [v_incoming]),
                "normalize",
                [],
              ),
            ],
          )
          |> ignore
          let v_profile : @bridge.V = @bridge.call(
            @bridge.global("Array"),
            "from",
            [
              @bridge.object([("length", @bridge.value(11))]),
              @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                let v_t : @bridge.V = @bridge.value(
                  @bridge.number(v_i) / @bridge.number(@bridge.value(10)),
                )
                return @bridge.construct(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "Vector2",
                  ),
                  [
                    @bridge.value(
                      @bridge.number(v_t) * @bridge.number(v_radius),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_curvature) *
                              @bridge.number(@bridge.value(0.05)),
                            ),
                          ) *
                          @bridge.number(v_t),
                        ),
                      ) *
                      @bridge.number(v_t),
                    ),
                  ],
                )
              }),
            ],
          )
          @bridge.call(v_profile, "push", [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Vector2",
              ),
              [
                v_radius,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_curvature) *
                      @bridge.number(@bridge.value(0.05)),
                    ),
                  ) -
                  @bridge.number(@bridge.value(0.037)),
                ),
              ],
            ),
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Vector2",
              ),
              [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(0.037))),
              ],
            ),
          ])
          |> ignore
          @bridge.call(v_mount, "add", [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Mesh",
              ),
              [
                @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
                  @equipment_support.required(bindings, "Rend"),
                  @bridge.call(v_profile, "reverse", []),
                  @bridge.value(32),
                ]),
                @equipment_support.required(v_materials.val, "mirror"),
              ],
            ),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_mount,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.086))),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_radius) * @bridge.number(@bridge.value(1.61)),
            ),
            @bridge.value(0.088),
          ])
          |> ignore
          for
            item_27215 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value(1),
              ]),
            ) {
            let v_side : @bridge.V = item_27215
            @bridge.invoke(v_box.val, [
              v_mount,
              @bridge.value("frame"),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_side) * @bridge.number(v_radius),
                  ),
                ) *
                @bridge.number(@bridge.value(0.72)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.1))),
              @bridge.value(0),
              @bridge.value(0.073),
              @bridge.value(0.087),
              @bridge.value(0.27),
            ])
            |> ignore
            @bridge.invoke(v_disc.val, [
              v_mount,
              @bridge.value("steel"),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_side) * @bridge.number(v_radius),
                  ),
                ) *
                @bridge.number(@bridge.value(0.75)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.052))),
              @bridge.value(0.109),
              @bridge.value(0.041),
              @bridge.value(0.039),
            ])
            |> ignore
          }
          @bridge.invoke(v_span.val, [
            v_node,
            @bridge.value("frame"),
            @bridge.list([
              v_x,
              v_y,
              @bridge.value(-@bridge.number(@bridge.value(0.592))),
            ]),
            @bridge.list([
              v_x,
              v_y,
              @bridge.value(
                @bridge.number(v_plane_z) - @bridge.number(@bridge.value(0.13)),
              ),
            ]),
            @bridge.value(0.1),
          ])
          |> ignore
        }
        let v_reticle : @bridge.V = @bridge.invoke(
          v_group.val,
          @bridge.spread([
            @bridge.list([v_node]),
            @bridge.call(@bridge.global("Array"), "from", [v_mask]),
          ]),
        )
        @bridge.put(
          v_reticle,
          "name",
          @bridge.value("Reflective reticle stage"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_reticle,
          @bridge.value("dark"),
          @bridge.value(0),
          @bridge.value(0.103),
          @bridge.value(0),
          @bridge.value(0.6),
          @bridge.value(0.147),
          @bridge.value(0.41),
        ])
        |> ignore
        let v_blank : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_scanner_wafer_diameter.val) *
              @bridge.number(@bridge.value(152.4)),
            ),
          ) /
          @bridge.number(@bridge.value(300)),
        )
        let v_thickness : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_scanner_wafer_diameter.val) *
              @bridge.number(@bridge.value(6.35)),
            ),
          ) /
          @bridge.number(@bridge.value(300)),
        )
        @bridge.put(
          @bridge.invoke(v_box.val, [
            v_reticle,
            @bridge.value("mirror"),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_thickness) / @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(0),
            v_blank,
            v_thickness,
            v_blank,
          ]),
          "name",
          @bridge.value("Scanner six-inch reflective mask blank"),
        )
        |> ignore
        @bridge.invoke(v_field_outline.val, [
          v_reticle,
          @bridge.value("Scanner 4× reticle exposure envelope"),
          @bridge.value("steel"),
          @bridge.call(v_scanner_field.val, "map", [
            @bridge.value((v_size : @bridge.V) => {
              @bridge.value(
                @bridge.number(@bridge.value(4)) * @bridge.number(v_size),
              )
            }),
          ]),
          @bridge.value(-@bridge.number(@bridge.value(0.003))),
          @bridge.value(0.004),
        ])
        |> ignore
        {
          let mut v_i : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.value(3)),
          )
          let mut first_27998 = true
          while true {
            if first_27998 {
              first_27998 = false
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
                @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<=")),
              ) {
              break
            }
            @bridge.invoke(v_box.val, [
              v_reticle,
              @bridge.value("purple"),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.054)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.003))),
              @bridge.value(0),
              @bridge.value(0.016),
              @bridge.value(0.006),
              @bridge.value(0.21),
            ])
            |> ignore
          }
        }
        let v_marks : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.11))),
              @bridge.value(0.074),
            ]),
            @bridge.list([@bridge.value(0.086), @bridge.value(0.063)]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.038))),
              @bridge.value(-@bridge.number(@bridge.value(0.075))),
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
              let group_28137 : @bridge.V = arg_0
              let v_x : @bridge.V = @equipment_support.required(
                group_28137, "0",
              )
              let v_z : @bridge.V = @equipment_support.required(
                group_28137, "1",
              )
              let v_mark : @bridge.V = @bridge.invoke(v_box.val, [
                v_reticle,
                @bridge.value("warm"),
                v_x,
                @bridge.value(-@bridge.number(@bridge.value(0.012))),
                v_z,
                @bridge.value(0.031),
                @bridge.value(0.011),
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_i, @bridge.value(2))),
                  ) {
                  @bridge.value(0.064)
                } else {
                  @bridge.value(0.027)
                },
              ])
              @bridge.put(
                v_mark,
                "name",
                @bridge.value("EUV reticle test mark " + @bridge.text(v_i) + ""),
              )
              |> ignore
              return v_mark
            }),
          ],
        )
        let v_illuminator : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "TorusGeometry",
              ),
              [
                @bridge.value(0.064),
                @bridge.value(0.015),
                @bridge.value(8),
                @bridge.value(28),
              ],
            ),
            @equipment_support.required(v_materials.val, "steel"),
          ],
        )
        @bridge.put(
          v_illuminator,
          "name",
          @bridge.value("Bored EUV illumination port"),
        )
        |> ignore
        @bridge.call(
          @equipment_support.required(v_illuminator, "position"),
          "set",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_entrance]),
          ]),
        )
        |> ignore
        @bridge.call(
          @equipment_support.required(v_illuminator, "quaternion"),
          "setFromUnitVectors",
          [
            @bridge.invoke(v_vector.val, [
              @bridge.value(0),
              @bridge.value(0),
              @bridge.value(1),
            ]),
            @equipment_shapes.dispatch_normalize(
              @bridge.call(
                @bridge.invoke(
                  v_vector.val,
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_mask]),
                  ]),
                ),
                "sub",
                [
                  @bridge.invoke(
                    v_vector.val,
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_entrance]),
                    ]),
                  ),
                ],
              ),
              "normalize",
              [],
            ),
          ],
        )
        |> ignore
        @bridge.call(v_node, "add", [v_illuminator]) |> ignore
        let v_intermediate : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.invoke(
                v_vector.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    v_source_center,
                  ]),
                ]),
              ),
              "add",
              [
                @bridge.invoke(
                  v_vector.val,
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      v_collector_center,
                    ]),
                  ]),
                ),
              ],
            ),
            "add",
            [
              @bridge.invoke(v_vector.val, [
                v_focal_distance,
                @bridge.value(0),
                @bridge.value(0),
              ]),
            ],
          ),
          "sub",
          [
            @bridge.invoke(
              v_vector.val,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  v_projection_center,
                ]),
              ]),
            ),
          ],
        )
        let v_relay_points : @bridge.V = @bridge.list([
          @bridge.call(v_intermediate, "toArray", []),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.84))),
            @bridge.value(-@bridge.number(@bridge.value(0.48))),
            @bridge.value(0.13),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.73))),
            @bridge.value(0.32),
            @bridge.value(0.13),
          ]),
          v_entrance,
        ])
        v_relay.val = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        @bridge.put(
          v_relay.val,
          "name",
          @bridge.value("Intermediate focus to illuminator"),
        )
        |> ignore
        @bridge.invoke(v_line.val, [
          v_relay.val,
          @bridge.value("light"),
          v_relay_points,
          @bridge.value(0.022),
        ])
        |> ignore
        for
          item_29014 in @bridge.entries(
            @bridge.list([@bridge.value(1), @bridge.value(2)]),
          ) {
          let v_i : @bridge.V = item_29014
          let v_focus : @bridge.V = @bridge.invoke(
            v_vector.val,
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @equipment_support.required(v_relay_points, @bridge.text(v_i)),
              ]),
            ]),
          )
          let v_incoming : @bridge.V = @equipment_shapes.dispatch_normalize(
            @bridge.call(@bridge.call(v_focus, "clone", []), "sub", [
              @bridge.invoke(
                v_vector.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @equipment_support.required(
                      v_relay_points,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                  ]),
                ]),
              ),
            ]),
            "normalize",
            [],
          )
          let v_outgoing : @bridge.V = @equipment_shapes.dispatch_normalize(
            @bridge.call(
              @bridge.invoke(
                v_vector.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @equipment_support.required(
                      v_relay_points,
                      @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                    ),
                  ]),
                ]),
              ),
              "sub",
              [v_focus],
            ),
            "normalize",
            [],
          )
          let v_reflector : @bridge.V = @bridge.invoke(
            v_disc.val,
            @bridge.spread([
              @bridge.list([v_relay.val]),
              @bridge.list([@bridge.value("mirror")]),
              @bridge.call(@bridge.global("Array"), "from", [
                @equipment_support.required(v_relay_points, @bridge.text(v_i)),
              ]),
              @bridge.list([@bridge.value(0.156)]),
              @bridge.list([@bridge.value(0.023)]),
            ]),
          )
          @bridge.call(
            @equipment_support.required(v_reflector, "quaternion"),
            "setFromUnitVectors",
            [
              v_normal,
              @equipment_shapes.dispatch_normalize(
                @bridge.call(v_outgoing, "sub", [v_incoming]),
                "normalize",
                [],
              ),
            ],
          )
          |> ignore
        }
        let v_input : @bridge.V = @equipment_shapes.dispatch_normalize(
          @bridge.call(
            @bridge.invoke(
              v_vector.val,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_entrance]),
              ]),
            ),
            "sub",
            [
              @bridge.invoke(
                v_vector.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @equipment_support.required(
                      v_relay_points,
                      @bridge.text(@bridge.value(2)),
                    ),
                  ]),
                ]),
              ),
            ],
          ),
          "normalize",
          [],
        )
        let v_output : @bridge.V = @equipment_shapes.dispatch_normalize(
          @bridge.call(
            @bridge.invoke(
              v_vector.val,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_mask]),
              ]),
            ),
            "sub",
            [
              @bridge.invoke(
                v_vector.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_entrance]),
                ]),
              ),
            ],
          ),
          "normalize",
          [],
        )
        let v_injection_mirror : @bridge.V = @bridge.invoke(
          v_disc.val,
          @bridge.spread([
            @bridge.list([v_relay.val]),
            @bridge.list([@bridge.value("mirror")]),
            @bridge.call(@bridge.global("Array"), "from", [v_entrance]),
            @bridge.list([@bridge.value(0.087)]),
            @bridge.list([@bridge.value(0.013)]),
          ]),
        )
        @bridge.call(
          @equipment_support.required(v_injection_mirror, "quaternion"),
          "setFromUnitVectors",
          [
            v_normal,
            @equipment_shapes.dispatch_normalize(
              @bridge.call(v_output, "sub", [v_input]),
              "normalize",
              [],
            ),
          ],
        )
        |> ignore
        let v_half_arc : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "asin",
          [
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  v_scanner_field.val,
                  @bridge.text(@bridge.value(1)),
                ),
              ) /
              @bridge.number(@bridge.value(0.612)),
            ),
          ],
        )
        v_slit.val = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "RingGeometry",
              ),
              [
                @bridge.value(0.294),
                @bridge.value(0.306),
                @bridge.value(24),
                @bridge.value(1),
                @bridge.value(-@bridge.number(v_half_arc)),
                @bridge.value(
                  @bridge.number(@bridge.value(2)) * @bridge.number(v_half_arc),
                ),
              ],
            ),
            @equipment_support.required(v_materials.val, "light"),
          ],
        )
        @bridge.put(
          @equipment_support.required(v_slit.val, "rotation"),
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
        @bridge.call(
          @equipment_support.required(v_slit.val, "position"),
          "set",
          [
            @bridge.value(
              @bridge.number(
                @equipment_support.required(
                  v_image,
                  @bridge.text(@bridge.value(0)),
                ),
              ) -
              @bridge.number(@bridge.value(0.3)),
            ),
            @bridge.add(
              @equipment_support.required(
                v_image,
                @bridge.text(@bridge.value(1)),
              ),
              @bridge.value(0.001),
            ),
            @equipment_support.required(v_image, @bridge.text(@bridge.value(2))),
          ],
        )
        |> ignore
        @bridge.put(
          v_slit.val,
          "name",
          @bridge.value("Arcuate wafer exposure slit"),
        )
        |> ignore
        @bridge.call(v_node, "add", [v_slit.val]) |> ignore
        v_beam.val = @bridge.invoke(v_group.val, [v_node])
        @bridge.put(
          v_beam.val,
          "name",
          @bridge.value("Six-mirror exposure path"),
        )
        |> ignore
        @bridge.invoke(v_line.val, [
          v_beam.val,
          @bridge.value("light"),
          v_stops,
          @bridge.value(0.024),
        ])
        |> ignore
        let v_trace : @bridge.V = @bridge.invoke(v_sphere.val, [
          v_node,
          @bridge.value("pulse"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.058),
        ])
        ({
          v_projection = @bridge.object([
            ("marks", v_marks),
            ("beam", v_beam.val),
            ("lightBeam", v_light_beam.val),
            ("reticle", v_reticle),
            ("node", v_node),
            (
              "maskHome",
              @bridge.invoke(
                v_vector.val,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_mask]),
                ]),
              ),
            ),
          ])
          v_projection
        })
        |> ignore
        return @bridge.object([
          (
            "mount",
            @bridge.value((
              _v__ : @bridge.V,
              v_selected : @bridge.V,
              v_mode : @bridge.V,
            ) => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @equipment_support.required(v_reticle, "parent"),
                      v_node,
                    ),
                  ),
                ) {
                @bridge.call(v_node, "add", [v_reticle]) |> ignore
              }
              @bridge.call(
                @equipment_support.required(v_reticle, "position"),
                "set",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_mask]),
                ]),
              )
              |> ignore
              @bridge.put(
                v_image_sensor,
                "visible",
                @bridge.and_then(v_selected, () => {
                  @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                }),
              )
              |> ignore
              @bridge.put(
                v_exposure_sample,
                "visible",
                @bridge.value(
                  !@bridge.truth(
                    @equipment_support.required(v_image_sensor, "visible"),
                  ),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              let v_scan : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) *
                    @bridge.number(
                      @equipment_support.required(
                        v_scanner_field.val,
                        @bridge.text(@bridge.value(0)),
                      ),
                    ),
                  ),
                ) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sin", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(2)) *
                          @bridge.number(
                            @equipment_support.required(
                              @bridge.global("Math"),
                              "PI",
                            ),
                          ),
                        ),
                      ) *
                      @bridge.number(v_p),
                    ),
                  ]),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_reticle, "position"),
                "x",
                @bridge.add(
                  @equipment_support.required(
                    v_mask,
                    @bridge.text(@bridge.value(0)),
                  ),
                  v_scan,
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_exposure_table, "position"),
                "x",
                @bridge.value(
                  @bridge.number(v_exposure_home) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_scan) / @bridge.number(@bridge.value(4)),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.invoke(v_light_beam.val, [
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.08), ">")),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.88), "<"),
                    )
                  },
                ),
              ])
              |> ignore
              @bridge.put(
                v_trace,
                "visible",
                @equipment_support.required(v_beam.val, "visible"),
              )
              |> ignore
              let v_travel : @bridge.V = @bridge.value(
                @bridge.number(v_p) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(v_stops, "length"),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
              )
              let v_index : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "min",
                [
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(v_stops, "length"),
                    ) -
                    @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.call(@bridge.global("Math"), "floor", [v_travel]),
                ],
              )
              @bridge.call(
                @equipment_support.required(v_trace, "position"),
                "copy",
                [
                  @bridge.call(
                    @bridge.invoke(
                      v_vector.val,
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @equipment_support.required(
                            v_stops,
                            @bridge.text(v_index),
                          ),
                        ]),
                      ]),
                    ),
                    "lerp",
                    [
                      @bridge.invoke(
                        v_vector.val,
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            @equipment_support.required(
                              v_stops,
                              @bridge.text(
                                @bridge.add(v_index, @bridge.value(1)),
                              ),
                            ),
                          ]),
                        ]),
                      ),
                      @bridge.value(
                        @bridge.number(v_travel) - @bridge.number(v_index),
                      ),
                    ],
                  ),
                ],
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.23),
        @bridge.value(1.34),
        @bridge.value(7.16),
      ]),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.51))),
        @bridge.value(2.12),
        @bridge.value(-@bridge.number(@bridge.value(0.08))),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("曝光与量测双台"),
      @bridge.value(
        "一台曝光，另一台量测。完成后两台沿不同路径交换工位，上层短行程台负责微调。",
      ),
      @bridge.list([
        @bridge.value(0.59),
        @bridge.value(0.97),
        @bridge.value(0.07),
      ]),
      @bridge.list([@bridge.value(0.3), @bridge.value(0), @bridge.value(1.45)]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.put(
          v_node,
          "name",
          @bridge.value("EUV dual wafer stage assembly"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
          @bridge.value(0),
          @bridge.value(3.06),
          @bridge.value(0.18),
          @bridge.value(2.53),
        ])
        |> ignore
        let v_exposure : @bridge.V = @bridge.invoke(v_euv_wafer_table.val, [
          v_node,
          v_exposure_home,
          @bridge.value(-@bridge.number(@bridge.value(0.49))),
          @bridge.value("Projection wafer stage"),
        ])
        ({
          v_exposure_table = @equipment_support.required(v_exposure, "carrier")
          v_exposure_table
        })
        |> ignore
        ({
          v_exposure_sample = @equipment_support.required(v_exposure, "sample")
          v_exposure_sample
        })
        |> ignore
        ({
          v_measure_table = @bridge.invoke(v_euv_wafer_table.val, [
            v_node,
            @bridge.value(0.54),
            @bridge.value(0.49),
            @bridge.value("Measurement wafer stage"),
          ])
          v_measure_table
        })
        |> ignore
        ({
          v_image_sensor = @bridge.invoke(v_group.val, [
            @equipment_support.required(v_exposure, "fine"),
            @bridge.value(0),
            @bridge.value(0.128),
            @bridge.value(0),
          ])
          v_image_sensor
        })
        |> ignore
        @bridge.put(
          v_image_sensor,
          "name",
          @bridge.value("EUV transmission image sensor datum"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_image_sensor,
          @bridge.value("circuit"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.025))),
          @bridge.value(0),
          @bridge.value(0.31),
          @bridge.value(0.038),
          @bridge.value(0.24),
        ])
        |> ignore
        for
          item_31852 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.094))),
              @bridge.value(-@bridge.number(@bridge.value(0.038))),
              @bridge.value(0.038),
              @bridge.value(0.094),
            ]),
          ) {
          let v_x : @bridge.V = item_31852
          @bridge.invoke(v_box.val, [
            v_image_sensor,
            @bridge.value("steel"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.006))),
            @bridge.value(0),
            @bridge.value(0.042),
            @bridge.value(0.012),
            @bridge.value(0.205),
          ])
          |> ignore
        }
        for
          item_31948 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.105))),
              @bridge.value(0.105),
            ]),
          ) {
          let v_z : @bridge.V = item_31948
          @bridge.invoke(v_box.val, [
            v_image_sensor,
            @bridge.value("warm"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.006))),
            v_z,
            @bridge.value(0.27),
            @bridge.value(0.012),
            @bridge.value(0.016),
          ])
          |> ignore
        }
        @bridge.invoke(v_disc.val, [
          v_image_sensor,
          @bridge.value("glass"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.012))),
          @bridge.value(0),
          @bridge.value(0.032),
          @bridge.value(0.022),
        ])
        |> ignore
        let v_stator : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "InstancedMesh",
          ),
          [
            @equipment_support.required(v_shapes.val, "box"),
            @equipment_support.required(v_materials.val, "warm"),
            @bridge.value(64),
          ],
        )
        @bridge.put(v_stator, "name", @bridge.value("Fixed long-stroke stator"))
        |> ignore
        let v_pose : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Object3D",
          ),
          [],
        )
        @bridge.call(@equipment_support.required(v_pose, "scale"), "set", [
          @bridge.value(0.118),
          @bridge.value(0.025),
          @bridge.value(0.153),
        ])
        |> ignore
        for
          item_32275 in @bridge.entries(
            @bridge.call(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.92))),
                @bridge.value(-@bridge.number(@bridge.value(0.31))),
                @bridge.value(0.31),
                @bridge.value(0.92),
              ]),
              "entries",
              [],
            ),
          ) {
          let group_32286 : @bridge.V = item_32275
          let v_lane : @bridge.V = @equipment_support.required(group_32286, "0")
          let v_z : @bridge.V = @equipment_support.required(group_32286, "1")
          @bridge.invoke(v_box.val, [
            v_node,
            @bridge.value("dark"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.075))),
            v_z,
            @bridge.value(2.79),
            @bridge.value(0.11),
            @bridge.value(0.57),
          ])
          |> ignore
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_32384 = true
          while true {
            if first_32384 {
              first_32384 = false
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
                @bridge.value(@bridge.compare(v_i, @bridge.value(16), "<")),
              ) {
              break
            }
            @bridge.call(
              @equipment_support.required(v_pose, "position"),
              "set",
              [
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) - @bridge.number(@bridge.value(7.5)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.164)),
                ),
                @bridge.value(-@bridge.number(@bridge.value(0.025))),
                v_z,
              ],
            )
            |> ignore
            @bridge.call(v_pose, "updateMatrix", []) |> ignore
            @bridge.call(v_stator, "setMatrixAt", [
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_lane) * @bridge.number(@bridge.value(16)),
                ),
                v_i,
              ),
              @equipment_support.required(v_pose, "matrix"),
            ])
            |> ignore
          }
        }
        for
          item_32556 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1.19))),
              @bridge.value(1.19),
            ]),
          ) {
          let v_z : @bridge.V = item_32556
          @bridge.invoke(v_encoder_scale.val, [
            v_node,
            @bridge.value(0),
            @bridge.value(0.025),
            v_z,
            @bridge.value(2.79),
          ])
          |> ignore
        }
        @bridge.call(v_node, "add", [v_stator]) |> ignore
        for
          item_32646 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.64))),
                @bridge.value(-@bridge.number(@bridge.value(0.49))),
                @bridge.value("exposure"),
              ]),
              @bridge.list([
                @bridge.value(0.54),
                @bridge.value(0.49),
                @bridge.value("measurement"),
              ]),
            ]),
          ) {
          let group_32657 : @bridge.V = item_32646
          let v_x : @bridge.V = @equipment_support.required(group_32657, "0")
          let v_z : @bridge.V = @equipment_support.required(group_32657, "1")
          let v_name : @bridge.V = @equipment_support.required(group_32657, "2")
          let v_home : @bridge.V = @bridge.invoke(v_group.val, [
            v_node,
            v_x,
            @bridge.value(0.08),
            v_z,
          ])
          @bridge.put(
            v_home,
            "name",
            @bridge.add(
              @bridge.add(@bridge.value("EUV "), v_name),
              @bridge.value(" home datum"),
            ),
          )
          |> ignore
          for
            item_32814 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.53))),
                @bridge.value(0.53),
              ]),
            ) {
            let v_offset : @bridge.V = item_32814
            @bridge.invoke(v_box.val, [
              v_home,
              @bridge.value("warm"),
              v_offset,
              @bridge.value(-@bridge.number(@bridge.value(0.038))),
              @bridge.value(0),
              @bridge.value(0.047),
              @bridge.value(0.025),
              @bridge.value(0.21),
            ])
            |> ignore
          }
        }
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("glass"),
          @bridge.value(0.13),
          @bridge.value(0.49),
          @bridge.value(0.16),
          @bridge.value(0.22),
          @bridge.value(0.19),
          @bridge.value(0.2),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(0.13),
          @bridge.value(0.21),
          @bridge.value(0.13),
          @bridge.value(0.085),
          @bridge.value(0.58),
          @bridge.value(0.1),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("warm"),
          @bridge.value(-@bridge.number(@bridge.value(0.22))),
          @bridge.value(0.76),
          @bridge.value(-@bridge.number(@bridge.value(0.49))),
          @bridge.value(0.077),
          @bridge.value(0.06),
          @bridge.value(0.67),
        ])
        |> ignore
        return @bridge.object([
          (
            "mount",
            @bridge.value((v_p : @bridge.V) => {
              @bridge.put(
                @equipment_support.required(
                  @equipment_support.required(v_exposure, "fine"),
                  "position",
                ),
                "y",
                @bridge.put(
                  @equipment_support.required(
                    @equipment_support.required(v_measure_table, "fine"),
                    "position",
                  ),
                  "y",
                  @bridge.add(
                    @bridge.value(0.17),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.24)) *
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(1)) - @bridge.number(v_p),
                        ),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              let group_33193 : @bridge.V = @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "MathUtils",
              )
              let v_step : @bridge.V = @equipment_support.required(
                group_33193, "smoothstep",
              )
              let v_scanning : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(1)) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.29),
                    @bridge.value(0.39),
                  ]),
                ),
              )
              let v_coarse : @bridge.V = @bridge.value(
                @bridge.number(v_scanning) *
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
              let v_fine : @bridge.V = @bridge.value(
                @bridge.number(v_scanning) *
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
                      @bridge.number(@bridge.value(6)),
                    ),
                  ]),
                ),
              )
              let v_angle : @bridge.V = @bridge.value(
                @bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ) *
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.4),
                    @bridge.value(0.88),
                  ]),
                ),
              )
              let v_x : @bridge.V = @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.value(0.59))),
                  ) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                  ),
                ),
                @bridge.value(
                  @bridge.number(@bridge.value(0.49)) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                  ),
                ),
              )
              let v_z : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(-@bridge.number(@bridge.value(0.59))),
                    ) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                    ),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(0.49)) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                    ),
                  ),
                ),
              )
              @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(v_exposure, "carrier"),
                  "position",
                ),
                "set",
                [
                  @bridge.add(
                    @bridge.add(
                      @bridge.value(-@bridge.number(@bridge.value(0.05))),
                      v_x,
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.43)) *
                      @bridge.number(v_coarse),
                    ),
                  ),
                  @bridge.value(0.08),
                  v_z,
                ],
              )
              |> ignore
              @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(v_measure_table, "carrier"),
                  "position",
                ),
                "set",
                [
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(-@bridge.number(@bridge.value(0.05))),
                      ) -
                      @bridge.number(v_x),
                    ),
                    @bridge.value(
                      @bridge.number(@bridge.value(0.25)) *
                      @bridge.number(v_coarse),
                    ),
                  ),
                  @bridge.value(0.08),
                  @bridge.value(-@bridge.number(v_z)),
                ],
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(
                  @equipment_support.required(v_exposure, "fine"),
                  "position",
                ),
                "x",
                @bridge.value(
                  @bridge.number(@bridge.value(0.04)) * @bridge.number(v_fine),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(
                  @equipment_support.required(v_exposure, "fine"),
                  "rotation",
                ),
                "z",
                @bridge.value(
                  @bridge.number(@bridge.value(0.032)) * @bridge.number(v_fine),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(
                  @equipment_support.required(v_measure_table, "fine"),
                  "position",
                ),
                "z",
                @bridge.value(
                  @bridge.number(@bridge.value(0.043)) * @bridge.number(v_fine),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(
                  @equipment_support.required(v_measure_table, "fine"),
                  "rotation",
                ),
                "x",
                @bridge.value(
                  @bridge.number(@bridge.value(0.032)) * @bridge.number(v_fine),
                ),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.57),
        @bridge.value(3.27),
        @bridge.value(5.5),
      ]),
      @bridge.list([
        @bridge.value(0.59),
        @bridge.value(1.09),
        @bridge.value(0.08),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("真空晶圆交接"),
      @bridge.value(
        "外闸关闭后抽空。压差进入量规范围才开内闸，升降销接片，叉臂退出后晶圆落在陶瓷吸盘上。",
      ),
      @bridge.list([
        @bridge.value(2.43),
        @bridge.value(1.65),
        @bridge.value(0.56),
      ]),
      @bridge.list([
        @bridge.value(0.38),
        @bridge.value(0.46),
        @bridge.value(0.82),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.put(
          v_node,
          "name",
          @bridge.value("EUV vacuum load-lock assembly"),
        )
        |> ignore
        let v_table : @bridge.V = v_measure_table
        let v_dock : @bridge.V = @bridge.call(v_node, "worldToLocal", [
          @bridge.call(
            @equipment_support.required(v_table, "fine"),
            "localToWorld",
            [
              @bridge.invoke(v_vector.val, [
                @bridge.value(0),
                @equipment_support.required(v_table, "seat"),
                @bridge.value(0),
              ]),
            ],
          ),
        ])
        let group_34217 : @bridge.V = @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "MathUtils",
        )
        let v_step : @bridge.V = @equipment_support.required(
          group_34217, "smoothstep",
        )
        let v_lerp : @bridge.V = @equipment_support.required(
          group_34217, "lerp",
        )
        let v_carry : @bridge.V = @bridge.value(0.095)
        let v_parked : @bridge.V = @bridge.value(0.28)
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("dark"),
          @bridge.value(0.18),
          @bridge.value(-@bridge.number(@bridge.value(0.67))),
          @bridge.value(0),
          @bridge.value(1.14),
          @bridge.value(0.14),
          @bridge.value(1.29),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(0.14),
          @bridge.value(-@bridge.number(@bridge.value(0.36))),
          @bridge.value(-@bridge.number(@bridge.value(0.59))),
          @bridge.value(1.19),
          @bridge.value(0.57),
          @bridge.value(0.12),
        ])
        |> ignore
        @bridge.invoke(v_flange.val, [
          v_node,
          @bridge.value(0.26),
          @bridge.value(-@bridge.number(@bridge.value(0.25))),
          @bridge.value(-@bridge.number(@bridge.value(0.54))),
          @bridge.value(0.33),
          @bridge.value("z"),
        ])
        |> ignore
        for
          item_34447 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_34447
          @bridge.invoke(v_box.val, [
            v_node,
            @bridge.value("frame"),
            @bridge.value(-@bridge.number(@bridge.value(0.36))),
            @bridge.value(-@bridge.number(@bridge.value(0.034))),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.451)),
            ),
            @bridge.value(0.135),
            @bridge.value(1.02),
            @bridge.value(0.095),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("steel"),
          @bridge.value(-@bridge.number(@bridge.value(0.36))),
          @bridge.value(-@bridge.number(@bridge.value(0.449))),
          @bridge.value(0),
          @bridge.value(0.14),
          @bridge.value(0.095),
          @bridge.value(0.91),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(-@bridge.number(@bridge.value(0.36))),
          @bridge.value(0.475),
          @bridge.value(0),
          @bridge.value(0.12),
          @bridge.value(0.097),
          @bridge.value(0.96),
        ])
        |> ignore
        let v_gate : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(-@bridge.number(@bridge.value(0.36))),
          @bridge.value(-@bridge.number(@bridge.value(0.245))),
          @bridge.value(0),
        ])
        @bridge.put(
          v_gate,
          "name",
          @bridge.value("EUV wafer transfer slit valve"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_gate,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.08),
          @bridge.value(0.35),
          @bridge.value(0.83),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_gate,
          @bridge.value("dark"),
          @bridge.value(-@bridge.number(@bridge.value(0.047))),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.031),
          @bridge.value(0.3),
          @bridge.value(0.76),
        ])
        |> ignore
        let v_outer : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0.94),
          @bridge.value(-@bridge.number(@bridge.value(0.245))),
          @bridge.value(0),
        ])
        @bridge.put(
          v_outer,
          "name",
          @bridge.value("EUV atmospheric slit valve"),
        )
        |> ignore
        for
          item_34898 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.455))),
              @bridge.value(0.455),
            ]),
          ) {
          let v_z : @bridge.V = item_34898
          @bridge.invoke(v_box.val, [
            v_node,
            @bridge.value("frame"),
            @bridge.value(0.94),
            @bridge.value(-@bridge.number(@bridge.value(0.034))),
            v_z,
            @bridge.value(0.129),
            @bridge.value(1.02),
            @bridge.value(0.095),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_outer,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.1),
          @bridge.value(0.35),
          @bridge.value(0.83),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_outer,
          @bridge.value("dark"),
          @bridge.value(-@bridge.number(@bridge.value(0.053))),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.021),
          @bridge.value(0.3),
          @bridge.value(0.76),
        ])
        |> ignore
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("glass"),
          @bridge.value(0.29),
          @bridge.value(0.12),
          @bridge.value(-@bridge.number(@bridge.value(0.623))),
          @bridge.value(1.19),
          @bridge.value(0.67),
          @bridge.value(0.036),
        ])
        |> ignore
        let v_manifold : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0.5),
          @bridge.value(-@bridge.number(@bridge.value(0.567))),
          @bridge.value(-@bridge.number(@bridge.value(0.41))),
        ])
        @bridge.invoke(v_box.val, [
          v_manifold,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.36),
          @bridge.value(0.19),
          @bridge.value(0.27),
        ])
        |> ignore
        @bridge.invoke(v_flange.val, [
          v_manifold,
          @bridge.value(0.18),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0.18),
          @bridge.value("x"),
        ])
        |> ignore
        @bridge.invoke(v_line.val, [
          v_manifold,
          @bridge.value("steel"),
          @bridge.list([
            @bridge.list([
              @bridge.value(0.17),
              @bridge.value(0),
              @bridge.value(0),
            ]),
            @bridge.list([
              @bridge.value(0.4),
              @bridge.value(0),
              @bridge.value(0),
            ]),
            @bridge.list([
              @bridge.value(0.4),
              @bridge.value(-@bridge.number(@bridge.value(0.23))),
              @bridge.value(-@bridge.number(@bridge.value(0.16))),
            ]),
            @bridge.list([
              @bridge.value(0.16),
              @bridge.value(-@bridge.number(@bridge.value(0.35))),
              @bridge.value(-@bridge.number(@bridge.value(0.16))),
            ]),
          ]),
          @bridge.value(0.09),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_manifold,
          @bridge.value("dark"),
          @bridge.value(0.16),
          @bridge.value(-@bridge.number(@bridge.value(0.39))),
          @bridge.value(-@bridge.number(@bridge.value(0.16))),
          @bridge.value(0.25),
          @bridge.value(0.27),
        ])
        |> ignore
        @bridge.invoke(v_line.val, [
          v_manifold,
          @bridge.value("copper"),
          @bridge.list([
            @bridge.list([
              @bridge.value(0),
              @bridge.value(0.095),
              @bridge.value(0),
            ]),
            @bridge.list([
              @bridge.value(0),
              @bridge.value(0.26),
              @bridge.value(0),
            ]),
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.24))),
              @bridge.value(0.29),
              @bridge.value(-@bridge.number(@bridge.value(0.13))),
            ]),
          ]),
          @bridge.value(0.041),
        ])
        |> ignore
        let v_gauge : @bridge.V = @bridge.invoke(v_box.val, [
          v_manifold,
          @bridge.value("circuit"),
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(0.23),
          @bridge.value(0.014),
          @bridge.value(0.23),
          @bridge.value(0.16),
          @bridge.value(0.091),
        ])
        @bridge.put(
          v_gauge,
          "name",
          @bridge.value("EUV load-lock pressure transducer"),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_gauge, "userData"),
          "leak",
          @bridge.value(0),
        )
        |> ignore
        let v_level : @bridge.V = @bridge.invoke(v_box.val, [
          v_manifold,
          @bridge.value("read"),
          @bridge.value(-@bridge.number(@bridge.value(0.12))),
          @bridge.value(0.23),
          @bridge.value(0.064),
          @bridge.value(0.145),
          @bridge.value(0.028),
          @bridge.value(0.017),
        ])
        let v_fork : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          v_parked,
          @bridge.add(@equipment_support.required(v_dock, "y"), v_carry),
          @bridge.value(0),
        ])
        @bridge.put(v_fork, "name", @bridge.value("EUV wafer transfer fork"))
        |> ignore
        for
          item_35774 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ) {
          let v_side : @bridge.V = item_35774
          @bridge.invoke(v_box.val, [
            v_fork,
            @bridge.value("steel"),
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(0.012))),
            @bridge.value(
              @bridge.number(v_side) * @bridge.number(@bridge.value(0.225)),
            ),
            @bridge.value(0.66),
            @bridge.value(0.024),
            @bridge.value(0.068),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_fork,
          @bridge.value("dark"),
          @bridge.value(0.348),
          @bridge.value(-@bridge.number(@bridge.value(0.016))),
          @bridge.value(0),
          @bridge.value(0.09),
          @bridge.value(0.032),
          @bridge.value(0.5),
        ])
        |> ignore
        let v_slide : @bridge.V = @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_fork, "position"),
                "y",
              ),
            ) -
            @bridge.number(@bridge.value(0.034)),
          ),
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0.047),
          @bridge.value(0.122),
        ])
        @bridge.invoke(v_box.val, [
          v_node,
          @bridge.value("dark"),
          @bridge.value(0.75),
          @bridge.value(-@bridge.number(@bridge.value(0.394))),
          @bridge.value(0),
          @bridge.value(0.31),
          @bridge.value(0.33),
          @bridge.value(0.34),
        ])
        |> ignore
        @bridge.invoke(v_disc.val, [
          v_node,
          @bridge.value("frame"),
          @bridge.value(0.75),
          @bridge.value(-@bridge.number(@bridge.value(0.399))),
          @bridge.value(0),
          @bridge.value(0.145),
          @bridge.value(0.28),
          @bridge.value("x"),
        ])
        |> ignore
        let mut v_transferring : @bridge.V = @bridge.value(false)
        return @bridge.object([
          (
            "mount",
            @bridge.value((_v__ : @bridge.V, v_active : @bridge.V) => {
              ({
                v_transferring = v_active
                v_transferring
              })
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              let v_outer_open : @bridge.V = @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) -
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.01),
                      @bridge.value(0.041),
                    ]),
                  ),
                ),
                @bridge.invoke(v_step, [
                  v_p,
                  @bridge.value(0.993),
                  @bridge.value(1),
                ]),
              )
              let v_pump_down : @bridge.V = @bridge.invoke(v_step, [
                v_p,
                @bridge.value(0.042),
                @bridge.value(0.13),
              ])
              let v_vent : @bridge.V = @bridge.invoke(v_step, [
                v_p,
                @bridge.value(0.98),
                @bridge.value(1),
              ])
              let v_residual : @bridge.V = @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.call(@bridge.global("Math"), "exp", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(-@bridge.number(@bridge.value(9))),
                          ) *
                          @bridge.number(v_pump_down),
                        ),
                      ]),
                      @equipment_support.required(
                        @equipment_support.required(v_gauge, "userData"),
                        "leak",
                      ),
                    ),
                  ) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) - @bridge.number(v_vent),
                    ),
                  ),
                ),
                v_vent,
              )
              @bridge.put(
                @equipment_support.required(v_outer, "position"),
                "y",
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(0.245))),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.41)) *
                    @bridge.number(v_outer_open),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_gauge, "userData"),
                "pressureDelta",
                v_residual,
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_level, "scale"),
                "x",
                @bridge.value(
                  @bridge.number(@bridge.value(0.145)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(0.93)) *
                          @bridge.number(
                            @bridge.call(@bridge.global("Math"), "min", [
                              @bridge.value(1),
                              v_residual,
                            ]),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              )
              |> ignore
              let v_vacuum_allowed : @bridge.V = @bridge.and_then(
                @bridge.value(
                  @bridge.compare(v_outer_open, @bridge.value(0.001), "<"),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_residual, @bridge.value(0.012), "<"),
                  )
                },
              )
              let v_open : @bridge.V = if @bridge.truth(v_vacuum_allowed) {
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.08),
                      @bridge.value(0.16),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.86),
                      @bridge.value(0.98),
                    ]),
                  ),
                )
              } else {
                @bridge.value(0)
              }
              let v_extend : @bridge.V = if @bridge.truth(v_vacuum_allowed) {
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.18),
                      @bridge.value(0.38),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.56),
                      @bridge.value(0.73),
                    ]),
                  ),
                )
              } else {
                @bridge.value(0)
              }
              let v_fork_x : @bridge.V = @bridge.invoke(v_lerp, [
                v_parked,
                @equipment_support.required(v_dock, "x"),
                v_extend,
              ])
              let v_reached : @bridge.V = @bridge.invoke(v_step, [
                v_p,
                @bridge.value(0.4),
                @bridge.value(0.53),
              ])
              let v_seated : @bridge.V = @bridge.invoke(v_step, [
                v_p,
                @bridge.value(0.75),
                @bridge.value(0.86),
              ])
              let v_tip : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.invoke(v_lerp, [
                        @bridge.value(-@bridge.number(@bridge.value(0.016))),
                        @bridge.add(v_carry, @bridge.value(0.035)),
                        v_reached,
                      ]),
                    ) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) -
                        @bridge.number(v_seated),
                      ),
                    ),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(0.016)) *
                    @bridge.number(v_seated),
                  ),
                ),
              )
              @bridge.put(
                @equipment_support.required(v_gate, "position"),
                "y",
                @bridge.add(
                  @bridge.value(-@bridge.number(@bridge.value(0.245))),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.41)) * @bridge.number(v_open),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_fork, "position"),
                "x",
                v_fork_x,
              )
              |> ignore
              let v_tail : @bridge.V = @bridge.add(
                v_fork_x,
                @bridge.value(0.36),
              )
              @bridge.put(
                @equipment_support.required(v_slide, "scale"),
                "x",
                @bridge.value(
                  @bridge.number(@bridge.value(0.78)) - @bridge.number(v_tail),
                ),
              )
              |> ignore
              @bridge.put(
                @equipment_support.required(v_slide, "position"),
                "x",
                @bridge.value(
                  @bridge.number(@bridge.add(@bridge.value(0.78), v_tail)) /
                  @bridge.number(@bridge.value(2)),
                ),
              )
              |> ignore
              @bridge.call(v_table, "setPinTop", [
                if @bridge.truth(v_transferring) {
                  v_tip
                } else {
                  @bridge.value(-@bridge.number(@bridge.value(0.016)))
                },
              ])
              |> ignore
              @bridge.put(
                @equipment_support.required(v_table, "clamp"),
                "visible",
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_transferring)),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_p, @bridge.value(0.86), ">="),
                    )
                  },
                ),
              )
              |> ignore
              @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(v_table, "sample"),
                  "position",
                ),
                "set",
                [
                  if @bridge.truth(
                      @bridge.and_then(v_transferring, () => {
                        @bridge.value(
                          @bridge.compare(v_p, @bridge.value(0.53), "<"),
                        )
                      }),
                    ) {
                    @bridge.value(
                      @bridge.number(v_fork_x) -
                      @bridge.number(@equipment_support.required(v_dock, "x")),
                    )
                  } else {
                    @bridge.value(0)
                  },
                  @bridge.add(
                    @equipment_support.required(v_table, "seat"),
                    if @bridge.truth(v_transferring) {
                      @bridge.call(@bridge.global("Math"), "max", [
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.compare(v_p, @bridge.value(0.56), "<"),
                            ),
                          ) {
                          v_carry
                        } else {
                          @bridge.value(0)
                        },
                        v_tip,
                      ])
                    } else {
                      @bridge.value(0)
                    },
                  ),
                  @bridge.value(0),
                ],
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.34),
        @bridge.value(1.36),
        @bridge.value(4.9),
      ]),
      @bridge.list([
        @bridge.value(1.89),
        @bridge.value(1.4),
        @bridge.value(0.56),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("见证片多视场配准"),
      @bridge.value(
        "装入带基准刻线的见证片，扫过四个视场。掩模图形经四分之一比例投影，逐场比较实体标记与印迹。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.05))),
        @bridge.value(1.342),
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
      ]),
      @bridge.list([@bridge.value(0), @bridge.value(0.15), @bridge.value(0.25)]),
      @bridge.value(() => {
        let v_coupon : @bridge.V = @bridge.invoke(v_group.val, [
          @equipment_support.required(v_exposure_sample, "parent"),
          @bridge.value(0),
          @bridge.value(0.095),
          @bridge.value(0),
        ])
        @bridge.put(
          v_coupon,
          "name",
          @bridge.value("EUV registration witness wafer"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v_disc.val, [
            v_coupon,
            @bridge.value("wafer"),
            @bridge.value(0),
            @bridge.value(0.021),
            @bridge.value(0),
            v_scanner_wafer_diameter.val,
            @bridge.value(0.042),
          ]),
          "name",
          @bridge.value("Scanner 300 mm registration wafer surface"),
        )
        |> ignore
        let v_fields : @bridge.V = @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.205))),
            @bridge.value(-@bridge.number(@bridge.value(0.205))),
          ]),
          @bridge.list([
            @bridge.value(0.205),
            @bridge.value(-@bridge.number(@bridge.value(0.205))),
          ]),
          @bridge.list([@bridge.value(0.205), @bridge.value(0.205)]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.205))),
            @bridge.value(0.205),
          ]),
        ])
        let v_offsets : @bridge.V = @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.0275))),
            @bridge.value(-@bridge.number(@bridge.value(0.0185))),
          ]),
          @bridge.list([
            @bridge.value(0.0215),
            @bridge.value(-@bridge.number(@bridge.value(0.01575))),
          ]),
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.0095))),
            @bridge.value(0.01875),
          ]),
        ])
        let v_samples : @bridge.V = @bridge.call(v_fields, "map", [
          @bridge.value((arg_0 : @bridge.V, v_index : @bridge.V) => {
            let group_38014 : @bridge.V = arg_0
            let v_x : @bridge.V = @equipment_support.required(group_38014, "0")
            let v_z : @bridge.V = @equipment_support.required(group_38014, "1")
            let v_datum : @bridge.V = @bridge.invoke(v_group.val, [
              v_coupon,
              v_x,
              @bridge.value(0.051),
              v_z,
            ])
            let v_print : @bridge.V = @bridge.invoke(v_group.val, [
              v_coupon,
              v_x,
              @bridge.value(0.054),
              v_z,
            ])
            @bridge.put(
              v_datum,
              "name",
              @bridge.value(
                "EUV witness registration field " + @bridge.text(v_index) + "",
              ),
            )
            |> ignore
            @bridge.put(
              v_print,
              "name",
              @bridge.value(
                "EUV exposed witness field " + @bridge.text(v_index) + "",
              ),
            )
            |> ignore
            @bridge.invoke(v_field_outline.val, [
              v_datum,
              @bridge.value("Scanner 26 × 33 mm wafer field"),
              @bridge.value("steel"),
              v_scanner_field.val,
              @bridge.value(-@bridge.number(@bridge.value(0.004))),
              @bridge.value(0.003),
            ])
            |> ignore
            let v_surfaces : @bridge.V = @bridge.call(v_offsets, "map", [
              @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
                let group_38365 : @bridge.V = arg_0
                let v_u : @bridge.V = @equipment_support.required(
                  group_38365, "0",
                )
                let v_v : @bridge.V = @equipment_support.required(
                  group_38365, "1",
                )
                let v_expected : @bridge.V = @bridge.invoke(v_box.val, [
                  v_datum,
                  @bridge.value("dark"),
                  v_u,
                  @bridge.value(0),
                  v_v,
                  @bridge.value(0.012),
                  @bridge.value(0.005),
                  @bridge.value(0.012),
                ])
                let v_recorded : @bridge.V = @bridge.invoke(v_box.val, [
                  v_print,
                  @bridge.value("purple"),
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0),
                  @bridge.value(0.013),
                  @bridge.value(0.009),
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_i, @bridge.value(2))),
                    ) {
                    @bridge.value(0.021)
                  } else {
                    @bridge.value(0.013)
                  },
                ])
                @bridge.put(
                  v_expected,
                  "name",
                  @bridge.value(
                    "EUV witness field " +
                    @bridge.text(v_index) +
                    " reference " +
                    @bridge.text(v_i) +
                    "",
                  ),
                )
                |> ignore
                @bridge.put(
                  v_recorded,
                  "name",
                  @bridge.value(
                    "EUV witness field " +
                    @bridge.text(v_index) +
                    " image " +
                    @bridge.text(v_i) +
                    "",
                  ),
                )
                |> ignore
                return v_recorded
              }),
            ])
            return @bridge.object([("print", v_print), ("surfaces", v_surfaces)])
          }),
        ])
        let v_image_point : @bridge.V = @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(0),
        ])
        let mut v_active : @bridge.V = @bridge.missing
        return @bridge.object([
          (
            "mount",
            @bridge.value((
              _v__ : @bridge.V,
              v_selected : @bridge.V,
              v_mode : @bridge.V,
            ) => {
              ({
                v_active = @bridge.and_then(v_selected, () => {
                  @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                })
                v_active
              })
              |> ignore
              @bridge.put(v_coupon, "visible", v_active) |> ignore
              if @bridge.truth(v_active) {
                @bridge.put(v_exposure_sample, "visible", @bridge.value(false))
                |> ignore
              }
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              let v_beam : Ref[@bridge.V] = Ref(@bridge.missing)
              if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                return @bridge.missing
              }
              let v_scan : @bridge.V = @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "MathUtils",
                ),
                "clamp",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_p) -
                        @bridge.number(@bridge.value(0.11)),
                      ),
                    ) *
                    @bridge.number(@bridge.value(4.1)),
                  ),
                  @bridge.value(0),
                  @bridge.value(3.25),
                ],
              )
              let v_index : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "min",
                [
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(v_fields, "length"),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  @bridge.call(@bridge.global("Math"), "floor", [v_scan]),
                ],
              )
              let v_next : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "min",
                [
                  @bridge.value(
                    @bridge.number(
                      @equipment_support.required(v_fields, "length"),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  @bridge.add(v_index, @bridge.value(1)),
                ],
              )
              let v_fraction : @bridge.V = @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "MathUtils",
                ),
                "smoothstep",
                [
                  @bridge.value(
                    @bridge.number(v_scan) - @bridge.number(v_index),
                  ),
                  @bridge.value(0.48),
                  @bridge.value(1),
                ],
              )
              let v_x : @bridge.V = @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "MathUtils",
                ),
                "lerp",
                [
                  @equipment_support.required(
                    @equipment_support.required(v_fields, @bridge.text(v_index)),
                    @bridge.text(@bridge.value(0)),
                  ),
                  @equipment_support.required(
                    @equipment_support.required(v_fields, @bridge.text(v_next)),
                    @bridge.text(@bridge.value(0)),
                  ),
                  v_fraction,
                ],
              )
              let v_z : @bridge.V = @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(bindings, "Rend"),
                  "MathUtils",
                ),
                "lerp",
                [
                  @equipment_support.required(
                    @equipment_support.required(v_fields, @bridge.text(v_index)),
                    @bridge.text(@bridge.value(1)),
                  ),
                  @equipment_support.required(
                    @equipment_support.required(v_fields, @bridge.text(v_next)),
                    @bridge.text(@bridge.value(1)),
                  ),
                  v_fraction,
                ],
              )
              @bridge.call(
                @equipment_support.required(v_exposure_table, "position"),
                "set",
                [
                  @bridge.value(
                    @bridge.number(v_exposure_home) - @bridge.number(v_x),
                  ),
                  @bridge.value(0.08),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(-@bridge.number(@bridge.value(0.49))),
                    ) -
                    @bridge.number(v_z),
                  ),
                ],
              )
              |> ignore
              let v_exposing : @bridge.V = @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(v_scan) - @bridge.number(v_index),
                    ),
                    @bridge.value(0.08),
                    ">=",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(v_scan) - @bridge.number(v_index),
                      ),
                      @bridge.value(0.48),
                      "<=",
                    ),
                  )
                },
              )
              @bridge.call(v_projection, "lightBeam", [v_exposing]) |> ignore
              v_beam.val = @bridge.call(
                @equipment_support.required(
                  @equipment_support.required(v_projection, "beam"),
                  "children",
                ),
                "at",
                [@bridge.value(-@bridge.number(@bridge.value(1)))],
              )
              @bridge.call(v_coupon, "worldToLocal", [
                @bridge.call(v_beam.val, "localToWorld", [
                  @bridge.call(v_image_point, "set", [
                    @bridge.value(0),
                    @bridge.value(0.5),
                    @bridge.value(0),
                  ]),
                ]),
              ])
              |> ignore
              @bridge.put(
                @equipment_support.required(v_coupon, "userData"),
                "activeField",
                v_index,
              )
              |> ignore
              for
                item_39770 in @bridge.entries(
                  @bridge.call(v_samples, "entries", []),
                ) {
                let group_39781 : @bridge.V = item_39770
                let v_i : @bridge.V = @equipment_support.required(
                  group_39781, "0",
                )
                let group_39784 : @bridge.V = @equipment_support.required(
                  group_39781, "1",
                )
                let v_print : @bridge.V = @equipment_support.required(
                  group_39784, "print",
                )
                let v_surfaces : @bridge.V = @equipment_support.required(
                  group_39784, "surfaces",
                )
                @bridge.put(
                  v_print,
                  "visible",
                  @bridge.alternative(
                    @bridge.value(@bridge.compare(v_i, v_index, "<")),
                    () => {
                      @bridge.and_then(
                        @bridge.value(@bridge.equal(v_i, v_index)),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.value(
                                @bridge.number(v_scan) - @bridge.number(v_index),
                              ),
                              @bridge.value(0.22),
                              ">=",
                            ),
                          )
                        },
                      )
                    },
                  ),
                )
                |> ignore
                @bridge.call(
                  @equipment_support.required(v_print, "position"),
                  "set",
                  [
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @equipment_support.required(
                            @equipment_support.required(
                              v_fields,
                              @bridge.text(v_i),
                            ),
                            @bridge.text(@bridge.value(0)),
                          ),
                          @equipment_support.required(v_image_point, "x"),
                        ),
                      ) -
                      @bridge.number(v_x),
                    ),
                    @bridge.value(0.054),
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @equipment_support.required(
                            @equipment_support.required(
                              v_fields,
                              @bridge.text(v_i),
                            ),
                            @bridge.text(@bridge.value(1)),
                          ),
                          @equipment_support.required(v_image_point, "z"),
                        ),
                      ) -
                      @bridge.number(v_z),
                    ),
                  ],
                )
                |> ignore
                for
                  item_39997 in @bridge.entries(
                    @bridge.call(
                      @equipment_support.required(v_projection, "marks"),
                      "entries",
                      [],
                    ),
                  ) {
                  let group_40008 : @bridge.V = item_39997
                  let v_j : @bridge.V = @equipment_support.required(
                    group_40008, "0",
                  )
                  let v_mark : @bridge.V = @equipment_support.required(
                    group_40008, "1",
                  )
                  @bridge.call(
                    @equipment_support.required(
                      @equipment_support.required(v_surfaces, @bridge.text(v_j)),
                      "position",
                    ),
                    "set",
                    [
                      @bridge.value(
                        @bridge.number(
                          @equipment_support.required(
                            @equipment_support.required(v_mark, "position"),
                            "x",
                          ),
                        ) /
                        @bridge.number(@bridge.value(4)),
                      ),
                      @bridge.value(0),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            -@bridge.number(
                              @equipment_support.required(
                                @equipment_support.required(v_mark, "position"),
                                "z",
                              ),
                            ),
                          ),
                        ) /
                        @bridge.number(@bridge.value(4)),
                      ),
                    ],
                  )
                  |> ignore
                }
              }
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(0.61),
        @bridge.value(2.2),
        @bridge.value(4.3),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_assembly, [
      @bridge.value("掩模输送与三点落位"),
      @bridge.value(
        "载盒沿上方导轨送入同一块掩模，升降车对准三点定位面后释放掩模，回到入口。",
      ),
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(0.38))),
        @bridge.value(3.27),
        @bridge.value(-@bridge.number(@bridge.value(0.42))),
      ]),
      @bridge.list([
        @bridge.value(0.55),
        @bridge.value(0.26),
        @bridge.value(0.58),
      ]),
      @bridge.value((v_node : @bridge.V) => {
        @bridge.put(
          v_node,
          "name",
          @bridge.value("EUV reticle cassette transfer assembly"),
        )
        |> ignore
        let group_40367 : @bridge.V = v_projection
        let v_reticle : @bridge.V = @equipment_support.required(
          group_40367, "reticle",
        )
        let v_rails : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(0.248),
          @bridge.value(0.52),
        ])
        for
          item_40437 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.324))),
              @bridge.value(0.324),
            ]),
          ) {
          let v_x : @bridge.V = item_40437
          @bridge.invoke(v_box.val, [
            v_rails,
            @bridge.value("frame"),
            v_x,
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0.113),
            @bridge.value(0.094),
            @bridge.value(1.31),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_rails,
            @bridge.value("steel"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.062))),
            @bridge.value(0),
            @bridge.value(0.062),
            @bridge.value(0.042),
            @bridge.value(1.27),
          ])
          |> ignore
          for
            item_40573 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.48))),
                @bridge.value(0.05),
                @bridge.value(0.5),
              ]),
            ) {
            let v_z : @bridge.V = item_40573
            @bridge.invoke(v_disc.val, [
              v_rails,
              @bridge.value("dark"),
              v_x,
              @bridge.value(0.061),
              v_z,
              @bridge.value(0.064),
              @bridge.value(0.03),
            ])
            |> ignore
          }
        }
        let v_shuttle : @bridge.V = @bridge.invoke(v_group.val, [
          v_node,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(1.01),
        ])
        @bridge.put(
          v_shuttle,
          "name",
          @bridge.value("EUV live reticle transport shuttle"),
        )
        |> ignore
        @bridge.invoke(v_box.val, [
          v_shuttle,
          @bridge.value("steel"),
          @bridge.value(0),
          @bridge.value(0.236),
          @bridge.value(0),
          @bridge.value(0.8),
          @bridge.value(0.063),
          @bridge.value(0.31),
        ])
        |> ignore
        for
          item_40800 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.339))),
              @bridge.value(0.339),
            ]),
          ) {
          let v_x : @bridge.V = item_40800
          @bridge.invoke(v_box.val, [
            v_shuttle,
            @bridge.value("frame"),
            v_x,
            @bridge.value(0.09),
            @bridge.value(0),
            @bridge.value(0.081),
            @bridge.value(0.26),
            @bridge.value(0.3),
          ])
          |> ignore
          @bridge.invoke(v_box.val, [
            v_shuttle,
            @bridge.value("warm"),
            v_x,
            @bridge.value(-@bridge.number(@bridge.value(0.016))),
            @bridge.value(0),
            @bridge.value(0.118),
            @bridge.value(0.032),
            @bridge.value(0.27),
          ])
          |> ignore
          for
            item_40938 in @bridge.entries(
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.11))),
                @bridge.value(0.11),
              ]),
            ) {
            let v_z : @bridge.V = item_40938
            @bridge.invoke(v_disc.val, [
              v_shuttle,
              @bridge.value("dark"),
              v_x,
              @bridge.value(0.169),
              v_z,
              @bridge.value(0.085),
              @bridge.value(0.039),
              @bridge.value("x"),
            ])
            |> ignore
          }
        }
        let v_cradle : @bridge.V = @bridge.invoke(v_group.val, [v_shuttle])
        @bridge.put(
          v_cradle,
          "name",
          @bridge.value("EUV shuttle reticle pickup datum"),
        )
        |> ignore
        let v_dock : @bridge.V = @bridge.invoke(v_group.val, [v_node])
        @bridge.put(
          v_dock,
          "name",
          @bridge.value("EUV mask stage docking datum"),
        )
        |> ignore
        for
          item_41190 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(0.208))),
                @bridge.value(-@bridge.number(@bridge.value(0.121))),
              ]),
              @bridge.list([
                @bridge.value(0.208),
                @bridge.value(-@bridge.number(@bridge.value(0.121))),
              ]),
              @bridge.list([@bridge.value(0), @bridge.value(0.133)]),
            ]),
          ) {
          let group_41201 : @bridge.V = item_41190
          let v_x : @bridge.V = @equipment_support.required(group_41201, "0")
          let v_z : @bridge.V = @equipment_support.required(group_41201, "1")
          @bridge.invoke(v_disc.val, [
            v_dock,
            @bridge.value("steel"),
            v_x,
            @bridge.value(0.208),
            v_z,
            @bridge.value(0.086),
            @bridge.value(0.062),
          ])
          |> ignore
          @bridge.invoke(v_disc.val, [
            v_dock,
            @bridge.value("warm"),
            v_x,
            @bridge.value(0.175),
            v_z,
            @bridge.value(0.042),
            @bridge.value(0.011),
          ])
          |> ignore
        }
        let v_flags : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.278))),
            @bridge.value(0.278),
          ]),
          "map",
          [
            @bridge.value((v_x : @bridge.V) => {
              @bridge.invoke(v_box.val, [
                v_dock,
                @bridge.value("read"),
                v_x,
                @bridge.value(0.243),
                @bridge.value(0.169),
                @bridge.value(0.025),
                @bridge.value(0.029),
                @bridge.value(0.036),
              ])
            }),
          ],
        )
        let group_41440 : @bridge.V = @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "MathUtils",
        )
        let v_step : @bridge.V = @equipment_support.required(
          group_41440, "smoothstep",
        )
        let mut v_active : @bridge.V = @bridge.missing
        return @bridge.object([
          (
            "mount",
            @bridge.value((
              _v__ : @bridge.V,
              v_selected : @bridge.V,
              v_mode : @bridge.V,
            ) => {
              ({
                v_active = @bridge.and_then(v_selected, () => {
                  @bridge.value(@bridge.equal(v_mode, @bridge.value("run")))
                })
                v_active
              })
              |> ignore
              @bridge.missing
            }),
          ),
          (
            "run",
            @bridge.value((v_p : @bridge.V) => {
              let v_traverse : @bridge.V = if @bridge.truth(v_active) {
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.08),
                      @bridge.value(0.5),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.77),
                      @bridge.value(0.99),
                    ]),
                  ),
                )
              } else {
                @bridge.value(0)
              }
              let v_descend : @bridge.V = if @bridge.truth(v_active) {
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.52),
                      @bridge.value(0.69),
                    ]),
                  ) -
                  @bridge.number(
                    @bridge.invoke(v_step, [
                      v_p,
                      @bridge.value(0.72),
                      @bridge.value(0.77),
                    ]),
                  ),
                )
              } else {
                @bridge.value(0)
              }
              @bridge.call(
                @equipment_support.required(v_shuttle, "position"),
                "set",
                [
                  @bridge.value(0),
                  @bridge.value(
                    @bridge.number(@bridge.value(0.045)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) -
                        @bridge.number(v_descend),
                      ),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(1.01)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(1)) -
                        @bridge.number(v_traverse),
                      ),
                    ),
                  ),
                ],
              )
              |> ignore
              let v_seated : @bridge.V = @bridge.value(
                @bridge.compare(v_p, @bridge.value(0.71), ">="),
              )
              for item_41831 in @bridge.entries(v_flags) {
                let v_flag : @bridge.V = item_41831
                @bridge.put(
                  v_flag,
                  "visible",
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_active)), () =>
                    v_seated),
                )
                |> ignore
              }
              if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
                return @bridge.missing
              }
              if @bridge.truth(v_seated) {
                @bridge.call(
                  @equipment_support.required(v_projection, "node"),
                  "add",
                  [v_reticle],
                )
                |> ignore
                @bridge.call(
                  @equipment_support.required(v_reticle, "position"),
                  "copy",
                  [@equipment_support.required(v_projection, "maskHome")],
                )
                |> ignore
                return @bridge.missing
              }
              @bridge.call(v_cradle, "add", [v_reticle]) |> ignore
              @bridge.call(
                @equipment_support.required(v_reticle, "position"),
                "set",
                [@bridge.value(0), @bridge.value(0), @bridge.value(0)],
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ])
      }),
      @bridge.invoke(v_vector.val, [
        @bridge.value(-@bridge.number(@bridge.value(0.68))),
        @bridge.value(1.16),
        @bridge.value(4.22),
      ]),
    ])
    |> ignore
    return @bridge.invoke(v_result, [])
  })
  v_wafer_prealigner.val = @bridge.value((v_node : @bridge.V) => {
    let v_wafer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rim : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_edge : Ref[@bridge.V] = Ref(@bridge.missing)
    v_edge.val = @bridge.value((
      v_angle : @bridge.V,
      arg_1 : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_tx : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(0))
      let v_tz : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
      let v_c : @bridge.V = @bridge.call(@bridge.global("Math"), "cos", [
        v_angle,
      ])
      let v_s : @bridge.V = @bridge.call(@bridge.global("Math"), "sin", [
        v_angle,
      ])
      let mut v_last : @bridge.V = @bridge.call(v_rim.val, "at", [
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ])
      let mut v_last_x : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.value(
            @bridge.number(v_c) *
            @bridge.number(@equipment_support.required(v_last, "x")),
          ),
          @bridge.value(
            @bridge.number(v_s) *
            @bridge.number(@equipment_support.required(v_last, "z")),
          ),
        ),
        v_tx,
      )
      let mut v_reading : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(1)),
      )
      for item_44120 in @bridge.entries(v_rim.val) {
        let v_point : @bridge.V = item_44120
        let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
        v_x.val = @bridge.add(
          @bridge.add(
            @bridge.value(
              @bridge.number(v_c) *
              @bridge.number(@equipment_support.required(v_point, "x")),
            ),
            @bridge.value(
              @bridge.number(v_s) *
              @bridge.number(@equipment_support.required(v_point, "z")),
            ),
          ),
          v_tx,
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.compare(v_x.val, @bridge.value(0), "<")),
                @bridge.value(@bridge.compare(v_last_x, @bridge.value(0), "<")),
              ),
            ),
          ) {
          let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
          v_z.val = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_c) *
                @bridge.number(@equipment_support.required(v_point, "z")),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_s) *
                @bridge.number(@equipment_support.required(v_point, "x")),
              ),
            ),
          )
          let v_last_z : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_c) *
                @bridge.number(@equipment_support.required(v_last, "z")),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_s) *
                @bridge.number(@equipment_support.required(v_last, "x")),
              ),
            ),
          )
          ({
            v_reading = @bridge.call(@bridge.global("Math"), "max", [
              v_reading,
              @bridge.add(
                @bridge.add(
                  v_last_z,
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_z.val) - @bridge.number(v_last_z),
                          ),
                        ) *
                        @bridge.number(v_last_x),
                      ),
                    ) /
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_last_x) - @bridge.number(v_x.val),
                      ),
                    ),
                  ),
                ),
                v_tz,
              ),
            ])
            v_reading
          })
          |> ignore
        }
        ({
          v_last = v_point
          v_last
        })
        |> ignore
        ({
          v_last_x = v_x.val
          v_last_x
        })
        |> ignore
      }
      return v_reading
    })
    @bridge.invoke(v_box.val, [
      v_node,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.56))),
      @bridge.value(0),
      @bridge.value(1.28),
      @bridge.value(0.24),
      @bridge.value(0.9),
    ])
    |> ignore
    for
      item_42275 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.48))),
          @bridge.value(0.48),
        ]),
      ) {
      let v_x : @bridge.V = item_42275
      @bridge.invoke(v_box.val, [
        v_node,
        @bridge.value("dark"),
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.683))),
        @bridge.value(0),
        @bridge.value(0.21),
        @bridge.value(0.037),
        @bridge.value(0.78),
      ])
      |> ignore
      @bridge.invoke(v_fasten.val, [
        v_node,
        v_x,
        @bridge.value(-@bridge.number(@bridge.value(0.445))),
        @bridge.value(0),
        @bridge.value(0.11),
        @bridge.value(0.63),
        @bridge.value(0.057),
      ])
      |> ignore
    }
    @bridge.invoke(v_guide.val, [
      v_node,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.39))),
      @bridge.value(0),
      @bridge.value(1.22),
    ])
    |> ignore
    let v_x_stage : @bridge.V = @bridge.invoke(v_group.val, [
      v_node,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.295))),
      @bridge.value(0),
    ])
    @bridge.put(v_x_stage, "name", @bridge.value("Prealigner X slide"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_x_stage,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.75),
      @bridge.value(0.1),
      @bridge.value(0.82),
    ])
    |> ignore
    @bridge.invoke(v_guide.val, [
      v_x_stage,
      @bridge.value(0),
      @bridge.value(0.055),
      @bridge.value(0),
      @bridge.value(0.8),
      @bridge.value(true),
    ])
    |> ignore
    let v_z_stage : @bridge.V = @bridge.invoke(v_group.val, [
      v_x_stage,
      @bridge.value(0),
      @bridge.value(0.15),
      @bridge.value(0),
    ])
    @bridge.put(v_z_stage, "name", @bridge.value("Prealigner Z slide"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_z_stage,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.69),
      @bridge.value(0.1),
      @bridge.value(0.7),
    ])
    |> ignore
    @bridge.invoke(v_fasten.val, [
      v_z_stage,
      @bridge.value(0),
      @bridge.value(0.046),
      @bridge.value(0),
      @bridge.value(0.52),
      @bridge.value(0.52),
      @bridge.value(0.052),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_z_stage,
      @bridge.value("green"),
      @bridge.value(0),
      @bridge.value(0.145),
      @bridge.value(0),
      @bridge.value(0.36),
      @bridge.value(0.19),
    ])
    |> ignore
    @bridge.invoke(v_line.val, [
      v_z_stage,
      @bridge.value("cable"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.14),
          @bridge.value(0.11),
          @bridge.value(0.04),
        ]),
        @bridge.list([
          @bridge.value(0.29),
          @bridge.value(0.11),
          @bridge.value(0.06),
        ]),
        @bridge.list([
          @bridge.value(0.33),
          @bridge.value(0.09),
          @bridge.value(-@bridge.number(@bridge.value(0.18))),
        ]),
      ]),
      @bridge.value(0.031),
    ])
    |> ignore
    let v_chuck : @bridge.V = @bridge.invoke(v_group.val, [
      v_z_stage,
      @bridge.value(0),
      @bridge.value(0.3),
      @bridge.value(0),
    ])
    @bridge.put(v_chuck, "name", @bridge.value("Prealigner vacuum chuck"))
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_chuck,
      @bridge.value("black"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.047))),
      @bridge.value(0),
      @bridge.value(0.31),
      @bridge.value(0.116),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_chuck,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.019),
      @bridge.value(0),
      @bridge.value(0.44),
      @bridge.value(0.027),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_43018 = true
      while true {
        if first_43018 {
          first_43018 = false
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
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(3)),
        )
        @bridge.invoke(v_disc.val, [
          v_chuck,
          @bridge.value("black"),
          @bridge.value(
            @bridge.number(@bridge.value(0.16)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
          ),
          @bridge.value(0.033),
          @bridge.value(
            @bridge.number(@bridge.value(0.16)) *
            @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
          ),
          @bridge.value(0.022),
          @bridge.value(0.006),
        ])
        |> ignore
      }
    }
    let v_radius : @bridge.V = @bridge.value(0.586)
    let v_offset_x : @bridge.V = @bridge.value(0.093)
    let v_offset_z : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(0.073)),
    )
    let v_outline : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(120))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_a : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
                ),
              ) *
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(120)),
        )
        let v_notch : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.value(1)) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "min", [
                    v_a,
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(2)) *
                          @bridge.number(
                            @equipment_support.required(
                              @bridge.global("Math"),
                              "PI",
                            ),
                          ),
                        ),
                      ) -
                      @bridge.number(v_a),
                    ),
                  ]),
                ) /
                @bridge.number(@bridge.value(0.157)),
              ),
            ),
          ),
        ])
        let v_r : @bridge.V = @bridge.value(
          @bridge.number(v_radius) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(0.085)) * @bridge.number(v_notch),
            ),
          ),
        )
        return @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Vector2",
          ),
          [
            @bridge.value(
              @bridge.number(v_r) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "sin", [v_a])),
            ),
            @bridge.value(
              @bridge.number(v_r) *
              @bridge.number(@bridge.call(@bridge.global("Math"), "cos", [v_a])),
            ),
          ],
        )
      }),
    ])
    let v_section : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Shape",
      ),
      [
        @bridge.call(v_outline, "map", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_43499 : @bridge.V = arg_0
            let v_x : @bridge.V = @equipment_support.required(group_43499, "x")
            let v_y : @bridge.V = @equipment_support.required(group_43499, "y")
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "Vector2",
              ),
              [v_x, @bridge.value(-@bridge.number(v_y))],
            )
          }),
        ]),
      ],
    )
    v_wafer.val = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Mesh",
      ),
      [
        @equipment_shapes.extrude(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "ExtrudeGeometry",
          ),
          [
            v_section,
            @bridge.object([
              ("depth", @bridge.value(0.032)),
              ("bevelEnabled", @bridge.value(false)),
            ]),
          ],
        ),
        @equipment_support.required(v_materials.val, "wafer"),
      ],
    )
    @bridge.put(
      @equipment_support.required(v_wafer.val, "rotation"),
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
    @bridge.call(@equipment_support.required(v_wafer.val, "position"), "set", [
      v_offset_x,
      @bridge.value(0.033),
      v_offset_z,
    ])
    |> ignore
    @bridge.put(
      v_wafer.val,
      "name",
      @bridge.value("Prealigner wafer with cut notch"),
    )
    |> ignore
    @bridge.call(v_chuck, "add", [v_wafer.val]) |> ignore
    v_rim.val = @bridge.call(v_outline, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_43830 : @bridge.V = arg_0
        let v_x : @bridge.V = @equipment_support.required(group_43830, "x")
        let v_y : @bridge.V = @equipment_support.required(group_43830, "y")
        @bridge.object([
          ("x", @bridge.add(v_x, v_offset_x)),
          ("z", @bridge.add(v_y, v_offset_z)),
        ])
      }),
    ])
    let v_left : @bridge.V = @bridge.invoke(v_edge.val, [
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
    ])
    let v_right : @bridge.V = @bridge.invoke(v_edge.val, [
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) /
        @bridge.number(@bridge.value(2)),
      ),
    ])
    let v_back : @bridge.V = @bridge.invoke(v_edge.val, [
      @equipment_support.required(@bridge.global("Math"), "PI"),
    ])
    let v_cx : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(@bridge.number(v_left) - @bridge.number(v_right)),
      ) /
      @bridge.number(@bridge.value(2)),
    )
    let v_cz : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_left) * @bridge.number(v_right)),
          ) -
          @bridge.number(
            @bridge.value(@bridge.number(v_back) * @bridge.number(v_back)),
          ),
        ),
      ) /
      @bridge.number(
        @bridge.value(@bridge.number(@bridge.value(2)) * @bridge.number(v_back)),
      ),
    )
    let mut v_notch_angle : @bridge.V = @bridge.value(0)
    let mut v_smallest : @bridge.V = @bridge.global("Infinity")
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_44800 = true
      while true {
        if first_44800 {
          first_44800 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(360), "<")),
          ) {
          break
        }
        let v_angle : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_i) / @bridge.number(@bridge.value(180)),
                ),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ) *
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ),
        )
        let v_reading : @bridge.V = @bridge.invoke(v_edge.val, [v_angle])
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  -@bridge.number(
                    @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                  ),
                ),
              ) *
              @bridge.number(v_reading),
            ),
          ) -
          @bridge.number(v_cx),
        )
        let v_z : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
              ) *
              @bridge.number(v_reading),
            ),
          ) -
          @bridge.number(v_cz),
        )
        let v_residual : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "hypot",
          [v_x, v_z],
        )
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_residual, v_smallest, "<")),
          ) {
          ({
            v_smallest = v_residual
            v_smallest
          })
          |> ignore
          ({
            v_notch_angle = @bridge.value(
              -@bridge.number(
                @bridge.call(@bridge.global("Math"), "atan2", [v_x, v_z]),
              ),
            )
            v_notch_angle
          })
          |> ignore
        }
      }
    }
    let v_final_angle : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_notch_angle, @bridge.value(0), "<")),
      ) {
      @bridge.add(
        v_notch_angle,
        @bridge.value(
          @bridge.number(@bridge.value(2)) *
          @bridge.number(
            @equipment_support.required(@bridge.global("Math"), "PI"),
          ),
        ),
      )
    } else {
      v_notch_angle
    }
    let v_dx : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_cx))) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "cos", [v_final_angle]),
          ),
        ),
      ) -
      @bridge.number(
        @bridge.value(
          @bridge.number(v_cz) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sin", [v_final_angle]),
          ),
        ),
      ),
    )
    let v_dz : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(v_cx) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sin", [v_final_angle]),
          ),
        ),
      ) -
      @bridge.number(
        @bridge.value(
          @bridge.number(v_cz) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "cos", [v_final_angle]),
          ),
        ),
      ),
    )
    let v_surface : @bridge.V = @bridge.value(0.22)
    let v_source_y : @bridge.V = @bridge.value(0.451)
    let v_sensor_y : @bridge.V = @bridge.value(0.064)
    let v_sensor : @bridge.V = @bridge.invoke(v_group.val, [
      v_node,
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.66),
    ])
    @bridge.put(v_sensor, "name", @bridge.value("Transmissive edge reader"))
    |> ignore
    for
      item_45467 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.017))),
          @bridge.value(0.503),
        ]),
      ) {
      let v_y : @bridge.V = item_45467
      @bridge.invoke(v_box.val, [
        v_sensor,
        @bridge.value("dark"),
        @bridge.value(0),
        v_y,
        @bridge.value(0),
        @bridge.value(0.137),
        @bridge.value(0.099),
        @bridge.value(0.55),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_sensor,
        @bridge.value("frame"),
        @bridge.value(0.13),
        v_y,
        @bridge.value(0.229),
        @bridge.value(0.32),
        @bridge.value(0.083),
        @bridge.value(0.1),
      ])
      |> ignore
    }
    @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("frame"),
      @bridge.value(0.263),
      @bridge.value(0.245),
      @bridge.value(0.229),
      @bridge.value(0.115),
      @bridge.value(0.62),
      @bridge.value(0.1),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("frame"),
      @bridge.value(0.24),
      @bridge.value(-@bridge.number(@bridge.value(0.08))),
      @bridge.value(0.205),
      @bridge.value(0.24),
      @bridge.value(0.047),
      @bridge.value(0.18),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("glass"),
      @bridge.value(0),
      @bridge.add(v_source_y, @bridge.value(0.003)),
      @bridge.value(0),
      @bridge.value(0.058),
      @bridge.value(0.012),
      @bridge.value(0.49),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_sensor_y) - @bridge.number(@bridge.value(0.016)),
      ),
      @bridge.value(0),
      @bridge.value(0.065),
      @bridge.value(0.04),
      @bridge.value(0.48),
    ])
    |> ignore
    @bridge.invoke(v_fasten.val, [
      v_sensor,
      @bridge.value(0),
      @bridge.value(0.561),
      @bridge.value(0),
      @bridge.value(0.09),
      @bridge.value(0.41),
      @bridge.value(0.048),
    ])
    |> ignore
    let v_beams : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(17))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        let v_z : @bridge.V = @bridge.add(
          @bridge.value(-@bridge.number(@bridge.value(0.219))),
          @bridge.value(
            @bridge.number(v_i) * @bridge.number(@bridge.value(0.027)),
          ),
        )
        let v_beam : @bridge.V = @bridge.invoke(v_box.val, [
          v_sensor,
          @bridge.value("light"),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.add(v_source_y, v_sensor_y)) /
            @bridge.number(@bridge.value(2)),
          ),
          v_z,
          @bridge.value(0.009),
          @bridge.value(@bridge.number(v_source_y) - @bridge.number(v_sensor_y)),
          @bridge.value(0.009),
        ])
        let v_pixel : @bridge.V = @bridge.invoke(v_box.val, [
          v_sensor,
          @bridge.value("read"),
          @bridge.value(0),
          v_sensor_y,
          v_z,
          @bridge.value(0.044),
          @bridge.value(0.012),
          @bridge.value(0.02),
        ])
        @bridge.put(v_beam, "name", @bridge.value("Prealigner light ray"))
        |> ignore
        @bridge.put(
          v_pixel,
          "name",
          @bridge.value("Prealigner receiving pixel"),
        )
        |> ignore
        return @bridge.object([("beam", v_beam), ("pixel", v_pixel)])
      }),
    ])
    @bridge.invoke(v_line.val, [
      v_sensor,
      @bridge.value("cable"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0.063),
          @bridge.value(0.495),
          @bridge.value(0.24),
        ]),
        @bridge.list([
          @bridge.value(0.34),
          @bridge.value(0.48),
          @bridge.value(0.28),
        ]),
        @bridge.list([
          @bridge.value(0.34),
          @bridge.value(0.16),
          @bridge.value(0.28),
        ]),
        @bridge.list([
          @bridge.value(0.28),
          @bridge.value(0.02),
          @bridge.value(0.28),
        ]),
      ]),
      @bridge.value(0.029),
    ])
    |> ignore
    let v_stop : @bridge.V = @bridge.invoke(v_box.val, [
      v_sensor,
      @bridge.value("read"),
      @bridge.value(0.263),
      @bridge.value(0.334),
      @bridge.value(0.288),
      @bridge.value(0.065),
      @bridge.value(0.037),
      @bridge.value(0.023),
    ])
    @bridge.put(v_stop, "name", @bridge.value("Prealigner notch verified"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_node,
      @bridge.value("warm"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.1))),
      @bridge.value(0.96),
      @bridge.value(0.044),
      @bridge.value(0.018),
      @bridge.value(0.07),
    ])
    |> ignore
    return @bridge.object([
      ("wafer", v_wafer.val),
      (
        "run",
        @bridge.value((v_p : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @equipment_support.required(v_wafer.val, "parent"),
                  v_chuck,
                ),
              ),
            ) {
            @bridge.call(v_chuck, "add", [v_wafer.val]) |> ignore
          }
          @bridge.call(
            @equipment_support.required(v_wafer.val, "position"),
            "set",
            [v_offset_x, @bridge.value(0.033), v_offset_z],
          )
          |> ignore
          @bridge.call(
            @equipment_support.required(v_wafer.val, "rotation"),
            "set",
            [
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
              @bridge.value(0),
              @bridge.value(0),
            ],
          )
          |> ignore
          let v_scan : @bridge.V = @bridge.call(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "MathUtils",
            ),
            "smoothstep",
            [v_p, @bridge.value(0.07), @bridge.value(0.62)],
          )
          let v_turn : @bridge.V = @bridge.call(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "MathUtils",
            ),
            "smoothstep",
            [v_p, @bridge.value(0.64), @bridge.value(0.89)],
          )
          let v_align : @bridge.V = @bridge.call(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "MathUtils",
            ),
            "smoothstep",
            [v_p, @bridge.value(0.7), @bridge.value(0.9)],
          )
          let v_angle : @bridge.V = @bridge.add(
            @bridge.add(
              @bridge.value(
                -@bridge.number(
                  @equipment_support.required(@bridge.global("Math"), "PI"),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) *
                    @bridge.number(
                      @equipment_support.required(@bridge.global("Math"), "PI"),
                    ),
                  ),
                ) *
                @bridge.number(v_scan),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_final_angle) -
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ),
                ),
              ) *
              @bridge.number(v_turn),
            ),
          )
          @bridge.put(
            @equipment_support.required(v_chuck, "rotation"),
            "y",
            v_angle,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_x_stage, "position"),
            "x",
            @bridge.value(@bridge.number(v_dx) * @bridge.number(v_align)),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_z_stage, "position"),
            "z",
            @bridge.value(@bridge.number(v_dz) * @bridge.number(v_align)),
          )
          |> ignore
          let v_reading : @bridge.V = @bridge.invoke(v_edge.val, [
            v_angle,
            @equipment_support.required(
              @equipment_support.required(v_x_stage, "position"),
              "x",
            ),
            @equipment_support.required(
              @equipment_support.required(v_z_stage, "position"),
              "z",
            ),
          ])
          let v_enabled : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.compare(v_p, @bridge.value(0.07), ">")),
            () => @bridge.value(@bridge.compare(v_p, @bridge.value(0.985), "<")),
          )
          for item_47037 in @bridge.entries(v_beams) {
            let group_47048 : @bridge.V = item_47037
            let v_beam : @bridge.V = @equipment_support.required(
              group_47048, "beam",
            )
            let v_pixel : @bridge.V = @equipment_support.required(
              group_47048, "pixel",
            )
            let v_clear : @bridge.V = @bridge.value(
              @bridge.compare(
                @bridge.add(
                  @equipment_support.required(
                    @equipment_support.required(v_sensor, "position"),
                    "z",
                  ),
                  @equipment_support.required(
                    @equipment_support.required(v_beam, "position"),
                    "z",
                  ),
                ),
                v_reading,
                ">",
              ),
            )
            let v_lower : @bridge.V = if @bridge.truth(v_clear) {
              v_sensor_y
            } else {
              v_surface
            }
            @bridge.put(
              @equipment_support.required(v_beam, "position"),
              "y",
              @bridge.value(
                @bridge.number(@bridge.add(v_source_y, v_lower)) /
                @bridge.number(@bridge.value(2)),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_beam, "scale"),
              "y",
              @bridge.value(
                @bridge.number(v_source_y) - @bridge.number(v_lower),
              ),
            )
            |> ignore
            @bridge.put(v_beam, "visible", v_enabled) |> ignore
            @bridge.put(
              v_pixel,
              "visible",
              @bridge.and_then(v_enabled, () => v_clear),
            )
            |> ignore
          }
          @bridge.put(
            v_stop,
            "visible",
            @bridge.and_then(
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.9), ">=")),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_reading,
                    @bridge.value(
                      @bridge.number(v_radius) -
                      @bridge.number(@bridge.value(0.038)),
                    ),
                    "<",
                  ),
                )
              },
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_inspection_guide.val = @bridge.value((
    v_parent : @bridge.V,
    v_axis : @bridge.V,
    v_length : @bridge.V,
    v_spacing : @bridge.V,
  ) => {
    let v_scale : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_bed : @bridge.V = @bridge.invoke(v_group.val, [v_parent])
    @bridge.put(
      v_bed,
      "name",
      @bridge.add(
        @bridge.add(@bridge.value("Inspection "), v_axis),
        @bridge.value(" fixed bed"),
      ),
    )
    |> ignore
    let v_vertical : @bridge.V = @bridge.value(
      @bridge.equal(v_axis, @bridge.value("Z")),
    )
    if @bridge.truth(v_vertical) {
      @bridge.put(
        @equipment_support.required(v_bed, "rotation"),
        "y",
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
    let v_carriage : @bridge.V = @bridge.invoke(v_group.val, [
      v_bed,
      @bridge.value(0),
      @bridge.value(0.115),
      @bridge.value(0),
    ])
    @bridge.put(
      v_carriage,
      "name",
      @bridge.add(
        @bridge.add(@bridge.value("Inspection "), v_axis),
        @bridge.value(" carriage"),
      ),
    )
    |> ignore
    let v_runner : @bridge.V = @bridge.value(
      @bridge.number(v_length) * @bridge.number(@bridge.value(0.57)),
    )
    let v_v_section : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.construct(
                  @equipment_support.required(
                    @equipment_support.required(bindings, "Rend"),
                    "Shape",
                  ),
                  [],
                ),
                "moveTo",
                [
                  @bridge.value(-@bridge.number(@bridge.value(0.057))),
                  @bridge.value(-@bridge.number(@bridge.value(0.039))),
                ],
              ),
              "lineTo",
              [
                @bridge.value(0.031),
                @bridge.value(-@bridge.number(@bridge.value(0.039))),
              ],
            ),
            "lineTo",
            [
              @bridge.value(-@bridge.number(@bridge.value(0.004))),
              @bridge.value(0),
            ],
          ),
          "lineTo",
          [@bridge.value(0.031), @bridge.value(0.039)],
        ),
        "lineTo",
        [
          @bridge.value(-@bridge.number(@bridge.value(0.057))),
          @bridge.value(0.039),
        ],
      ),
      "closePath",
      [],
    )
    let v_fixed : @bridge.V = @equipment_shapes.extrude(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "ExtrudeGeometry",
      ),
      [
        v_v_section,
        @bridge.object([
          ("depth", v_length),
          ("bevelEnabled", @bridge.value(false)),
        ]),
      ],
    )
    let v_moving : @bridge.V = @equipment_shapes.extrude(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "ExtrudeGeometry",
      ),
      [
        v_v_section,
        @bridge.object([
          ("depth", v_runner),
          ("bevelEnabled", @bridge.value(false)),
        ]),
      ],
    )
    let v_cages : @bridge.V = @bridge.list([])
    for
      item_48064 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_48064
      let v_center : @bridge.V = @bridge.value(
        @bridge.number(v_side) * @bridge.number(v_spacing),
      )
      let v_fixed_rail : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [v_fixed, @equipment_support.required(v_materials.val, "steel")],
      )
      let v_moving_rail : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [v_moving, @equipment_support.required(v_materials.val, "frame")],
      )
      for
        item_48252 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              v_fixed_rail,
              v_bed,
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_length))) /
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(0.029),
              @bridge.add(
                v_center,
                @bridge.value(
                  @bridge.number(v_side) * @bridge.number(@bridge.value(0.056)),
                ),
              ),
              v_side,
            ]),
            @bridge.list([
              v_moving_rail,
              v_carriage,
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_runner))) /
                @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.086))),
              @bridge.value(
                @bridge.number(v_center) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_side) *
                    @bridge.number(@bridge.value(0.056)),
                  ),
                ),
              ),
              @bridge.value(-@bridge.number(v_side)),
            ]),
          ]),
        ) {
        let group_48263 : @bridge.V = item_48252
        let v_rail : @bridge.V = @equipment_support.required(group_48263, "0")
        let v_root : @bridge.V = @equipment_support.required(group_48263, "1")
        let v_x : @bridge.V = @equipment_support.required(group_48263, "2")
        let v_y : @bridge.V = @equipment_support.required(group_48263, "3")
        let v_z : @bridge.V = @equipment_support.required(group_48263, "4")
        let v_mirror : @bridge.V = @equipment_support.required(group_48263, "5")
        @bridge.put(
          @equipment_support.required(v_rail, "rotation"),
          "y",
          @bridge.value(
            @bridge.number(
              @equipment_support.required(@bridge.global("Math"), "PI"),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
        @bridge.put(@equipment_support.required(v_rail, "scale"), "x", v_mirror)
        |> ignore
        @bridge.call(@equipment_support.required(v_rail, "position"), "set", [
          v_x, v_y, v_z,
        ])
        |> ignore
        @bridge.call(v_root, "add", [v_rail]) |> ignore
      }
      let v_cage : @bridge.V = @bridge.invoke(v_group.val, [
        v_bed,
        @bridge.value(0),
        @bridge.value(0.029),
        v_center,
      ])
      @bridge.put(
        v_cage,
        "name",
        @bridge.add(
          @bridge.add(
            @bridge.add(@bridge.value("Inspection "), v_axis),
            @bridge.value(" cross-roller cage "),
          ),
          v_side,
        ),
      )
      |> ignore
      @bridge.call(v_cages, "push", [v_cage]) |> ignore
      @bridge.invoke(v_box.val, [
        v_cage,
        @bridge.value("warm"),
        @bridge.value(0),
        @bridge.value(-@bridge.number(@bridge.value(0.033))),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(v_runner) * @bridge.number(@bridge.value(0.72)),
        ),
        @bridge.value(0.012),
        @bridge.value(0.03),
      ])
      |> ignore
      let v_rollers : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "InstancedMesh",
        ),
        [
          @equipment_support.required(v_shapes.val, "cylinder"),
          @equipment_support.required(v_materials.val, "steel"),
          @bridge.value(10),
        ],
      )
      let v_pose : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Object3D",
        ),
        [],
      )
      @bridge.call(@equipment_support.required(v_pose, "scale"), "set", [
        @bridge.value(0.05),
        @bridge.value(0.054),
        @bridge.value(0.05),
      ])
      |> ignore
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_48893 = true
        while true {
          if first_48893 {
            first_48893 = false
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
          @bridge.put(
            @equipment_support.required(v_pose, "position"),
            "x",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) -
                          @bridge.number(@bridge.value(4.5)),
                        ),
                      ) /
                      @bridge.number(@bridge.value(10)),
                    ),
                  ) *
                  @bridge.number(v_runner),
                ),
              ) *
              @bridge.number(@bridge.value(0.72)),
            ),
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_pose, "rotation"),
            "x",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.value(
                              @bridge.number(v_i) %
                              @bridge.number(@bridge.value(2)),
                            ),
                            @bridge.value(0),
                          ),
                        ),
                      ) {
                      @bridge.value(1)
                    } else {
                      @bridge.value(-@bridge.number(@bridge.value(1)))
                    },
                  ) *
                  @bridge.number(
                    @equipment_support.required(@bridge.global("Math"), "PI"),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(4)),
            ),
          )
          |> ignore
          @bridge.call(v_pose, "updateMatrix", []) |> ignore
          @bridge.call(v_rollers, "setMatrixAt", [
            v_i,
            @equipment_support.required(v_pose, "matrix"),
          ])
          |> ignore
        }
      }
      @bridge.call(v_cage, "add", [v_rollers]) |> ignore
    }
    let v_stator : @bridge.V = @bridge.invoke(v_group.val, [v_bed])
    @bridge.put(
      v_stator,
      "name",
      @bridge.add(
        @bridge.add(@bridge.value("Inspection "), v_axis),
        @bridge.value(" magnet track"),
      ),
    )
    |> ignore
    @bridge.invoke(v_box.val, [
      v_stator,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.034))),
      @bridge.value(0),
      v_length,
      @bridge.value(0.042),
      @bridge.value(0.155),
    ])
    |> ignore
    let v_magnets : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "InstancedMesh",
      ),
      [
        @equipment_support.required(v_shapes.val, "box"),
        @equipment_support.required(v_materials.val, "purple"),
        @bridge.value(15),
      ],
    )
    let v_magnet : @bridge.V = @bridge.construct(
      @equipment_support.required(
        @equipment_support.required(bindings, "Rend"),
        "Object3D",
      ),
      [],
    )
    @bridge.call(@equipment_support.required(v_magnet, "scale"), "set", [
      @bridge.value(
        @bridge.number(v_length) / @bridge.number(@bridge.value(17)),
      ),
      @bridge.value(0.023),
      @bridge.value(0.112),
    ])
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_49410 = true
      while true {
        if first_49410 {
          first_49410 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(15), "<")),
          ) {
          break
        }
        @bridge.call(@equipment_support.required(v_magnet, "position"), "set", [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) - @bridge.number(@bridge.value(7)),
                  ),
                ) *
                @bridge.number(v_length),
              ),
            ) /
            @bridge.number(@bridge.value(16)),
          ),
          @bridge.value(-@bridge.number(@bridge.value(0.004))),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.call(v_magnet, "updateMatrix", []) |> ignore
        @bridge.call(v_magnets, "setMatrixAt", [
          v_i,
          @equipment_support.required(v_magnet, "matrix"),
        ])
        |> ignore
      }
    }
    @bridge.call(v_stator, "add", [v_magnets]) |> ignore
    @bridge.invoke(v_box.val, [
      v_carriage,
      @bridge.value("copper"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.075))),
      @bridge.value(0),
      @bridge.value(
        @bridge.number(v_runner) * @bridge.number(@bridge.value(0.6)),
      ),
      @bridge.value(0.039),
      @bridge.value(0.11),
    ])
    |> ignore
    v_scale.val = @bridge.invoke(v_group.val, [v_bed])
    @bridge.put(
      v_scale.val,
      "name",
      @bridge.add(
        @bridge.add(@bridge.value("Inspection "), v_axis),
        @bridge.value(" encoder scale"),
      ),
    )
    |> ignore
    let v_scale_z : @bridge.V = @bridge.add(v_spacing, @bridge.value(0.147))
    @bridge.invoke(v_encoder_scale.val, [
      v_scale.val,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.014))),
      v_scale_z,
      v_length,
    ])
    |> ignore
    let v_reader : @bridge.V = @bridge.invoke(v_box.val, [
      v_carriage,
      @bridge.value("green"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.089))),
      v_scale_z,
      @bridge.value(0.078),
      @bridge.value(0.04),
      @bridge.value(0.074),
    ])
    @bridge.put(
      v_reader,
      "name",
      @bridge.add(
        @bridge.add(@bridge.value("Inspection "), v_axis),
        @bridge.value(" encoder readhead"),
      ),
    )
    |> ignore
    let v_home : @bridge.V = @bridge.invoke(v_box.val, [
      v_scale.val,
      @bridge.value("warm"),
      @bridge.value(0),
      @bridge.value(0.017),
      v_scale_z,
      @bridge.value(0.018),
      @bridge.value(0.014),
      @bridge.value(0.121),
    ])
    @bridge.put(
      v_home,
      "name",
      @bridge.add(
        @bridge.add(@bridge.value("Inspection "), v_axis),
        @bridge.value(" encoder index"),
      ),
    )
    |> ignore
    return @bridge.object([
      ("carriage", v_carriage),
      (
        "move",
        @bridge.value((v_distance : @bridge.V) => {
          @bridge.put(
            @equipment_support.required(v_carriage, "position"),
            "x",
            v_distance,
          )
          |> ignore
          for item_50110 in @bridge.entries(v_cages) {
            let v_cage : @bridge.V = item_50110
            @bridge.put(
              @equipment_support.required(v_cage, "position"),
              "x",
              @bridge.value(
                @bridge.number(v_distance) / @bridge.number(@bridge.value(2)),
              ),
            )
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_inspection_isolator.val = @bridge.value((
    v_base : @bridge.V,
    v_datum : @bridge.V,
    v_x : @bridge.V,
    v_z : @bridge.V,
  ) => {
    let v_foot : @bridge.V = @bridge.invoke(v_group.val, [
      v_base,
      v_x,
      @bridge.value(0),
      v_z,
    ])
    let v_section : @bridge.V = @bridge.value((
      v_parent : @bridge.V,
      v_color : @bridge.V,
      v_profile : @bridge.V,
      v_sweep : @bridge.V,
    ) => {
      let v_shape : @bridge.V = @bridge.call(v_profile, "map", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_50338 : @bridge.V = arg_0
          let v_r : @bridge.V = @equipment_support.required(group_50338, "0")
          let v_y : @bridge.V = @equipment_support.required(group_50338, "1")
          @bridge.construct(
            @equipment_support.required(
              @equipment_support.required(bindings, "Rend"),
              "Vector2",
            ),
            [v_r, v_y],
          )
        }),
      ])
      let v_mesh : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
            @equipment_support.required(bindings, "Rend"),
            v_shape,
            @bridge.value(28),
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) *
              @bridge.number(@bridge.value(0.46)),
            ),
            v_sweep,
          ]),
          @equipment_support.required(v_materials.val, @bridge.text(v_color)),
        ],
      )
      @bridge.call(v_parent, "add", [v_mesh]) |> ignore
      @bridge.missing
    })
    @bridge.invoke(v_section, [
      v_foot,
      @bridge.value("frame"),
      @bridge.list([
        @bridge.list([@bridge.value(0.127), @bridge.value(0.025)]),
        @bridge.list([@bridge.value(0.161), @bridge.value(0.025)]),
        @bridge.list([@bridge.value(0.161), @bridge.value(0.168)]),
        @bridge.list([@bridge.value(0.127), @bridge.value(0.168)]),
        @bridge.list([@bridge.value(0.127), @bridge.value(0.025)]),
      ]),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.08)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_foot,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.013),
      @bridge.value(0),
      @bridge.value(0.355),
      @bridge.value(0.026),
    ])
    |> ignore
    let v_orifice : @bridge.V = @bridge.list([
      @bridge.list([@bridge.value(0.022), @bridge.value(0.07)]),
      @bridge.list([@bridge.value(0.124), @bridge.value(0.07)]),
      @bridge.list([@bridge.value(0.124), @bridge.value(0.092)]),
      @bridge.list([@bridge.value(0.022), @bridge.value(0.092)]),
      @bridge.list([@bridge.value(0.022), @bridge.value(0.07)]),
    ])
    @bridge.invoke(v_section, [
      v_foot,
      @bridge.value("warm"),
      v_orifice,
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(2)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_line.val, [
      v_foot,
      @bridge.value("glass"),
      @bridge.list([
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.041),
          @bridge.value(0.145),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.041),
          @bridge.value(0.189),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(0.105),
          @bridge.value(0.189),
        ]),
      ]),
      @bridge.value(0.021),
    ])
    |> ignore
    let v_diaphragm : @bridge.V = @bridge.invoke(v_group.val, [
      v_foot,
      @bridge.value(0),
      @bridge.value(0.135),
      @bridge.value(0),
    ])
    @bridge.invoke(v_section, [
      v_diaphragm,
      @bridge.value("green"),
      @bridge.list([
        @bridge.list([@bridge.value(0.088), @bridge.value(0.031)]),
        @bridge.list([@bridge.value(0.094), @bridge.value(0.01)]),
        @bridge.list([@bridge.value(0.105), @bridge.value(0.001)]),
        @bridge.list([@bridge.value(0.118), @bridge.value(0.01)]),
        @bridge.list([@bridge.value(0.131), @bridge.value(0.033)]),
        @bridge.list([@bridge.value(0.142), @bridge.value(0.033)]),
        @bridge.list([@bridge.value(0.128), @bridge.value(0.007)]),
        @bridge.list([
          @bridge.value(0.111),
          @bridge.value(-@bridge.number(@bridge.value(0.008))),
        ]),
        @bridge.list([
          @bridge.value(0.091),
          @bridge.value(-@bridge.number(@bridge.value(0.002))),
        ]),
        @bridge.list([@bridge.value(0.079), @bridge.value(0.026)]),
        @bridge.list([@bridge.value(0.088), @bridge.value(0.031)]),
      ]),
      @bridge.value(
        @bridge.number(
          @equipment_support.required(@bridge.global("Math"), "PI"),
        ) *
        @bridge.number(@bridge.value(1.08)),
      ),
    ])
    |> ignore
    let v_piston : @bridge.V = @bridge.invoke(v_group.val, [
      v_datum,
      v_x,
      @bridge.value(-@bridge.number(@bridge.value(0.303))),
      v_z,
    ])
    @bridge.put(v_piston, "name", @bridge.value("Inspection isolator piston"))
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_piston,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(0.084),
      @bridge.value(0),
      @bridge.value(0.176),
      @bridge.value(0.066),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_piston,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.119),
      @bridge.value(0),
      @bridge.value(0.266),
      @bridge.value(0.034),
    ])
    |> ignore
    return @bridge.value((v_relative : @bridge.V) => {
      @bridge.put(
        @equipment_support.required(v_diaphragm, "scale"),
        "y",
        @bridge.add(
          @bridge.value(1),
          @bridge.value(
            @bridge.number(v_relative) / @bridge.number(@bridge.value(0.085)),
          ),
        ),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_inspection_height_stage.val = @bridge.value((v_base : @bridge.V) => {
    let v_lift : @bridge.V = @bridge.invoke(v_group.val, [v_base])
    @bridge.put(v_lift, "name", @bridge.value("Inspection focus lift platen"))
    |> ignore
    @bridge.invoke(v_box.val, [
      v_base,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.07),
      @bridge.value(0),
      @bridge.value(0.77),
      @bridge.value(0.026),
      @bridge.value(0.65),
    ])
    |> ignore
    @bridge.invoke(v_fasten.val, [
      v_base,
      @bridge.value(0),
      @bridge.value(0.104),
      @bridge.value(0),
      @bridge.value(0.68),
      @bridge.value(0.54),
      @bridge.value(0.054),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_lift,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.139),
      @bridge.value(0),
      @bridge.value(0.63),
      @bridge.value(0.041),
    ])
    |> ignore
    let v_stack : @bridge.V = @bridge.invoke(v_group.val, [
      v_base,
      @bridge.value(0),
      @bridge.value(0.083),
      @bridge.value(0),
    ])
    @bridge.put(v_stack, "name", @bridge.value("Inspection piezo stack"))
    |> ignore
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_51609 = true
      while true {
        if first_51609 {
          first_51609 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.value(12), "<")),
          ) {
          break
        }
        @bridge.invoke(v_box.val, [
          v_stack,
          if @bridge.truth(
              @bridge.value(
                @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
              ),
            ) {
            @bridge.value("shell")
          } else {
            @bridge.value("copper")
          },
          @bridge.value(0),
          @bridge.add(
            @bridge.value(0.002),
            @bridge.value(
              @bridge.number(v_i) * @bridge.number(@bridge.value(0.0029)),
            ),
          ),
          @bridge.value(0),
          @bridge.value(0.155),
          @bridge.value(0.0028),
          @bridge.value(0.15),
        ])
        |> ignore
      }
    }
    for
      item_51713 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_side : @bridge.V = item_51713
      @bridge.invoke(v_box.val, [
        v_base,
        @bridge.value("frame"),
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.37)),
        ),
        @bridge.value(0.115),
        @bridge.value(0),
        @bridge.value(0.073),
        @bridge.value(0.071),
        @bridge.value(0.53),
      ])
      |> ignore
    }
    let v_flexures : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value(1),
      ]),
      "flatMap",
      [
        @bridge.value((v_side : @bridge.V) => {
          @bridge.call(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.222))),
              @bridge.value(0.222),
            ]),
            "map",
            [
              @bridge.value((v_z : @bridge.V) => {
                let v_spring : @bridge.V = @bridge.invoke(v_box.val, [
                  v_base,
                  @bridge.value("steel"),
                  @bridge.value(
                    @bridge.number(v_side) *
                    @bridge.number(@bridge.value(0.281)),
                  ),
                  @bridge.value(0.118),
                  v_z,
                  @bridge.value(0.178),
                  @bridge.value(0.012),
                  @bridge.value(0.08),
                ])
                @bridge.put(
                  v_spring,
                  "name",
                  @bridge.value("Inspection focus flexure"),
                )
                |> ignore
                return @bridge.object([("side", v_side), ("spring", v_spring)])
              }),
            ],
          )
        }),
      ],
    )
    @bridge.invoke(v_box.val, [
      v_base,
      @bridge.value("circuit"),
      @bridge.value(0.202),
      @bridge.value(0.101),
      @bridge.value(0.02),
      @bridge.value(0.11),
      @bridge.value(0.017),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(v_box.val, [
      v_lift,
      @bridge.value("copper"),
      @bridge.value(0.202),
      @bridge.value(0.127),
      @bridge.value(0.02),
      @bridge.value(0.11),
      @bridge.value(0.012),
      @bridge.value(0.14),
    ])
    |> ignore
    return @bridge.object([
      ("lift", v_lift),
      (
        "move",
        @bridge.value((v_stroke : @bridge.V) => {
          @bridge.put(
            @equipment_support.required(v_lift, "position"),
            "y",
            v_stroke,
          )
          |> ignore
          @bridge.put(
            @equipment_support.required(v_stack, "scale"),
            "y",
            @bridge.add(
              @bridge.value(1),
              @bridge.value(
                @bridge.number(v_stroke) / @bridge.number(@bridge.value(0.0355)),
              ),
            ),
          )
          |> ignore
          for item_52199 in @bridge.entries(v_flexures) {
            let group_52210 : @bridge.V = item_52199
            let v_side : @bridge.V = @equipment_support.required(
              group_52210, "side",
            )
            let v_spring : @bridge.V = @equipment_support.required(
              group_52210, "spring",
            )
            @bridge.put(
              @equipment_support.required(v_spring, "position"),
              "y",
              @bridge.add(
                @bridge.value(0.118),
                @bridge.value(
                  @bridge.number(v_stroke) / @bridge.number(@bridge.value(2)),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_spring, "rotation"),
              "z",
              @bridge.call(@bridge.global("Math"), "atan2", [
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_side))) *
                  @bridge.number(v_stroke),
                ),
                @bridge.value(0.178),
              ]),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_spring, "scale"),
              "x",
              @bridge.call(@bridge.global("Math"), "hypot", [
                @bridge.value(0.178),
                v_stroke,
              ]),
            )
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_inspection_autofocus.val = @bridge.value((
    v_node : @bridge.V,
    v_datum : @bridge.V,
    v_stage : @bridge.V,
  ) => {
    let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_arm : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_source_port : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_receive_port : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_normal : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_lateral : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_incident : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_reflected : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_read_height : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_direction : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_up : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_align : Ref[@bridge.V] = Ref(@bridge.missing)
    v_arm.val = @bridge.value((v_side : @bridge.V) => {
      let v_sending : @bridge.V = @bridge.value(
        @bridge.compare(v_side, @bridge.value(0), "<"),
      )
      let v_head : @bridge.V = @bridge.invoke(v_group.val, [
        v_node,
        @bridge.value(
          @bridge.number(v_side) * @bridge.number(@bridge.value(0.88)),
        ),
        @bridge.add(
          @equipment_support.required(v_target.val, "y"),
          @bridge.value(0.68),
        ),
        @bridge.value(0),
      ])
      @bridge.put(
        v_head,
        "name",
        if @bridge.truth(v_sending) {
          @bridge.value("Inspection AF transmitter")
        } else {
          @bridge.value("Inspection AF receiver")
        },
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_head, "rotation"),
        "z",
        @bridge.value(
          -@bridge.number(
            @bridge.call(@bridge.global("Math"), "atan2", [
              @bridge.value(
                @bridge.number(v_side) * @bridge.number(@bridge.value(0.88)),
              ),
              @bridge.value(0.68),
            ]),
          ),
        ),
      )
      |> ignore
      let v_body : @bridge.V = @bridge.construct(
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "Mesh",
        ),
        [
          @bridge.invoke(@bridge.value(@equipment_shapes.lathe), [
            @equipment_support.required(bindings, "Rend"),
            @bridge.call(
              @bridge.list([
                @bridge.list([
                  @bridge.value(0.224),
                  @bridge.value(-@bridge.number(@bridge.value(0.021))),
                ]),
                @bridge.list([
                  @bridge.value(0.254),
                  @bridge.value(-@bridge.number(@bridge.value(0.021))),
                ]),
                @bridge.list([@bridge.value(0.254), @bridge.value(0.29)]),
                @bridge.list([@bridge.value(0.224), @bridge.value(0.29)]),
                @bridge.list([
                  @bridge.value(0.224),
                  @bridge.value(-@bridge.number(@bridge.value(0.021))),
                ]),
              ]),
              "map",
              [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_53240 : @bridge.V = arg_0
                  let v_r : @bridge.V = @equipment_support.required(
                    group_53240, "0",
                  )
                  let v_y : @bridge.V = @equipment_support.required(
                    group_53240, "1",
                  )
                  @bridge.construct(
                    @equipment_support.required(
                      @equipment_support.required(bindings, "Rend"),
                      "Vector2",
                    ),
                    [v_r, v_y],
                  )
                }),
              ],
            ),
            @bridge.value(32),
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) *
              @bridge.number(@bridge.value(0.32)),
            ),
            @bridge.value(
              @bridge.number(
                @equipment_support.required(@bridge.global("Math"), "PI"),
              ) *
              @bridge.number(@bridge.value(1.36)),
            ),
          ]),
          @bridge.call(
            @equipment_support.required(v_materials.val, "frame"),
            "clone",
            [],
          ),
        ],
      )
      @bridge.put(
        @equipment_support.required(v_body, "material"),
        "side",
        @equipment_support.required(
          @equipment_support.required(bindings, "Rend"),
          "DoubleSide",
        ),
      )
      |> ignore
      @bridge.call(v_head, "add", [v_body]) |> ignore
      for
        item_53392 in @bridge.entries(
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(0.225))),
            @bridge.value(0.225),
          ]),
        ) {
        let v_x : @bridge.V = item_53392
        @bridge.invoke(v_box.val, [
          v_head,
          @bridge.value("dark"),
          v_x,
          @bridge.value(0.14),
          @bridge.value(-@bridge.number(@bridge.value(0.072))),
          @bridge.value(0.046),
          @bridge.value(0.35),
          @bridge.value(0.063),
        ])
        |> ignore
      }
      let v_cell : @bridge.V = @bridge.invoke(v_group.val, [v_head])
      @bridge.put(
        v_cell,
        "name",
        if @bridge.truth(v_sending) {
          @bridge.value("Inspection AF projection lens cell")
        } else {
          @bridge.value("Inspection AF receiving lens cell")
        },
      )
      |> ignore
      for
        item_53602 in @bridge.entries(
          @bridge.list([@bridge.value(0), @bridge.value(0.142)]),
        ) {
        let v_y : @bridge.V = item_53602
        let v_retainer : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @bridge.construct(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "TorusGeometry",
              ),
              [
                @bridge.value(0.204),
                @bridge.value(0.018),
                @bridge.value(8),
                @bridge.value(32),
              ],
            ),
            @equipment_support.required(v_materials.val, "steel"),
          ],
        )
        @bridge.put(
          @equipment_support.required(v_retainer, "rotation"),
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
        @bridge.put(
          @equipment_support.required(v_retainer, "position"),
          "y",
          v_y,
        )
        |> ignore
        @bridge.call(v_cell, "add", [v_retainer]) |> ignore
        let v_glass : @bridge.V = @bridge.invoke(v_disc.val, [
          v_cell,
          @bridge.value("glass"),
          @bridge.value(0),
          v_y,
          @bridge.value(0),
          @bridge.value(0.401),
          @bridge.value(0.032),
        ])
        @bridge.put(
          v_glass,
          "material",
          @bridge.call(
            @equipment_support.required(v_materials.val, "glass"),
            "clone",
            [],
          ),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_glass, "material"),
          "transparent",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_glass, "material"),
          "opacity",
          @bridge.value(0.29),
        )
        |> ignore
        @bridge.put(
          @equipment_support.required(v_glass, "material"),
          "depthWrite",
          @bridge.value(false),
        )
        |> ignore
      }
      let v_cartridge : @bridge.V = @bridge.invoke(v_group.val, [
        v_head,
        @bridge.value(0),
        @bridge.value(0.317),
        @bridge.value(0),
      ])
      @bridge.put(
        v_cartridge,
        "name",
        if @bridge.truth(v_sending) {
          @bridge.value("Inspection AF slit cartridge")
        } else {
          @bridge.value("Inspection AF detector cartridge")
        },
      )
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cartridge,
        @bridge.value("circuit"),
        @bridge.value(0),
        @bridge.value(0.06),
        @bridge.value(0),
        @bridge.value(0.45),
        @bridge.value(0.039),
        @bridge.value(0.44),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cartridge,
        @bridge.value("steel"),
        @bridge.value(0),
        @bridge.value(0.093),
        @bridge.value(0),
        @bridge.value(0.49),
        @bridge.value(0.077),
        @bridge.value(0.47),
      ])
      |> ignore
      @bridge.invoke(v_box.val, [
        v_cartridge,
        @bridge.value("dark"),
        @bridge.value(0),
        @bridge.value(0.141),
        @bridge.value(-@bridge.number(@bridge.value(0.13))),
        @bridge.value(0.19),
        @bridge.value(0.045),
        @bridge.value(0.13),
      ])
      |> ignore
      @bridge.invoke(v_fasten.val, [
        v_cartridge,
        @bridge.value(0),
        @bridge.value(0.1),
        @bridge.value(0),
        @bridge.value(0.41),
        @bridge.value(0.37),
        @bridge.value(0.038),
      ])
      |> ignore
      if @bridge.truth(v_sending) {
        let v_plate : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.call(
                  @bridge.construct(
                    @equipment_support.required(
                      @equipment_support.required(bindings, "Rend"),
                      "Shape",
                    ),
                    [],
                  ),
                  "moveTo",
                  [
                    @bridge.value(-@bridge.number(@bridge.value(0.19))),
                    @bridge.value(-@bridge.number(@bridge.value(0.17))),
                  ],
                ),
                "lineTo",
                [
                  @bridge.value(0.19),
                  @bridge.value(-@bridge.number(@bridge.value(0.17))),
                ],
              ),
              "lineTo",
              [@bridge.value(0.19), @bridge.value(0.17)],
            ),
            "lineTo",
            [
              @bridge.value(-@bridge.number(@bridge.value(0.19))),
              @bridge.value(0.17),
            ],
          ),
          "closePath",
          [],
        )
        let v_aperture : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.call(
                  @bridge.construct(
                    @equipment_support.required(
                      @equipment_support.required(bindings, "Rend"),
                      "Path",
                    ),
                    [],
                  ),
                  "moveTo",
                  [
                    @bridge.value(-@bridge.number(@bridge.value(0.018))),
                    @bridge.value(-@bridge.number(@bridge.value(0.095))),
                  ],
                ),
                "lineTo",
                [
                  @bridge.value(-@bridge.number(@bridge.value(0.018))),
                  @bridge.value(0.095),
                ],
              ),
              "lineTo",
              [@bridge.value(0.018), @bridge.value(0.095)],
            ),
            "lineTo",
            [
              @bridge.value(0.018),
              @bridge.value(-@bridge.number(@bridge.value(0.095))),
            ],
          ),
          "closePath",
          [],
        )
        @bridge.call(@equipment_support.required(v_plate, "holes"), "push", [
          v_aperture,
        ])
        |> ignore
        let v_mask : @bridge.V = @bridge.construct(
          @equipment_support.required(
            @equipment_support.required(bindings, "Rend"),
            "Mesh",
          ),
          [
            @equipment_shapes.extrude(
              @equipment_support.required(
                @equipment_support.required(bindings, "Rend"),
                "ExtrudeGeometry",
              ),
              [
                v_plate,
                @bridge.object([
                  ("depth", @bridge.value(0.018)),
                  ("bevelEnabled", @bridge.value(false)),
                ]),
              ],
            ),
            @equipment_support.required(v_materials.val, "black"),
          ],
        )
        @bridge.put(v_mask, "name", @bridge.value("Inspection AF slit mask"))
        |> ignore
        @bridge.put(
          @equipment_support.required(v_mask, "rotation"),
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
        @bridge.call(v_cartridge, "add", [v_mask]) |> ignore
        @bridge.invoke(v_box.val, [
          v_cartridge,
          @bridge.value("pulse"),
          @bridge.value(0),
          @bridge.value(0.041),
          @bridge.value(0),
          @bridge.value(0.047),
          @bridge.value(0.022),
          @bridge.value(0.19),
        ])
        |> ignore
      } else {
        {
          let mut v_i : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.value(4)),
          )
          let mut first_55020 = true
          while true {
            if first_55020 {
              first_55020 = false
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
              v_cartridge,
              @bridge.value("black"),
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(0.042)),
              ),
              @bridge.value(-@bridge.number(@bridge.value(0.003))),
              @bridge.value(0),
              @bridge.value(0.037),
              @bridge.value(0.023),
              @bridge.value(0.185),
            ])
            |> ignore
          }
        }
        for
          item_55104 in @bridge.entries(
            @bridge.list([
              @bridge.value(-@bridge.number(@bridge.value(0.2))),
              @bridge.value(0.2),
            ]),
          ) {
          let v_x : @bridge.V = item_55104
          @bridge.invoke(v_box.val, [
            v_cartridge,
            @bridge.value("copper"),
            v_x,
            @bridge.value(0.019),
            @bridge.value(0),
            @bridge.value(0.023),
            @bridge.value(0.012),
            @bridge.value(0.25),
          ])
          |> ignore
        }
        @bridge.invoke(v_box.val, [
          v_cartridge,
          @bridge.value("warm"),
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(0.017))),
          @bridge.value(0.124),
          @bridge.value(0.012),
          @bridge.value(0.013),
          @bridge.value(0.04),
        ])
        |> ignore
      }
      let v_a : @bridge.V = @equipment_support.required(v_head, "position")
      @bridge.invoke(v_line.val, [
        v_node,
        @bridge.value("dark"),
        @bridge.list([
          @bridge.list([
            @bridge.value(
              @bridge.number(@equipment_support.required(v_a, "x")) *
              @bridge.number(@bridge.value(1.32)),
            ),
            @bridge.add(
              @equipment_support.required(v_a, "y"),
              @bridge.value(0.3),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.14))),
          ]),
          @bridge.list([
            @bridge.value(
              @bridge.number(@equipment_support.required(v_a, "x")) *
              @bridge.number(@bridge.value(1.32)),
            ),
            @bridge.add(
              @equipment_support.required(v_a, "y"),
              @bridge.value(0.3),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.33))),
          ]),
          @bridge.list([
            @bridge.value(
              @bridge.number(@equipment_support.required(v_a, "x")) *
              @bridge.number(@bridge.value(1.32)),
            ),
            @bridge.value(0.32),
            @bridge.value(-@bridge.number(@bridge.value(0.33))),
          ]),
        ]),
        @bridge.value(0.105),
      ])
      |> ignore
      return @bridge.object([
        ("head", v_head),
        ("cell", v_cell),
        ("cartridge", v_cartridge),
      ])
    })
    v_read_height.val = @bridge.value((v_height : @bridge.V) => {
      let v_hit : @bridge.V = @bridge.call(
        @bridge.call(v_source_port.val, "clone", []),
        "addScaledVector",
        [
          v_incident.val,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_height) -
                @bridge.number(
                  @equipment_support.required(v_source_port.val, "y"),
                ),
              ),
            ) /
            @bridge.number(@equipment_support.required(v_incident.val, "y")),
          ),
        ],
      )
      let v_distance : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.call(
            @bridge.call(@bridge.call(v_receive_port.val, "clone", []), "sub", [
              v_hit,
            ]),
            "dot",
            [v_normal.val],
          ),
        ) /
        @bridge.number(@bridge.call(v_reflected.val, "dot", [v_normal.val])),
      )
      let v_entrance : @bridge.V = @bridge.call(
        @bridge.call(v_hit, "clone", []),
        "addScaledVector",
        [v_reflected.val, v_distance],
      )
      let v_displacement : @bridge.V = @bridge.call(
        @bridge.call(@bridge.call(v_entrance, "clone", []), "sub", [
          v_receive_port.val,
        ]),
        "dot",
        [v_lateral.val],
      )
      return @bridge.object([
        ("hit", v_hit),
        ("entrance", v_entrance),
        ("displacement", v_displacement),
      ])
    })
    v_align.val = @bridge.value((
      v_beam : @bridge.V,
      v_a : @bridge.V,
      v_b : @bridge.V,
    ) => {
      @bridge.call(v_direction.val, "subVectors", [v_b, v_a]) |> ignore
      @bridge.call(
        @bridge.call(@equipment_support.required(v_beam, "position"), "copy", [
          v_a,
        ]),
        "lerp",
        [v_b, @bridge.value(0.5)],
      )
      |> ignore
      @bridge.put(
        @equipment_support.required(v_beam, "scale"),
        "y",
        @bridge.call(v_direction.val, "length", []),
      )
      |> ignore
      @bridge.call(
        @equipment_support.required(v_beam, "quaternion"),
        "setFromUnitVectors",
        [
          v_up.val,
          @equipment_shapes.dispatch_normalize(v_direction.val, "normalize", []),
        ],
      )
      |> ignore
      @bridge.missing
    })
    v_target.val = @bridge.call(v_node, "worldToLocal", [
      @bridge.call(v_datum, "localToWorld", [
        @bridge.invoke(v_vector.val, [
          @bridge.value(0),
          @bridge.value(0.5),
          @bridge.value(0),
        ]),
      ]),
    ])
    @bridge.invoke(v_box.val, [
      v_node,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.34),
      @bridge.value(-@bridge.number(@bridge.value(0.29))),
      @bridge.value(2.53),
      @bridge.value(0.17),
      @bridge.value(0.3),
    ])
    |> ignore
    @bridge.invoke(v_fasten.val, [
      v_node,
      @bridge.value(0),
      @bridge.value(0.45),
      @bridge.value(-@bridge.number(@bridge.value(0.29))),
      @bridge.value(2.34),
      @bridge.value(0.25),
    ])
    |> ignore
    let v_objective : @bridge.V = @bridge.invoke(v_group.val, [
      v_node,
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.01))),
      @bridge.value(0),
    ])
    @bridge.put(
      v_objective,
      "name",
      @bridge.value("Inspection metrology objective"),
    )
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_objective,
      @bridge.value("dark"),
      @bridge.value(0),
      @bridge.value(0.02),
      @bridge.value(0),
      @bridge.value(0.49),
      @bridge.value(0.39),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_objective,
      @bridge.value("steel"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.22))),
      @bridge.value(0),
      @bridge.value(0.39),
      @bridge.value(0.14),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_objective,
      @bridge.value("glass"),
      @bridge.value(0),
      @bridge.value(-@bridge.number(@bridge.value(0.3))),
      @bridge.value(0),
      @bridge.value(0.31),
      @bridge.value(0.06),
    ])
    |> ignore
    @bridge.invoke(v_disc.val, [
      v_objective,
      @bridge.value("frame"),
      @bridge.value(0),
      @bridge.value(0.251),
      @bridge.value(0),
      @bridge.value(0.56),
      @bridge.value(0.091),
    ])
    |> ignore
    let v_tx : @bridge.V = @bridge.invoke(v_arm.val, [
      @bridge.value(-@bridge.number(@bridge.value(1))),
    ])
    let v_rx : @bridge.V = @bridge.invoke(v_arm.val, [@bridge.value(1)])
    v_source_port.val = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(v_tx, "head"),
        "position",
      ),
      "clone",
      [],
    )
    v_receive_port.val = @bridge.call(
      @equipment_support.required(
        @equipment_support.required(v_rx, "head"),
        "position",
      ),
      "clone",
      [],
    )
    v_normal.val = @equipment_shapes.dispatch_normalize(
      @bridge.call(@bridge.call(v_receive_port.val, "clone", []), "sub", [
        v_target.val,
      ]),
      "normalize",
      [],
    )
    v_lateral.val = @bridge.invoke(v_vector.val, [
      @equipment_support.required(v_normal.val, "y"),
      @bridge.value(
        -@bridge.number(@equipment_support.required(v_normal.val, "x")),
      ),
      @bridge.value(0),
    ])
    v_incident.val = @equipment_shapes.dispatch_normalize(
      @bridge.call(@bridge.call(v_target.val, "clone", []), "sub", [
        v_source_port.val,
      ]),
      "normalize",
      [],
    )
    v_reflected.val = @bridge.call(v_incident.val, "clone", [])
    @bridge.put(
      v_reflected.val,
      "y",
      @bridge.value(
        -@bridge.number(@equipment_support.required(v_reflected.val, "y")),
      ),
    )
    |> ignore
    let v_rays : @bridge.V = @bridge.invoke(v_group.val, [v_node])
    @bridge.put(v_rays, "name", @bridge.value("Inspection AF visible paths"))
    |> ignore
    let v_take : @bridge.V = @bridge.value((
      v_name : @bridge.V,
      v_color : @bridge.V,
      v_thickness : @bridge.V,
    ) => {
      let v_item : @bridge.V = @bridge.invoke(v_span.val, [
        v_rays,
        v_color,
        @bridge.list([@bridge.value(0), @bridge.value(0), @bridge.value(0)]),
        @bridge.list([@bridge.value(0), @bridge.value(1), @bridge.value(0)]),
        v_thickness,
      ])
      @bridge.put(
        v_item,
        "name",
        @bridge.add(@bridge.value("Inspection "), v_name),
      )
      |> ignore
      return v_item
    })
    let v_outbound : @bridge.V = @bridge.invoke(v_take, [
      @bridge.value("AF slit illumination"),
      @bridge.value("laser"),
      @bridge.value(0.02),
    ])
    let v_returning : @bridge.V = @bridge.invoke(v_take, [
      @bridge.value("AF specular return"),
      @bridge.value("read"),
      @bridge.value(0.02),
    ])
    let v_relay : @bridge.V = @bridge.invoke(v_take, [
      @bridge.value("AF return through receiver"),
      @bridge.value("read"),
      @bridge.value(0.017),
    ])
    let v_illumination : @bridge.V = @bridge.invoke(v_take, [
      @bridge.value("AF light through slit"),
      @bridge.value("laser"),
      @bridge.value(0.017),
    ])
    let v_measurement : @bridge.V = @bridge.invoke(v_take, [
      @bridge.value("focus beam"),
      @bridge.value("light"),
      @bridge.value(0.036),
    ])
    let v_slit_image : @bridge.V = @bridge.invoke(v_box.val, [
      v_rays,
      @bridge.value("laser"),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0.022),
      @bridge.value(0.014),
      @bridge.value(0.177),
    ])
    @bridge.put(
      v_slit_image,
      "name",
      @bridge.value("Inspection wafer slit image"),
    )
    |> ignore
    let v_sensor_image : @bridge.V = @bridge.invoke(v_box.val, [
      @equipment_support.required(v_rx, "head"),
      @bridge.value("read"),
      @bridge.value(0),
      @bridge.value(0.294),
      @bridge.value(0),
      @bridge.value(0.028),
      @bridge.value(0.013),
      @bridge.value(0.173),
    ])
    @bridge.put(
      v_sensor_image,
      "name",
      @bridge.value("Inspection detector slit image"),
    )
    |> ignore
    let v_detector_reference : @bridge.V = @bridge.invoke(v_group.val, [
      @equipment_support.required(v_rx, "head"),
      @bridge.value(0),
      @bridge.value(0.294),
      @bridge.value(0),
    ])
    @bridge.put(
      v_detector_reference,
      "name",
      @bridge.value("Inspection detector center datum"),
    )
    |> ignore
    for
      item_57074 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(0.104))),
          @bridge.value(0.104),
        ]),
      ) {
      let v_z : @bridge.V = item_57074
      @bridge.invoke(v_box.val, [
        v_detector_reference,
        @bridge.value("warm"),
        @bridge.value(0),
        @bridge.value(0),
        v_z,
        @bridge.value(0.015),
        @bridge.value(0.016),
        @bridge.value(0.037),
      ])
      |> ignore
    }
    let v_status : @bridge.V = @bridge.invoke(v_box.val, [
      v_node,
      @bridge.value("read"),
      @bridge.value(0.18),
      @bridge.value(0.241),
      @bridge.value(0.263),
      @bridge.value(0.074),
      @bridge.value(0.031),
      @bridge.value(0.014),
    ])
    @bridge.put(v_status, "name", @bridge.value("Inspection focus confirmed"))
    |> ignore
    let v_defocus : @bridge.V = @bridge.value(0.102)
    let v_gain : @bridge.V = @bridge.value(
      @bridge.number(
        @equipment_support.required(
          @bridge.invoke(v_read_height.val, [
            @bridge.add(
              @equipment_support.required(v_target.val, "y"),
              v_defocus,
            ),
          ]),
          "displacement",
        ),
      ) /
      @bridge.number(v_defocus),
    )
    v_direction.val = @bridge.invoke(v_vector.val, [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    v_up.val = @bridge.invoke(v_vector.val, [
      @bridge.value(0),
      @bridge.value(1),
      @bridge.value(0),
    ])
    let mut v_inspecting : @bridge.V = @bridge.value(false)
    let group_57662 : @bridge.V = @equipment_support.required(
      @equipment_support.required(bindings, "Rend"),
      "MathUtils",
    )
    let v_step : @bridge.V = @equipment_support.required(
      group_57662, "smoothstep",
    )
    return @bridge.object([
      (
        "mount",
        @bridge.value((v_mounted : @bridge.V, v_selected : @bridge.V) => {
          ({
            v_inspecting = v_selected
            v_inspecting
          })
          |> ignore
          for item_57775 in @bridge.entries(@bridge.list([v_tx, v_rx])) {
            let group_57786 : @bridge.V = item_57775
            let v_cell : @bridge.V = @equipment_support.required(
              group_57786, "cell",
            )
            let v_cartridge : @bridge.V = @equipment_support.required(
              group_57786, "cartridge",
            )
            @bridge.put(
              @equipment_support.required(v_cell, "position"),
              "y",
              @bridge.value(
                @bridge.number(
                  @bridge.value(-@bridge.number(@bridge.value(0.24))),
                ) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(1)) - @bridge.number(v_mounted),
                  ),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              @equipment_support.required(v_cartridge, "position"),
              "y",
              @bridge.add(
                @bridge.value(0.317),
                @bridge.value(
                  @bridge.number(@bridge.value(0.18)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(1)) -
                      @bridge.number(v_mounted),
                    ),
                  ),
                ),
              ),
            )
            |> ignore
          }
          @bridge.missing
        }),
      ),
      (
        "run",
        @bridge.value((v_p : @bridge.V) => {
          let v_displacement : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_enabled : @bridge.V = @bridge.and_then(
            @bridge.and_then(v_inspecting, () => {
              @bridge.value(@bridge.compare(v_p, @bridge.value(0.12), ">"))
            }),
            () => @bridge.value(@bridge.compare(v_p, @bridge.value(0.95), "<")),
          )
          @bridge.put(
            v_rays,
            "visible",
            @bridge.put(v_sensor_image, "visible", v_enabled),
          )
          |> ignore
          @bridge.put(
            v_status,
            "visible",
            @bridge.put(v_measurement, "visible", @bridge.value(false)),
          )
          |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_inspecting))) {
            @bridge.call(v_stage, "move", [@bridge.value(0)]) |> ignore
            return @bridge.missing
          }
          let v_input : @bridge.V = @bridge.value(
            @bridge.number(v_defocus) *
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.03),
                    @bridge.value(0.16),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(v_step, [
                    v_p,
                    @bridge.value(0.95),
                    @bridge.value(1),
                  ]),
                ),
              ),
            ),
          )
          let v_measured : @bridge.V = @bridge.value(
            @bridge.number(
              @equipment_support.required(
                @bridge.invoke(v_read_height.val, [
                  @bridge.add(
                    @equipment_support.required(v_target.val, "y"),
                    v_input,
                  ),
                ]),
                "displacement",
              ),
            ) /
            @bridge.number(v_gain),
          )
          @bridge.call(v_stage, "move", [
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_input) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_measured) *
                    @bridge.number(
                      @bridge.invoke(v_step, [
                        v_p,
                        @bridge.value(0.32),
                        @bridge.value(0.68),
                      ]),
                    ),
                  ),
                ),
              ),
            ]),
          ])
          |> ignore
          let v_surface : @bridge.V = @bridge.call(v_node, "worldToLocal", [
            @bridge.call(v_datum, "localToWorld", [
              @bridge.invoke(v_vector.val, [
                @bridge.value(0),
                @bridge.value(0.5),
                @bridge.value(0),
              ]),
            ]),
          ])
          let group_58433 : @bridge.V = @bridge.invoke(v_read_height.val, [
            @equipment_support.required(v_surface, "y"),
          ])
          let v_hit : @bridge.V = @equipment_support.required(
            group_58433, "hit",
          )
          let v_entrance : @bridge.V = @equipment_support.required(
            group_58433, "entrance",
          )
          v_displacement.val = @equipment_support.required(
            group_58433, "displacement",
          )
          @bridge.put(
            @equipment_support.required(v_sensor_image, "position"),
            "x",
            v_displacement.val,
          )
          |> ignore
          let v_residual : @bridge.V = @bridge.value(
            @bridge.number(v_displacement.val) -
            @bridge.number(
              @equipment_support.required(
                @equipment_support.required(v_detector_reference, "position"),
                "x",
              ),
            ),
          )
          @bridge.put(
            v_status,
            "visible",
            @bridge.put(
              v_measurement,
              "visible",
              @bridge.and_then(
                @bridge.and_then(v_enabled, () => {
                  @bridge.value(@bridge.compare(v_p, @bridge.value(0.55), ">"))
                }),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "abs", [v_residual]),
                      @bridge.value(0.01),
                      "<",
                    ),
                  )
                },
              ),
            ),
          )
          |> ignore
          @bridge.invoke(v_align.val, [v_outbound, v_source_port.val, v_hit])
          |> ignore
          @bridge.invoke(v_align.val, [v_returning, v_hit, v_entrance])
          |> ignore
          @bridge.invoke(v_align.val, [
            v_relay,
            v_entrance,
            @bridge.call(v_node, "worldToLocal", [
              @bridge.call(
                @equipment_support.required(v_rx, "head"),
                "localToWorld",
                [
                  @bridge.call(
                    @equipment_support.required(v_sensor_image, "position"),
                    "clone",
                    [],
                  ),
                ],
              ),
            ]),
          ])
          |> ignore
          @bridge.invoke(v_align.val, [
            v_illumination,
            @bridge.call(v_node, "worldToLocal", [
              @bridge.call(
                @equipment_support.required(v_tx, "head"),
                "localToWorld",
                [
                  @bridge.invoke(v_vector.val, [
                    @bridge.value(0),
                    @bridge.value(0.35),
                    @bridge.value(0),
                  ]),
                ],
              ),
            ]),
            v_source_port.val,
          ])
          |> ignore
          @bridge.invoke(v_align.val, [
            v_measurement,
            @bridge.invoke(v_vector.val, [
              @bridge.value(0),
              @bridge.value(-@bridge.number(@bridge.value(0.33))),
              @bridge.value(0),
            ]),
            @bridge.call(v_surface, "add", [
              @bridge.invoke(v_vector.val, [
                @bridge.value(0),
                @bridge.value(0.008),
                @bridge.value(0),
              ]),
            ]),
          ])
          |> ignore
          @bridge.put(
            @bridge.call(
              @equipment_support.required(v_slit_image, "position"),
              "copy",
              [v_hit],
            ),
            "y",
            @bridge.add(
              @equipment_support.required(
                @bridge.call(
                  @equipment_support.required(v_slit_image, "position"),
                  "copy",
                  [v_hit],
                ),
                "y",
              ),
              @bridge.value(0.008),
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
}
